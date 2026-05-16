import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'wouter';
import { useGetProduct } from '@workspace/api-client-react';
import { useCart } from '../contexts/CartContext';
import { Separator } from '../components/ui/separator';
import { Skeleton } from '../components/ui/skeleton';
import { useToast } from '../hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';
import RationPackImage from '../components/RationPackImage';

type PackType = 'single' | 'bundle';
type SingleSize = '6h' | '12h' | 'day';
type BundleSize = '3day' | '7day' | '30day';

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

const ALL_SIZES = ['30day', '7day', '3day', '12h', 'day', '6h'] as const;

function parseProductId(id: string): { size: string; variation: string } | null {
  for (const size of ALL_SIZES) {
    if (id === size || id.startsWith(size + '-')) {
      return { size, variation: id.slice(size.length + 1) };
    }
  }
  return null;
}

const VARIATION_LABELS: Record<string, string> = {
  'standard':           'Standard',
  'high-protein':       'High Protein',
  'keto':               'Keto',
  'coeliac':            'Coeliac',
  'lactose-intolerant': 'Lactose Free',
  'vegan':              'Vegan',
};

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { data: product, isLoading, isError } = useGetProduct(id ?? '');
  const { addItem } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const parsed = id ? parseProductId(id) : null;
  const variation = parsed?.variation ?? '';
  const initialType: PackType =
    parsed && ['3day', '7day', '30day'].includes(parsed.size) ? 'bundle' : 'single';
  const initialSize = parsed?.size ?? '6h';

  const [packType, setPackType] = useState<PackType>(initialType);
  const [selectedSize, setSelectedSize] = useState(initialSize);

  // Sync state when URL/id changes (e.g. browser back)
  useEffect(() => {
    if (!parsed) return;
    const t: PackType = ['3day', '7day', '30day'].includes(parsed.size) ? 'bundle' : 'single';
    setPackType(t);
    setSelectedSize(parsed.size);
    setQuantity(1);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleTypeChange(t: PackType) {
    setPackType(t);
    const newSize = t === 'single' ? '6h' : '3day';
    setSelectedSize(newSize);
    navigate(`/shop/${newSize}-${variation}`);
  }

  function handleSizeChange(size: string) {
    setSelectedSize(size);
    navigate(`/shop/${size}-${variation}`);
  }

  const sizeOptions = packType === 'single' ? SINGLE_SIZES : BUNDLE_SIZES;

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      productName: product.name,
      variation: product.variation,
      priceEur: product.priceEur,
      quantity,
    });
    toast({
      title: 'Added to cart',
      description: `${quantity}× ${product.name}`,
    });
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <Skeleton className="h-4 w-48 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <Skeleton className="aspect-square rounded-3xl" />
          <div className="space-y-6 pt-8">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-bold mb-4">Product not found</h1>
        <Link href="/shop" className="text-primary underline underline-offset-4 font-sans">
          Return to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Breadcrumb */}
      <div className="text-sm mb-8 text-muted-foreground font-sans flex items-center gap-2">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-foreground">
          {VARIATION_LABELS[variation] ?? variation}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Pack image — live SVG, updates with size + variation */}
        <motion.div
          key={`${selectedSize}-${variation}`}
          initial={{ opacity: 0.7, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="aspect-square rounded-3xl overflow-hidden border border-border bg-muted/20 p-5"
        >
          <RationPackImage
            size={selectedSize}
            variation={variation}
            kcal={product.kcal}
          />
        </motion.div>

        {/* Details column */}
        <div className="flex flex-col gap-6">
          {/* Name */}
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-primary font-sans">
              {VARIATION_LABELS[variation] ?? variation}
            </span>
            <h1 className="font-serif text-4xl font-bold mt-1 leading-tight">{product.name}</h1>
          </div>

          {/* Pack type toggle */}
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-sans font-semibold">
              Pack type
            </span>
            <div className="inline-flex bg-muted rounded-xl p-1 gap-1 w-fit">
              {(['single', 'bundle'] as PackType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => handleTypeChange(t)}
                  className={`px-5 py-2 rounded-lg text-sm font-sans font-medium transition-all ${
                    packType === t
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {t === 'single' ? 'Single pack' : 'Bulk bundle'}
                </button>
              ))}
            </div>
          </div>

          {/* Size selector */}
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-sans font-semibold">
              {packType === 'single' ? 'Ration size' : 'Bundle duration'}
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={packType}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 4 }}
                transition={{ duration: 0.15 }}
                className="flex flex-wrap gap-2"
              >
                {sizeOptions.map((s) => (
                  <button
                    key={s.key}
                    onClick={() => handleSizeChange(s.key)}
                    className={`relative flex flex-col items-start px-4 py-2.5 rounded-xl border text-sm font-sans transition-all ${
                      selectedSize === s.key
                        ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                        : 'bg-background border-border hover:border-primary/40'
                    }`}
                  >
                    {s.key === '30day' && (
                      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-green-600 text-white text-[10px] font-semibold font-sans px-2 py-0.5 rounded-full whitespace-nowrap">
                        Best value
                      </span>
                    )}
                    <span className="font-semibold">{s.label}</span>
                    <span className={`text-xs mt-0.5 ${selectedSize === s.key ? 'text-primary-foreground/75' : 'text-muted-foreground'}`}>
                      {s.sub}
                    </span>
                  </button>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Description */}
          <p className="text-muted-foreground font-sans leading-relaxed text-base">
            {product.description}
          </p>

          {/* Price + quantity + add to cart */}
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="font-serif text-3xl font-bold">€{product.priceEur.toFixed(2)}</span>
              {product.discountPct && product.originalPriceEur && (
                <>
                  <span className="text-lg text-muted-foreground line-through font-sans">
                    €{product.originalPriceEur.toFixed(2)}
                  </span>
                  <span className="text-sm font-sans font-semibold bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                    {product.discountPct}% off
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-border rounded-xl overflow-hidden h-12 w-28 flex-shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-lg"
                >
                  −
                </button>
                <div className="flex-1 text-center font-medium text-sm font-sans">{quantity}</div>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-lg"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-primary text-primary-foreground font-sans font-medium text-base h-12 rounded-xl hover:bg-primary/90 active:scale-[.98] transition-all"
              >
                Add to cart — €{(product.priceEur * quantity).toFixed(2)}
              </button>
            </div>
          </div>

          <Separator />

          {/* Specs */}
          <div className="grid grid-cols-2 gap-y-3 text-sm font-sans">
            <span className="text-muted-foreground">Nutrition</span>
            <span className="font-medium text-right">{product.kcal.toLocaleString()} kcal</span>
            <span className="text-muted-foreground">Shelf life</span>
            <span className="font-medium text-right">{product.shelfLife}</span>
            <span className="text-muted-foreground">Weight</span>
            <span className="font-medium text-right">{product.weight}</span>
          </div>

          <div className="bg-muted rounded-xl p-4 text-sm font-sans">
            <span className="font-semibold block mb-1">Allergens</span>
            <span className="text-muted-foreground leading-relaxed">{product.allergens}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
