import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  Gem,
  HeartHandshake,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Tag,
  Wallet,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import capsImg from "@/assets/cat-caps.jpg";
import brandedImg from "@/assets/cat-branded-watches.jpg";
import eyeglassesImg from "@/assets/cat-eyeglasses.jpg";
import kidsImg from "@/assets/cat-kids-eyeglasses.jpg";
import ladiesImg from "@/assets/cat-ladies-watches.jpg";
import mensImg from "@/assets/cat-mens-watches.jpg";
import sunglassesImg from "@/assets/cat-sunglasses.jpg";
import aviatorImg from "@/assets/feat-aviator.jpg";
import leatherWatchImg from "@/assets/feat-leather-watch.jpg";
import roundGlassesImg from "@/assets/feat-round-glasses.jpg";
import steelWatchImg from "@/assets/feat-steel-watch.jpg";
import heroImg from "@/assets/hero.jpg";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { addToCart, cartCount, cartTotal, formatPrice, setQty, type CartLine } from "@/lib/cart";
import { shop } from "@/lib/shop";

const title = "Sri Vision Opticals & Watches | Premium Style at Affordable Prices";
const description =
  "Eyeglasses, sunglasses, branded watches and caps for the whole family at prices that suit every budget. Visit our showroom or message us on WhatsApp.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const navLinks = [
  { href: "#categories", label: "Categories" },
  { href: "#collections", label: "Collections" },
  { href: "#offers", label: "Offers" },
  { href: "#why-us", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

const categories = [
  { name: "Eyeglasses", note: "Daily wear & power frames", img: eyeglassesImg },
  { name: "Sunglasses", note: "UV protected styles", img: sunglassesImg },
  { name: "Branded Watches", note: "Trusted names, fair prices", img: brandedImg },
  { name: "Ladies Watches", note: "Elegant & lightweight", img: ladiesImg },
  { name: "Men's Watches", note: "Classic & sporty", img: mensImg },
  { name: "Kids Eyeglasses", note: "Flexible & safe frames", img: kidsImg },
  { name: "Caps", note: "Smart everyday caps", img: capsImg },
];

const featured = [
  { id: "aviator", name: "Golden Aviator Sunglasses", type: "Sunglasses", price: 699, old: 999, img: aviatorImg },
  { id: "leather-watch", name: "Classic Leather Strap Watch", type: "Men's Watch", price: 1299, old: 1799, img: leatherWatchImg },
  { id: "round-glasses", name: "Round Tortoise Eyeglasses", type: "Eyeglasses", price: 899, old: 1199, img: roundGlassesImg },
  { id: "steel-watch", name: "Steel Chronograph Watch", type: "Branded Watch", price: 2499, old: 3299, img: steelWatchImg },
];

const priceRanges = [
  { label: "Eyeglasses", from: "₹499" },
  { label: "Sunglasses", from: "₹399" },
  { label: "Watches", from: "₹799" },
  { label: "Caps", from: "₹149" },
];

const offers = [
  { title: "Flat 20% Off", text: "On your second pair of eyeglasses or sunglasses." },
  { title: "Family Combo", text: "Buy any watch and get a cap free for the little one." },
  { title: "Free Eye Check-up", text: "With every pair of power glasses you buy from us." },
];

const reasons = [
  { icon: BadgeCheck, title: "Trusted Brands", text: "Genuine products from names you already know." },
  { icon: Gem, title: "Quality Products", text: "Every piece is checked before it reaches you." },
  { icon: Wallet, title: "Affordable Prices", text: "Good style for every family budget." },
  { icon: HeartHandshake, title: "Friendly Service", text: "Patient help to find what suits you best." },
];

function SectionHeading({ eyebrow, title: heading, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
      <h2 className="mt-2 text-3xl text-foreground md:text-4xl">{heading}</h2>
      {text ? <p className="mt-3 text-muted-foreground">{text}</p> : null}
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const count = cartCount(cart);

  const buy = () => {
    toast.success("Bought! Thank you for your order.", {
      description: `${count} ${count === 1 ? "item" : "items"} · ${formatPrice(cartTotal(cart))}`,
    });
    setCart([]);
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <a href="#home" className="min-w-0 leading-tight">
            <span className="block truncate font-display text-xl text-primary">{shop.name}</span>
            <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {shop.suffix}
            </span>
          </a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
                {l.label}
              </a>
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
              onClick={() => setCartOpen(true)}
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
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-border/60 py-3 text-base font-medium text-foreground last:border-0"
              >
                {l.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main>
        {/* Home */}
        <section id="home" className="bg-secondary">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:gap-12 md:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                <Tag className="size-3.5" aria-hidden="true" />
                Opticals · Watches · Caps
              </p>
              <h1 className="mt-4 text-4xl leading-tight text-primary md:text-6xl">{shop.tagline}</h1>
              <p className="mt-4 max-w-md text-base text-muted-foreground md:text-lg">
                Branded watches, stylish sunglasses, clear eyeglasses and smart caps for the whole family, all under one
                roof.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#categories"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-opacity hover:opacity-90"
                >
                  Shop by Category
                </a>
                <a
                  href="#offers"
                  className="inline-flex items-center justify-center rounded-full border border-primary/30 bg-background px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-accent"
                >
                  View Offers
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-border shadow-soft">
              <img
                src={heroImg}
                alt="Branded watches and premium sunglasses arranged on a beige table"
                width={1472}
                height={1104}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <SectionHeading eyebrow="Shop by Category" title="Something for Everyone" text="Pick a category and visit us to try them on." />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {categories.map((c) => (
              <article
                key={c.name}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-soft"
              >
                <img
                  src={c.img}
                  alt={c.name}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="p-3 md:p-4">
                  <h3 className="text-base text-foreground md:text-lg">{c.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground md:text-sm">{c.note}</p>
                </div>
              </article>
            ))}
            <a
              href="#contact"
              className="flex flex-col justify-between rounded-2xl bg-primary p-4 text-primary-foreground transition-opacity hover:opacity-95 md:p-6"
            >
              <MapPin className="size-7 text-sand" aria-hidden="true" />
              <div>
                <h3 className="text-lg md:text-2xl">See them all in store</h3>
                <p className="mt-1 text-xs text-primary-foreground/75 md:text-sm">Tap for directions and contact</p>
              </div>
            </a>
          </div>
        </section>

        {/* Featured */}
        <section id="collections" className="bg-muted">
          <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
            <SectionHeading eyebrow="Featured Collections" title="Customer Favourites" text="Popular picks that look good and cost less." />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {featured.map((p) => (
                <article key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
                  <img
                    src={p.img}
                    alt={p.name}
                    width={1152}
                    height={1440}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-3 md:p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">{p.type}</p>
                    <h3 className="mt-1 text-sm leading-snug text-foreground md:text-base">{p.name}</h3>
                    <p className="mb-3 mt-2 flex items-baseline gap-2">
                      <span className="text-lg font-bold text-primary">{formatPrice(p.price)}</span>
                      <span className="text-xs text-muted-foreground line-through">{formatPrice(p.old)}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCart((c) => addToCart(c, { id: p.id, name: p.name, price: p.price, img: p.img }));
                        toast(`${p.name} added to cart`);
                      }}
                      className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                      aria-label={`Add ${p.name} to cart`}
                    >
                      <ShoppingBag className="size-4" aria-hidden="true" />
                      Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Prices and offers */}
        <section id="offers" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <SectionHeading eyebrow="Affordable Price Range" title="Prices That Suit Every Budget" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {priceRanges.map((r) => (
              <div key={r.label} className="rounded-2xl border border-border bg-secondary p-4 text-center md:p-6">
                <p className="text-sm font-medium text-muted-foreground">{r.label}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">starting from</p>
                <p className="mt-1 font-display text-3xl text-primary md:text-4xl">{r.from}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl bg-primary p-6 text-primary-foreground md:mt-12 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand">Special Offers</p>
            <h2 className="mt-2 text-3xl md:text-4xl">This Month's Savings</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {offers.map((o) => (
                <div key={o.title} className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5">
                  <h3 className="text-xl text-sand">{o.title}</h3>
                  <p className="mt-1.5 text-sm text-primary-foreground/80">{o.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why us */}
        <section id="why-us" className="bg-secondary">
          <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
            <SectionHeading eyebrow="Why Choose Us" title="A Shop Your Family Can Trust" />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {reasons.map((r) => (
                <div key={r.title} className="rounded-2xl border border-border bg-card p-4 md:p-6">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent text-primary">
                    <r.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 text-lg text-foreground">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <SectionHeading eyebrow="Contact Us" title="Visit or Message Us Today" text={`${shop.address} · ${shop.hours}`} />
          <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-3">
            <a
              href={shop.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={shop.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Phone className="size-5" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={shop.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/30 bg-background px-6 py-4 text-base font-semibold text-primary transition-colors hover:bg-accent"
            >
              <MapPin className="size-5" aria-hidden="true" />
              Store Location
            </a>
          </div>
          <p className="mt-5 text-center text-sm text-muted-foreground">Phone: {shop.phoneDisplay}</p>
        </section>
      </main>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
          <SheetHeader className="border-b border-border p-5 text-left">
            <SheetTitle className="font-display text-2xl font-normal text-primary">Your Cart</SheetTitle>
            <SheetDescription>
              {count === 0 ? "Your cart is empty." : `${count} ${count === 1 ? "item" : "items"} in your cart`}
            </SheetDescription>
          </SheetHeader>

          {cart.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
              <ShoppingBag className="size-10 text-sand" aria-hidden="true" />
              <p className="text-muted-foreground">Add something you like and it will show up here.</p>
              <a
                href="#collections"
                onClick={() => setCartOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Browse Products
              </a>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
                {cart.map((l) => (
                  <li key={l.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 py-4">
                    <img src={l.img} alt="" width={64} height={80} className="h-20 w-16 shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug text-foreground">{l.name}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{formatPrice(l.price)} each</p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-border">
                          <button
                            type="button"
                            className="inline-flex size-9 items-center justify-center text-primary"
                            aria-label={`Decrease quantity of ${l.name}`}
                            onClick={() => setCart((c) => setQty(c, l.id, l.qty - 1))}
                          >
                            <Minus className="size-4" aria-hidden="true" />
                          </button>
                          <span className="min-w-6 text-center text-sm font-semibold" aria-label={`Quantity of ${l.name}`}>
                            {l.qty}
                          </span>
                          <button
                            type="button"
                            className="inline-flex size-9 items-center justify-center text-primary"
                            aria-label={`Increase quantity of ${l.name}`}
                            onClick={() => setCart((c) => setQty(c, l.id, l.qty + 1))}
                          >
                            <Plus className="size-4" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-bold text-primary">{formatPrice(l.price * l.qty)}</span>
                      </div>
                      <button
                        type="button"
                        className="mt-1 text-xs font-medium text-muted-foreground underline underline-offset-2 hover:text-primary"
                        aria-label={`Remove ${l.name}`}
                        onClick={() => setCart((c) => setQty(c, l.id, 0))}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border bg-secondary p-5">
                <p className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Total</span>
                  <span className="font-display text-3xl text-primary" data-testid="cart-total">
                    {formatPrice(cartTotal(cart))}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={buy}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-soft transition-opacity hover:opacity-90"
                >
                  Proceed to Buy
                </button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <footer className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-muted-foreground">
          <p className="font-display text-lg text-primary">
            {shop.name} {shop.suffix}
          </p>
          <p className="mt-1">{shop.tagline}</p>
        </div>
      </footer>
    </div>
  );
}
