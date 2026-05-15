import React from 'react';
import { Link } from 'wouter';
import { useCart } from '../../contexts/CartContext';
import { ShoppingBag, Menu } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

export function Nav() {
  const { items } = useCart();
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (window.location.pathname === '/') {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Logo placeholder slot */}
          <div data-slot="logo" className="w-8 h-8 hidden md:block"></div>
          <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-foreground">
            Fieldfare
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/shop" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Shop
          </Link>
          <a href="/#how-it-works" onClick={(e) => handleSmoothScroll(e, 'how-it-works')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            How it works
          </a>
          <a href="/#for-who" onClick={(e) => handleSmoothScroll(e, 'for-who')} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            For who?
          </a>
          <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            About
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative group">
            <ShoppingBag className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
          <div className="hidden md:block">
            <Button asChild className="font-serif rounded-none px-6">
              <Link href="/shop">Build my pack →</Link>
            </Button>
          </div>
          
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background w-[300px] border-l-0">
              <div className="flex flex-col gap-6 mt-8">
                <Link href="/shop" className="text-xl font-serif text-foreground">Shop</Link>
                <a href="/#how-it-works" onClick={(e) => handleSmoothScroll(e, 'how-it-works')} className="text-xl font-serif text-foreground">How it works</a>
                <a href="/#for-who" onClick={(e) => handleSmoothScroll(e, 'for-who')} className="text-xl font-serif text-foreground">For who?</a>
                <Link href="/about" className="text-xl font-serif text-foreground">About</Link>
                <Link href="/faq" className="text-xl font-serif text-foreground">FAQ</Link>
                <Button asChild className="font-serif rounded-none mt-4">
                  <Link href="/shop">Build my pack →</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
