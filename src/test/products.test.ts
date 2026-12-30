import { describe, expect, it } from "vitest";

import { categories, products, productsIn } from "@/lib/products";

describe("catalogue", () => {
  it("shows every product when no category is chosen", () => {
    expect(productsIn(undefined)).toHaveLength(products.length);
    expect(productsIn("not-a-category")).toHaveLength(products.length);
  });

  it("a category shows all of its products and nothing else", () => {
    for (const c of categories) {
      const shown = productsIn(c.slug);
      expect(shown.length).toBeGreaterThan(0);
      expect(shown).toEqual(products.filter((p) => p.category === c.slug));
    }
    expect(productsIn("caps").map((p) => p.id)).toEqual(["navy-cap", "beige-cap", "black-cap"]);
  });
});
