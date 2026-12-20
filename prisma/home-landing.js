/**
 * One-off (Dec 2026): the home page the owner asked for. Order: product hero, about, products by
 * category, contact and address, FAQs, call to action. The other home sections are hidden, not deleted
 * (Admin > Pages > Home can show them again). Also adds "Home" to the main menu.
 *   node prisma/home-landing.js <backup.json> [--apply]
 */
import { writeFileSync } from "node:fs";

import { PrismaClient } from "@prisma/client";

import { HOME_LAYOUT, SECTIONS } from "../src/lib/sections/registry.js";

const [file, flag] = process.argv.slice(2);
if (!file || file.startsWith("--")) throw new Error("Give a backup file path first.");
const db = new PrismaClient();

const page = await db.page.findUnique({ where: { slug: "home" }, include: { sections: { orderBy: { order: "asc" } } } });
const menu = await db.menuItem.findMany({ where: { location: "HEADER" } });
const keep = HOME_LAYOUT.map((type) => page.sections.find((s) => s.type === type) ?? { type });
const rest = page.sections.filter((s) => !HOME_LAYOUT.includes(s.type));
const contact = {
  ...SECTIONS.contactBlock.defaults,
  eyebrow: "",
  title: "Call, message or visit us.",
  text: "Tell us the product, quantity and city. We reply the same working day.",
};
console.log({
  draft: Boolean(page.draftData),
  show: keep.map((s) => `${s.type}${s.id ? "" : " (new)"}`),
  hide: rest.map((s) => s.type),
  homeLink: menu.some((m) => m.href === "/") ? "already there" : "add",
});

if (flag === "--apply") {
  writeFileSync(file, JSON.stringify({ page, menu }), { flag: "wx" });
  await db.$transaction(
    async (tx) => {
      for (const [order, s] of keep.entries()) {
        if (s.id) await tx.section.update({ where: { id: s.id }, data: { order, isVisible: true } });
        else {
          const data = SECTIONS[s.type].schema.parse(s.type === "contactBlock" ? contact : SECTIONS[s.type].defaults);
          await tx.section.create({ data: { pageId: page.id, type: s.type, order, isVisible: true, data } });
        }
      }
      for (const [i, s] of rest.entries())
        await tx.section.update({ where: { id: s.id }, data: { order: keep.length + i, isVisible: false } });
      if (!menu.some((m) => m.href === "/")) {
        await tx.menuItem.updateMany({ where: { location: "HEADER", parentId: null }, data: { order: { increment: 1 } } });
        await tx.menuItem.create({ data: { location: "HEADER", label: "Home", href: "/", order: 0 } });
      }
    },
    { timeout: 120_000, maxWait: 30_000 },
  );
  console.log("Done. Deploy to refresh the prerendered pages.");
} else console.log("Dry run only.");
await db.$disconnect();
