import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/product-card";
import { categories, findCategory, productsIn } from "@/lib/products";

const title = "All Products | Sri Vision Opticals & Watches";
const description =
  "Browse every eyeglass, sunglass, watch and cap we stock, or pick a category to see only what you need. Affordable prices for the whole family.";

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const category = search["category"];
    return typeof category === "string" && category ? { category } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { category } = Route.useSearch();
  const current = findCategory(category);
  const shown = productsIn(category);
  const chip = "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors";
  const on = "border-primary bg-primary text-primary-foreground";
  const off = "border-border bg-background text-primary hover:bg-accent";

  return (
    <main className="bg-background">
      <section className="bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{current ? "Shop by Category" : "Our Collection"}</p>
          <h1 className="mt-2 text-3xl text-primary md:text-5xl">{current ? current.name : "All Products"}</h1>
          <p className="mt-2 text-muted-foreground">
            {current ? current.note : "Everything in our showroom, in one place."} · {shown.length} products
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6 md:py-10">
        <nav aria-label="Categories" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-3 md:mx-0 md:flex-wrap md:px-0">
          <Link to="/products" className={`${chip} ${current ? off : on}`} aria-current={current ? undefined : "page"}>
            All Products
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/products"
              search={{ category: c.slug }}
              className={`${chip} ${current?.slug === c.slug ? on : off}`}
              aria-current={current?.slug === c.slug ? "page" : undefined}
            >
              {c.name}
            </Link>
          ))}
        </nav>

        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
