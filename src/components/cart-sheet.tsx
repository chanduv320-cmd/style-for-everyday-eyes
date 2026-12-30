import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag } from "lucide-react";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/cart";

export function CartSheet() {
  const { lines, count, total, open, setOpen, changeQty } = useCart();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-5 text-left">
          <SheetTitle className="font-display text-2xl font-normal text-primary">Your Cart</SheetTitle>
          <SheetDescription>
            {count === 0 ? "Your cart is empty." : `${count} ${count === 1 ? "item" : "items"} in your cart`}
          </SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
            <ShoppingBag className="size-10 text-sand" aria-hidden="true" />
            <p className="text-muted-foreground">Add something you like and it will show up here.</p>
            <Link
              to="/products"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {lines.map((l) => (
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
                          onClick={() => changeQty(l.id, l.qty - 1)}
                        >
                          <Minus className="size-4" aria-hidden="true" />
                        </button>
                        <span className="min-w-6 text-center text-sm font-semibold">{l.qty}</span>
                        <button
                          type="button"
                          className="inline-flex size-9 items-center justify-center text-primary"
                          aria-label={`Increase quantity of ${l.name}`}
                          onClick={() => changeQty(l.id, l.qty + 1)}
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
                      onClick={() => changeQty(l.id, 0)}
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
                  {formatPrice(total)}
                </span>
              </p>
              <Link
                to="/checkout"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-soft transition-opacity hover:opacity-90"
              >
                Proceed to Buy
              </Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
