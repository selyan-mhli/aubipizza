import { Star, Quote } from 'lucide-react';
import { reviews } from '@/lib/reviews';

export default function Reviews() {
  return (
    <section id="avis" className="bg-gradient-to-b from-brand-cream to-amber-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="text-center mb-14">
          <p className="text-brand-tomato font-semibold uppercase tracking-widest text-sm">Ils nous font confiance</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2">Les avis de nos clients</h2>
          <div className="mt-4 flex items-center justify-center gap-2 text-brand-gold">
            {[...Array(5)].map((_, i) => <Star key={i} size={22} fill="currentColor" />)}
            <span className="text-brand-charcoal font-bold ml-2">4,9/5</span>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm card-hover relative">
              <Quote className="absolute -top-3 left-6 text-brand-tomato/20" size={40} />
              <div className="flex text-brand-gold mb-3">
                {[...Array(r.note)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
              </div>
              <p className="text-sm text-brand-charcoal/80 leading-relaxed">"{r.texte}"</p>
              <div className="mt-4 pt-4 border-t border-brand-charcoal/5">
                <div className="font-bold text-sm">{r.nom}</div>
                <div className="text-xs text-brand-charcoal/50">{r.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
