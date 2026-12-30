// The whole catalogue: categories and products live only here.
import brandedImg from "@/assets/cat-branded-watches.jpg";
import capsImg from "@/assets/cat-caps.jpg";
import eyeglassesImg from "@/assets/cat-eyeglasses.jpg";
import kidsImg from "@/assets/cat-kids-eyeglasses.jpg";
import ladiesImg from "@/assets/cat-ladies-watches.jpg";
import mensImg from "@/assets/cat-mens-watches.jpg";
import sunglassesImg from "@/assets/cat-sunglasses.jpg";
import aviatorImg from "@/assets/feat-aviator.jpg";
import leatherWatchImg from "@/assets/feat-leather-watch.jpg";
import roundGlassesImg from "@/assets/feat-round-glasses.jpg";
import steelWatchImg from "@/assets/feat-steel-watch.jpg";
import beigeCapImg from "@/assets/p-beige-cap.jpg";
import blackCapImg from "@/assets/p-black-cap.jpg";
import blackLeatherWatchImg from "@/assets/p-black-leather-watch.jpg";
import blackRectImg from "@/assets/p-black-rect-glasses.jpg";
import blackWayfarerImg from "@/assets/p-black-wayfarer.jpg";
import blueSteelImg from "@/assets/p-blue-steel-watch.jpg";
import brownSquareImg from "@/assets/p-brown-square-sunglasses.jpg";
import goldMetalImg from "@/assets/p-gold-metal-glasses.jpg";
import goldSteelImg from "@/assets/p-gold-steel-watch.jpg";
import kidsBlueImg from "@/assets/p-kids-blue-glasses.jpg";
import kidsPinkImg from "@/assets/p-kids-pink-glasses.jpg";
import kidsRedImg from "@/assets/p-kids-red-glasses.jpg";
import meshLadiesImg from "@/assets/p-mesh-ladies-watch.jpg";
import navyCapImg from "@/assets/p-navy-cap.jpg";
import roseLadiesImg from "@/assets/p-rose-ladies-watch.jpg";
import sportWatchImg from "@/assets/p-sport-watch.jpg";
import whiteLadiesImg from "@/assets/p-white-ladies-watch.jpg";

export type Category = { slug: string; name: string; note: string; img: string };
export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  old: number;
  img: string;
  featured?: boolean;
};

export const categories: Category[] = [
  { slug: "eyeglasses", name: "Eyeglasses", note: "Daily wear & power frames", img: eyeglassesImg },
  { slug: "sunglasses", name: "Sunglasses", note: "UV protected styles", img: sunglassesImg },
  { slug: "branded-watches", name: "Branded Watches", note: "Trusted names, fair prices", img: brandedImg },
  { slug: "ladies-watches", name: "Ladies Watches", note: "Elegant & lightweight", img: ladiesImg },
  { slug: "mens-watches", name: "Men's Watches", note: "Classic & sporty", img: mensImg },
  { slug: "kids-eyeglasses", name: "Kids Eyeglasses", note: "Flexible & safe frames", img: kidsImg },
  { slug: "caps", name: "Caps", note: "Smart everyday caps", img: capsImg },
];

export const products: Product[] = [
  { id: "round-glasses", name: "Round Tortoise Eyeglasses", category: "eyeglasses", price: 899, old: 1199, img: roundGlassesImg, featured: true },
  { id: "black-rect-glasses", name: "Black Rectangle Eyeglasses", category: "eyeglasses", price: 499, old: 699, img: blackRectImg },
  { id: "gold-metal-glasses", name: "Slim Gold Metal Eyeglasses", category: "eyeglasses", price: 749, old: 999, img: goldMetalImg },

  { id: "aviator", name: "Golden Aviator Sunglasses", category: "sunglasses", price: 699, old: 999, img: aviatorImg, featured: true },
  { id: "black-wayfarer", name: "Classic Black Sunglasses", category: "sunglasses", price: 399, old: 599, img: blackWayfarerImg },
  { id: "brown-square-sunglasses", name: "Brown Square Sunglasses", category: "sunglasses", price: 599, old: 849, img: brownSquareImg },

  { id: "steel-watch", name: "Steel Chronograph Watch", category: "branded-watches", price: 2499, old: 3299, img: steelWatchImg, featured: true },
  { id: "gold-steel-watch", name: "Gold Tone Steel Watch", category: "branded-watches", price: 2999, old: 3899, img: goldSteelImg },
  { id: "blue-steel-watch", name: "Blue Dial Steel Watch", category: "branded-watches", price: 2799, old: 3599, img: blueSteelImg },

  { id: "rose-ladies-watch", name: "Rose Gold Bracelet Watch", category: "ladies-watches", price: 1199, old: 1599, img: roseLadiesImg },
  { id: "white-ladies-watch", name: "White Strap Petite Watch", category: "ladies-watches", price: 899, old: 1199, img: whiteLadiesImg },
  { id: "mesh-ladies-watch", name: "Silver Mesh Strap Watch", category: "ladies-watches", price: 1099, old: 1499, img: meshLadiesImg },

  { id: "leather-watch", name: "Classic Leather Strap Watch", category: "mens-watches", price: 1299, old: 1799, img: leatherWatchImg, featured: true },
  { id: "sport-watch", name: "Black Sport Digital Watch", category: "mens-watches", price: 799, old: 1099, img: sportWatchImg },
  { id: "black-leather-watch", name: "Black Leather Dress Watch", category: "mens-watches", price: 1399, old: 1899, img: blackLeatherWatchImg },

  { id: "kids-blue-glasses", name: "Kids Blue Flexi Frame", category: "kids-eyeglasses", price: 499, old: 649, img: kidsBlueImg },
  { id: "kids-pink-glasses", name: "Kids Pink Round Frame", category: "kids-eyeglasses", price: 499, old: 649, img: kidsPinkImg },
  { id: "kids-red-glasses", name: "Kids Red Flexi Frame", category: "kids-eyeglasses", price: 549, old: 699, img: kidsRedImg },

  { id: "navy-cap", name: "Navy Everyday Cap", category: "caps", price: 149, old: 199, img: navyCapImg },
  { id: "beige-cap", name: "Beige Cotton Cap", category: "caps", price: 179, old: 249, img: beigeCapImg },
  { id: "black-cap", name: "Classic Black Cap", category: "caps", price: 199, old: 279, img: blackCapImg },
];

export function findCategory(slug: string | undefined): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

// A known category shows only its products; no category (or an unknown one) shows everything.
export function productsIn(slug: string | undefined): Product[] {
  return findCategory(slug) ? products.filter((p) => p.category === slug) : products;
}
