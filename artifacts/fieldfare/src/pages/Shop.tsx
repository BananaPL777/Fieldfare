import React, { useState } from 'react';
import { useListProducts } from '@workspace/api-client-react';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { ListProductsVariation, ListProductsType } from '@workspace/api-client-react';
import { Skeleton } from '../components/ui/skeleton';

export default function Shop() {
  const [variation, setVariation] = useState<ListProductsVariation | undefined>(undefined);
  const [type, setType] = useState<ListProductsType | undefined>(undefined);

  const { data: products, isLoading } = useListProducts({ variation, type });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="font-serif text-5xl font-bold mb-4">Shop Packs</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Build your supply. From single meals to 30-day expedition bundles.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="font-bold mb-4 uppercase tracking-wider text-sm">Dietary Need</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setVariation(undefined)}
                className={`block w-full text-left px-3 py-2 rounded-md transition-colors ${!variation ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
              >
                All Variations
              </button>
              {Object.values(ListProductsVariation).map(v => (
                <button 
                  key={v}
                  onClick={() => setVariation(v)}
                  className={`block w-full text-left px-3 py-2 rounded-md transition-colors ${variation === v ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                >
                  {v.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 uppercase tracking-wider text-sm">Pack Type</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setType(undefined)}
                className={`block w-full text-left px-3 py-2 rounded-md transition-colors ${!type ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
              >
                All Types
              </button>
              {Object.values(ListProductsType).map(t => (
                <button 
                  key={t}
                  onClick={() => setType(t)}
                  className={`block w-full text-left px-3 py-2 rounded-md transition-colors ${type === t ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-grow">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="flex flex-col space-y-4">
                  <Skeleton className="aspect-square rounded-2xl" />
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <div className="flex justify-between pt-4">
                    <Skeleton className="h-8 w-16" />
                    <Skeleton className="h-8 w-24" />
                  </div>
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-muted/30 rounded-2xl border border-dashed border-border">
              <h3 className="font-serif text-2xl font-bold mb-2">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your filters.</p>
              <Button 
                variant="outline" 
                className="mt-6"
                onClick={() => { setVariation(undefined); setType(undefined); }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
