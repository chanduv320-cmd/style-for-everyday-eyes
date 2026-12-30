import { Link } from "@tanstack/react-router";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

import { useCart } from "@/lib/cart-context";
import { shop } from "@/lib/shop";

const sections = [
  { hash: "categories", label: "Categories" },
  { hash: "offers", label: "Offers" },
  { hash: "why-us", label: "Why Us" },
  { hash: "contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, setOpen } = useCart();
  const desktop = "text-sm font-medium text-foreground/80 transition-colors hover:text-primary";
  const mobile = "block border-b border-border/60 py-3 text-base font-medium text-foreground last:border-0";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link to="/" className="min-w-0 leading-tight">
          <span className="block truncate font-display text-xl text-primary">{shop.name}</span>
          <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {shop.suffix}
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          <Link to="/products" className={desktop}>
            All Products
          </Link>
          {sections.map((s) => (
            <Link key={s.hash} to="/" hash={s.hash} className={desktop}>
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={shop.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call Now
          </a>
          <button
            type="button"
            className="relative inline-flex size-10 items-center justify-center rounded-full border border-border text-primary transition-colors hover:bg-accent"
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
            onClick={() => setOpen(true)}
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-bold leading-5 text-primary-foreground">
                {count}
              </span>
            ) : null}
          </button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-primary md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav className="border-t border-border bg-background px-4 py-2 md:hidden" aria-label="Mobile">
          <Link to="/products" onClick={() => setMenuOpen(false)} className={mobile}>
            All Products
          </Link>
          {sections.map((s) => (
            <Link key={s.hash} to="/" hash={s.hash} onClick={() => setMenuOpen(false)} className={mobile}>
              {s.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-muted-foreground">
        <p className="font-display text-lg text-primary">
          {shop.name} {shop.suffix}
        </p>
        <p className="mt-1">{shop.tagline}</p>
      </div>
    </footer>
  );
}
