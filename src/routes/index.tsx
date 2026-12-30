import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Gem, HeartHandshake, MapPin, MessageCircle, Phone, ShoppingBag, Tag, Wallet } from "lucide-react";

import heroImg from "@/assets/hero.jpg";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/products";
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

const featured = products.filter((p) => p.featured);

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
  return (
    <div className="bg-background">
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
          <SectionHeading eyebrow="Shop by Category" title="Something for Everyone" text="Tap a category to see all its products." />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/products"
                search={{ category: c.slug }}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-soft"
              >
                <img
                  src={c.img}
                  alt=""
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="p-3 md:p-4">
                  <h3 className="text-base text-foreground md:text-lg">{c.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground md:text-sm">{c.note}</p>
                </div>
              </Link>
            ))}
            <Link
              to="/products"
              className="flex flex-col justify-between rounded-2xl bg-primary p-4 text-primary-foreground transition-opacity hover:opacity-95 md:p-6"
            >
              <ShoppingBag className="size-7 text-sand" aria-hidden="true" />
              <div>
                <h3 className="text-lg md:text-2xl">View All Products</h3>
                <p className="mt-1 text-xs text-primary-foreground/75 md:text-sm">See everything in one place</p>
              </div>
            </Link>
          </div>
        </section>

        {/* Featured */}
        <section id="collections" className="bg-muted">
          <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
            <SectionHeading eyebrow="Featured Collections" title="Customer Favourites" text="Popular picks that look good and cost less." />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-opacity hover:opacity-90"
              >
                View All Products
              </Link>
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
    </div>
  );
}
