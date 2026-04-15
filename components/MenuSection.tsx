'use client';
import { useMemo, useState } from 'react';
import { pizzas, categories } from '@/lib/pizzas';
import PizzaCard from './PizzaCard';

type Filter = 'Toutes' | typeof categories[number];

export default function MenuSection() {
  const [filter, setFilter] = useState<Filter>('Toutes');
  const filtered = useMemo(
    () => (filter === 'Toutes' ? pizzas : pizzas.filter((p) => p.categorie === filter)),
    [filter]
  );
  const populaires = pizzas.filter((p) => p.populaire);

  return (
    <section id="carte" className="mx-auto max-w-7xl px-4 sm:px-5 py-14 sm:py-20">
      <div className="mb-14">
        <p className="text-brand-tomato font-semibold uppercase tracking-widest text-sm">Nos pizzas du moment</p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2">Les incontournables</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-16 sm:mb-20">
        {populaires.map((p) => <PizzaCard key={p.id} pizza={p} />)}
      </div>

      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-brand-tomato font-semibold uppercase tracking-widest text-sm">La carte</p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2">Toutes nos pizzas</h2>
      </div>

      <div className="flex md:justify-center gap-2 mb-10 overflow-x-auto -mx-4 px-4 pb-2 snap-x snap-mandatory md:flex-wrap md:overflow-visible">
        {(['Toutes', ...categories] as Filter[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`shrink-0 snap-start px-4 py-2 rounded-full text-sm font-semibold transition whitespace-nowrap ${
              filter === cat
                ? 'bg-brand-tomato text-white shadow-md'
                : 'bg-white text-brand-charcoal/70 hover:bg-brand-tomato/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filtered.map((p) => <PizzaCard key={p.id} pizza={p} />)}
      </div>
    </section>
  );
}
