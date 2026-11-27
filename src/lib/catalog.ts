import rawProducts from "@/data/products.json";
import { Product } from "@/types/product";

const ALL_PRODUCTS: Product[] = rawProducts as Product[];

export function getAllProducts(): Product[] {
  return ALL_PRODUCTS;
}

export function getProductsByCategory(category: "cakes" | "flowers" | "combos"): Product[] {
  return ALL_PRODUCTS.filter((p) => p.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

const BESTSELLER_SLUGS = [
  "exotic-fresh-fruit-cake",
  "fresh-fruit-pineapple-cake",
  "pink-forest-strawberry-choco-cake-special",
  "choco-chips-cake",
  "luxury-chocolate-velvet-cake",
  "less-creamy-choco-truffle-cake",
  "exotic-blackforest-cake",
  "2-step-overloaded-chocolate-tier-cake",
];

export function getBestsellingCakes(): Product[] {
  const picked: Product[] = [];
  for (const slug of BESTSELLER_SLUGS) {
    const found = ALL_PRODUCTS.find((p) => p.slug === slug);
    if (found) picked.push(found);
  }
  // Ensure 8 items even if any slug differs
  if (picked.length < 8) {
    for (const p of ALL_PRODUCTS) {
      if (p.category === "cakes" && !picked.some((x) => x.id === p.id)) {
        picked.push(p);
        if (picked.length === 8) break;
      }
    }
  }
  return picked;
}

export function getCakeSubcategories(): string[] {
  const subs = new Set<string>();
  ALL_PRODUCTS.filter((p) => p.category === "cakes").forEach((p) => {
    if (p.subcategory) subs.add(p.subcategory);
  });
  return Array.from(subs);
}

export function getCakeFlavours(): string[] {
  const flavours = new Set<string>();
  ALL_PRODUCTS.filter((p) => p.category === "cakes").forEach((p) => {
    if (p.flavour) flavours.add(p.flavour);
  });
  return Array.from(flavours);
}

export function searchCatalog(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return ALL_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.flavour.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
}
