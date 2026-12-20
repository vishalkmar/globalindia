/** Buying guides for the category pages. Plain facts only; sanitised again when saved and shown. */
export const CATEGORY_GUIDES = {
  surfactants: {
    guide: [
      "<h2>Compare on active matter</h2>",
      "<p>The price that matters is the price per kg of active matter, not per kg of drum. Ask for the active content on the batch COA.</p>",
      "<h2>Diluting SLES 70%</h2>",
      "<p>Add the paste slowly to water while stirring, never water onto paste. It passes through a thick gel stage before thinning out; warm water helps.</p>",
      "<h2>Handling LABSA</h2>",
      "<p>LABSA is a strong acid. Use gloves, goggles and an apron, add it to water and not the other way round, and keep the SDS where your workers can read it.</p>",
    ].join(""),
    faqs: [
      {
        q: "Do you supply 1,4-dioxane values for SLES?",
        a: "Yes, where the producer reports it on the COA. Ask at the quote stage if your customer needs a specific limit.",
      },
    ],
  },
  oleochemicals: {
    guide: [
      "<h2>Which glycerine grade?</h2>",
      "<p>Pharma syrups, toothpaste and food need <strong>IP, BP or USP</strong> grade. Soap, cosmetics and industrial uses can save money with <strong>CP</strong> grade. Crude glycerine is for refining and industrial use only.</p>",
      "<h2>Fatty acids and soap noodles</h2>",
      "<p>Lauric acid gives soap a quick lather; stearic acid gives hardness to bars and body to creams. For milled toilet soap, start with 80:20 soap noodles and check the TFM on the COA.</p>",
      "<h2>Storage</h2>",
      "<p>Glycerine absorbs moisture from the air, so keep containers sealed. In winter it thickens; warm the drum gently before pumping, never with an open flame. Keep bags of fatty acids and noodles dry and off the floor.</p>",
    ].join(""),
    faqs: [
      {
        q: "Is your glycerine vegetable based?",
        a: "Most of the glycerine we supply is vegetable derived. Ask for the source with your quote if your customers need it confirmed in writing.",
      },
    ],
  },
  "mineral-oil-petroleum-jelly": {
    guide: [
      "<h2>Pick the grade by end use</h2>",
      "<p>For anything that touches skin or is swallowed (baby oil, creams, laxatives) ask for <strong>IP or BP grade</strong> liquid paraffin. Commercial grade is for industrial use.</p>",
      "<h2>Viscosity matters more than the name</h2>",
      "<p>“Light” and “heavy” are loose terms. Tell us the viscosity your formula uses (in cSt at 40 °C) or send a sample of your current oil. N70 is a thinner oil than N150.</p>",
      "<h2>Storage</h2>",
      "<p>Keep drums closed, upright and out of direct sun. These oils are stable; water or dust from an open drum is the usual problem.</p>",
    ].join(""),
    faqs: [
      {
        q: "Is light liquid paraffin the same as mineral oil?",
        a: "Yes, it is a highly refined mineral oil. IP and BP grade meet the pharmacopoeia limits for purity, which matters for pharma and baby care products.",
      },
    ],
  },
};
