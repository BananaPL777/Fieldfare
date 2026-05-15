import React, { useState } from 'react';
import { useParams, Link } from 'wouter';
import { useGetProduct } from '@workspace/api-client-react';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Skeleton } from '../components/ui/skeleton';
import { useToast } from '../hooks/use-toast';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, isError } = useGetProduct(id!, { query: { enabled: !!id } });
  const { addItem } = useCart();
  const { toast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [selectedBundleSize, setSelectedBundleSize] = useState<string | null>(null);

  // Initialize bundle size if needed
  React.useEffect(() => {
    if (product?.type === 'bundle' && product.bundleOptions && product.bundleOptions.length > 0) {
      if (!selectedBundleSize) {
        setSelectedBundleSize(product.bundleOptions[0]);
      }
    }
  }, [product, selectedBundleSize]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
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
        <Button asChild>
          <Link href="/shop">Return to shop</Link>
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.type === 'bundle' && !selectedBundleSize) {
      toast({
        title: "Please select a size",
        description: "You must select a bundle size before adding to cart.",
        variant: "destructive"
      });
      return;
    }

    addItem({
      productId: product.id,
      productName: product.name,
      variation: product.variation,
      priceEur: product.priceEur,
      quantity,
      bundleSize: selectedBundleSize
    });

    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} added to your cart.`
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-sm mb-8 text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Images */}
        <div className="aspect-square bg-muted rounded-3xl overflow-hidden relative border border-border">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-serif text-3xl text-muted-foreground/30">
              Fieldfare
            </div>
          )}
          <div className="absolute top-6 left-6 flex flex-col gap-2">
            <Badge variant="secondary" className="text-sm px-3 py-1 bg-background/80 backdrop-blur">
              {product.variation.replace('-', ' ')}
            </Badge>
            <Badge className="text-sm px-3 py-1 w-fit bg-primary text-primary-foreground">
              {product.size}
            </Badge>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col pt-4">
          <h1 className="font-serif text-4xl lg:text-5xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl font-medium mb-6">€{product.priceEur.toFixed(2)}</p>
          
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>

          {product.type === 'bundle' && product.bundleOptions && (
            <div className="mb-8 space-y-4">
              <h3 className="font-bold uppercase tracking-wider text-sm">Select Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.bundleOptions.map(opt => (
                  <button
                    key={opt}
                    onClick={() => setSelectedBundleSize(opt)}
                    className={`px-6 py-3 rounded-full border transition-colors ${
                      selectedBundleSize === opt 
                        ? 'bg-primary text-primary-foreground border-primary' 
                        : 'bg-background hover:bg-muted border-border'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center border border-border rounded-full h-14 w-32">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-full flex items-center justify-center text-muted-foreground hover:text-foreground"
              >
                -
              </button>
              <div className="flex-1 flex items-center justify-center font-medium">
                {quantity}
              </div>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-full flex items-center justify-center text-muted-foreground hover:text-foreground"
              >
                +
              </button>
            </div>
            <Button onClick={handleAddToCart} size="lg" className="flex-1 h-14 font-serif text-lg rounded-full">
              Add to cart — €{(product.priceEur * quantity).toFixed(2)}
            </Button>
          </div>

          <Separator className="my-8" />

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div className="text-muted-foreground">Nutrition</div>
              <div className="font-medium text-right">{product.kcal} kcal</div>
              
              <div className="text-muted-foreground">Shelf Life</div>
              <div className="font-medium text-right">{product.shelfLife}</div>
              
              <div className="text-muted-foreground">Weight</div>
              <div className="font-medium text-right">{product.weight}</div>
            </div>
            
            <div className="bg-muted p-4 rounded-xl text-sm">
              <span className="font-bold block mb-1">Allergens:</span>
              <span className="text-muted-foreground">{product.allergens}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
