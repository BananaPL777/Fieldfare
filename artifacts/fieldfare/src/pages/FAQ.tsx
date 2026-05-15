import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

export default function FAQ() {
  const faqs = [
    {
      q: "How long does Fieldfare last?",
      a: "Our ration packs have a certified 5-year shelf life from the date of manufacture when stored in ambient conditions. The specialized retort packaging completely seals out oxygen and light, ensuring the meals remain safe, nutritious, and palatable for years."
    },
    {
      q: "Are your products gluten-free?",
      a: "Our Coeliac variation is certified gluten-free and processed in a dedicated facility. The Standard, High Protein, and Keto variations do contain gluten. Please check individual product pages for complete allergen information."
    },
    {
      q: "How do I heat my ration?",
      a: "Every Fieldfare meal is fully cooked and can be eaten cold straight from the pouch in emergencies. To heat, you can submerge the sealed pouch in boiling water for 5-8 minutes, or use one of our Flameless Ration Heaters (sold separately) which only require a splash of cold water to activate."
    },
    {
      q: "What dietary needs do you cater for?",
      a: "We currently offer four core variations: Standard (balanced macros), High Protein (for demanding physical output), Keto (fat-adapted fuel), and Coeliac (certified gluten-free). We are actively developing vegetarian and vegan options."
    },
    {
      q: "How is Fieldfare shipped?",
      a: "All orders are shipped in discreet, durable packaging. Since our products are shelf-stable at ambient temperatures, they do not require refrigerated transport. We offer free standard shipping within the EU on all orders over €50."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
      <div className="text-center mb-16">
        <h1 className="font-serif text-5xl font-bold mb-4">Frequently Asked Questions</h1>
        <p className="text-muted-foreground text-lg">Everything you need to know about our ration packs.</p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border-b border-border py-2">
            <AccordionTrigger className="font-serif text-xl hover:no-underline hover:text-primary text-left">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground leading-relaxed pt-2 pb-6">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-24 text-center bg-muted/30 p-12 rounded-3xl border border-border">
        <h2 className="font-serif text-2xl font-bold mb-2">Still unsure?</h2>
        <p className="text-muted-foreground mb-6">Our team is ready to help you find the right pack for your needs.</p>
        <a 
          href="mailto:hello@fieldfare.ie" 
          className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary text-primary-foreground font-serif text-lg hover:bg-primary/90 transition-colors"
        >
          Contact us
        </a>
      </div>
    </div>
  );
}
