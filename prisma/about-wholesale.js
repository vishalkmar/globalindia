/**
 * One-off (Dec 2026): About page = company, why buy wholesale, what we deal in, FAQs, contact.
 * Writes the wholesale copy from seed-pages.js, hides every other section, and moves the old why-us,
 * quality and gallery pages to the Trash (restorable for 30 days). Their addresses keep redirecting to /about.
 *   node prisma/about-wholesale.js <backup.json> [--apply]
 */
import { writeFileSync } from "node:fs";

import { PrismaClient } from "@prisma/client";

import { SECTIONS } from "../src/lib/sections/registry.js";
import { COMPANY_PAGES } from "./seed-pages.js";

const [file, flag] = process.argv.slice(2);
if (!file || file.startsWith("--")) throw new Error("Give a backup file path first.");
const db = new PrismaClient();
const OLD = ["why-us", "quality", "gallery"];
const NEW_COPY = ["numberedValues", "productFamilies"];

const pages = await db.page.findMany({
  where: { slug: { in: ["about", ...OLD] } },
  include: { sections: { orderBy: { order: "asc" } } },
});
const about = pages.find((p) => p.slug === "about");
const old = pages.filter((p) => OLD.includes(p.slug));
const layout = COMPANY_PAGES.find((p) => p.slug === "about").sections.map((s) => ({
  ...s,
  row: about.sections.find((r) => r.type === s.type),
}));
const hide = about.sections.filter((r) => !layout.some((s) => s.row?.id === r.id));
console.log({
  draft: Boolean(about.draftData),
  show: layout.map((s) => `${s.type}${s.row ? "" : " (new)"}`),
  hide: hide.filter((r) => r.isVisible).map((r) => r.type),
  trash: old.map((p) => p.slug),
});

if (flag === "--apply" && old.length) {
  writeFileSync(file, JSON.stringify({ pages }), { flag: "wx" });
  await db.$transaction(
    async (tx) => {
      for (const [order, s] of layout.entries()) {
        const data = !s.row || NEW_COPY.includes(s.type) ? SECTIONS[s.type].schema.parse(s.data) : s.row.data;
        if (s.row) await tx.section.update({ where: { id: s.row.id }, data: { order, isVisible: true, data } });
        else await tx.section.create({ data: { pageId: about.id, type: s.type, order, isVisible: true, data } });
      }
      for (const [i, r] of hide.entries())
        await tx.section.update({ where: { id: r.id }, data: { order: layout.length + i, isVisible: false } });
      for (const p of old)
        await tx.page.update({
          where: { id: p.id },
          data: { deletedAt: new Date(), slug: `${p.slug}--deleted-${p.id.slice(-8)}` },
        });
      for (const s of OLD)
        await tx.redirect.upsert({
          where: { fromPath: `/${s}` },
          update: {},
          create: { fromPath: `/${s}`, toPath: "/about", statusCode: 301 },
        });
    },
    { timeout: 120_000, maxWait: 30_000 },
  );
  console.log("Done. Deploy to refresh the prerendered pages.");
} else console.log("Nothing written.");
await db.$disconnect();
