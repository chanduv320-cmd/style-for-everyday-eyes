import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { addToCart, cartCount, cartTotal, setQty, type CartLine, type CartProduct } from "@/lib/cart";

type CartValue = {
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (product: CartProduct) => void;
  changeQty: (id: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const count = cartCount(lines);
  const total = cartTotal(lines);
  const clear = useCallback(() => setLines([]), []);

  const value: CartValue = {
    lines,
    count,
    total,
    open,
    setOpen,
    add: (product) => {
      setLines((l) => addToCart(l, product));
      toast(`${product.name} added to cart`);
    },
    changeQty: (id, qty) => setLines((l) => setQty(l, id, qty)),
    clear,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
