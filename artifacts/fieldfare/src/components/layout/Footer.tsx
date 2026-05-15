import React from 'react';
import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-serif text-2xl font-bold mb-4">Fieldfare</h2>
            <p className="text-primary-foreground/80 max-w-sm mb-6">
              Premium ration packs for the civilian market. Modern, earthy, reliable. Your next meal, wherever the trail leads.
            </p>
            <p className="text-sm font-medium text-accent">Free shipping on orders over €50</p>
          </div>
          
          <div>
            <h3 className="font-serif text-lg font-medium mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-primary-foreground/80 hover:text-accent transition-colors">Shop</Link></li>
              <li><Link href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors">About us</Link></li>
              <li><Link href="/faq" className="text-primary-foreground/80 hover:text-accent transition-colors">FAQ</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif text-lg font-medium mb-4">Contact</h3>
            <ul className="space-y-2">
              <li><a href="mailto:hello@fieldfare.ie" className="text-primary-foreground/80 hover:text-accent transition-colors">hello@fieldfare.ie</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Fieldfare. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-sm text-primary-foreground/60 cursor-not-allowed hover:text-primary-foreground/80">Privacy Policy</span>
            <span className="text-sm text-primary-foreground/60 cursor-not-allowed hover:text-primary-foreground/80">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
