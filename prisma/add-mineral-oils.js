/**
 * One-off (Dec 2026): add the third category, Mineral Oil & Petroleum Jelly, to a database that already
 * has the new catalogue. Adds rows, menu links, redirects and copy; restores the paraffin article.
 *   node prisma/add-mineral-oils.js <backup.json> [--apply]
 */
import { writeFileSync } from "node:fs";

import { PrismaClient } from "@prisma/client";

import { MENU_DEFAULTS } from "../src/lib/settings/menus.js";
import { categorySchema, productSchema } from "../src/lib/validation/catalogue.js";
import { applyCopy } from "./copy-2026-12-mineral-oils.js";
import { CATEGORIES, productData, PRODUCTS } from "./seed-catalogue.js";
import { CATEGORY_GUIDES } from "./seed-guides.js";
import { buildOldSiteRedirects } from "./seed-redirects.js";

const SLUG = "mineral-oil-petroleum-jelly";
const HOME = `/products/${SLUG}`;
const [file, flag] = process.argv.slice(2);
if (!file || file.startsWith("--")) throw new Error("Give a backup file path first.");
const db = new PrismaClient();

const before = {
  sections: await db.section.findMany(),
  pages: await db.page.findMany(),
  industries: await db.industry.findMany(),
  settings: await db.siteSetting.findMany({ where: { key: { in: ["footer", "seo"] } } }),
  posts: await db.post.findMany({ where: { slug: { startsWith: "light-liquid-paraffin-grades" } } }),
  menus: await db.menuItem.findMany(),
  redirects: await db.redirect.findMany(),
};
if (await db.productCategory.findFirst({ where: { slug: SLUG } })) throw new Error("Already done: the category exists.");

const changed = (rows, key) =>
  rows.flatMap((r) => {
    if (!r[key]) return [];
    const was = JSON.stringify(r[key]);
    let next = applyCopy(was);
    if (r.type === "hero") next = next.replace(/"name":"Stearic Acid","detail":"Oleochemical"|"detail":"Oleochemical","name":"Stearic Acid"/, '"name":"Light Liquid Paraffin","detail":"IP / BP / commercial grade"');
    return next === was ? [] : [{ row: r, value: JSON.parse(next) }];
  });
const sections = changed(before.sections, "data");
const seos = changed(before.pages, "seo");
const settings = changed(before.settings, "value");
const industries = before.industries.filter((i) => !i.deletedAt);

const redirects = new Map(buildOldSiteRedirects().filter(([, to]) => to.startsWith(HOME)));
const LLP = `${HOME}/light-liquid-paraffin`;
for (const from of ["light-liquid-paraffin", "light-liquid-paraffin/light-liquid-paraffin-ip", "light-liquid-paraffin/cosmetic-grade-white-oil", "light-liquid-paraffin/light-liquid-paraffin-columbia", "light-liquid-paraffin/llp-white-oil"])
  redirects.set(`/products/${from}`, LLP);
redirects.set("/products/heavy-paraffin-white-oils", HOME);
redirects.set("/products/heavy-paraffin-white-oils/heavy-liquid-paraffin-ip", `${HOME}/heavy-liquid-paraffin`);

const order = CATEGORIES.findIndex((c) => c[0] === SLUG);
const [slug, name, family, intro] = CATEGORIES[order];
const items = PRODUCTS.filter((p) => p.c === SLUG);
console.log({ name, products: items.map((p) => p.n), sections: sections.map((s) => s.row.type), pageSeo: seos.map((s) => s.row.slug), settings: settings.map((s) => s.row.key), redirects: redirects.size, article: before.posts.map((p) => p.slug) });

if (flag === "--apply") {
  writeFileSync(file, JSON.stringify(before), { flag: "wx" });
  await db.$transaction(
    async (tx) => {
      const last = await tx.productCategory.aggregate({ where: { deletedAt: null }, _max: { order: true } });
      const cat = await tx.productCategory.create({
        data: { ...categorySchema.parse({ slug, name, family, intro, status: "PUBLISHED", ...CATEGORY_GUIDES[slug] }), order: (last._max.order ?? -1) + 1 },
      });
      const ids = {};
      for (const [i, p] of items.entries()) ids[p.s] = (await tx.product.create({ data: productData(p, cat.id, i, productSchema) })).id;
      const links = { "cosmetics-personal-care": ["light-liquid-paraffin", "white-petroleum-jelly"], pharmaceuticals: ["light-liquid-paraffin", "heavy-liquid-paraffin"] };
      for (const i of industries)
        await tx.industry.update({
          where: { id: i.id },
          data: { summary: applyCopy(i.summary), content: JSON.parse(applyCopy(JSON.stringify(i.content ?? {}))), products: { connect: (links[i.slug] ?? []).map((s) => ({ id: ids[s] })) } },
        });
      for (const s of sections) await tx.section.update({ where: { id: s.row.id }, data: { data: s.value } });
      for (const s of seos) await tx.page.update({ where: { id: s.row.id }, data: { seo: s.value } });
      for (const s of settings) await tx.siteSetting.update({ where: { key: s.row.key }, data: { value: s.value } });

      const mega = MENU_DEFAULTS.MEGA.find((m) => m.href === HOME);
      const parent = await tx.menuItem.create({ data: { location: "MEGA", label: mega.label, href: mega.href, order: before.menus.filter((m) => m.location === "MEGA" && !m.parentId).length } });
      await tx.menuItem.createMany({ data: mega.children.map((c, i) => ({ location: "MEGA", parentId: parent.id, label: c.label, href: c.href, order: i })) });
      const foot = before.menus.filter((m) => m.location === "FOOTER_PRODUCTS").sort((a, b) => a.order - b.order);
      const all = foot.find((m) => m.href === "/products");
      await tx.menuItem.create({ data: { location: "FOOTER_PRODUCTS", label: name, href: HOME, order: all ? all.order : foot.length } });
      if (all) await tx.menuItem.update({ where: { id: all.id }, data: { order: all.order + 1 } });

      for (const p of before.posts.filter((x) => x.deletedAt)) {
        const back = p.slug.replace(/--deleted-.*$/, "");
        await tx.post.update({ where: { id: p.id }, data: { slug: back, deletedAt: null, status: "PUBLISHED", body: p.body.replaceAll('href="/products/light-liquid-paraffin"', `href="${LLP}"`) } });
        await tx.redirect.deleteMany({ where: { fromPath: `/insights/${back}` } });
      }
      await tx.redirect.deleteMany({ where: { fromPath: { in: [...redirects.keys()] } } });
      await tx.redirect.createMany({ data: [...redirects].map(([fromPath, toPath]) => ({ fromPath, toPath, statusCode: 301 })) });
      await tx.auditLog.create({ data: { action: "category.create", entity: "ProductCategory", entityId: cat.id, diff: { name, products: items.length } } });
    },
    { timeout: 300_000, maxWait: 30_000 },
  );
  console.log("Done. Deploy to refresh the prerendered pages.");
} else console.log("Dry run only.");
await db.$disconnect();
