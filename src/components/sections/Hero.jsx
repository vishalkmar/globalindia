import { ProductSlides } from "@/components/site/ProductSlides";
import { getCatalogue } from "@/lib/catalogue/data";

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
        <ProductSlides products={products} label="Our products" />
      ) : null}
    </section>
  );
}
