export interface Product {
  id: string;
  name: string;
  type: "single" | "bundle";
  size: "6h" | "12h" | "day" | "3day" | "7day" | "30day";
  variation: "standard" | "high-protein" | "keto" | "coeliac" | "lactose-intolerant" | "vegan";
  priceEur: number;
  originalPriceEur: number | null;
  discountPct: number | null;
  kcal: number;
  description: string;
  allergens: string;
  weight: string;
  shelfLife: string;
  imageUrl: string | null;
  bundleOptions: string[] | null;
}

type VariationKey = "standard" | "high-protein" | "keto" | "coeliac" | "lactose-intolerant" | "vegan";

const VARIATIONS: {
  key: VariationKey;
  label: string;
  allergenNote: string;
  kcalMultiplier: number;
}[] = [
  {
    key: "standard",
    label: "Standard",
    allergenNote: "Contains gluten (wheat). May contain traces of nuts, milk, eggs, and soy.",
    kcalMultiplier: 1,
  },
  {
    key: "high-protein",
    label: "High Protein",
    allergenNote: "Contains gluten (wheat). Contains milk and soy. May contain traces of nuts and eggs.",
    kcalMultiplier: 1.05,
  },
  {
    key: "keto",
    label: "Keto",
    allergenNote: "Contains gluten (wheat). Contains tree nuts. May contain traces of milk, eggs, and soy.",
    kcalMultiplier: 1.1,
  },
  {
    key: "coeliac",
    label: "Coeliac",
    allergenNote: "Certified gluten-free. Safe for coeliac disease. May contain traces of nuts, milk, eggs, and soy.",
    kcalMultiplier: 1.02,
  },
  {
    key: "lactose-intolerant",
    label: "Lactose Free",
    allergenNote: "Completely dairy-free. Contains gluten (wheat). May contain traces of nuts, eggs, and soy.",
    kcalMultiplier: 1.0,
  },
  {
    key: "vegan",
    label: "Vegan",
    allergenNote: "100% plant-based. No animal products. Contains gluten (wheat). May contain traces of nuts and soy.",
    kcalMultiplier: 1.0,
  },
];

const SINGLE_SIZES: {
  size: "6h" | "12h" | "day";
  label: string;
  kcal: number;
  weight: string;
  description: string;
  prices: Record<VariationKey, number>;
}[] = [
  {
    size: "6h",
    label: "6h Ration",
    kcal: 700,
    weight: "280g",
    description:
      "A compact, high-energy ration for half-day missions. Includes a main course, snack bar, and hot beverage. Designed to sustain energy without the bulk.",
    prices: {
      standard: 10,
      "high-protein": 12,
      keto: 13,
      coeliac: 12,
      "lactose-intolerant": 11,
      vegan: 11,
    },
  },
  {
    size: "12h",
    label: "12h Ration",
    kcal: 1200,
    weight: "480g",
    description:
      "A full-day sustenance pack for extended outings. Two meals, snacks, and a hot drink included. Covers a working day in the field with room to spare.",
    prices: {
      standard: 15,
      "high-protein": 18,
      keto: 19,
      coeliac: 18,
      "lactose-intolerant": 16,
      vegan: 17,
    },
  },
  {
    size: "day",
    label: "Day Ration",
    kcal: 2400,
    weight: "900g",
    description:
      "Everything you need for a full 24-hour period. Three meals, multiple snacks, hot drinks, and condiments. The benchmark ration for a complete day without resupply.",
    prices: {
      standard: 20,
      "high-protein": 23,
      keto: 25,
      coeliac: 24,
      "lactose-intolerant": 22,
      vegan: 22,
    },
  },
];

const BUNDLE_SIZES: {
  size: "3day" | "7day" | "30day";
  label: string;
  weight: string;
  description: string;
  discountPct: number;
  prices: Record<VariationKey, number>;
  kcalBase: { "6h": number; "12h": number; day: number };
}[] = [
  {
    size: "3day",
    label: "3-Day Bundle",
    weight: "2.7kg",
    discountPct: 3,
    description:
      "Three full days of field rations. Ideal for weekend expeditions, short hunting trips, or a 72-hour emergency supply.",
    prices: {
      standard: 55,
      "high-protein": 64,
      keto: 70,
      coeliac: 67,
      "lactose-intolerant": 60,
      vegan: 59,
    },
    kcalBase: { "6h": 2100, "12h": 3600, day: 7200 },
  },
  {
    size: "7day",
    label: "7-Day Bundle",
    weight: "6.3kg",
    discountPct: 7,
    description:
      "A full week of rations, ready to go. Whether you're heading into the backcountry for a week or building a reliable emergency reserve, the 7-Day Bundle covers every meal.",
    prices: {
      standard: 120,
      "high-protein": 140,
      keto: 155,
      coeliac: 148,
      "lactose-intolerant": 130,
      vegan: 128,
    },
    kcalBase: { "6h": 4900, "12h": 8400, day: 16800 },
  },
  {
    size: "30day",
    label: "30-Day Bundle",
    weight: "27kg",
    discountPct: 15,
    description:
      "A month of complete nutrition, sealed and shelf-stable for up to five years. The choice of serious preppers, remote workers, and anyone who takes food security seriously.",
    prices: {
      standard: 480,
      "high-protein": 560,
      keto: 620,
      coeliac: 590,
      "lactose-intolerant": 518,
      vegan: 510,
    },
    kcalBase: { "6h": 21000, "12h": 36000, day: 72000 },
  },
];

const products: Product[] = [];

for (const variation of VARIATIONS) {
  // Single packs — no discount
  for (const single of SINGLE_SIZES) {
    const kcal = Math.round(single.kcal * variation.kcalMultiplier);
    products.push({
      id: `${single.size}-${variation.key}`,
      name: `${single.label} — ${variation.label}`,
      type: "single",
      size: single.size,
      variation: variation.key,
      priceEur: single.prices[variation.key],
      originalPriceEur: null,
      discountPct: null,
      kcal,
      description: single.description,
      allergens: variation.allergenNote,
      weight: single.weight,
      shelfLife: "5 years from production date",
      imageUrl: null,
      bundleOptions: null,
    });
  }

  // Bundles — apply discount
  for (const bundle of BUNDLE_SIZES) {
    const originalPrice = bundle.prices[variation.key];
    const discountedPrice =
      Math.round(originalPrice * (1 - bundle.discountPct / 100) * 100) / 100;
    const kcal = bundle.kcalBase["day"];
    products.push({
      id: `${bundle.size}-${variation.key}`,
      name: `${bundle.label} — ${variation.label}`,
      type: "bundle",
      size: bundle.size,
      variation: variation.key,
      priceEur: discountedPrice,
      originalPriceEur: originalPrice,
      discountPct: bundle.discountPct,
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
