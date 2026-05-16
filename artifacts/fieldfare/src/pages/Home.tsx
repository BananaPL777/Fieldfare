import React from 'react';
import { Link } from 'wouter';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-muted overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
        {/* Placeholder image background */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b')] bg-cover bg-center"></div>
        
        <div className="container relative z-10 mx-auto px-4 py-20 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            {/* Placeholder tagline */}
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-foreground">
              Your next meal, wherever the trail leads.
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto">
              Premium ration packs for the civilian market. Reliable, high-calorie food when you don't have a kitchen.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Button asChild size="lg" className="w-full sm:w-auto font-serif text-lg px-8 py-6 rounded-none">
                <Link href="/shop">Shop packs</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto font-serif text-lg px-8 py-6 rounded-none bg-transparent hover:bg-foreground/5 border-foreground/20">
                <Link href="/shop">Find my pack</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-accent text-accent-foreground py-6 border-y border-accent-foreground/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-16 font-medium text-sm md:text-base tracking-wider uppercase">
            <span>2,400+ kcal per day pack</span>
            <span className="hidden md:block opacity-50">•</span>
            <span>5-year shelf life</span>
            <span className="hidden md:block opacity-50">•</span>
            <span>6 dietary variations</span>
          </div>
        </div>
      </section>

      {/* Product Range */}
      <section id="how-it-works" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="font-serif text-4xl font-bold mb-4">A pack for every trail</h2>
            <p className="text-muted-foreground text-lg">Six dietary variations, built to keep you moving regardless of your needs or restrictions.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {([
              { key: 'standard',           label: 'Standard',      tag: 'Balanced macros',         icon: '⚖️', desc: 'The balanced classic. Reliable macros for any kind of day out.',        from: 10 },
              { key: 'high-protein',       label: 'High Protein',  tag: '40%+ protein',            icon: '💪', desc: 'Extra protein for hard days. Formulated for athletes and heavy work.',  from: 12 },
              { key: 'keto',               label: 'Keto',          tag: '<20g net carbs',          icon: '🥑', desc: 'Fat-adapted fuel without the crash. Low carb, high performance.',       from: 13 },
              { key: 'coeliac',            label: 'Coeliac',       tag: 'Certified gluten-free',   icon: '🌾', desc: 'Certified gluten-free. No compromise on safety or taste.',              from: 12 },
              { key: 'lactose-intolerant', label: 'Lactose Free',  tag: 'Completely dairy-free',   icon: '🥛', desc: 'All the nutrition, none of the dairy. Fully lactose-free rations.',      from: 11 },
              { key: 'vegan',              label: 'Vegan',         tag: '100% plant-based',        icon: '🌱', desc: 'Entirely plant-based field rations. No animal products, no compromise.', from: 11 },
            ] as const).map((pack) => (
              <Link key={pack.key} href={`/shop/6h-${pack.key}`} className="group block">
                <div className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col h-full hover:border-primary/40 hover:shadow-md transition-all">
                  <div className="aspect-[16/9] bg-muted/40 flex flex-col items-center justify-center text-muted-foreground gap-2">
                    <span className="text-5xl">{pack.icon}</span>
                    <span className="font-serif text-xs tracking-wide opacity-50">Fieldfare</span>
                  </div>
                  <div className="p-5 flex flex-col gap-3 flex-grow">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-semibold text-primary font-sans">{pack.tag}</span>
                      <h3 className="font-serif text-xl font-bold mt-0.5">{pack.label}</h3>
                      <p className="text-sm text-muted-foreground font-sans mt-1 leading-snug line-clamp-2">{pack.desc}</p>
                    </div>
                    <div className="mt-auto pt-3 border-t border-border/60 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground font-sans">
                        From <span className="font-semibold text-foreground font-serif">€{pack.from}.00</span>
                      </span>
                      <span className="text-sm font-sans text-primary group-hover:underline underline-offset-4 transition-all">
                        Choose packs →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle Grid */}
      <section id="for-who" className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="font-serif text-4xl font-bold mb-4">Who is Fieldfare for?</h2>
            <p className="text-primary-foreground/80 text-lg">Everyday people who need reliable food without a kitchen.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Van-lifers', img: '/personas/van-lifers.png', sub: 'Eat well at every sunset stop.' },
              { name: 'Hikers', img: '/personas/hikers.png', sub: 'Lightweight. High calorie. Trail-ready.' },
              { name: 'Preppers', img: '/personas/preppers.png', sub: '5-year shelf life. Ready when you are.' },
              { name: 'Hunters & Anglers', img: '/personas/hunters.png', sub: 'Long days out. No time to cook.' },
              { name: 'Students', img: '/personas/students.png', sub: 'Drop one in the bag. A proper meal, anywhere.' },
              { name: 'Travellers', img: '/personas/travellers.png', sub: 'No kitchen? No problem.' },
            ].map((persona) => (
              <div key={persona.name} className="relative group aspect-[3/4] overflow-hidden rounded-xl">
                <img 
                  src={persona.img} 
                  alt={persona.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full text-white">
                  <h3 className="font-serif text-3xl font-bold mb-2">{persona.name}</h3>
                  <p className="text-white/80 font-medium">{persona.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-4xl font-bold mb-16 text-center">Don't just take our word for it</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "I kept three days worth of Fieldfare in my van during a winter trip through Scotland. Heating up a proper meal in 10 minutes when it was freezing outside was a game changer.", name: "Sarah M.", use: "Van-lifer" },
              { text: "The Keto packs are incredible. Finally a ration pack that doesn't rely entirely on cheap carbs. The macros are spot on for my weekend hikes.", name: "David T.", use: "Hiker" },
              { text: "I bought a month's supply for my emergency prep kit. The packaging is robust, the shelf life is genuine, and surprisingly, they actually taste like real food.", name: "James K.", use: "Preparedness" }
            ].map((test, i) => (
              <div key={i} className="bg-card border border-border p-8 rounded-2xl relative">
                <div className="text-accent mb-6">
                  <svg className="w-8 h-8 opacity-50" fill="currentColor" viewBox="0 0 32 32"><path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm18 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z"/></svg>
                </div>
                <p className="text-lg mb-8 italic">"{test.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">{test.name[0]}</div>
                  <div>
                    <div className="font-bold">{test.name}</div>
                    <div className="text-sm text-muted-foreground">{test.use}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
