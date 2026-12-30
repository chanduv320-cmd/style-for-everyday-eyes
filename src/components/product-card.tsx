import { ShoppingBag } from "lucide-react";

import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/cart";
import { findCategory, type Product } from "@/lib/products";

export function ProductCard({ product: p }: { product: Product }) {
  const { add } = useCart();

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <img src={p.img} alt={p.name} width={1152} height={1440} loading="lazy" className="aspect-[4/5] w-full object-cover" />
      <div className="flex flex-1 flex-col p-3 md:p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">{findCategory(p.category)?.name}</p>
        <h3 className="mt-1 text-sm leading-snug text-foreground md:text-base">{p.name}</h3>
        <p className="mb-3 mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-primary">{formatPrice(p.price)}</span>
          <span className="text-xs text-muted-foreground line-through">{formatPrice(p.old)}</span>
        </p>
        <button
          type="button"
          onClick={() => add({ id: p.id, name: p.name, price: p.price, img: p.img })}
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          aria-label={`Add ${p.name} to cart`}
        >
          <ShoppingBag className="size-4" aria-hidden="true" />
          Add to Cart
        </button>
      </div>
    </article>
  );
}
