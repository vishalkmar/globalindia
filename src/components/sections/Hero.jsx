import { ArrowRight } from "lucide-react";

import { ProductPhoto } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/Button";
import { getCatalogue } from "@/lib/catalogue/data";
import { toneFor } from "@/lib/catalogue/tones";

import { HeroCarousel } from "./HeroCarousel";

const delay = (s) => ({ "--d": `${s}s` });

function Slide({ p, first }) {
  const facts = [
    ["Grade", [p.grade, p.purity].filter(Boolean).join(" · ")],
    ["Packs", p.packSizes?.slice(0, 2).join(", ")],
    ["Minimum order", p.moq],
  ].filter(([, v]) => v);
  return (
    <div style={toneFor(p.category.name)} className="relative isolate h-full overflow-hidden bg-[var(--tint)]">
      <span
        aria-hidden="true"
        className="absolute -top-40 -right-32 -z-10 size-[46rem] rounded-full bg-[radial-gradient(closest-side,white,transparent)] opacity-80"
      />
      <div className="container-site grid h-full items-center gap-8 pt-8 pb-32 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14 lg:pt-14">
        <div className="order-2 flex flex-col items-start gap-5 lg:order-1">
          <p className="hero-up rounded-pill bg-white/85 px-3.5 py-1.5 text-sm font-bold text-[var(--deep)]" style={delay(0.05)}>
            {p.category.name}
          </p>
          <h2
            className="hero-up text-[clamp(2.5rem,1.6rem+3.6vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance text-[var(--deep)]"
            style={delay(0.12)}
          >
            {p.name}
          </h2>
          {p.summary ? (
            <p className="hero-up max-w-xl text-lead text-ink/80" style={delay(0.2)}>
              {p.summary}
            </p>
          ) : null}
          {facts.length ? (
            <dl className="hero-up flex flex-wrap gap-x-8 gap-y-3" style={delay(0.28)}>
              {facts.map(([k, v]) => (
                <div key={k} className="flex flex-col">
                  <dt className="text-sm text-ink/70">{k}</dt>
                  <dd className="font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <div className="hero-up flex flex-wrap gap-3 pt-1" style={delay(0.36)}>
            <Button href={`/contact?product=${encodeURIComponent(p.slug)}#quote`} size="lg">
              Get a quote <ArrowRight aria-hidden="true" />
            </Button>
            <Button href={`/products/${p.category.slug}/${p.slug}`} size="lg" variant="secondary">
              View product
            </Button>
          </div>
        </div>
        <div className="relative order-1 mx-auto w-full max-w-[16rem] sm:max-w-sm lg:order-2 lg:max-w-[30rem]">
          <span
            aria-hidden="true"
            className="hero-ring absolute -inset-4 rounded-[50%_50%_3.25rem_3.25rem/50%_50%_3.25rem_3.25rem] border-2 border-dashed border-[color-mix(in_oklab,var(--deep)_30%,transparent)] lg:-inset-5"
          />
          <div className="hero-photo relative aspect-square overflow-hidden rounded-[50%_50%_2.5rem_2.5rem/50%_50%_2.5rem_2.5rem] bg-white shadow-[0_40px_80px_-40px_var(--deep)]">
            <ProductPhoto product={p} priority={first} sizes="(min-width: 1024px) 480px, 384px" />
          </div>
          {p.applications?.slice(0, 2).map((a, i) => (
            <span
              key={a}
              className={`hero-float absolute hidden rounded-pill bg-white px-4 py-2 text-sm font-bold text-[var(--deep)] shadow-lg sm:block ${i ? "-right-4 bottom-10" : "top-1/3 -left-10"}`}
              style={delay(i * 1.4)}
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Home hero: a carousel of the products marked "featured" (or the first few), each with its own photo. */
export async function Hero({ data }) {
  const all = (await getCatalogue()).flatMap((c) =>
    c.products.map((p) => ({ ...p, category: { slug: c.slug, name: c.name } })),
  );
  const featured = all.filter((p) => p.featured);
  const products = (featured.length ? featured : all).slice(0, 8);
  return (
    <section aria-labelledby="hero-title">
      <div className="bg-bg">
        <h1 id="hero-title" className="container-site py-3.5 text-[0.9375rem] leading-snug font-semibold text-primary md:text-base">
          {data.title}
        </h1>
      </div>
      {products.length ? (
        <HeroCarousel
          slides={products.map((p, i) => (
            <Slide key={p.id} p={p} first={i === 0} />
          ))}
          thumbs={products.map((p) => ({ name: p.name, node: <ProductPhoto product={p} sizes="64px" /> }))}
        />
      ) : null}
    </section>
  );
}
