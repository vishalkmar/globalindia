/**
 * Industry pages (Phase 15 todos 01-03, 19). Slugs match the home page "Industries" cards. Each lists
 * what buyers in that industry need from a supplier and links to the products they use (internal links
 * both ways: industry -> products here, product -> industries on the product page).
 */
export const INDUSTRIES = [
  {
    slug: "cosmetics-personal-care",
    name: "Cosmetics & Personal Care",
    icon: "droplet",
    summary: "Light liquid paraffin, petroleum jelly, glycerine, CAPB, SLES and stearic acid.",
    intro:
      "Cosmetic and personal care brands, large and small, buy their liquid paraffin, glycerine, fatty acids and surfactants from us for creams, shampoos, face washes and private-label products.",
    needs: [
      {
        title: "Skin-safe grades",
        text: "Glycerine in IP, BP or USP grade and cosmetic grade surfactants, never technical grade.",
      },
      {
        title: "Mild surfactants",
        text: "SLES and CAPB that foam well without stripping skin and hair.",
      },
      {
        title: "Colour and odour control",
        text: "Clear glycerine with low colour, so your fragrance and colour come through as intended.",
      },
      {
        title: "Documents for retailers",
        text: "COA and SDS that modern trade and export buyers ask for at vendor registration.",
      },
    ],
    products: [
      "refined-glycerine",
      "capb",
      "sles-70",
      "stearic-acid",
      "lauric-acid",
      "light-liquid-paraffin",
      "white-petroleum-jelly",
    ],
    faqs: [
      {
        q: "Do you supply vegetable glycerine?",
        a: "Most of the glycerine we supply is vegetable derived. Ask for written confirmation with your quote if you need it.",
      },
    ],
  },
  {
    slug: "pharmaceuticals",
    name: "Pharmaceuticals",
    icon: "pill",
    summary: "Refined glycerine (IP, BP, USP) and liquid paraffin (IP, BP).",
    intro:
      "Pharmaceutical and nutraceutical units buy pharmacopoeia grade glycerine and liquid paraffin from us for syrups, ointments and oral liquids. We supply the grade, the batch COA and clean, sealed packs.",
    needs: [
      {
        title: "Pharmacopoeia grades",
        text: "IP, BP or USP grade, with the pharmacopoeia tests on the batch COA.",
      },
      {
        title: "Traceability",
        text: "Batch numbers on every pack and on the dispatch papers, so QA can trace a lot back to the producer.",
      },
      {
        title: "Sealed, clean packs",
        text: "New drums and cans, sealed at the producer or at our warehouse with tamper evidence.",
      },
      {
        title: "Change notification",
        text: "We tell you before dispatch if the source of a material changes.",
      },
    ],
    products: [
      "refined-glycerine",
      "light-liquid-paraffin",
      "heavy-liquid-paraffin",
    ],
    faqs: [
      {
        q: "Can you supply a DMF or vendor questionnaire?",
        a: "We can pass on the producer's documents where they make them available, and fill in supplier questionnaires for our part of the chain.",
      },
    ],
  },
  {
    slug: "detergents-home-care",
    name: "Detergents & Home Care",
    icon: "washing-machine",
    summary: "SLES 70%, LABSA and CAPB for powders, liquids and bars.",
    intro:
      "From one-room detergent units to regional brands, home care makers are our largest group of customers. We supply the surfactants for washing powder, cakes, dishwash and liquid detergent.",
    needs: [
      {
        title: "Active matter you can count on",
        text: "SLES and LABSA at their stated active content, so cost per wash stays predictable.",
      },
      {
        title: "Surfactants from one desk",
        text: "SLES, LABSA and CAPB on one invoice.",
      },
      {
        title: "Help to get started",
        text: "Tell us what you make and we will suggest the surfactant and a starting dose.",
      },
      {
        title: "Packs for small units",
        text: "50 kg drums and bags as well as full drums, so smaller plants are not forced to overbuy.",
      },
    ],
    products: [
      "sles-70",
      "labsa",
      "capb",
    ],
    faqs: [
      {
        q: "LABSA 90 or LABSA 96?",
        a: "The higher grade has more active matter per kg and usually works out cheaper per wash; the lower grade is easier for small units to handle. Tell us your product and we will quote what suits it.",
      },
    ],
  },
  {
    slug: "soap-making",
    name: "Soap Making",
    icon: "sparkles",
    summary: "Transparent soap base, soap noodles 80:20, stearic and lauric acid, glycerine.",
    intro:
      "We supply handmade soap makers, hotel amenity suppliers and toilet soap plants. Melt-and-pour bases suit small batches and gifts; soap noodles and fatty acids suit milled bars made at scale.",
    needs: [
      {
        title: "The right base for the method",
        text: "Transparent melt-and-pour base for moulds, soap noodles for plodders and mills.",
      },
      {
        title: "TFM you can print on the label",
        text: "Bases and noodles with a stated total fatty matter, backed by the COA.",
      },
      {
        title: "Fatty acids for lather and hardness",
        text: "Lauric acid for quick lather, stearic acid for hard, long-lasting bars.",
      },
    ],
    products: [
      "transparent-soap-base",
      "soap-noodles-80-20",
      "lauric-acid",
      "stearic-acid",
      "refined-glycerine",
    ],
    faqs: [
      {
        q: "What is TFM?",
        a: "Total fatty matter: the share of the soap that is actual soap. Higher TFM generally means a milder, longer-lasting bar.",
      },
    ],
  },
];
