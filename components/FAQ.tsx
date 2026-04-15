'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faq } from '@/lib/faq';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 sm:px-5 py-14 sm:py-20">
      <div className="text-center mb-12">
        <p className="text-brand-tomato font-semibold uppercase tracking-widest text-sm">Questions fréquentes</p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2">On vous répond</h2>
      </div>
      <div className="space-y-3">
        {faq.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="bg-white rounded-2xl border border-brand-charcoal/5 overflow-hidden">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold hover:bg-brand-cream transition"
              >
                <span>{f.q}</span>
                <ChevronDown className={`transition ${isOpen ? 'rotate-180 text-brand-tomato' : ''}`} size={20} />
              </button>
              <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-brand-charcoal/70">{f.r}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
