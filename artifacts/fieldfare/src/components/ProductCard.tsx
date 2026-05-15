import React from 'react';
import { Link } from 'wouter';
import { Product } from '@workspace/api-client-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-colors shadow-sm hover:shadow-md">
      <Link href={`/shop/${product.id}`} className="block relative aspect-square bg-muted/50 overflow-hidden">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground font-serif text-lg">
            Fieldfare
          </div>
        )}
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
            {product.variation.replace('-', ' ')}
          </Badge>
        </div>
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        <Link href={`/shop/${product.id}`} className="hover:text-primary transition-colors">
          <h3 className="font-serif text-xl font-bold mb-2">{product.name}</h3>
        </Link>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
          <span className="font-medium">€{product.priceEur.toFixed(2)}</span>
          <Button asChild size="sm" variant="outline">
            <Link href={`/shop/${product.id}`}>View details</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
