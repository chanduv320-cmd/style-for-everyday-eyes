// Cart rules: pure helpers so the page only holds the list of lines.
export type CartLine = { id: string; name: string; price: number; img: string; qty: number };
export type CartProduct = Omit<CartLine, "qty">;

export function addToCart(lines: CartLine[], product: CartProduct): CartLine[] {
  const found = lines.some((l) => l.id === product.id);
  if (found) return lines.map((l) => (l.id === product.id ? { ...l, qty: l.qty + 1 } : l));
  return [...lines, { ...product, qty: 1 }];
}

// A quantity of zero or less removes the line.
export function setQty(lines: CartLine[], id: string, qty: number): CartLine[] {
  if (qty <= 0) return lines.filter((l) => l.id !== id);
  return lines.map((l) => (l.id === id ? { ...l, qty } : l));
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((n, l) => n + l.qty, 0);
}

export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((n, l) => n + l.price * l.qty, 0);
}

export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
