import { invalidateCatalogue } from "@/lib/admin/catalogue";
import { audit } from "@/lib/audit";
import { requirePermission } from "@/lib/auth/guard";
import { db } from "@/lib/db";
import { assertSameOrigin, HttpError, json, readJson, route } from "@/lib/http";
import { reorderSchema } from "@/lib/validation/catalogue";

/**
 * PUT /api/admin/categories/reorder { ids } — the new order. Every live category must be listed
 * exactly once.
 */
export const PUT = route(async (req) => {
  assertSameOrigin(req);
  const user = await requirePermission("update", "categories");
  const { ids } = await readJson(req, reorderSchema);
  if (new Set(ids).size !== ids.length) throw new HttpError(400, "A category is listed twice.");
  const rows = await db.productCategory.findMany({
    where: { id: { in: ids }, deletedAt: null },
    select: { id: true },
  });
  const all = await db.productCategory.count({ where: { deletedAt: null } });
  if (rows.length !== ids.length || all !== ids.length) throw new HttpError(400, "The list is out of date. Reload and try again.");

  await db.$transaction(
    ids.map((id, order) => db.productCategory.update({ where: { id }, data: { order } })),
  );
  invalidateCatalogue();
  await audit({
    actorId: user.id,
    action: "category.reorder",
    entity: "ProductCategory",
    entityId: null,
    diff: { count: ids.length },
  });
  return json({ ok: true });
});
