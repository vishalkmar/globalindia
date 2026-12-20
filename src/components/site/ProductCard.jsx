import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { MediaImage } from "@/components/ui/MediaImage";
import Link from "@/components/ui/SmartLink";
import { toneFor } from "@/lib/catalogue/tones";
import { imageForProduct } from "@/lib/stockImages";
import { cn } from "@/lib/utils";

const hrefOf = (p) => `/products/${p.category.slug}/${p.slug}`;
const gradeOf = (p) => [p.grade, p.purity].filter(Boolean).join(" · ");
const ZOOM = "transition-transform duration-700 ease-[var(--ease-standard)] motion-safe:group-hover:scale-105";

/** The product's photo: an uploaded one wins, else its own studio picture. Parent sets size and shape. */
export function ProductPhoto({ product, sizes, priority = false, className }) {
  if (product.image)
    return (
      <MediaImage asset={product.image} aspect="1:1" sizes={sizes} priority={priority} className={cn("h-full w-full", className)} />
    );
  const photo = imageForProduct(product);
  return <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className={cn("object-cover", className)} />;
}

const Arrow = ({ className = "bg-[var(--deep)] text-white" }) => (
  <span
    aria-hidden="true"
    className={cn(
      "inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300 motion-safe:group-hover:rotate-45",
      className,
    )}
  >
    <ArrowUpRight className="size-5" strokeWidth={2} />
  </span>
);

const NameLink = ({ product, className = "text-ink" }) => (
  <h3 className={cn("text-[1.25rem] leading-snug font-bold tracking-tight", className)}>
    <Link href={hrefOf(product)} className="after:absolute after:inset-0">
      {product.name}
    </Link>
  </h3>
);

/** Arch card: tinted panel, arched photo, name, one line of use, grade and a round arrow. */
export function ProductCard({ product }) {
  return (
    <article
      style={toneFor(product.category.name)}
      className="group relative flex h-full flex-col rounded-[2rem] bg-[var(--tint)] p-4 transition-[box-shadow,transform] duration-500 ease-[var(--ease-standard)] hover:shadow-[0_28px_50px_-28px_color-mix(in_oklab,var(--deep)_70%,transparent)] motion-safe:hover:-translate-y-2"
    >
      <div className="relative aspect-square overflow-hidden rounded-[50%_50%_1.5rem_1.5rem/50%_50%_1.5rem_1.5rem] bg-white">
        <ProductPhoto product={product} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className={ZOOM} />
      </div>
      <div className="flex flex-1 flex-col gap-2 px-2 pt-5 pb-1">
        <NameLink product={product} />
        {product.summary ? <p className="line-clamp-2 text-[0.9375rem] leading-relaxed text-ink/75">{product.summary}</p> : null}
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <span className="text-sm font-bold text-[var(--deep)]">{gradeOf(product) || "Grade on request"}</span>
          <Arrow />
        </div>
      </div>
    </article>
  );
}

/** Split card: photo on the left, facts on the right. */
export function ProductSplitCard({ product }) {
  return (
    <article
      style={toneFor(product.category.name)}
      className="group relative grid h-full overflow-hidden rounded-[2rem] bg-card shadow-[0_0_0_1px_var(--hairline),var(--sh-sm)] transition-[box-shadow,transform] duration-500 ease-[var(--ease-standard)] hover:shadow-[0_0_0_1px_var(--deep),var(--sh-lg)] motion-safe:hover:-translate-y-1 sm:grid-cols-[minmax(0,11fr)_minmax(0,13fr)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--tint)] sm:aspect-auto sm:min-h-64 sm:rounded-r-[40%_50%]">
        <ProductPhoto product={product} sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw" className={ZOOM} />
      </div>
      <div className="flex flex-col justify-center gap-3 p-6">
        <NameLink product={product} />
        {product.summary ? <p className="line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{product.summary}</p> : null}
        <div className="flex items-end justify-between gap-3 pt-1">
          <ul className="flex flex-wrap gap-1.5 text-xs font-semibold text-[var(--deep)]">
            {[gradeOf(product), product.packSizes?.slice(0, 2).join(", ")].filter(Boolean).map((t) => (
              <li key={t} className="rounded-pill bg-[var(--tint)] px-2.5 py-1">
                {t}
              </li>
            ))}
          </ul>
          <Arrow />
        </div>
      </div>
    </article>
  );
}

/** Poster card: the photo fills the card and the name sits on a deep panel at the bottom. */
export function ProductPosterCard({ product }) {
  return (
    <article
      style={toneFor(product.category.name)}
      className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[2rem] bg-[#eceff4] p-3 transition-[box-shadow,transform] duration-500 ease-[var(--ease-standard)] hover:shadow-[0_28px_50px_-28px_color-mix(in_oklab,var(--deep)_80%,transparent)] motion-safe:hover:-translate-y-2"
    >
      <div className="absolute inset-x-0 -top-[7%] -z-10 aspect-square overflow-hidden">
        <ProductPhoto product={product} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className={ZOOM} />
      </div>
      <div className="flex items-center gap-4 rounded-[1.5rem] bg-[var(--deep)] p-5 text-white">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <NameLink product={product} className="text-white" />
          <p className="line-clamp-2 text-sm leading-relaxed text-white/85">{gradeOf(product) || product.summary}</p>
        </div>
        <Arrow className="bg-white text-[var(--deep)]" />
      </div>
    </article>
  );
}
