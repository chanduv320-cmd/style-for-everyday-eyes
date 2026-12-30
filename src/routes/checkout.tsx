import { createFileRoute, Link } from "@tanstack/react-router";
import { Banknote, CheckCircle2, CreditCard, Lock, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/cart";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Payment | Sri Vision Opticals & Watches" },
      { name: "description", content: "Review your order and complete your payment." },
      { property: "og:title", content: "Payment | Sri Vision Opticals & Watches" },
      { property: "og:description", content: "Review your order and complete your payment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const methods = [
  { id: "upi", label: "UPI", note: "Google Pay, PhonePe, Paytm", icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", note: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "cod", label: "Cash on Delivery", note: "Pay when you receive it", icon: Banknote },
];

type Receipt = { orderNo: string; amount: number; items: number; method: string };

function CheckoutPage() {
  const { lines, count, total, clear } = useCart();
  const [method, setMethod] = useState("upi");
  const [processing, setProcessing] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  // Pretend payment: no gateway, a short wait and then it is treated as paid.
  useEffect(() => {
    if (!processing) return;
    const timer = setTimeout(() => {
      const chosen = methods.find((m) => m.id === method);
      setReceipt({
        orderNo: `SV${Date.now().toString().slice(-6)}`,
        amount: total,
        items: count,
        method: chosen ? chosen.label : "",
      });
      clear();
      setProcessing(false);
      toast.success("Payment completed. Thank you for your order!");
    }, 1200);
    return () => clearTimeout(timer);
  }, [processing, method, total, count, clear]);

  if (receipt) {
    return (
      <main className="mx-auto max-w-lg px-4 py-12 text-center md:py-20">
        <CheckCircle2 className="mx-auto size-16 text-whatsapp" aria-hidden="true" />
        <h1 className="mt-4 text-3xl text-primary md:text-4xl">Payment Successful</h1>
        <p className="mt-2 text-muted-foreground">Thank you! Your order has been placed.</p>
        <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card text-left text-sm">
          {[
            ["Order number", receipt.orderNo],
            ["Items", String(receipt.items)],
            ["Paid by", receipt.method],
            ["Amount paid", formatPrice(receipt.amount)],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-3 px-5 py-3">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="font-semibold text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-opacity hover:opacity-90"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  if (lines.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center md:py-24">
        <h1 className="text-3xl text-primary md:text-4xl">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">Add a product first, then come back to pay.</p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-opacity hover:opacity-90"
        >
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-background">
      <section className="bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Checkout</p>
          <h1 className="mt-2 text-3xl text-primary md:text-5xl">Payment</h1>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:grid-cols-2 md:gap-10 md:py-10">
        <section aria-labelledby="summary-heading" className="rounded-2xl border border-border bg-card p-5">
          <h2 id="summary-heading" className="text-xl text-foreground">
            Order Summary
          </h2>
          <ul className="mt-3 divide-y divide-border">
            {lines.map((l) => (
              <li key={l.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3">
                <img src={l.img} alt="" width={48} height={60} className="h-15 w-12 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{l.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {l.qty} × {formatPrice(l.price)}
                  </p>
                </div>
                <span className="text-sm font-bold text-primary">{formatPrice(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-baseline justify-between border-t border-border pt-4">
            <span className="text-sm font-medium text-muted-foreground">Total to pay</span>
            <span className="font-display text-3xl text-primary" data-testid="checkout-total">
              {formatPrice(total)}
            </span>
          </p>
        </section>

        <section aria-labelledby="method-heading">
          <h2 id="method-heading" className="text-xl text-foreground">
            Choose Payment Method
          </h2>
          <div role="radiogroup" aria-labelledby="method-heading" className="mt-3 grid gap-3">
            {methods.map((m) => (
              <label
                key={m.id}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-colors ${
                  method === m.id ? "border-primary bg-accent" : "border-border bg-card hover:bg-muted"
                }`}
              >
                <input
                  type="radio"
                  name="payment-method"
                  value={m.id}
                  checked={method === m.id}
                  onChange={() => setMethod(m.id)}
                  className="size-4 accent-primary"
                />
                <m.icon className="size-6 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground">{m.label}</span>
                  <span className="block text-xs text-muted-foreground">{m.note}</span>
                </span>
              </label>
            ))}
          </div>
          <button
            type="button"
            disabled={processing}
            onClick={() => setProcessing(true)}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-soft transition-opacity hover:opacity-90 disabled:opacity-70"
          >
            <Lock className="size-4" aria-hidden="true" />
            {processing ? "Processing payment…" : `Pay ${formatPrice(total)}`}
          </button>
          <p className="mt-3 text-center text-xs text-muted-foreground">Demo checkout: no real money is taken.</p>
        </section>
      </div>
    </main>
  );
}
