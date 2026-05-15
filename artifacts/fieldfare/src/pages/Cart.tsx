import React from 'react';
import { Link } from 'wouter';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { Trash2 } from 'lucide-react';

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-8">
          <svg className="w-10 h-10 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h1 className="font-serif text-4xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added any ration packs yet.</p>
        <Button asChild size="lg" className="font-serif w-full rounded-full">
          <Link href="/shop">Start building your pack</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-4xl font-bold mb-12">Your Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map((item, index) => (
            <div key={`${item.productId}-${item.variation}-${item.bundleSize || ''}-${index}`} className="flex gap-6 py-6 border-b border-border last:border-0">
              <div className="w-24 h-24 bg-muted rounded-xl flex-shrink-0 border border-border flex items-center justify-center">
                <span className="text-muted-foreground text-xs font-serif">FF</span>
              </div>
              
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <Link href={`/shop/${item.productId}`} className="font-bold text-lg hover:text-primary transition-colors">
                      {item.productName}
                    </Link>
                    <div className="text-sm text-muted-foreground mt-1 flex gap-2 items-center">
                      <span className="capitalize">{item.variation.replace('-', ' ')}</span>
                      {item.bundleSize && (
                        <>
                          <span>•</span>
                          <span>{item.bundleSize}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="font-bold">€{(item.priceEur * item.quantity).toFixed(2)}</div>
                </div>
                
                <div className="flex justify-between items-end mt-4">
                  <div className="flex items-center border border-border rounded-full h-10 w-28 bg-background">
                    <button 
                      onClick={() => updateQuantity(item.productId, item.variation, item.quantity - 1, item.bundleSize)}
                      className="w-8 h-full flex items-center justify-center text-muted-foreground hover:text-foreground"
                    >
                      -
                    </button>
                    <div className="flex-1 flex items-center justify-center font-medium text-sm">
                      {item.quantity}
                    </div>
                    <button 
                      onClick={() => updateQuantity(item.productId, item.variation, item.quantity + 1, item.bundleSize)}
                      className="w-8 h-full flex items-center justify-center text-muted-foreground hover:text-foreground"
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => removeItem(item.productId, item.variation, item.bundleSize)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 sticky top-24">
            <h2 className="font-serif text-2xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{subtotal > 50 ? 'Free' : '€5.00'}</span>
              </div>
            </div>
            
            <Separator className="mb-6" />
            
            <div className="flex justify-between items-center mb-8 font-bold text-lg">
              <span>Total</span>
              <span>€{(subtotal + (subtotal > 50 ? 0 : 5)).toFixed(2)}</span>
            </div>
            
            <Button asChild size="lg" className="w-full font-serif text-lg h-14 rounded-full">
              <Link href="/checkout">Proceed to checkout</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
