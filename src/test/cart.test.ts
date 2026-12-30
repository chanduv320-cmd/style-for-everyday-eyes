import { describe, expect, it } from "vitest";

import { addToCart, cartCount, cartTotal, formatPrice, setQty, type CartLine } from "@/lib/cart";

const aviator = { id: "aviator", name: "Aviator", price: 699, img: "a.jpg" };
const watch = { id: "watch", name: "Watch", price: 1299, img: "w.jpg" };

describe("cart", () => {
  it("adding the same product again raises its quantity instead of adding a second line", () => {
    const lines = addToCart(addToCart([], aviator), aviator);
    expect(lines).toHaveLength(1);
    expect(lines[0]?.qty).toBe(2);
  });

  it("totals price times quantity across all lines", () => {
    const lines = addToCart(addToCart(addToCart([], aviator), aviator), watch);
    expect(cartCount(lines)).toBe(3);
    expect(cartTotal(lines)).toBe(699 * 2 + 1299);
    expect(formatPrice(cartTotal(lines))).toBe("₹2,697");
  });

  it("removes a line when its quantity drops to zero", () => {
    const lines: CartLine[] = [{ ...aviator, qty: 1 }, { ...watch, qty: 2 }];
    expect(setQty(lines, "aviator", 0)).toEqual([{ ...watch, qty: 2 }]);
    expect(cartTotal(setQty(lines, "watch", 1))).toBe(699 + 1299);
  });
});
