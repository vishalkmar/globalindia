import { ArrowRight, CalendarDays, FileCheck2, Globe, Handshake, MapPin, Package, ReceiptText, Truck, Users, Warehouse } from "lucide-react";
import Image from "next/image";

import { Breadcrumb } from "@/components/site/Breadcrumb";
import { ProductPhoto } from "@/components/site/ProductCard";
import { Container } from "@/components/ui/Layout";
import { MediaImage } from "@/components/ui/MediaImage";
import Link from "@/components/ui/SmartLink";
import { getCatalogue } from "@/lib/catalogue/data";
import { toneFor } from "@/lib/catalogue/tones";
import { STOCK } from "@/lib/stockImages";

/** About page hero: who we are, in words and four facts. No buttons or downloads, by the owner's wish. */
export function AboutHero({ data, ctx, image }) {
  const b = ctx.business;
  const facts = [
    [CalendarDays, "Since", b.established],
    [Users, "Team", b.teamSize ? `${b.teamSize} people` : ""],
    [MapPin, "Warehouse", [b.address?.line2, b.address?.city].filter(Boolean).join(", ")],
    [Globe, "We supply", "All India"],
  ].filter(([, , v]) => v);
  return (
    <section className="relative isolate overflow-hidden bg-band text-band-ink" aria-labelledby="page-title">
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_0%_100%,color-mix(in_oklab,var(--c-accent)_24%,transparent),transparent_65%)]"
      />
      <div className="container-site hero-in grid items-center gap-12 pt-8 pb-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16 lg:pt-12 lg:pb-16">
        <div className="flex flex-col items-start gap-6">
          <Breadcrumb items={[{ label: ctx.page.title }]} onBand />
          <h1
            id="page-title"
            className="max-w-[16ch] text-[clamp(2.5rem,1.6rem+3.2vw,4.5rem)] leading-[1.04] font-extrabold tracking-[-0.035em] text-balance text-band-ink"
          >
            {data.title}
          </h1>
          {data.intro ? <p className="max-w-xl text-lead text-band-ink/80">{data.intro}</p> : null}
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[50%_50%_2.5rem_2.5rem/60%_60%_2.5rem_2.5rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
            {image ? (
              <MediaImage asset={image} aspect="4:3" priority sizes="(min-width: 1024px) 540px, 448px" className="h-full w-full" />
            ) : (
              <Image
                src={STOCK.heroWarehouse.src}
                alt={STOCK.heroWarehouse.alt}
                fill
                priority
                sizes="(min-width: 1024px) 540px, 448px"
                className="object-cover"
              />
            )}
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-band-ink/20 pt-8 lg:col-span-2 lg:grid-cols-4">
          {facts.map(([Icon, k, v]) => (
            <div key={k} className="flex items-center gap-4">
              <Icon aria-hidden="true" className="hidden size-7 shrink-0 text-accent sm:block" strokeWidth={1.5} />
              <div className="flex flex-col">
                <dt className="text-sm text-band-ink/70">{k}</dt>
                <dd className="text-lg leading-snug font-bold">{v}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const WHY_ICONS = [Package, Handshake, Warehouse, ReceiptText, FileCheck2, Truck];

/** "Why buy wholesale from us" on the About page: title beside a photo, reasons in an open grid. */
export function WhyWholesale({ data }) {
  return (
    <section className="bg-bg pt-16 pb-14 md:pt-24 md:pb-20" aria-labelledby="why-title">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <h2 id="why-title" className="text-h2">
            {data.title}
          </h2>
          {data.intro ? <p className="text-lead">{data.intro}</p> : null}
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[2rem] lg:block">
            <Image src={STOCK.ibcStore.src} alt={STOCK.ibcStore.alt} fill sizes="400px" className="object-cover" />
          </div>
        </div>
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {data.items.map((item, i) => {
            const Icon = WHY_ICONS[i % WHY_ICONS.length];
            return (
              <li key={item.title} data-reveal className="flex flex-col gap-3 border-t border-hairline py-7">
                <Icon aria-hidden="true" className="size-8 text-accent" strokeWidth={1.5} />
                <h3 className="text-h3">{item.title}</h3>
                {item.text ? <p className="leading-relaxed text-muted">{item.text}</p> : null}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/** "What we deal in" on the About page: one panel per category listing every product. */
export async function DealList({ data }) {
  const categories = (await getCatalogue()).filter((c) => c.products.length);
  return (
    <section className="bg-surface py-14 md:py-20" aria-labelledby="deal-title">
      <Container className="flex flex-col gap-10">
        <div data-reveal className="flex max-w-3xl flex-col gap-3">
          <h2 id="deal-title" className="text-h2">
            {data.title}
          </h2>
          {data.intro ? <p className="text-lead">{data.intro}</p> : null}
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-3">
          {categories.map((c) => (
            <div key={c.id} data-reveal style={toneFor(c.name)} className="flex flex-col gap-2 rounded-[2rem] bg-[var(--tint)] p-4">
              <h3 className="px-2 pt-2 text-[1.375rem] leading-tight font-bold tracking-tight text-[var(--deep)]">
                <Link href={`/products/${c.slug}`} className="hover:underline hover:underline-offset-4">
                  {c.name}
                </Link>
              </h3>
              <ul className="flex flex-col">
                {c.products.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/products/${c.slug}/${p.slug}`}
                      className="group flex items-center gap-4 rounded-2xl p-2 transition-colors duration-300 hover:bg-white"
                    >
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-white">
                        <ProductPhoto product={{ ...p, category: c }} sizes="64px" />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="font-bold text-ink">{p.name}</span>
                        <span className="text-sm text-ink/70">{p.packSizes.slice(0, 2).join(", ") || "Packs on request"}</span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-[var(--deep)] transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
