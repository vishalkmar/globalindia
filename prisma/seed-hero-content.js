/**
 * Full buyer's-guide content for the six hero products (Phase 13 todo 18), from docs/Content.md §5.
 * Values are indicative; every product page says to confirm against the batch COA.
 * Seeded only into products whose content is still empty, so admin edits are never replaced.
 */
export const HERO_CONTENT = {
  "sles-70": {
    whatIsIt: [
      "SLES 70% (sodium lauryl ether sulphate) is the main foaming and cleaning surfactant in most shampoos, dishwash liquids, liquid detergents and car wash products. It is a straw-coloured paste with about 70% active matter.",
      "It is milder on skin than SLS, thickens easily with salt and mixes well with co-surfactants such as CAPB. Most makers dilute it to the strength they need in their own plant.",
    ].join("\n\n"),
    howMade: [
      "Lauryl alcohol, usually from coconut or palm kernel oil, is reacted with ethylene oxide (ethoxylation), then sulphated and neutralised with caustic soda. The result is concentrated to a 70% paste.",
      "We stock SLES 70% from established producers, including Godrej, in 50 kg and 220 kg drums with the batch COA.",
    ].join("\n\n"),
    industries: [
      { industry: "Personal care", use: "Shampoos, body washes, face washes and hand washes." },
      { industry: "Home care", use: "Dishwash liquids, liquid detergents and floor cleaners." },
      { industry: "Auto care", use: "Car wash shampoos and foam washes." },
      { industry: "Textiles", use: "Wetting and scouring agents." },
    ],
    askSupplier: [
      {
        question: "What is the active matter, and how many moles of ethylene oxide (2EO or 3EO)?",
        why: "Both change foam, mildness and how easily it thickens.",
      },
      {
        question: "Is the 1,4-dioxane level on the COA?",
        why: "Some brands and export markets set limits for it.",
      },
      {
        question: "Which producer made this batch?",
        why: "Colour and viscosity can differ between producers; staying with one keeps your product consistent.",
      },
    ],
    storage:
      "Store drums closed, between about 10 and 40 °C. In cold weather the paste stiffens; warm it gently before pumping. Never add water to the paste in the drum: it forms a stiff gel that is hard to remove.",
    pricingFactors: [
      {
        factor: "Fatty alcohol prices",
        effect: "Lauryl alcohol follows coconut and palm kernel oil markets, which move with harvests.",
      },
      { factor: "Ethylene oxide", effect: "A petrochemical raw material whose price follows crude oil." },
      { factor: "Brand", effect: "Branded SLES usually costs more than unbranded material." },
      { factor: "Pack", effect: "220 kg drums are cheaper per kg than 50 kg drums." },
    ],
  },

  "refined-glycerine": {
    whatIsIt: [
      "Refined glycerine is a clear, colourless, odourless and sweet-tasting liquid. It draws moisture from the air, which makes it one of the most widely used humectants in pharma, personal care and food.",
      "We supply IP, BP, USP and CP grade. Pharma, food and oral care need a pharmacopoeia grade (IP, BP or USP); CP grade suits soap, cosmetics and industrial uses.",
    ].join("\n\n"),
    howMade: [
      "Glycerine is a co-product of splitting vegetable fats and oils, in soap making, fatty acid production and biodiesel. The crude glycerine is distilled and bleached to reach pharmacopoeia purity.",
      "We stock refined glycerine from established producers, including Godrej and KLK Oleo, in 50 kg cans and 250 kg drums.",
    ].join("\n\n"),
    industries: [
      {
        industry: "Pharmaceuticals",
        use: "Cough syrups, elixirs, suppositories and as a solvent and sweetener.",
      },
      { industry: "Oral care", use: "Toothpaste, where it keeps the paste moist and smooth." },
      { industry: "Personal care", use: "Moisturisers, transparent soaps and hair care." },
      { industry: "Food", use: "Humectant and sweetener in confectionery and bakery." },
    ],
    askSupplier: [
      {
        question: "Is it vegetable or animal derived?",
        why: "Many brands and export customers need vegetable-derived glycerine in writing.",
      },
      {
        question: "Does the COA show assay, water, colour and the USP impurity tests?",
        why: "These confirm the grade, not just the purity on the label.",
      },
      {
        question: "Which pack sizes are available?",
        why: "Glycerine absorbs moisture once opened, so a pack you finish quickly is better.",
      },
    ],
    storage:
      "Keep containers tightly closed; glycerine absorbs moisture from the air. It thickens in winter: warm the drum gently in a water bath or warm room before pumping, never with an open flame.",
    pricingFactors: [
      {
        factor: "Vegetable oil and biodiesel markets",
        effect:
          "Glycerine supply rises and falls with fat splitting and biodiesel output, so prices can move sharply.",
      },
      { factor: "Grade", effect: "USP/IP grades cost more than CP or technical grades." },
      { factor: "Source", effect: "Branded and imported glycerine is usually priced higher." },
    ],
  },
};
