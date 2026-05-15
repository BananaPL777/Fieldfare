export interface Product {
  id: string;
  name: string;
  type: "single" | "bundle";
  size: "6h" | "12h" | "day" | "3day" | "7day" | "30day";
  variation: "standard" | "high-protein" | "keto" | "coeliac";
  priceEur: number;
  kcal: number;
  description: string;
  allergens: string;
  weight: string;
  shelfLife: string;
  imageUrl: string | null;
  bundleOptions: string[] | null;
}

const VARIATIONS = [
  {
    key: "standard" as const,
    label: "Standard",
    tag: "Balanced macros",
    allergenNote: "Contains gluten (wheat). May contain traces of nuts, milk, eggs, and soy.",
    kcalMultiplier: 1,
    priceMultipliers: { "6h": 1, "12h": 1, "day": 1, "3day": 1, "7day": 1, "30day": 1 },
  },
  {
    key: "high-protein" as const,
    label: "High Protein",
    tag: "40%+ protein",
    allergenNote: "Contains gluten (wheat). Contains milk and soy. May contain traces of nuts and eggs.",
    kcalMultiplier: 1.05,
    priceMultipliers: { "6h": 1, "12h": 1, "day": 1, "3day": 1, "7day": 1, "30day": 1 },
  },
  {
    key: "keto" as const,
    label: "Keto",
    tag: "<20g net carbs/day",
    allergenNote: "Contains gluten (wheat). Contains tree nuts. May contain traces of milk, eggs, and soy.",
    kcalMultiplier: 1.1,
    priceMultipliers: { "6h": 1, "12h": 1, "day": 1, "3day": 1, "7day": 1, "30day": 1 },
  },
  {
    key: "coeliac" as const,
    label: "Coeliac",
    tag: "Certified gluten-free",
    allergenNote: "Certified gluten-free. Safe for coeliac disease. May contain traces of nuts, milk, eggs, and soy.",
    kcalMultiplier: 1.02,
    priceMultipliers: { "6h": 1, "12h": 1, "day": 1, "3day": 1, "7day": 1, "30day": 1 },
  },
];

const SINGLE_SIZES = [
  {
    size: "6h" as const,
    label: "6h Ration",
    kcal: 700,
    weight: "280g",
    description:
      "A compact, high-energy ration for half-day missions. Includes a main course, snack bar, and hot beverage. Designed to sustain energy without the bulk.",
    prices: { standard: 10, "high-protein": 12, keto: 13, coeliac: 12 },
  },
  {
    size: "12h" as const,
    label: "12h Ration",
    kcal: 1200,
    weight: "480g",
    description:
      "A full-day sustenance pack for extended outings. Two meals, snacks, and a hot drink included. Covers a working day in the field with room to spare.",
    prices: { standard: 15, "high-protein": 18, keto: 19, coeliac: 18 },
  },
  {
    size: "day" as const,
    label: "Day Ration",
    kcal: 2400,
    weight: "900g",
    description:
      "Everything you need for a full 24-hour period. Three meals, multiple snacks, hot drinks, and condiments. The benchmark ration for a complete day without resupply.",
    prices: { standard: 20, "high-protein": 23, keto: 25, coeliac: 24 },
  },
];

const BUNDLE_SIZES = [
  {
    size: "3day" as const,
    label: "3-Day Bundle",
    weight: "2.7kg",
    description:
      "Three full days of field rations. Choose your ration size and we'll pack three of them together. Ideal for weekend expeditions, short hunting trips, or a 72-hour emergency supply.",
    prices: { standard: 55, "high-protein": 64, keto: 70, coeliac: 67 },
    kcalBase: { "6h": 2100, "12h": 3600, day: 7200 },
  },
  {
    size: "7day" as const,
    label: "7-Day Bundle",
    weight: "6.3kg",
    description:
      "A full week of rations, ready to go. Whether you're heading into the backcountry for a week or building a reliable emergency reserve, the 7-Day Bundle covers every meal.",
    prices: { standard: 120, "high-protein": 140, keto: 155, coeliac: 148 },
    kcalBase: { "6h": 4900, "12h": 8400, day: 16800 },
  },
  {
    size: "30day" as const,
    label: "30-Day Bundle",
    weight: "27kg",
    description:
      "A month of complete nutrition, sealed and shelf-stable for up to five years. The choice of serious preppers, remote workers, and anyone who takes food security seriously.",
    prices: { standard: 480, "high-protein": 560, keto: 620, coeliac: 590 },
    kcalBase: { "6h": 21000, "12h": 36000, day: 72000 },
  },
];

function slugify(str: string) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

const products: Product[] = [];

for (const variation of VARIATIONS) {
  // Single packs
  for (const single of SINGLE_SIZES) {
    const kcal = Math.round(single.kcal * variation.kcalMultiplier);
    const price = single.prices[variation.key];
    products.push({
      id: `${single.size}-${variation.key}`,
      name: `${single.label} — ${variation.label}`,
      type: "single",
      size: single.size,
      variation: variation.key,
      priceEur: price,
      kcal,
      description: single.description,
      allergens: variation.allergenNote,
      weight: single.weight,
      shelfLife: "5 years from production date",
      imageUrl: null,
      bundleOptions: null,
    });
  }

  // Bundles
  for (const bundle of BUNDLE_SIZES) {
    const price = bundle.prices[variation.key];
    const kcal = bundle.kcalBase["day"]; // default kcal for a day ration bundle
    products.push({
      id: `${bundle.size}-${variation.key}`,
      name: `${bundle.label} — ${variation.label}`,
      type: "bundle",
      size: bundle.size,
      variation: variation.key,
      priceEur: price,
      kcal,
      description: bundle.description,
      allergens: variation.allergenNote,
      weight: bundle.weight,
      shelfLife: "5 years from production date",
      imageUrl: null,
      bundleOptions: ["6h", "12h", "day"],
    });
  }
}

export const allProducts = products;

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function filterProducts(params: {
  variation?: string;
  type?: string;
}): Product[] {
  return products.filter((p) => {
    if (params.variation && p.variation !== params.variation) return false;
    if (params.type && p.type !== params.type) return false;
    return true;
  });
}
