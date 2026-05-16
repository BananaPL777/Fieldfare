import { useState } from 'react';
import { useListProducts, Product } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../hooks/use-toast';
import { Skeleton } from '../components/ui/skeleton';
import { motion, AnimatePresence } from 'framer-motion';

type DietVariation = 'standard' | 'high-protein' | 'keto' | 'coeliac';
type PackType = 'single' | 'bundle';
type SingleSize = '6h' | '12h' | 'day';
type BundleSize = '3day' | '7day' | '30day';
type Size = SingleSize | BundleSize;

const DIETS: { key: DietVariation; label: string; tag: string; icon: string }[] = [
  { key: 'standard',     label: 'Standard',     tag: 'Balanced macros',       icon: '⚖️' },
  { key: 'high-protein', label: 'High Protein',  tag: '40%+ protein',          icon: '💪' },
  { key: 'keto',         label: 'Keto',          tag: '<20g net carbs/day',    icon: '🥑' },
  { key: 'coeliac',      label: 'Coeliac',       tag: 'Certified gluten-free', icon: '🌾' },
];

const SINGLE_SIZES: { key: SingleSize; label: string; sub: string }[] = [
  { key: '6h',  label: '6 Hours',  sub: '~700 kcal' },
  { key: '12h', label: '12 Hours', sub: '~1,200 kcal' },
  { key: 'day', label: '1 Day',    sub: '~2,400 kcal' },
];

const BUNDLE_SIZES: { key: BundleSize; label: string; sub: string }[] = [
  { key: '3day',  label: '3 Days',  sub: 'Weekend supply' },
  { key: '7day',  label: '7 Days',  sub: 'Week expedition' },
  { key: '30day', label: '30 Days', sub: 'Long-term reserve' },
];

function DietCard({
  product,
  diet,
  onAddToCart,
}: {
  product: Product | undefined;
  diet: (typeof DIETS)[number];
  onAddToCart: (p: Product) => void;
}) {
  if (!product) {
    return (
      <div className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col">
        <Skeleton className="aspect-[4/3] w-full" />
        <div className="p-5 space-y-3 flex-grow">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      key={product.id}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col hover:border-primary/40 hover:shadow-md transition-all group"
    >
      <Link href={`/shop/${product.id}`} className="block relative aspect-[4/3] bg-muted/40 overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <span className="text-4xl">{diet.icon}</span>
            <span className="font-serif text-sm tracking-wide">Fieldfare</span>
          </div>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-grow gap-3">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-primary font-sans font-semibold">
            {diet.tag}
          </span>
          <h3 className="font-serif text-lg font-bold mt-0.5 leading-snug">
            {diet.label}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2 font-sans">
            {product.description}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground font-sans mt-auto">
          <span>{product.kcal.toLocaleString()} kcal</span>
          <span>·</span>
          <span>{product.weight}</span>
          <span>·</span>
          <span>{product.shelfLife.split(' ')[0]}y shelf life</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border/60">
          <span className="font-serif text-xl font-bold">
            €{product.priceEur.toFixed(2)}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onAddToCart(product)}
              className="bg-primary text-primary-foreground text-sm font-sans px-4 py-2 rounded-lg hover:bg-primary/90 active:scale-95 transition-all"
            >
              Add to cart
            </button>
            <Link
              href={`/shop/${product.id}`}
              className="text-sm font-sans px-3 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Shop() {
  const [packType, setPackType] = useState<PackType>('single');
  const [size, setSize] = useState<Size>('6h');
  const { data: products, isLoading } = useListProducts({});
  const { addItem } = useCart();
  const { toast } = useToast();

  const sizeOptions = packType === 'single' ? SINGLE_SIZES : BUNDLE_SIZES;

  function handleTypeChange(t: PackType) {
    setPackType(t);
    setSize(t === 'single' ? '6h' : '3day');
  }

  function handleAddToCart(product: Product) {
    addItem({ productId: product.id, quantity: 1, variation: product.variation });
    toast({
      title: 'Added to cart',
      description: product.name,
    });
  }

  function getProduct(diet: DietVariation): Product | undefined {
    return products?.find(
      (p) => p.variation === diet && p.size === size && p.type === packType
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-serif text-5xl font-bold mb-3">Shop Packs</h1>
        <p className="text-muted-foreground text-lg font-sans max-w-xl">
          Pick your dietary need, choose how long you need to be fed, then decide on a single pack or a bulk bundle.
        </p>
      </div>

      {/* Configurator controls */}
      <div className="bg-card border border-border rounded-2xl p-6 mb-10 space-y-6">

        {/* Step 1: Pack type */}
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans font-semibold mb-3">
            Step 1 — Pack type
          </p>
          <div className="inline-flex bg-muted rounded-xl p-1 gap-1">
            {(['single', 'bundle'] as PackType[]).map((t) => (
              <button
                key={t}
                onClick={() => handleTypeChange(t)}
                className={`px-6 py-2 rounded-lg text-sm font-sans font-medium transition-all ${
                  packType === t
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t === 'single' ? 'Single packs' : 'Bulk bundles'}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Size / duration */}
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans font-semibold mb-3">
            Step 2 — {packType === 'single' ? 'Kcal intake / duration' : 'Bundle duration'}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={packType}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.18 }}
              className="flex flex-wrap gap-2"
            >
              {sizeOptions.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setSize(s.key)}
                  className={`flex flex-col items-start px-5 py-3 rounded-xl border text-sm font-sans transition-all ${
                    size === s.key
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-background border-border hover:border-primary/40'
                  }`}
                >
                  <span className="font-semibold">{s.label}</span>
                  <span className={`text-xs mt-0.5 ${size === s.key ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {s.sub}
                  </span>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Step 3 label */}
      <div className="mb-5">
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans font-semibold">
          Step 3 — Choose your dietary variation
        </p>
      </div>

      {/* 4-column product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {isLoading
          ? DIETS.map((d) => (
              <DietCard key={d.key} product={undefined} diet={d} onAddToCart={handleAddToCart} />
            ))
          : DIETS.map((d) => (
              <DietCard
                key={d.key + size + packType}
                product={getProduct(d.key)}
                diet={d}
                onAddToCart={handleAddToCart}
              />
            ))}
      </div>

      {/* Compare all link */}
      <div className="mt-10 text-center">
        <Link
          href="/shop/all"
          className="text-sm text-muted-foreground font-sans hover:text-foreground transition-colors underline underline-offset-4"
        >
          Browse all 24 products →
        </Link>
      </div>
    </div>
  );
}
