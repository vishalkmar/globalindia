/**
 * Product catalogue seed: the owner's three categories and fourteen products (Dec 2026). Creates what is
 * missing, never overwrites admin edits. prisma/replace-catalogue.js moved the first catalogue out.
 */

import { CATEGORY_GUIDES } from "./seed-guides.js";
import { HERO_CONTENT } from "./seed-hero-content.js";

const DISPATCH = "Usually within 7 working days";

/** [slug, name, family (legacy column), intro] */
export const CATEGORIES = [
  [
    "surfactants",
    "Surfactants",
    "INDUSTRIAL_LAB",
    "SLES 70%, LABSA and transparent soap base for detergent, dishwash, shampoo and soap makers.",
  ],
  [
    "oleochemicals",
    "Oleochemicals",
    "INDUSTRIAL_LAB",
    "Glycerine, fatty acids, soap noodles and CAPB, made from natural oils and fats, for soap, cosmetic and pharma makers.",
  ],
  [
    "mineral-oil-petroleum-jelly",
    "Mineral Oil & Petroleum Jelly",
    "INDUSTRIAL_LAB",
    "Light and heavy liquid paraffin, N70 and N150 mineral oil and white petroleum jelly for cosmetic, pharma and industrial makers.",
  ],
];

/** The owner's product list (Dec 2026). Only facts we hold are filled in; the rest is "on request". */
export const PRODUCTS = [
  {
    c: "surfactants",
    n: "SLES 70%",
    s: "sles-70",
    cas: "68585-34-2",
    g: "Industrial / cosmetic",
    p: "70% active",
    f: "Straw-yellow paste",
    pk: ["50 kg", "220 kg drum"],
    moq: "50 kg",
    feat: true,
    sum: "Sodium lauryl ether sulphate, the base surfactant in shampoo, dishwash, liquid detergent and car wash.",
    apps: ["Shampoo", "Dishwash liquid", "Liquid detergent", "Car wash shampoo"],
    brand: "We supply Godrej SLES 70%.",
    specs: [
      ["Appearance", "Pale yellow viscous paste", "Visual"],
      ["Active matter", "68–72%", "Two-phase titration"],
      ["pH (1% solution)", "7.0–9.5", "pH meter"],
      ["1,4-Dioxane", "As per producer COA", "GC"],
    ],
  },
  {
    c: "surfactants",
    n: "LABSA",
    s: "labsa",
    cas: "27176-87-0",
    g: "Industrial",
    f: "Brown viscous liquid",
    pk: ["50 kg can", "230 kg drum"],
    moq: "50 kg",
    feat: true,
    sum: "Linear alkyl benzene sulphonic acid, neutralised by detergent makers into the main cleaning surfactant. Corrosive: handle with gloves.",
    apps: ["Detergent powder", "Detergent cake", "Dishwash bars"],
  },
  {
    c: "surfactants",
    n: "Transparent Soap Base",
    s: "transparent-soap-base",
    g: "Cosmetic",
    f: "Solid blocks",
    pk: ["1 kg block", "10 kg box"],
    moq: "10 kg",
    src: false,
    sum: "Clear melt-and-pour base. Melt it, add colour and fragrance, pour, and set in moulds.",
    apps: ["Handmade soap", "Hotel soaps", "Gift soaps"],
  },
  {
    c: "oleochemicals",
    n: "Refined Glycerine",
    s: "refined-glycerine",
    cas: "56-81-5",
    g: "IP / BP / USP / CP",
    f: "Clear viscous liquid",
    pk: ["50 kg can", "250 kg drum"],
    moq: "50 kg",
    life: "24 months",
    feat: true,
    sum: "Clear, odourless glycerine in IP, BP, USP and CP grade for pharma, cosmetics, food and soap.",
    apps: ["Pharma syrups", "Toothpaste", "Creams and lotions", "Soap"],
  },
  {
    c: "oleochemicals",
    n: "Stearic Acid",
    s: "stearic-acid",
    cas: "57-11-4",
    g: "Cosmetic / industrial",
    f: "White flakes or beads",
    pk: ["25 kg bag", "50 kg bag"],
    moq: "50 kg",
    feat: true,
    sum: "Solid fatty acid that gives body to creams and hardness to soap and candles.",
    apps: ["Vanishing creams", "Candles", "Rubber compounding", "Soap bars"],
  },
  {
    c: "oleochemicals",
    n: "Soap Noodles 80:20",
    s: "soap-noodles-80-20",
    g: "Toilet soap grade",
    p: "TFM 76–78%",
    f: "Noodles",
    pk: ["50 kg bag"],
    moq: "50 kg",
    feat: true,
    sum: "Palm and coconut soap noodles in the classic 80:20 ratio for milled toilet soaps.",
    apps: ["Toilet soap", "Beauty bars"],
    brand: "We supply Wilfarin SN 8020 soap noodles.",
  },
  {
    c: "oleochemicals",
    n: "Lauric Acid",
    s: "lauric-acid",
    cas: "143-07-7",
    g: "Cosmetic / industrial",
    f: "White flakes",
    pk: ["25 kg bag"],
    moq: "25 kg",
    sum: "C12 fatty acid that gives soap a quick, fluffy lather. Also used in esters and creams.",
    apps: ["Soap", "Esters and surfactants", "Creams"],
  },
  {
    c: "oleochemicals",
    n: "CAPB (Cocamidopropyl Betaine)",
    s: "capb",
    cas: "61789-40-0",
    g: "Cosmetic",
    p: "30% active",
    f: "Pale yellow liquid",
    pk: ["50 kg can", "200 kg drum"],
    moq: "50 kg",
    feat: true,
    sum: "Mild co-surfactant that boosts foam and reduces irritation from SLES. In nearly every shampoo.",
    apps: ["Shampoo", "Baby wash", "Face wash", "Hand wash"],
  },
  {
    c: "oleochemicals",
    n: "Crude Glycerine",
    s: "crude-glycerine",
    cas: "56-81-5",
    g: "Crude",
    f: "Viscous liquid",
    sum: "Unrefined glycerine for refiners and industrial uses where pharma purity is not needed. Purity, packs and minimum order on request.",
    apps: ["Glycerine refining", "Industrial use"],
  },
  {
    c: "mineral-oil-petroleum-jelly",
    n: "Light Liquid Paraffin",
    s: "light-liquid-paraffin",
    cas: "8012-95-1",
    g: "IP / BP / commercial",
    f: "Clear, odourless oil",
    pk: ["50 L can", "210 L drum"],
    moq: "50 L",
    life: "36 months",
    feat: true,
    sum: "Highly refined mineral oil in IP, BP and commercial grade, for pharma, personal care and industry.",
    apps: ["Baby oil", "Hair oil", "Creams and lotions", "Pharma laxatives"],
    specs: [
      ["Appearance", "Clear, colourless, odourless oily liquid", "Visual"],
      ["Kinematic viscosity at 40 °C", "Grade dependent", "ASTM D445"],
    ],
  },
  {
    c: "mineral-oil-petroleum-jelly",
    n: "N70 Mineral Oil",
    s: "n70-mineral-oil",
    f: "Clear oil",
    sum: "Low viscosity neutral mineral oil, the lighter of our two N grades. Packs and minimum order on request.",
    apps: ["Light lubricants", "Process oil", "Industrial blends"],
  },
  {
    c: "mineral-oil-petroleum-jelly",
    n: "White Petroleum Jelly",
    s: "white-petroleum-jelly",
    cas: "8009-03-8",
    f: "White semi-solid",
    sum: "Soft white petroleum jelly that seals in moisture. Grade, packs and minimum order on request.",
    apps: ["Skin creams", "Lip care", "Ointment bases", "Protective coating"],
  },
  {
    c: "mineral-oil-petroleum-jelly",
    n: "N150 Mineral Oil",
    s: "n150-mineral-oil",
    f: "Clear oil",
    sum: "Medium viscosity neutral mineral oil, thicker than N70. Packs and minimum order on request.",
    apps: ["Lubricants", "Process oil", "Industrial blends"],
  },
  {
    c: "mineral-oil-petroleum-jelly",
    n: "Heavy Liquid Paraffin (HLP)",
    s: "heavy-liquid-paraffin",
    cas: "8012-95-1",
    g: "IP / BP / commercial",
    f: "Clear viscous oil",
    pk: ["50 L can", "210 L drum"],
    moq: "50 L",
    sum: "Higher viscosity liquid paraffin in IP, BP and commercial grade, for ointments, laxatives and industry.",
    apps: ["Ointments", "Laxatives", "Veterinary products"],
  },
];

export const HERO_FAQS = {
  "light-liquid-paraffin": [
    {
      q: "What is the difference between light and heavy liquid paraffin?",
      a: "Viscosity. Light liquid paraffin flows easily and suits hair oils and lotions; heavy liquid paraffin is thicker and suits ointments and laxatives.",
    },
    {
      q: "Which viscosity should I order?",
      a: "Tell us the product you make. Hair and baby oils usually use a low viscosity grade; creams and ointments a higher one.",
    },
  ],
  "sles-70": [
    {
      q: "How do I dilute SLES 70% without lumps?",
      a: "Add the paste to water slowly under stirring, never water onto paste. Warm water helps. It goes through a thick gel stage around 30 to 60% before thinning out.",
    },
  ],
  "refined-glycerine": [
    {
      q: "What is the difference between IP, BP, USP and CP glycerine?",
      a: "IP, BP and USP glycerine meet the Indian, British and US pharmacopoeia limits and are used in pharma and food. CP (chemically pure) is a commercial grade for soap and cosmetics.",
    },
  ],
};

export { DISPATCH };

/** Validate a hero content block with the product schema (keeps seed and admin rules identical). */
function productContentOf(content, productSchema) {
  const r = productSchema.safeParse({
    name: "x",
    slug: "x-check",
    categoryId: "cm0000000000000000000abcd",
    content,
  });
  if (!r.success)
    throw new Error(
      `Hero content is invalid: ${r.error.issues[0].path.join(".")} ${r.error.issues[0].message}`,
    );
  return r.data.content;
}

/** Map a compact seed row to Product data (validated with the same schema the admin uses). */
export function productData(p, categoryId, order, productSchema) {
  const specs = (p.specs ?? []).map(([property, value, method]) => ({ property, value, method }));
  const parsed = productSchema.safeParse({
    name: p.n,
    slug: p.s,
    categoryId,
    casNo: p.cas ?? "",
    grade: p.g ?? "",
    purity: p.p ?? "",
    form: p.f ?? "",
    packSizes: p.pk ?? [],
    moq: p.moq ?? "",
    shelfLife: p.life ?? "",
    dispatchTime: DISPATCH,
    applications: p.apps ?? [],
    summary: p.sum ?? "",
    specs,
    content: HERO_CONTENT[p.s],
    faqs: HERO_FAQS[p.s] ?? [],
    brandNote: p.brand ?? "",
    isSourced: p.src !== false,
    featured: Boolean(p.feat),
    status: "PUBLISHED",
  });
  if (!parsed.success)
    throw new Error(
      `Seed product ${p.s} is invalid: ${parsed.error.issues[0].path.join(".")} ${parsed.error.issues[0].message}`,
    );
  const { gallery: _g, documents: _d, ...data } = parsed.data;
  return { ...data, order, publishedAt: new Date() };
}

/**
 * Creates the categories and products that do not exist yet (matched by slug). Existing rows are
 * never overwritten, so admin edits survive a re-seed.
 */
export async function seedCatalogue(db, { categorySchema, productSchema }, log) {
  const ids = {};
  let newCats = 0;
  for (const [i, [slug, name, family, intro]] of CATEGORIES.entries()) {
    const extra = CATEGORY_GUIDES[slug] ?? {};
    const existing = await db.productCategory.findUnique({
      where: { slug },
      select: { id: true, guide: true },
    });
    if (existing) {
      ids[slug] = existing.id;
      // Fill an empty buying guide once; anything the admin wrote is never replaced.
      if (!existing.guide && extra.guide) {
        await db.productCategory.update({
          where: { id: existing.id },
          data: { guide: extra.guide, faqs: extra.faqs ?? [] },
        });
      }
      continue;
    }
    const data = categorySchema.parse({ slug, name, family, intro, status: "PUBLISHED", ...extra });
    ids[slug] = (await db.productCategory.create({ data: { ...data, order: i } })).id;
    newCats += 1;
  }
  let newProducts = 0;
  const orderIn = {};
  for (const p of PRODUCTS) {
    orderIn[p.c] = (orderIn[p.c] ?? -1) + 1;
    const existing = await db.product.findUnique({
      where: { slug: p.s },
      select: { id: true, content: true },
    });
    if (existing) {
      // Hero buyer's-guide content goes in once, only where nothing has been written yet.
      const empty =
        !existing.content ||
        !Object.values(existing.content).some((v) => (Array.isArray(v) ? v.length : String(v ?? "").trim()));
      if (empty && HERO_CONTENT[p.s]) {
        await db.product.update({
          where: { id: existing.id },
          data: { content: productContentOf(HERO_CONTENT[p.s], productSchema) },
        });
      }
      continue;
    }
    await db.product.create({ data: productData(p, ids[p.c], orderIn[p.c], productSchema) });
    newProducts += 1;
  }
  log(
    "catalogue",
    `${newCats} new categories, ${newProducts} new products (${CATEGORIES.length} / ${PRODUCTS.length} in the seed list)`,
  );
}
