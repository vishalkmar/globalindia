import { ArrowRight } from "lucide-react";

import { ProductCard, ProductPosterCard, ProductSplitCard } from "@/components/site/ProductCard";
import { Container } from "@/components/ui/Layout";
import Link from "@/components/ui/SmartLink";
import { getCatalogue } from "@/lib/catalogue/data";
import { toneFor } from "@/lib/catalogue/tones";
import { cn } from "@/lib/utils";

import { DealList } from "./AboutSections";

/** Each category gets its own card style; a fourth category starts again from the first. */
const STYLES = [
  { Card: ProductCard, grid: "sm:grid-cols-2 lg:grid-cols-3" },
  { Card: ProductSplitCard, grid: "lg:grid-cols-2" },
  { Card: ProductPosterCard, grid: "sm:grid-cols-2 lg:grid-cols-3" },
];

/** Category title row: name, intro and a link to the category page. */
function CategoryHeading({ category: c }) {
  return (
    <div data-reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="flex max-w-3xl flex-col gap-3">
        <h2
          id={`cat-${c.slug}`}
          className="text-[clamp(1.875rem,1.4rem+1.8vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[var(--deep)]"
        >
          {c.name}
        </h2>
        {c.intro ? <p className="text-body text-muted">{c.intro}</p> : null}
      </div>
      <Link
        href={`/products/${c.slug}`}
        className="group/l inline-flex shrink-0 items-center gap-3 self-start font-bold text-[var(--deep)] md:self-auto"
      >
        View category
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--deep)] text-white transition-transform duration-300 group-hover/l:translate-x-1">
          <ArrowRight aria-hidden="true" className="size-[18px]" />
        </span>
      </Link>
    </div>
  );
}

/** Fills the gap in the last row of a three-column grid and answers "do you have another grade?". */
function AskCard({ wide }) {
  return (
    <li
      data-reveal
      className={cn(
        "group relative hidden flex-col justify-between gap-10 rounded-[2rem] border-2 border-dashed border-[color-mix(in_oklab,var(--deep)_35%,transparent)] p-8 transition-colors duration-300 hover:bg-[var(--tint)] lg:flex",
        wide && "col-span-2",
      )}
    >
      <p className="max-w-sm text-[1.625rem] leading-tight font-bold tracking-tight text-[var(--deep)]">
        Need another grade or pack size?
      </p>
      <Link href="/contact#quote" className="inline-flex items-center gap-3 font-bold text-[var(--deep)] after:absolute after:inset-0">
        Ask on WhatsApp
        <span className="inline-flex size-11 items-center justify-center rounded-full bg-[var(--deep)] text-white transition-transform duration-300 group-hover:translate-x-1">
          <ArrowRight aria-hidden="true" className="size-5" />
        </span>
      </Link>
    </li>
  );
}

/** One section per category, one below the other, each with its products. */
export function CategorySections({ categories }) {
  return categories
    .filter((c) => c.products.length)
    .map((c, i) => {
      const { Card, grid } = STYLES[i % STYLES.length];
      return (
        <section
          key={c.id}
          aria-labelledby={`cat-${c.slug}`}
          data-testid="hub-category"
          style={toneFor(c.name)}
          className={cn("py-14 md:py-20", i % 2 ? "bg-surface" : "bg-bg")}
        >
          <Container className="flex flex-col gap-10">
            <CategoryHeading category={c} />
            <ul className={cn("grid gap-6", grid)}>
              {c.products.map((p) => (
                <li key={p.id} data-reveal>
                  <Card product={{ ...p, category: { slug: c.slug, name: c.name } }} />
                </li>
              ))}
              {grid.includes("lg:grid-cols-3") && c.products.length % 3 ? <AskCard wide={c.products.length % 3 === 1} /> : null}
            </ul>
          </Container>
        </section>
      );
    });
}

/** Every category from the catalogue: full cards, or a short list on the About page. */
export async function ProductFamilies({ data, ctx }) {
  if (ctx?.page?.slug === "about") return <DealList data={data} />;
  return <CategorySections categories={await getCatalogue()} />;
}
