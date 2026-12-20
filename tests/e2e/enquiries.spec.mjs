import { hash } from "@node-rs/argon2";
import { expect, test } from "@playwright/test";
import { PrismaClient } from "@prisma/client";

import { ARGON2_OPTIONS } from "../../src/lib/auth/argon-params.js";
import { signInWithOtp } from "./helpers.mjs";

/** Phase 14: add to quote, the WhatsApp contact form, admin inbox, enquiry detail, bell. */

const db = new PrismaClient();
const stamp = Date.now().toString(36);
const SHOTS = process.env.SHOT_DIR;
const editor = { email: `e2e-enq-editor-${stamp}@test.local`, password: `Enquiry-Editor-${stamp}` };

test.beforeAll(async () => {
  await db.adminUser.create({
    data: {
      email: editor.email,
      name: `Sales ${stamp}`,
      role: "EDITOR",
      passwordHash: await hash(editor.password, ARGON2_OPTIONS),
      mfaSetupAt: new Date(),
    },
  });
});
test.afterAll(async () => {
  await db.enquiry.deleteMany({ where: { email: { contains: stamp } } });
  await db.$disconnect();
});

/** Replace window.open so the test reads the WhatsApp link instead of leaving the site. */
async function catchWhatsApp(page) {
  const business = await db.siteSetting.findUnique({ where: { key: "business" } });
  test.skip(!business?.value?.whatsapp, "no WhatsApp number in this database");
  await page.addInitScript(() => {
    window.open = (url) => {
      window.__opened = url;
      return null;
    };
  });
}
const sentText = async (page) =>
  new URL(await page.evaluate(() => window.__opened)).searchParams.get("text");

test("the contact form checks its fields and opens WhatsApp with the message", async ({ page }) => {
  await catchWhatsApp(page);
  await page.goto("/contact?product=sles-70&doc=COA#quote");
  const form = page.getByRole("form", { name: "Contact us" });
  await expect(form.getByLabel(/Product/)).toHaveValue("sles-70");
  await expect(form.getByLabel("Message")).toHaveValue("Please send the COA (certificate of analysis) for SLES 70%.");
  await form.getByRole("button", { name: "Send on WhatsApp" }).click();
  await expect(form.getByText("Enter your name.")).toBeVisible();
  await form.getByLabel("Your name").fill(`Rakesh ${stamp}`);
  await form.getByLabel("Phone").fill("98100 12345");
  await form.getByRole("button", { name: "Send on WhatsApp" }).click();
  await expect(form.getByRole("link", { name: "Open it here" })).toBeVisible();
  expect(await sentText(page)).toContain(`Name: Rakesh ${stamp}\nPhone: 98100 12345\nProduct: SLES 70%`);
});

test("products added to the quote list are written into the message", async ({ page }) => {
  for (const [path, n] of [["/products/surfactants/sles-70", 1], ["/products/surfactants/labsa", 2]]) {
    await page.goto(path);
    await page.getByRole("button", { name: /Add to quote/ }).first().click();
    await expect(page.getByRole("link", { name: new RegExp(`In your quote \\(${n}\\)`) }).first()).toBeVisible();
  }
  await page.goto("/contact#quote");
  await expect(page.getByLabel("Message")).toHaveValue(/SLES 70%[\s\S]*LABSA|LABSA[\s\S]*SLES 70%/);
});

test("admin: bell shows new enquiries, inbox filters, detail changes status and keeps a timeline", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await db.enquiry.create({
    data: { type: "CALLBACK", name: `Bell ${stamp}`, phone: "9810012345", email: `bell-${stamp}@example.in` },
  });
  await signInWithOtp(page, editor.email, editor.password);
  const bell = page.getByTestId("enquiry-bell");
  await expect(bell).toHaveAccessibleName(/\d+ new enquir/);
  await bell.click();
  await page.getByRole("link", { name: "Open the inbox" }).click();
  await expect(page.getByRole("heading", { name: "Enquiries", level: 1 })).toBeVisible();
  await page.getByLabel(/Search name, company/).fill(`Bell ${stamp}`);
  await expect(page.getByRole("row")).toHaveCount(2);
  await page
    .getByRole("row", { name: new RegExp(`Bell ${stamp}`) })
    .getByRole("link")
    .click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(`Callback from Bell ${stamp}`);
  await page.getByLabel("Status", { exact: true }).selectOption("IN_PROGRESS");
  await expect(page.getByText("Status updated.")).toBeVisible();
  await page.getByLabel("Assigned to").selectOption({ label: `Sales ${stamp}` });
  await expect(page.getByText("Assignment saved.")).toBeVisible();
  await page.getByLabel("Add an internal note").fill("Called back, wants price for 10 drums.");
  await page.getByRole("button", { name: "Add note" }).click();
  const timeline = page.getByTestId("timeline");
  await expect(timeline).toContainText("status New → In progress");
  await expect(timeline).toContainText(`assigned to Sales ${stamp}`);
  await expect(timeline).toContainText("Called back, wants price for 10 drums.");
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/p14-admin-enquiry-1280.png`, fullPage: true });

  const csv = await page.request.get(`/api/admin/enquiries/export?q=${encodeURIComponent(`Bell ${stamp}`)}`);
  expect(await csv.text()).toContain(`Bell ${stamp}`);
});
