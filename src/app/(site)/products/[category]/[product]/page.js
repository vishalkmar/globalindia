import { ArrowRight, Download, FileLock2, Phone, ReceiptText, ScrollText, ShieldCheck, Tags, TriangleAlert } from "lucide-react";
import { notFound, permanentRedirect } from "next/navigation";

import { AddToQuote } from "@/components/enquiry/AddToQuote";
import { CtaBand } from "@/components/sections/ContentSections";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { ProductCard, ProductPhoto } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Card";
import { Carousel } from "@/components/ui/Carousel";
import { Container, Section } from "@/components/ui/Layout";
import { MediaImage } from "@/components/ui/MediaImage";
import { Accordion } from "@/components/ui/Tabs";
import { findRedirect, getProductPage, getProductParams } from "@/lib/catalogue/data";
import { buildGuide, introFor } from "@/lib/catalogue/guide";
import { toneFor } from "@/lib/catalogue/tones";
import { getIndustriesForProduct } from "@/lib/content/data";
import { siteUrl } from "@/lib/env";
import { SECTIONS } from "@/lib/sections/registry";
import { jsonLd } from "@/lib/seo/jsonLd";
import { getSiteChrome } from "@/lib/site-chrome";
import { formatBytes } from "@/lib/utils";
import { SLUG_RE } from "@/lib/validation/catalogue";

/**
 * Product detail page: hero, uses, technical details, documents and terms, FAQs, related products. Static for every published product; unknown
 * slugs wait for the full render (ensureStatic) so a moved product answers with a permanent redirect
 * and anything else with a real 404.
 */
export const ensureStatic = "navigation";
export const instant = false;

export async function generateStaticParams() {
  return getProductParams();
}

const DOC_NAMES = {
  COA: "Certificate of Analysis (COA)",
  SDS: "Safety Data Sheet (SDS)",
  TDS: "Technical Data Sheet (TDS)",
  BROCHURE: "Brochure",
  OTHER: "Document",
};

async function load(params) {
  const { category, product } = await params;
  if (!SLUG_RE.test(category) || !SLUG_RE.test(product)) return { missing: true };
  const p = await getProductPage(product);
  return { category, product, p };
}

export async function generateMetadata({ params }) {
  const { p, category } = await load(params);
  if (!p || p.category.slug !== category) return {};
  const seo = p.seo ?? {};
  return {
    title: seo.title ? { absolute: seo.title } : `${p.name} Supplier in Delhi, India`,
    description: seo.description || introFor(p).slice(0, 165),
    alternates: { canonical: `/products/${p.category.slug}/${p.slug}` },
    ...(seo.noindex ? { robots: { index: false } } : {}),
  };
}

function Heading({ id, title, intro }) {
  return (
    <div className="flex max-w-3xl flex-col gap-3">
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      {intro ? <p className="text-muted">{intro}</p> : null}
    </div>
  );
}

export default async function ProductPage({ params }) {
  const { p, category, product, missing } = await load(params);
  if (missing) notFound();
  if (!p) {
    const to = await findRedirect(`/products/${category}/${product}`);
    if (to) permanentRedirect(to);
    notFound();
  }
  if (p.category.slug !== category) permanentRedirect(`/products/${p.category.slug}/${p.slug}`);

  const [chrome, industries] = await Promise.all([getSiteChrome(), getIndustriesForProduct(p.id)]);
  const guide = buildGuide(p, { categorySlug: p.category.slug });
  const base = siteUrl();
  const url = `${base}/products/${p.category.slug}/${p.slug}`;
  const quote = `/contact?product=${encodeURIComponent(p.slug)}#quote`;

  const heroFacts = [
    ["Grade", [p.grade, p.purity].filter(Boolean).join(" · ")],
    ["Packs", p.packSizes.join(", ")],
    ["Minimum order", p.moq],
    ["CAS number", p.casNo],
  ].filter(([, v]) => v);

  // One table with everything a purchase or QC file needs.
  const details = [
    ["Product", p.name],
    ["CAS number", p.casNo],
    ["Grade", p.grade],
    ["Purity", p.purity],
    ["Physical form", p.form],
    ...p.specs.map((s) => [s.property, s.value, s.method]),
    ["Pack sizes", p.packSizes.join(", ")],
    ["Minimum order", p.moq],
    ["Shelf life", p.shelfLife],
    ["Dispatch", p.dispatchTime],
    ["Indicative price", p.showPrice ? p.indicativePrice : ""],
  ].filter(([, v]) => v);

  const askFor = (doc) => `/contact?product=${encodeURIComponent(p.slug)}&doc=${doc}#quote`;
  const documents = [
    ...p.documents.map((d) =>
      d.isPublic
        ? { key: d.id, href: `/d/${d.media.id}`, rel: "nofollow", icon: Download, name: d.label || DOC_NAMES[d.type], note: `PDF · ${formatBytes(d.media.bytes)}` }
        : { key: d.id, href: askFor(d.type), icon: FileLock2, name: d.label || DOC_NAMES[d.type], note: "Sent on request" },
    ),
    ...["COA", "SDS"]
      .filter((type) => !p.documents.some((d) => d.type === type))
      .map((type) => ({ key: type, href: askFor(type), icon: FileLock2, name: DOC_NAMES[type], note: "Sent on request" })),
  ];

  const terms = [
    [ShieldCheck, "Specification", "Values on this page are indicative. The COA supplied with your batch is the final word."],
    [
      ScrollText,
      "Source",
      p.isSourced === false
        ? "Blended and packed by us in Delhi."
        : ["We supply this product; we do not manufacture it.", p.brandNote].filter(Boolean).join(" "),
    ],
    [ReceiptText, "Invoice", "GST tax invoice with the HSN code on every consignment. GST and freight are shown separately in the quote."],
    [Tags, "Labelling", "Product name and batch number on every pack, so a delivery can be traced to its batch."],
    [TriangleAlert, "Safe use", "Read the SDS before handling. Please confirm that the grade suits your product and the rules that apply to it."],
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const properties = [
    ...(p.casNo ? [{ "@type": "PropertyValue", name: "CAS number", value: p.casNo }] : []),
    ...p.specs.map((s) => ({ "@type": "PropertyValue", name: s.property, value: s.value })),
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: introFor(p),
    url,
    sku: p.slug,
    category: p.category.name,
    ...(p.image ? { image: [p.image.url, ...p.gallery.map((g) => g.url)] } : {}),
    ...(properties.length ? { additionalProperty: properties } : {}),
    // No price: prices are quoted on request, and a made-up price would be misleading (todo 17).
    offers: {
      "@type": "Offer",
      url,
      availability: "https://schema.org/InStock",
      areaServed: "IN",
      seller: { "@type": "Organization", name: chrome.business.name },
    },
  };

  return (
    <div style={toneFor(p.category.name)}>
      <section aria-labelledby="product-title" className="relative isolate overflow-hidden bg-[var(--tint)]">
        <span
          aria-hidden="true"
          className="absolute -top-48 -right-40 -z-10 size-[52rem] rounded-full bg-[radial-gradient(closest-side,white,transparent)] opacity-80"
        />
        <div className="container-site pt-6 pb-14 md:pt-8 md:pb-20">
          <Breadcrumb
            items={[
              { label: "Products", href: "/products" },
              { label: p.category.name, href: `/products/${p.category.slug}` },
              { label: p.name },
            ]}
          />
          <div className="hero-in mt-8 grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <div className="flex flex-col items-start gap-5">
              <h1
                id="product-title"
                className="text-[clamp(2.5rem,1.7rem+3.2vw,4.5rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance text-[var(--deep)]"
              >
                {p.name}
              </h1>
              <p className="max-w-xl text-lead text-ink/80">{introFor(p)}</p>
              <dl
                data-testid="fact-strip"
                className="grid w-full max-w-xl grid-cols-2 gap-x-8 border-t border-[color-mix(in_oklab,var(--deep)_22%,transparent)]"
              >
                {heroFacts.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex flex-col gap-0.5 border-b border-[color-mix(in_oklab,var(--deep)_22%,transparent)] py-3.5"
                  >
                    <dt className="text-sm text-ink/70">{k}</dt>
                    <dd className="font-bold text-ink tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap items-start gap-3 pt-1">
                <Button href={quote} size="lg">
                  Request quotation <ArrowRight aria-hidden="true" />
                </Button>
                <AddToQuote slug={p.slug} />
              </div>
              {chrome.contact.phone ? (
                <a
                  href={chrome.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-bold text-[var(--deep)] hover:underline"
                >
                  <Phone aria-hidden="true" className="size-4" /> Call {chrome.contact.phone}
                </a>
              ) : null}
            </div>
            <div className="relative order-first mx-auto w-full max-w-[20rem] sm:max-w-md lg:order-none lg:max-w-none">
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[50%_50%_3rem_3rem/50%_50%_3rem_3rem] bg-[color-mix(in_oklab,var(--deep)_16%,transparent)] lg:translate-x-6 lg:translate-y-6"
              />
              <div className="relative aspect-square overflow-hidden rounded-[50%_50%_3rem_3rem/50%_50%_3rem_3rem] bg-white shadow-[0_40px_80px_-40px_var(--deep)]">
                <ProductPhoto product={p} priority sizes="(min-width: 1024px) 540px, (min-width: 640px) 448px, 320px" />
              </div>
              {p.gallery.length ? (
                <ul className="relative mt-5 grid grid-cols-4 gap-3" aria-label="More photos">
                  {p.gallery.slice(0, 4).map((g) => (
                    <li key={g.url}>
                      <MediaImage asset={g} aspect="1:1" sizes="130px" className="w-full rounded-2xl shadow-md" />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div className="flex flex-col gap-10">
            {/* Only text written in the admin; the generated text would repeat the hero and the table. */}
            {guide.written.whatIsIt ? (
              <section aria-labelledby="overview-title" className="flex flex-col gap-5">
                <Heading id="overview-title" title={`About ${p.name}`} />
                <div className="flex measure flex-col gap-4 text-[1.0625rem] leading-relaxed text-ink">
                  {guide.whatIsIt.map((t) => (
                    <p key={t.slice(0, 40)}>{t}</p>
                  ))}
                </div>
              </section>
            ) : null}
            {guide.industries.length || guide.applications.length || industries.length ? (
              <section aria-labelledby="uses-title" className="flex flex-col gap-4">
                <h2 id="uses-title" className="text-h3">
                  Where it is used
                </h2>
                {guide.industries.length ? (
                  <dl className="flex flex-col">
                    {guide.industries.map((r) => (
                      <div key={r.industry} className="grid gap-1 border-t border-hairline py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
                        <dt className="font-bold text-[var(--deep)]">{r.industry}</dt>
                        <dd className="text-muted">{r.use}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <ul className="flex flex-wrap gap-2">
                    {guide.applications.map((a) => (
                      <li key={a} className="rounded-pill bg-[var(--tint)] px-4 py-2 font-semibold text-[var(--deep)]">
                        {a}
                      </li>
                    ))}
                  </ul>
                )}
                {industries.length ? (
                  <ul className="flex flex-wrap gap-2" aria-label="Industries">
                    {industries.map((ind) => (
                      <li key={ind.slug}>
                        <Tag href={`/industries/${ind.slug}`}>{ind.name}</Tag>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ) : null}
          </div>
          <section aria-labelledby="specs-title" className="flex flex-col gap-5">
            <Heading id="specs-title" title="Technical details" />
            <div data-reveal className="overflow-hidden rounded-[1.75rem] bg-card shadow-[0_0_0_1px_var(--hairline),var(--sh-md)]">
              <table className="w-full text-left">
                <caption className="sr-only">{p.name} technical details</caption>
                <tbody>
                  {details.map(([k, v, method]) => (
                    <tr key={k} className="odd:bg-[color-mix(in_oklab,var(--tint)_45%,transparent)]">
                      <th scope="row" className="w-2/5 px-5 py-3.5 align-top font-medium text-muted md:px-7">
                        {k}
                      </th>
                      <td className="px-5 py-3.5 font-bold text-ink tabular-nums md:px-7">
                        {v}
                        {method ? <span className="block text-sm font-normal text-muted">{method}</span> : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </Container>
      </Section>

      <section aria-labelledby="documents-title" className="bg-band py-14 text-white md:py-20">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <h2 id="documents-title" className="text-h2 text-white">
              Documents and storage
            </h2>
            <ul className="flex flex-col gap-3" data-testid="documents">
              {documents.map((d) => (
                <li key={d.key}>
                  <a
                    href={d.href}
                    rel={d.rel}
                    className="group flex items-center gap-4 rounded-2xl bg-white px-4 py-3.5 text-ink transition-transform duration-300 motion-safe:hover:-translate-y-0.5"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--tint)] text-[var(--deep)]">
                      <d.icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="flex flex-1 flex-col">
                      <span className="font-bold">{d.name}</span>
                      <span className="text-sm text-muted">{d.note}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="size-4 text-[var(--deep)] transition-transform group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 text-white/85">
              <h3 className="text-h4 text-white">Storage and handling</h3>
              {guide.storage.map((t) => (
                <p key={t.slice(0, 40)}>{t}</p>
              ))}
            </div>
          </div>
          <dl className="flex flex-col">
            {terms.map(([Icon, k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[1.5rem_1fr] gap-x-4 gap-y-1 border-b border-white/20 py-5 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[1.5rem_9rem_1fr]"
              >
                <Icon aria-hidden="true" className="mt-0.5 size-5 text-white/80" strokeWidth={1.75} />
                <dt className="font-bold">{k}</dt>
                <dd className="col-start-2 text-white/85 sm:col-start-3">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {p.faqs.length ? (
        <Section aria-labelledby="faqs-title">
          <Container className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <Heading id="faqs-title" title="Questions buyers ask" />
            <Accordion items={p.faqs.map((f, n) => ({ id: `q${n}`, title: f.q, content: f.a }))} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
          </Container>
        </Section>
      ) : null}

      {/* 15 Related products: carousel */}
      {p.related.length ? (
        <section className="bg-surface py-14 md:py-20" aria-labelledby="related-title">
          <Container>
            <Carousel
              label="Related products"
              heading={<Heading id="related-title" title="Related products." />}
              action={
                <Button href={`/products/${p.category.slug}`} variant="link" className="mr-2 hidden sm:inline-flex">
                  All {p.category.name} <ArrowRight aria-hidden="true" />
                </Button>
              }
            >
              {p.related.map((r) => (
                <li key={r.id} className="w-[17.5rem] shrink-0 snap-start">
                  <ProductCard product={r} />
                </li>
              ))}
            </Carousel>
          </Container>
        </section>
      ) : null}

      {/* 16 Closing CTA */}
      <CtaBand
        data={{ ...SECTIONS.ctaBand.defaults, cta: { text: "Request quotation", href: quote } }}
        ctx={{ contact: chrome.contact }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    </div>
  );
}
