"use client";

import { Search, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useDeferredValue, useMemo, useState } from "react";

import Link from "@/components/ui/SmartLink";

// The filtered grid (product cards, photos) loads only when a search is active.
const CatalogueResults = dynamic(() => import("./CatalogueResults"), {
  loading: () => <p className="text-sm text-muted">Loading products…</p>,
});

const norm = (s) => (s ?? "").toLowerCase();

function matches(p, q) {
  if (!q) return true;
  return [p.name, p.casNo, p.grade, p.purity, p.form, ...(p.applications ?? [])].some((v) =>
    norm(v).includes(q),
  );
}

/**
 * Products hub body: a link per category, an instant search box and the showcase (children), which the
 * search results replace while something is typed. Works without JavaScript too.
 * @param {{ categories: object[], children: React.ReactNode }} props
 */
export function CatalogueBrowser({ categories, children }) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(norm(query.trim()));

  const shown = useMemo(
    () =>
      categories
        .map((c) => ({ ...c, products: c.products.filter((p) => matches(p, deferred)) }))
        .filter((c) => c.products.length > 0),
    [categories, deferred],
  );
  const hits = shown.reduce((n, c) => n + c.products.length, 0);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <nav aria-label="Product categories" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products/${c.slug}`}
              className="inline-flex h-10 items-center gap-2 rounded-pill bg-card px-4 text-sm font-semibold text-ink shadow-[0_0_0_1px_var(--hairline),var(--sh-xs)] transition-[box-shadow,color] duration-200 hover:text-primary hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--c-primary)_35%,transparent),var(--sh-sm)]"
            >
              {c.name}
              <span className="rounded-pill bg-surface px-1.5 py-0.5 text-[0.6875rem] leading-none text-muted tabular-nums">
                {c.products.length}
              </span>
            </Link>
          ))}
        </nav>
        <div className="relative max-w-xl">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, CAS number, grade or use"
            aria-label="Filter products"
            className="h-12 w-full rounded-pill border border-[color-mix(in_oklab,var(--c-ink)_12%,transparent)] bg-card pr-10 pl-10 text-[0.9375rem] text-ink shadow-xs transition-[border-color,box-shadow] duration-200 placeholder:text-muted focus:border-primary focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--c-primary)_14%,transparent)] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear filter"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded text-muted hover:text-ink"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          ) : null}
        </div>
        <p className="text-sm text-muted" aria-live="polite">
          {deferred
            ? `${hits} ${hits === 1 ? "product matches" : "products match"} “${query.trim()}”.`
            : `${hits} products in ${shown.length} categories.`}
        </p>
      </div>

      {!deferred ? (
        children
      ) : (
        <CatalogueResults shown={shown} query={query} />
      )}
    </div>
  );
}
