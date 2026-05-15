import React from 'react';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Food for the trail.</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Fieldfare was born from a simple realization: the civilian market deserved better emergency and outdoor nutrition.
        </p>
      </div>

      <div className="aspect-[21/9] bg-muted w-full rounded-3xl mb-16 overflow-hidden relative border border-border">
        <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
        {/* Placeholder image background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1501555088652-021faa106b9b')] bg-cover bg-center opacity-80"></div>
      </div>

      <div className="prose prose-lg dark:prose-invert mx-auto font-serif text-foreground/80 leading-loose">
        <p>
          For years, if you needed a meal that could sit in a van for a winter, survive the bottom of a hiking pack, or serve as emergency preparedness, your options were limited to neon-packaged freeze-dried camping food or actual military surplus. 
        </p>
        <p>
          Neither was ideal. One required a stove and boiling water. The other wasn't designed for civilian digestion or dietary needs.
        </p>
        <p>
          We created Fieldfare to bridge that gap. We take the rigorous preservation technology of military MREs (Meals, Ready-to-Eat) and apply it to recipes developed for everyday people. The result is a premium, shelf-stable meal that tastes like real food, caters to modern dietary requirements, and can be eaten hot or cold, anywhere.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
        <div className="bg-card p-8 rounded-2xl border border-border text-center">
          <div className="w-12 h-12 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <h3 className="font-serif text-xl font-bold mb-3">Reliability</h3>
          <p className="text-muted-foreground text-sm">A 5-year guaranteed shelf life. When you need it, it will be ready.</p>
        </div>
        
        <div className="bg-card p-8 rounded-2xl border border-border text-center">
          <div className="w-12 h-12 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </div>
          <h3 className="font-serif text-xl font-bold mb-3">Quality</h3>
          <p className="text-muted-foreground text-sm">Real ingredients, properly seasoned. Nutrition that actually tastes good.</p>
        </div>
        
        <div className="bg-card p-8 rounded-2xl border border-border text-center">
          <div className="w-12 h-12 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
          </div>
          <h3 className="font-serif text-xl font-bold mb-3">Accessibility</h3>
          <p className="text-muted-foreground text-sm">Clear macros, clean dietary variations, and transparent labeling.</p>
        </div>
      </div>
    </div>
  );
}
