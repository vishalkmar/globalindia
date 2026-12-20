import { z } from "zod";

import { safeHref } from "./schemas.js";

/** Menu locations and their rules (Phase 8 todo 04). Pure module. */
export const MENU_LOCATIONS = {
  HEADER: {
    label: "Header navigation",
    hint: "Main links across the top. Second-level links appear as a dropdown.",
    nested: true,
    maxItems: 9,
  },
  MEGA: {
    label: "Products mega menu",
    hint: "Product families with their categories. Filled from the catalogue in Phase 12; editable here.",
    nested: true,
    maxItems: 8,
  },
  FOOTER_QUICK: {
    label: "Footer: quick links",
    hint: "Company pages in the footer.",
    nested: false,
    maxItems: 10,
  },
  FOOTER_PRODUCTS: {
    label: "Footer: products",
    hint: "Product families or categories in the footer.",
    nested: false,
    maxItems: 10,
  },
  FOOTER_LEGAL: {
    label: "Footer: legal",
    hint: "Privacy, terms and similar links in the bottom bar.",
    nested: false,
    maxItems: 6,
  },
};
export const LOCATION_KEYS = Object.keys(MENU_LOCATIONS);

const label = z
  .string()
  .trim()
  .min(1, "Enter a label.")
  .max(60, "Keep labels short.")
  .refine((v) => !/[<>]/.test(v), "Cannot contain < or >.");
const href = safeHref.refine((v) => v !== "", "Enter a link.");

const child = z.strictObject({
  label,
  href,
  newTab: z.boolean().default(false),
  isVisible: z.boolean().default(true),
});
const parent = child.extend({ children: z.array(child).max(20).default([]) });

export function menuSchemaFor(location) {
  const cfg = MENU_LOCATIONS[location];
  const item = cfg.nested
    ? parent
    : child.extend({ children: z.array(child).max(0, "This menu has one level only.").default([]) });
  return z.strictObject({ items: z.array(item).max(cfg.maxItems, `At most ${cfg.maxItems} items here.`) });
}

/** Seed defaults. Pages that do not exist yet are created in Phases 10-15 (no dead links at launch). */
export const MENU_DEFAULTS = {
  HEADER: [
    { label: "Home", href: "/", children: [] },
    {
      label: "About",
      href: "/about",
      children: [
        { label: "Company profile", href: "/about" },
        { label: "Why Global India", href: "/why-us" },
        { label: "Quality and documents", href: "/quality" },
        { label: "Gallery", href: "/gallery" },
      ],
    },
    { label: "Products", href: "/products", children: [] },
    { label: "Industries", href: "/industries", children: [] },
    { label: "Insights", href: "/insights", children: [] },
    { label: "Contact", href: "/contact", children: [] },
  ],
  MEGA: [
    {
      label: "Surfactants",
      href: "/products/surfactants",
      children: [
        { label: "SLES 70%", href: "/products/surfactants/sles-70" },
        { label: "LABSA", href: "/products/surfactants/labsa" },
        { label: "Transparent Soap Base", href: "/products/surfactants/transparent-soap-base" },
      ],
    },
    {
      label: "Oleochemicals",
      href: "/products/oleochemicals",
      children: [
        { label: "Refined Glycerine", href: "/products/oleochemicals/refined-glycerine" },
        { label: "Stearic Acid", href: "/products/oleochemicals/stearic-acid" },
        { label: "Soap Noodles 80:20", href: "/products/oleochemicals/soap-noodles-80-20" },
        { label: "Lauric Acid", href: "/products/oleochemicals/lauric-acid" },
        { label: "CAPB", href: "/products/oleochemicals/capb" },
        { label: "Crude Glycerine", href: "/products/oleochemicals/crude-glycerine" },
      ],
    },
    {
      label: "Mineral Oil & Petroleum Jelly",
      href: "/products/mineral-oil-petroleum-jelly",
      children: [
        { label: "Light Liquid Paraffin", href: "/products/mineral-oil-petroleum-jelly/light-liquid-paraffin" },
        { label: "N70 Mineral Oil", href: "/products/mineral-oil-petroleum-jelly/n70-mineral-oil" },
        { label: "White Petroleum Jelly", href: "/products/mineral-oil-petroleum-jelly/white-petroleum-jelly" },
        { label: "N150 Mineral Oil", href: "/products/mineral-oil-petroleum-jelly/n150-mineral-oil" },
        { label: "Heavy Liquid Paraffin (HLP)", href: "/products/mineral-oil-petroleum-jelly/heavy-liquid-paraffin" },
      ],
    },
  ],
  FOOTER_QUICK: [
    { label: "About us", href: "/about" },
    { label: "Why Global India", href: "/why-us" },
    { label: "Quality and documents", href: "/quality" },
    { label: "Industries we serve", href: "/industries" },
    { label: "Insights", href: "/insights" },
    { label: "FAQ", href: "/faq" },
    { label: "Downloads", href: "/downloads" },
    { label: "Supplier in Delhi", href: "/chemical-supplier-delhi" },
    { label: "Supplier for Delhi NCR", href: "/chemical-supplier-delhi-ncr" },
    { label: "Contact", href: "/contact" },
  ],
  FOOTER_PRODUCTS: [
    { label: "Surfactants", href: "/products/surfactants" },
    { label: "Oleochemicals", href: "/products/oleochemicals" },
    { label: "Mineral Oil & Petroleum Jelly", href: "/products/mineral-oil-petroleum-jelly" },
    { label: "All products", href: "/products" },
  ],
  FOOTER_LEGAL: [
    { label: "Privacy policy", href: "/legal/privacy" },
    { label: "Terms of use", href: "/legal/terms" },
    { label: "Cookie policy", href: "/legal/cookies" },
    { label: "Shipping and returns", href: "/legal/shipping" },
    { label: "Disclaimer", href: "/legal/disclaimer" },
  ],
};
