import { SECTIONS } from "../src/lib/sections/registry.js";

/**
 * Company pages (Phase 11) with real copy from docs/Content.md and Memory.md.
 * Written like the people at the trading desk talk: plain, specific, no hype words.
 * One About page (Dec 2026): why-us, quality and gallery live inside it (prisma/one-about-page.js).
 */

const s = (type, data = {}) => ({ type, data: { ...SECTIONS[type].defaults, ...data } });

const quoteCta = { text: "Request a quote", href: "/contact#quote" };

export const COMPANY_PAGES = [
  {
    slug: "about",
    title: "About us",
    status: "PUBLISHED",
    seo: {
      title: "About Global India | Chemical Raw Material Supplier, Burari Road, Delhi",
      description:
        "Global India has supplied chemical raw materials from Burari Road, Delhi since 2002. Surfactants, oleochemicals and mineral oils, with COA, SDS and GST invoice.",
      noindex: false,
    },
    sections: [
      s("pageHero", {
        eyebrow: "About Global India",
        title: "A Delhi trading house that has kept the same promise since 2002.",
        intro:
          "Right grade, right paperwork, a straight answer on price and timing. That is what buyers have come to us for since the first order on Burari Road.",
      }),
      s("factsTable", {
        eyebrow: "Company profile",
        title: "Key facts.",
        useBusiness: true,
        rows: [{ label: "Product categories", value: "Surfactants, oleochemicals and mineral oils" }],
        note: "Details as registered. Ask us for any document you need for vendor registration.",
      }),
      s("numberedValues", {
        eyebrow: "Four pillars",
        title: "What you can expect on every order.",
        items: [
          {
            title: "Honest specifications",
            text: "Grade, purity, CAS number and pack size stated plainly. Specifications on the website are indicative; the COA with your batch is the final word.",
          },
          {
            title: "Consistent stock",
            text: "We keep our core lines in stock all year, so a reorder is a phone call, not a search.",
          },
          {
            title: "Clear paperwork",
            text: "GST invoice with every consignment. COA, SDS and TDS wherever the producer issues them.",
          },
          {
            title: "Fair dealing",
            text: "Written quotes, held for the agreed period. No hidden charges added at dispatch.",
          },
        ],
      }),
      s("iconCards", {
        eyebrow: "Documents",
        title: "What you can ask for with your order.",
        intro: "",
        items: [
          {
            icon: "file-check",
            title: "Certificate of Analysis",
            text: "Batch-wise results from the producer for the parameters that matter for your grade.",
          },
          {
            icon: "shield-check",
            title: "Safety Data Sheet",
            text: "SDS / MSDS with handling, storage and transport information.",
          },
          {
            icon: "clipboard-check",
            title: "Technical Data Sheet",
            text: "Typical properties and recommended uses, where the producer publishes one.",
          },
          {
            icon: "scale",
            title: "GST invoice",
            text: "Proper tax invoice with HSN codes on every consignment.",
          },
        ],
      }),
      s("packaging", {
        eyebrow: "Packaging",
        title: "Pack sizes that match real orders.",
        intro:
          "Most products are available in more than one pack. Tell us your monthly use and we will suggest the most economical one.",
        items: [
          {
            name: "25 kg bag",
            spec: "HDPE / paper bag",
            use: "Powders and soap bases for small and mid-size units.",
          },
          {
            name: "50 kg bag",
            spec: "HDPE bag with liner",
            use: "Stearic acid and soap noodles for regular production.",
          },
          {
            name: "50 L can",
            spec: "HDPE carboy",
            use: "Glycerine, CAPB and other liquids for smaller batches.",
          },
          {
            name: "200 L drum",
            spec: "MS / HDPE drum",
            use: "LABSA, SLES, glycerine and CAPB for regular production.",
          },
        ],
      }),
      // Shows once photos are added in Admin > Gallery.
      s("gallery", { eyebrow: "Gallery", title: "Our warehouse, stock and dispatch.", showFilters: true }),
      s("faq", {
        eyebrow: "Before you order",
        title: "Questions buyers ask us.",
        items: [
          {
            q: "Can I visit or collect the material myself?",
            a: "Yes. Call ahead so the order is packed and the paperwork is ready when you arrive.",
          },
          {
            q: "Will the next batch be the same as the sample?",
            a: "We supply the same grade from the same producers wherever possible and send the COA of the batch you receive. If a source changes, we tell you before dispatch.",
          },
          {
            q: "Do you give credit?",
            a: "First orders are on advance payment. Regular customers can discuss terms with us.",
          },
          {
            q: "Can you source something that is not on the website?",
            a: "Often, yes. Tell us the product, grade and monthly quantity and we will check with our producers.",
          },
          {
            q: "Can I get the COA before I place the order?",
            a: "Yes, for stocked items we can share a recent COA with the quote. The final COA is for the batch you receive.",
          },
          {
            q: "Do you supply IP, USP or food grade?",
            a: "Where the grade exists we say so on the product page and in the quote, for example glycerine in IP, BP, USP or CP grade.",
          },
          {
            q: "What if a delivery does not match the COA?",
            a: "Tell us within seven days with the batch number. We will check with the producer and replace or credit material that is out of specification.",
          },
          {
            q: "Do you test the material yourselves?",
            a: "We match every consignment against the producer's COA for product, grade and batch, but we do not run our own laboratory. If you need third-party testing for a parameter, tell us at the quote stage.",
          },
        ],
      }),
      s("contactBlock", {
        eyebrow: "Talk to us",
        title: "Tell us what you make and what you need.",
        text: "Send the product, grade, quantity and delivery city. We reply with a written quote, usually the same working day.",
      }),
    ],
  },

  {
    slug: "careers",
    title: "Careers",
    status: "DRAFT", // switched on from Admin > Pages when the owner is hiring
    seo: {
      title: "Careers at Global India, Delhi",
      description: "Jobs in sales, warehouse and dispatch at Global India, Burari Road, Delhi.",
      noindex: false,
    },
    sections: [
      s("pageHero", {
        eyebrow: "Careers",
        title: "Work with a small team that knows its products.",
        intro:
          "We hire for sales, accounts, warehouse and dispatch. Most of our team has been with us for years.",
      }),
      s("openings", {
        title: "Open positions",
        jobs: [],
        emptyText:
          "There are no openings right now. We still like to hear from people with experience in chemical trading, warehousing or accounts.",
        applyText: "Send your CV with the role you are interested in to",
      }),
      s("contactBlock", {
        title: "Questions about working with us?",
        text: "Call or write to us. Please do not send CVs through the quote form.",
      }),
    ],
  },

  // Phase 31 todo 15: location pages. Only facts from Business details; no invented delivery times.
  {
    slug: "chemical-supplier-delhi",
    title: "Chemical supplier in Delhi",
    status: "PUBLISHED",
    seo: {
      title: "Chemical Raw Material Supplier in Delhi | Global India, Burari Road",
      description:
        "Chemical raw materials from Burari Road, Delhi since 2002: SLES, LABSA, CAPB, glycerine, stearic acid, lauric acid and soap noodles. Samples and COA.",
      noindex: false,
    },
    sections: [
      s("pageHero", {
        eyebrow: "Delhi",
        title: "Chemical raw materials from Burari Road, Delhi.",
        intro:
          "Global India has supplied manufacturers in Delhi since 2002 from our premises at 419, Khasra No-300, Burari Road. One order desk for surfactants, oleochemicals and mineral oils.",
      }),
      s("richText", {
        eyebrow: "Why buyers in Delhi use us",
        title: "Close enough to visit, organised enough to dispatch.",
        body: [
          "<p>Many of our customers in Delhi are small and mid-sized makers of soap, detergent, cosmetics, agarbatti and food products. They buy two or three materials from us, then add more once the first orders arrive on time and match the grade on the quote.</p>",
          "<p>You can collect from Burari Road (call ahead so the order is packed and the invoice is ready), or we arrange road transport to your unit. Most products start at 50 kg or 50 L, in 25 kg and 50 kg bags or 200 L drums, and we usually dispatch within 7 working days.</p>",
          "<p>Every quote names the grade and pack size. COA and SDS are shared where the producer issues them, and samples are available for most products.</p>",
        ].join(""),
        aside: "Visiting? Call first and we will have the sample or order ready.",
      }),
      s("productFamilies", { eyebrow: "What we supply in Delhi", title: "Surfactants, oleochemicals and mineral oils from one order desk." }),
      s("ctaBand", {
        eyebrow: "Delhi enquiries",
        title: "Tell us the product, grade and quantity. We reply with a written quote.",
        text: "Pickup from Burari Road or delivery to your unit.",
        cta: quoteCta,
        showPhone: true,
      }),
    ],
  },
  {
    slug: "chemical-supplier-delhi-ncr",
    title: "Chemical supplier in Delhi NCR",
    status: "PUBLISHED",
    seo: {
      title: "Chemical Supplier for Delhi NCR: Gurugram, Noida, Faridabad | Global India",
      description:
        "Global India supplies chemical raw materials across Delhi NCR from Burari Road, Delhi: bags, drums, COA, samples and a written quote for every order.",
      noindex: false,
    },
    sections: [
      s("pageHero", {
        eyebrow: "Delhi NCR",
        title: "Raw materials for factories across Delhi NCR.",
        intro:
          "Units in Gurugram, Noida, Greater Noida, Faridabad, Ghaziabad and Sonipat order from our Burari Road premises in North Delhi. Same grades, same paperwork, one point of contact.",
      }),
      s("richText", {
        eyebrow: "How NCR orders work",
        title: "Quote, confirm, dispatch.",
        body: [
          "<p>Send the product, grade and quantity through the quote form or by phone. We confirm the price, pack size and dispatch date in writing before anything moves.</p>",
          "<p>Orders go out by road transport from Burari Road; your own transporter can also collect. Most products start at 50 kg or 50 L and we usually dispatch within 7 working days. For regular monthly needs, tell us the quantity and we will plan stock around it.</p>",
          "<p>Industries we supply include food and beverage, cosmetics and personal care, pharmaceuticals, detergents and home care, soap making, textiles and automotive care.</p>",
        ].join(""),
      }),
      s("productFamilies", { eyebrow: "Supplied across NCR", title: "Surfactants, oleochemicals and mineral oils from one order desk." }),
      s("ctaBand", {
        eyebrow: "NCR enquiries",
        title: "Planning a first order or a monthly supply? Ask for a quote.",
        text: "Samples on request for most products.",
        cta: quoteCta,
        showPhone: true,
      }),
    ],
  },
];
