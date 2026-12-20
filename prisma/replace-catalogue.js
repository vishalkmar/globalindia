/**
 * One-off (Dec 2026): replace the first catalogue with the owner's list in seed-catalogue.js.
 *   node prisma/replace-catalogue.js <backup.json>            dry run: prints what would change
 *   node prisma/replace-catalogue.js <backup.json> --apply    writes the backup, then changes the data
 *
 * Old products, categories, the four industries without products and the paraffin article go to the
 * admin Trash (restorable for 30 days). Every old address redirects to its new page or to /products.
 * Refuses to run twice. Deploy afterwards: pages are prerendered from this data.
 */
import { writeFileSync } from "node:fs";

import { PrismaClient } from "@prisma/client";

import { SECTIONS } from "../src/lib/sections/registry.js";
import { MENU_DEFAULTS } from "../src/lib/settings/menus.js";
import { SETTING_DEFAULTS } from "../src/lib/settings/schemas.js";
import { categorySchema, productSchema } from "../src/lib/validation/catalogue.js";
import { CATEGORIES, productData, PRODUCTS } from "./seed-catalogue.js";
import { CATEGORY_GUIDES } from "./seed-guides.js";
import { INDUSTRIES } from "./seed-industries.js";
import { FAQS } from "./seed-legal.js";
import { COMPANY_PAGES } from "./seed-pages.js";
import { buildOldSiteRedirects, newProductPath } from "./seed-redirects.js";

const [file, flag] = process.argv.slice(2);
if (!file || file.startsWith("--")) throw new Error("Give a backup file path first.");
const apply = flag === "--apply";
const db = new PrismaClient();
const retired = (r) => ({ deletedAt: new Date(), slug: `${r.slug}--deleted-${r.id.slice(-8)}`.slice(0, 120) });

// Section fields that name products: copied from the current defaults, the rest stays as edited.
const HOME_FIELDS = {
  hero: ["title", "subtitle", "highlights", "trustFacts"],
  featureTriad: ["items"],
  productFamilies: ["title", "intro"],
  industries: ["items"],
  stats: ["items"],
};
const PAGE_FIELDS = {
  about: { richText: ["title", "body"], factsTable: ["rows"] },
  "why-us": { iconCards: ["items"], stats: ["items"] },
  quality: { brandList: ["brands"], packaging: ["items"], faq: ["items"] },
  "chemical-supplier-delhi": { pageHero: ["intro"], productFamilies: ["title", "intro"] },
  "chemical-supplier-delhi-ncr": { productFamilies: ["title", "intro"] },
};
const CATEGORY_TARGET = {
  "anionic-surfactants": "/products/surfactants",
  labsa: "/products/surfactants",
  "refined-glycerine": "/products/oleochemicals",
  "fatty-acids": "/products/oleochemicals",
};

const before = {
  categories: await db.productCategory.findMany(),
  products: await db.product.findMany({ include: { industries: { select: { id: true } }, gallery: true, documents: true } }),
  industries: await db.industry.findMany(),
  posts: await db.post.findMany(),
  pages: await db.page.findMany({ include: { sections: true } }),
  menus: await db.menuItem.findMany(),
  redirects: await db.redirect.findMany(),
  faqs: await db.faq.findMany(),
  settings: await db.siteSetting.findMany({ where: { key: { in: ["footer", "seo"] } } }),
};
const live = (list) => list.filter((r) => !r.deletedAt);
if (live(before.categories).some((c) => c.slug === "oleochemicals")) throw new Error("Already done: the new catalogue is in place.");

const catSlug = new Map(before.categories.map((c) => [c.id, c.slug]));
const redirects = new Map(buildOldSiteRedirects());
for (const c of live(before.categories)) redirects.set(`/products/${c.slug}`, CATEGORY_TARGET[c.slug] ?? "/products");
for (const p of live(before.products)) redirects.set(`/products/${catSlug.get(p.categoryId)}/${p.slug}`, newProductPath(p.slug));
const keepIndustry = new Set(INDUSTRIES.map((i) => i.slug));
const goneIndustries = live(before.industries).filter((i) => !keepIndustry.has(i.slug));
for (const i of goneIndustries) redirects.set(`/industries/${i.slug}`, "/industries");
const gonePosts = live(before.posts).filter((p) => p.slug === "light-liquid-paraffin-grades");
for (const p of gonePosts) redirects.set(`/insights/${p.slug}`, "/insights");
// Redirects the admin or an earlier move made into an address that is going away.
for (const r of before.redirects) if (!redirects.has(r.fromPath) && redirects.has(r.toPath)) redirects.set(r.fromPath, redirects.get(r.toPath));

const sections = [];
for (const page of before.pages) {
  const seed = COMPANY_PAGES.find((p) => p.slug === page.slug);
  for (const sec of page.sections) {
    const fields = page.slug === "home" ? HOME_FIELDS[sec.type] : PAGE_FIELDS[page.slug]?.[sec.type];
    if (!fields) continue;
    const source = page.slug === "home" ? SECTIONS[sec.type].defaults : seed?.sections.find((s) => s.type === sec.type)?.data;
    if (!source) throw new Error(`No source copy for ${page.slug}/${sec.type}`);
    const merged = { ...sec.data, ...Object.fromEntries(fields.filter((f) => f in source).map((f) => [f, source[f]])) };
    const parsed = SECTIONS[sec.type].schema.parse(merged);
    sections.push({ id: sec.id, label: `${page.slug}/${sec.type}`, data: JSON.parse(JSON.stringify(parsed)) });
  }
}

console.log({
  trashCategories: live(before.categories).length,
  trashProducts: live(before.products).length,
  newCategories: CATEGORIES.map((c) => c[1]),
  newProducts: PRODUCTS.map((p) => p.n),
  trashIndustries: goneIndustries.map((i) => i.name),
  trashPosts: gonePosts.map((p) => p.title),
  redirects: redirects.size,
  sections: sections.map((s) => s.label),
});

if (apply) {
  writeFileSync(file, JSON.stringify(before), { flag: "wx" });
  await db.$transaction(
    async (tx) => {
      for (const p of live(before.products))
        await tx.product.update({ where: { id: p.id }, data: { ...retired(p), status: "ARCHIVED", featured: false } });
      for (const c of live(before.categories))
        await tx.productCategory.update({ where: { id: c.id }, data: { ...retired(c), status: "ARCHIVED" } });
      for (const i of goneIndustries) await tx.industry.update({ where: { id: i.id }, data: { ...retired(i), status: "ARCHIVED" } });
      for (const p of gonePosts) await tx.post.update({ where: { id: p.id }, data: { ...retired(p), status: "ARCHIVED" } });

      const catId = {};
      for (const [order, [slug, name, family, intro]] of CATEGORIES.entries()) {
        const data = categorySchema.parse({ slug, name, family, intro, status: "PUBLISHED", ...CATEGORY_GUIDES[slug] });
        catId[slug] = (await tx.productCategory.create({ data: { ...data, order } })).id;
      }
      const productId = {};
      for (const [order, p] of PRODUCTS.entries())
        productId[p.s] = (await tx.product.create({ data: productData(p, catId[p.c], order, productSchema) })).id;

      for (const ind of INDUSTRIES)
        await tx.industry.updateMany({
          where: { slug: ind.slug, deletedAt: null },
          data: { summary: ind.summary, content: { intro: ind.intro, needs: ind.needs }, faqs: ind.faqs },
        });
      for (const ind of INDUSTRIES) {
        const row = await tx.industry.findFirst({ where: { slug: ind.slug, deletedAt: null }, select: { id: true } });
        if (row)
          await tx.industry.update({
            where: { id: row.id },
            data: { products: { set: ind.products.map((s) => ({ id: productId[s] })) } },
          });
      }

      await tx.redirect.deleteMany({ where: { fromPath: { in: [...redirects.keys()] } } });
      await tx.redirect.createMany({ data: [...redirects].map(([fromPath, toPath]) => ({ fromPath, toPath, statusCode: 301 })) });

      for (const location of ["MEGA", "FOOTER_PRODUCTS"]) {
        await tx.menuItem.deleteMany({ where: { location } });
        for (const [order, item] of MENU_DEFAULTS[location].entries()) {
          const parent = await tx.menuItem.create({ data: { location, label: item.label, href: item.href, order } });
          await tx.menuItem.createMany({
            data: (item.children ?? []).map((c, i) => ({ location, parentId: parent.id, label: c.label, href: c.href, order: i })),
          });
        }
      }
      for (const s of sections) await tx.section.update({ where: { id: s.id }, data: { data: s.data } });
      for (const slug of ["about", "why-us", "chemical-supplier-delhi"]) {
        const page = before.pages.find((p) => p.slug === slug);
        const description = COMPANY_PAGES.find((p) => p.slug === slug)?.seo?.description;
        if (page && description) await tx.page.update({ where: { id: page.id }, data: { seo: { ...page.seo, description } } });
      }
      for (const [, question, answer] of FAQS) await tx.faq.updateMany({ where: { question }, data: { answer } });
      for (const [key, field] of [["footer", "aboutText"], ["seo", "defaultDescription"]]) {
        const row = before.settings.find((s) => s.key === key);
        if (row) await tx.siteSetting.update({ where: { key }, data: { value: { ...row.value, [field]: SETTING_DEFAULTS[key][field] } } });
      }
      await tx.auditLog.create({
        data: { action: "product.catalogue_replaced", entity: "Product", diff: { products: PRODUCTS.length, categories: CATEGORIES.length, note: "Owner's new product list" } },
      });
    },
    { timeout: 300_000, maxWait: 30_000 },
  );
  console.log("Done. Backup written; deploy to refresh the prerendered pages.");
} else console.log("Dry run only. Add --apply to change the data.");
await db.$disconnect();
