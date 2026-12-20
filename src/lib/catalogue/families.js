/**
 * ProductCategory.family is a legacy database column: the site and the admin show plain categories
 * (owner's choice, Dec 2026). New rows get the default; nothing reads it for display.
 */
export const FAMILY_KEYS = [
  "FOOD",
  "PERSONAL_CARE",
  "DETERGENT",
  "PARAFFINS_OILS_GLYCOLS",
  "INDUSTRIAL_LAB",
  "HOME_AUTO_CARE",
];
export const DEFAULT_FAMILY = "INDUSTRIAL_LAB";
