import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';

export interface CartItem {
  productId: string;
  productName: string;
  variation: string;
  quantity: number;
  priceEur: number;
  bundleSize?: string | null;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variation: string, bundleSize?: string | null) => void;
  updateQuantity: (productId: string, variation: string, quantity: number, bundleSize?: string | null) => void;
  clearCart: () => void;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('fieldfare_cart');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('fieldfare_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (newItem: CartItem) => {
    setItems(current => {
      const existingIndex = current.findIndex(
        i => i.productId === newItem.productId && 
             i.variation === newItem.variation && 
             i.bundleSize === newItem.bundleSize
      );
      
      if (existingIndex >= 0) {
        const updated = [...current];
        updated[existingIndex].quantity += newItem.quantity;
        return updated;
      }
      
      return [...current, newItem];
    });
  };

  const removeItem = (productId: string, variation: string, bundleSize?: string | null) => {
    setItems(current => current.filter(
      i => !(i.productId === productId && i.variation === variation && i.bundleSize === bundleSize)
    ));
  };

  const updateQuantity = (productId: string, variation: string, quantity: number, bundleSize?: string | null) => {
    if (quantity <= 0) {
      removeItem(productId, variation, bundleSize);
      return;
    }
    
    setItems(current => current.map(
      i => (i.productId === productId && i.variation === variation && i.bundleSize === bundleSize)
        ? { ...i, quantity }
        : i
    ));
  };

  const clearCart = () => setItems([]);

  const subtotal = useMemo(() => items.reduce((total, item) => total + (item.priceEur * item.quantity), 0), [items]);

  const value = useMemo(() => ({
    items, addItem, removeItem, updateQuantity, clearCart, subtotal
  }), [items, subtotal]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
