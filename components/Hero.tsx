import { Flame, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-cream via-amber-50 to-orange-100" />
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-brand-tomato/10 rounded-full blur-3xl -z-10" />
      <div className="mx-auto max-w-7xl px-4 sm:px-5 py-14 sm:py-20 md:py-28 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        <div className="animate-fade-up text-center md:text-left">
          <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-brand-tomato/20 rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-brand-tomato">
            <Flame size={14} /> Pizzeria artisanale à Aubignan
          </span>
          <h1 className="mt-4 sm:mt-5 font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
            La vraie pizza, <span className="text-brand-tomato">au feu de bois</span>.
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-brand-charcoal/70 max-w-xl mx-auto md:mx-0">
            Des pâtes fines, des ingrédients frais du Vaucluse et le savoir-faire d'un pizzaiolo passionné. Commandez en ligne, on s'occupe du reste.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
            <a href="#carte" className="btn-primary">Voir la carte</a>
            <a href="/commande" className="btn-ghost">Commander</a>
          </div>
          <div className="mt-6 sm:mt-8 flex items-center gap-3 sm:gap-4 text-sm text-brand-charcoal/70 justify-center md:justify-start">
            <div className="flex text-brand-gold">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <span><strong>4,9/5</strong> · + de 400 avis</span>
          </div>
        </div>
        <div className="relative animate-fade-up [animation-delay:.2s] order-first md:order-last">
          <div className="relative aspect-square max-w-xs sm:max-w-md mx-auto">
            <div className="absolute inset-0 bg-brand-tomato rounded-full blur-2xl opacity-20 animate-float" />
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"
              alt="Pizza artisanale AubiPizza"
              className="relative rounded-full object-cover w-full h-full shadow-2xl ring-8 ring-white"
            />
            <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 bg-white rounded-2xl shadow-xl p-3 sm:p-4 flex items-center gap-2 sm:gap-3 animate-float [animation-delay:.5s]">
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-basil/10 grid place-items-center">🍕</span>
              <div>
                <div className="text-[10px] sm:text-xs text-brand-charcoal/60">Livraison rapide</div>
                <div className="font-bold text-sm sm:text-base">20–30 min</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
