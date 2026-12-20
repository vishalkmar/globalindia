/**
 * Default photos (Unsplash License, free for commercial use; files in /public/images) used wherever
 * the admin has not uploaded a real photo yet. An uploaded photo always wins.
 */

const img = (name, alt) => ({ src: `/images/${name}.webp`, alt });

export const STOCK = {
  heroWarehouse: img("hero-warehouse", "Warehouse aisles stacked with stock, ready for dispatch"),
  heroLab: img("hero-lab", "Laboratory glassware on a bench"),
  labPipette: img("lab-pipette", "Sample testing in a laboratory"),
  labMicroscope: img("lab-microscope", "Quality check under a microscope"),
  food: img("food", "Prepared food dishes"),
  cosmetics: img("cosmetics", "Cosmetic serum bottle"),
  cleaning: img("cleaning", "Cleaning spray in a gloved hand"),
  oils: img("oils", "Oil in a glass bottle"),
  carCare: img("car-care", "Car being washed"),
  soap: img("soap", "Handmade soap bars"),
  pharma: img("pharma", "Tablets in blister packs"),
  warehouseFloor: img("warehouse-floor", "Busy warehouse floor with packed goods"),
  trucks: img("trucks", "Delivery trucks parked at a depot"),
  gloves: img("gloves", "Hands in protective gloves"),
  warehousePallets: img("warehouse-pallets", "Warehouse racks loaded with pallets of packed stock"),
  plantPipes: img("plant-pipes", "Stainless steel process plant with pipework"),
  labFlasks: img("lab-flasks", "Liquids being mixed in laboratory flasks"),
  labCorridor: img("lab-corridor", "Quality control laboratory"),
  microscopes: img("microscopes", "Row of microscopes in a testing lab"),
  scientist: img("scientist", "Chemist wearing safety goggles"),
  drumsWarehouse: { src: "/images/contact/warehouse.webp", alt: "Warehouse with drums and bagged stock on racks" },
  ibcStore: { src: "/images/industries/warehouse.webp", alt: "Racks of IBC tanks and drums in our store" },
  tanks: { src: "/images/insights/tanks.webp", alt: "Bulk storage tanks at a producer site" },
  labBench: { src: "/images/industries/hero.webp", alt: "Laboratory flasks and a powder sample on a bench" },
  coa: { src: "/images/insights/coa.webp", alt: "Certificate of Analysis on a clipboard" },
  labGlass: { src: "/images/insights/lab.webp", alt: "Clean laboratory glassware" },
};

const KEYWORDS = [
  // Product categories show one of their own products.
  [/^surfactants?$/i, { src: "/images/products/sles-70.webp", alt: "SLES paste beside a drum" }],
  [/oleo/i, { src: "/images/products/refined-glycerine.webp", alt: "Refined glycerine beside a drum" }],
  [/mineral|petroleum/i, { src: "/images/products/light-liquid-paraffin.webp", alt: "Liquid paraffin beside a drum" }],
  [/food|beverage|flavou?r|bakery/i, STOCK.food],
  [/cosmetic|personal|skin|hair/i, STOCK.cosmetics],
  [/pharma|medic|drug/i, STOCK.pharma],
  [/soap/i, STOCK.soap],
  [/detergent|surfactant|clean|home care/i, STOCK.cleaning],
  [/auto|car|vehicle/i, STOCK.carCare],
  [/lab|research|testing/i, STOCK.labMicroscope],
  [/paraffin|oil|glycol|wax|lubric/i, STOCK.oils],
  [/textile|industrial|paint|plastic|rubber|manufactur/i, STOCK.warehouseFloor],
];

/** Best default photo for free text (industry or category name). */
export function imageForText(text, fallback = STOCK.labPipette) {
  return KEYWORDS.find(([re]) => re.test(text ?? ""))?.[1] ?? fallback;
}

const own = (slug, alt) => ({ src: `/images/products/${slug}.webp`, alt });

/** Each product's own studio picture, found by name (first match wins); an uploaded photo replaces it. */
const PRODUCT_PHOTOS = [
  [/light.*paraffin|\bllp\b/i, own("light-liquid-paraffin", "Light liquid paraffin in a bottle and beaker beside a labelled drum")],
  [/heavy.*paraffin|\bhlp\b/i, own("heavy-liquid-paraffin", "Heavy liquid paraffin in a beaker beside a labelled drum")],
  [/petroleum jelly/i, own("white-petroleum-jelly", "Open jar of white petroleum jelly beside a labelled drum")],
  [/\bn70\b/i, own("n70-mineral-oil", "Bottle of pale N70 mineral oil beside a labelled drum")],
  [/\bn150\b/i, own("n150-mineral-oil", "Bottle of amber N150 mineral oil beside a labelled drum")],
  [/crude glycerin/i, own("crude-glycerine", "Brown crude glycerine in a beaker beside a labelled drum")],
  [/glycerin/i, own("refined-glycerine", "Clear refined glycerine in a beaker beside a labelled drum")],
  [/noodle/i, own("soap-noodles-80-20", "Bowl of ivory soap noodles beside a labelled bag")],
  [/soap base/i, own("transparent-soap-base", "Clear blocks of transparent soap base beside a labelled bag")],
  [/stearic/i, own("stearic-acid", "Bowl of white stearic acid beads beside a labelled bag")],
  [/lauric/i, own("lauric-acid", "Bowl of white lauric acid flakes beside a labelled bag")],
  [/betaine|capb/i, own("capb", "Pale yellow CAPB in a beaker beside a labelled drum")],
  [/labsa|sulphonic/i, own("labsa", "Dark brown LABSA in a beaker beside a labelled drum")],
  [/sles|ether sulphate/i, own("sles-70", "Pale yellow SLES paste in a beaker beside a labelled drum")],
];

/** Default photo for a product: its own picture, else one for its category. */
export function imageForProduct(product) {
  return PRODUCT_PHOTOS.find(([re]) => re.test(product?.name ?? ""))?.[1] ?? imageForText(product?.category?.name);
}

/** Rotating defaults for article covers. */
export const COVER_ROTATION = [STOCK.labPipette, STOCK.warehouseFloor, STOCK.cosmetics, STOCK.trucks];
