import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { audit } from "@/lib/audit";
import { db } from "@/lib/db";
import { passwordOnlyLogin } from "@/lib/env";
import { HttpError } from "@/lib/http";

import { COOKIE } from "./cookies";
import { verifyAccessToken } from "./jwt";
import { checkDenialBurst } from "./notify";
import { can } from "./permissions";
import { isSessionActive } from "./session";

/**
 * Server-side authorization (Phase 4 todo 12). Every protected route handler, server action and admin
 * page calls one of these. The proxy (src/proxy.js) only redirects for UX and is never trusted.
 *
 * Checks, in order: JWT signature + alg + iss + aud + exp -> user exists and ACTIVE ->
 * tokenVersion matches (password reset / logout-all / role change kill old tokens) ->
 * session not revoked -> role is high enough.
 */

const RANK = { VIEWER: 1, EDITOR: 2, SUPER_ADMIN: 3 };

export function roleAtLeast(role, minimum) {
  return (RANK[role] ?? 0) >= (RANK[minimum] ?? 99);
}

const SAFE_USER = {
  id: true,
  email: true,
  name: true,
  role: true,
  status: true,
  tokenVersion: true,
  mustChangePassword: true,
  totpEnabled: true,
  emailOtpEnabled: true,
  mfaSetupAt: true,
};

/**
 * Resolve the signed-in admin from the access cookie, or null. Never throws.
 * cache(): the layout and the page of one request share a single lookup (never kept across requests).
 */
export const getAdmin = cache(async function getAdmin() {
  const store = await cookies();
  const token = store.get(COOKIE.access)?.value;
  if (!token) return null;
  const claims = await verifyAccessToken(token);
  if (!claims) return null;
  // Both lookups in parallel: one database round trip instead of two.
  const [user, sessionActive] = await Promise.all([
    db.adminUser.findUnique({ where: { id: claims.sub }, select: SAFE_USER }),
    isSessionActive(claims.sid),
  ]);
  if (!user || user.status !== "ACTIVE") return null;
  if (user.tokenVersion !== claims.tv) return null;
  if (!sessionActive) return null;
  // Role comes from the database, not from the token, so a demotion takes effect immediately.
  return { ...user, sessionId: claims.sid, mfaConfigured: user.totpEnabled || user.emailOtpEnabled };
});

/** Whether the account still has to finish first-login setup (new password + authenticator + recovery codes). */
export function setupPending(user) {
  return user.mustChangePassword || (!user.mfaSetupAt && !passwordOnlyLogin());
}

/**
 * For Route Handlers / Server Actions. Throws HttpError(401|403).
 * @param {{ role?: 'VIEWER'|'EDITOR'|'SUPER_ADMIN', allowSetup?: boolean }} [opts]
 */
export async function requireAdmin({ role = "VIEWER", allowSetup = false } = {}) {
  const user = await getAdmin();
  if (!user) throw new HttpError(401, "Please sign in again.");
  if (!allowSetup && setupPending(user))
    throw new HttpError(403, "Finish account setup first.", { body: { next: "setup" } });
  if (!roleAtLeast(user.role, role)) await denyAccess(user, { action: "role", resource: role });
  return user;
}

/**
 * For admin pages (Server Components). Redirects instead of throwing.
 * @param {{ role?: string, allowSetup?: boolean, next?: string }} [opts]
 */
export async function requireAdminPage({ role = "VIEWER", allowSetup = false, next = "/admin" } = {}) {
  const user = await getAdmin();
  if (!user) redirect(`/admin/login?next=${encodeURIComponent(next)}`);
  if (!allowSetup && setupPending(user)) redirect("/admin/setup");
  if (!roleAtLeast(user.role, role)) redirect("/admin/forbidden");
  return user;
}

/**
 * Refuse a signed-in admin (Phase 21 todos 12, 17, 18): writes an "authz.denied" audit row, checks for a
 * burst of denials (alert), then throws 403. Use it for every permission refusal, including the
 * per-field ones (publish, assignee, other people's MFA), so none goes unrecorded.
 */
export async function denyAccess(user, { action, resource, message = "You do not have permission to do that.", detail } = {}) {
  await audit({
    actorId: user.id,
    action: "authz.denied",
    entity: String(resource ?? "unknown"),
    diff: { action, role: user.role, ...(detail ? { detail } : {}) },
  });
  await checkDenialBurst(user);
  throw new HttpError(403, message);
}

/**
 * requireAdmin + permission check from the role matrix (src/lib/auth/permissions.js).
 * Every denial is written to the audit log (Phase 21 todo 17).
 * @param {"read"|"create"|"update"|"delete"|"publish"} action
 * @param {string} resource
 */
export async function requirePermission(action, resource) {
  const user = await requireAdmin();
  if (!can(user, action, resource)) await denyAccess(user, { action, resource });
  return user;
}

/** Page version: redirects to /admin/forbidden instead of throwing. */
export async function requirePermissionPage(action, resource, next = "/admin") {
  const user = await requireAdminPage({ next });
  if (!can(user, action, resource)) {
    await audit({
      actorId: user.id,
      action: "authz.denied",
      entity: resource,
      diff: { action, role: user.role, page: true },
    });
    await checkDenialBurst(user);
    redirect("/admin/forbidden");
  }
  return user;
}
