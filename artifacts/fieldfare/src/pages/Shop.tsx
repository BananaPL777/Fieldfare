import { Link } from 'wouter';

const DIETS = [
  {
    key: 'standard',
    label: 'Standard',
    tag: 'Balanced macros',
    icon: '⚖️',
    description: 'A complete, balanced ration covering every macro. The everyday workhorse for field use.',
    from: 10,
  },
  {
    key: 'high-protein',
    label: 'High Protein',
    tag: '40%+ protein',
    icon: '💪',
    description: 'High-output days demand more protein. Formulated for athletes, hunters, and heavy work.',
    from: 12,
  },
  {
    key: 'keto',
    label: 'Keto',
    tag: '<20g net carbs',
    icon: '🥑',
    description: 'Low-carb, high-fat field nutrition for those running on ketones in and out of the wild.',
    from: 13,
  },
  {
    key: 'coeliac',
    label: 'Coeliac',
    tag: 'Certified gluten-free',
    icon: '🌾',
    description: 'Fully certified gluten-free. No compromise on safety or taste for coeliac adventurers.',
    from: 12,
  },
  {
    key: 'lactose-intolerant',
    label: 'Lactose Free',
    tag: 'Completely dairy-free',
    icon: '🥛',
    description: 'All the nutrition, none of the dairy. Formulated for those with lactose intolerance.',
    from: 11,
  },
  {
    key: 'vegan',
    label: 'Vegan',
    tag: '100% plant-based',
    icon: '🌱',
    description: 'Entirely plant-based field rations. No animal products, no compromise on calories.',
    from: 11,
  },
] as const;

export default function Shop() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="mb-10">
        <h1 className="font-serif text-5xl font-bold mb-3">Shop Packs</h1>
        <p className="text-muted-foreground text-lg font-sans max-w-xl">
          Choose your dietary variation below, then pick your ration size and pack type.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {DIETS.map((diet) => (
          <Link key={diet.key} href={`/shop/6h-${diet.key}`} className="group block">
            <div className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col h-full hover:border-primary/40 hover:shadow-md transition-all">
              <div className="aspect-[16/9] bg-muted/40 flex flex-col items-center justify-center text-muted-foreground gap-2">
                <span className="text-5xl">{diet.icon}</span>
                <span className="font-serif text-xs tracking-wide opacity-50">Fieldfare</span>
              </div>

              <div className="p-5 flex flex-col gap-3 flex-grow">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-primary font-sans">
                    {diet.tag}
                  </span>
                  <h3 className="font-serif text-xl font-bold mt-0.5">{diet.label}</h3>
                  <p className="text-sm text-muted-foreground font-sans mt-1 leading-snug line-clamp-2">
                    {diet.description}
                  </p>
                </div>

                <div className="mt-auto pt-3 border-t border-border/60 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground font-sans">
                    From <span className="font-semibold text-foreground font-serif">€{diet.from}.00</span>
                  </span>
                  <span className="text-sm font-sans text-primary group-hover:underline underline-offset-4 transition-all">
                    Choose packs →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
