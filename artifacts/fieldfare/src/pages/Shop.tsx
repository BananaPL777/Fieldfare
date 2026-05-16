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
  { key: 'keto',         label: 'Keto',          tag: '<20g net carbs',        icon: '🥑' },
  { key: 'coeliac',      label: 'Coeliac',       tag: 'Certified gluten-free', icon: '🌾' },
];

const SINGLE_SIZES: { key: SingleSize; label: string }[] = [
  { key: '6h',  label: '6h'   },
  { key: '12h', label: '12h'  },
  { key: 'day', label: '1 Day' },
];

const BUNDLE_SIZES: { key: BundleSize; label: string }[] = [
  { key: '3day',  label: '3 Days'  },
  { key: '7day',  label: '7 Days'  },
  { key: '30day', label: '30 Days' },
];

function DietCard({
  diet,
  allProducts,
  onAddToCart,
}: {
  diet: (typeof DIETS)[number];
  allProducts: Product[] | undefined;
  onAddToCart: (p: Product) => void;
}) {
  const [packType, setPackType] = useState<PackType>('single');
  const [size, setSize] = useState<Size>('6h');

  const sizeOptions = packType === 'single' ? SINGLE_SIZES : BUNDLE_SIZES;

  function handleTypeChange(t: PackType) {
    setPackType(t);
    setSize(t === 'single' ? '6h' : '3day');
  }

  const product = allProducts?.find(
    (p) => p.variation === diet.key && p.size === size && p.type === packType
  );

  const isLoading = !allProducts;

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col hover:border-primary/30 hover:shadow-md transition-all">
      {/* Image */}
      <div className="aspect-[4/3] bg-muted/40 flex flex-col items-center justify-center text-muted-foreground">
        {isLoading ? (
          <Skeleton className="w-full h-full" />
        ) : product?.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <>
            <span className="text-4xl mb-1">{diet.icon}</span>
            <span className="font-serif text-xs tracking-wide opacity-60">Fieldfare</span>
          </>
        )}
      </div>

      <div className="p-5 flex flex-col gap-4 flex-grow">
        {/* Diet label */}
        <div>
          <span className="text-[10px] uppercase tracking-widest font-semibold text-primary font-sans">
            {diet.tag}
          </span>
          <h3 className="font-serif text-xl font-bold mt-0.5">{diet.label}</h3>
          {product && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2 font-sans leading-snug">
              {product.description}
            </p>
          )}
          {isLoading && <Skeleton className="h-4 w-full mt-1" />}
        </div>

        {/* Size selector */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-sans font-semibold">
            {packType === 'single' ? 'Ration size' : 'Bundle duration'}
          </span>
          <AnimatePresence mode="wait">
            <motion.div
              key={packType}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex gap-1.5 flex-wrap"
            >
              {sizeOptions.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setSize(s.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-sans font-medium border transition-all ${
                    size === s.key
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Single / Bundle toggle */}
        <div className="flex gap-1 bg-muted rounded-lg p-0.5 w-fit">
          <button
            onClick={() => handleTypeChange('single')}
            className={`px-3 py-1.5 rounded-md text-xs font-sans font-medium transition-all ${
              packType === 'single'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Single
          </button>
          <button
            onClick={() => handleTypeChange('bundle')}
            className={`px-3 py-1.5 rounded-md text-xs font-sans font-medium transition-all ${
              packType === 'bundle'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Bundle
          </button>
        </div>

        {/* Stats row */}
        {product ? (
          <div className="flex items-center gap-3 text-xs text-muted-foreground font-sans">
            <span>{product.kcal.toLocaleString()} kcal</span>
            <span className="opacity-40">·</span>
            <span>{product.weight}</span>
            <span className="opacity-40">·</span>
            <span>5y shelf life</span>
          </div>
        ) : (
          <Skeleton className="h-3 w-40" />
        )}

        {/* Price + Buttons */}
        <div className="mt-auto pt-3 border-t border-border/60 flex flex-col gap-2.5">
          {product ? (
            <span className="font-serif text-2xl font-bold">
              €{product.priceEur.toFixed(2)}
            </span>
          ) : (
            <Skeleton className="h-7 w-20" />
          )}

          <div className="flex items-center gap-2">
            <button
              disabled={!product}
              onClick={() => product && onAddToCart(product)}
              className="flex-1 bg-primary text-primary-foreground text-sm font-sans font-medium py-2.5 px-4 rounded-lg hover:bg-primary/90 active:scale-[.98] transition-all disabled:opacity-40"
            >
              Add to cart
            </button>
            {product && (
              <Link
                href={`/shop/${product.id}`}
                className="text-xs font-sans px-3 py-2.5 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors whitespace-nowrap"
              >
                Details
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Shop() {
  const { data: allProducts } = useListProducts({});
  const { addItem } = useCart();
  const { toast } = useToast();

  function handleAddToCart(product: Product) {
    addItem({ productId: product.id, quantity: 1, variation: product.variation });
    toast({ title: 'Added to cart', description: product.name });
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="mb-10">
        <h1 className="font-serif text-5xl font-bold mb-3">Shop Packs</h1>
        <p className="text-muted-foreground text-lg font-sans max-w-xl">
          Choose your dietary variation, pick your ration size, and decide between a single pack or a bulk bundle.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {DIETS.map((diet) => (
          <DietCard
            key={diet.key}
            diet={diet}
            allProducts={allProducts}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
}
