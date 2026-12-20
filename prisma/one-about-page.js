/**
 * One-off (Dec 2026): a single About page. The owner removed the story, milestones, vision/mission,
 * values, proprietor note and warehouse sections, and wants why-us, quality and gallery inside /about.
 * Nothing is deleted except menu links: removed sections are hidden and the three old pages become
 * drafts that redirect to /about (remove the redirect in the admin before publishing one again).
 *   node prisma/one-about-page.js <backup.json> [--apply]
 */
import { writeFileSync } from "node:fs";

import { PrismaClient } from "@prisma/client";

import { SECTIONS } from "../src/lib/sections/registry.js";
import { COMPANY_PAGES } from "./seed-pages.js";

const [file, flag] = process.argv.slice(2);
if (!file || file.startsWith("--")) throw new Error("Give a backup file path first.");
const db = new PrismaClient();
const OLD = ["why-us", "quality", "gallery"];

const pages = await db.page.findMany({
  where: { slug: { in: ["about", "home", ...OLD] } },
  include: { sections: { orderBy: { order: "asc" } } },
});
const menu = await db.menuItem.findMany();
const about = pages.find((p) => p.slug === "about");
const seed = COMPANY_PAGES.find((p) => p.slug === "about");
const layout = seed.sections.map((s) => ({ ...s, row: about.sections.find((r) => r.type === s.type) }));
const hide = about.sections.filter((r) => !layout.some((s) => s.row?.id === r.id));
const aboutLink = menu.find((m) => m.location === "HEADER" && !m.parentId && m.href === "/about");
const dropLinks = menu.filter(
  (m) => OLD.some((s) => m.href === `/${s}`) || (aboutLink && m.parentId === aboutLink.id),
);
const teaser = pages.find((p) => p.slug === "home")?.sections.find((s) => s.type === "aboutTeaser");
const done = layout.every((s) => s.row) && hide.every((r) => !r.isVisible);
console.log({
  drafts: pages.filter((p) => p.draftData).map((p) => p.slug),
  show: layout.map((s) => `${s.type}${s.row ? "" : " (new)"}`),
  hide: hide.map((r) => r.type),
  dropLinks: dropLinks.map((m) => `${m.location} ${m.label}`),
  done,
});

if (flag === "--apply" && !done) {
  writeFileSync(file, JSON.stringify({ pages, menu }), { flag: "wx" });
  await db.$transaction(
    async (tx) => {
      for (const [order, s] of layout.entries()) {
        if (s.row) await tx.section.update({ where: { id: s.row.id }, data: { order, isVisible: true } });
        else
          await tx.section.create({
            data: { pageId: about.id, type: s.type, order, isVisible: true, data: SECTIONS[s.type].schema.parse(s.data) },
          });
      }
      for (const [i, r] of hide.entries())
        await tx.section.update({ where: { id: r.id }, data: { order: layout.length + i, isVisible: false } });
      await tx.page.update({ where: { id: about.id }, data: { seo: { ...about.seo, description: seed.seo.description } } });
      await tx.page.updateMany({ where: { slug: { in: OLD } }, data: { status: "DRAFT" } });
      for (const s of OLD)
        await tx.redirect.upsert({
          where: { fromPath: `/${s}` },
          update: { toPath: "/about", statusCode: 301 },
          create: { fromPath: `/${s}`, toPath: "/about", statusCode: 301 },
        });
      await tx.menuItem.deleteMany({ where: { id: { in: dropLinks.map((m) => m.id) } } });
      if (teaser?.data?.cta?.text === "Read our story")
        await tx.section.update({
          where: { id: teaser.id },
          data: { data: { ...teaser.data, cta: { ...teaser.data.cta, text: "More about us" } } },
        });
    },
    { timeout: 120_000, maxWait: 30_000 },
  );
  console.log("Done. Deploy to refresh the prerendered pages.");
} else console.log("Nothing written.");
await db.$disconnect();
