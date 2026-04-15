'use client';
import { useState } from 'react';
import { Flame, Leaf, Star, Plus } from 'lucide-react';
import type { Pizza } from '@/types';
import { useCart } from '@/lib/cart-context';

export default function PizzaCard({ pizza }: { pizza: Pizza }) {
  const [taille, setTaille] = useState(pizza.tailles[0]);
  const { add } = useCart();

  return (
    <article className="bg-white rounded-3xl overflow-hidden card-hover border border-brand-charcoal/5 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-cream">
        <img src={pizza.image} alt={pizza.nom} className="w-full h-full object-cover transition duration-500 hover:scale-110" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          {pizza.populaire && (
            <span className="bg-brand-gold text-brand-charcoal text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              <Star size={12} fill="currentColor" /> Populaire
            </span>
          )}
          {pizza.vegetarienne && (
            <span className="bg-brand-basil text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              <Leaf size={12} /> Végé
            </span>
          )}
          {pizza.epicee && (
            <span className="bg-brand-tomato text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              <Flame size={12} /> Épicée
            </span>
          )}
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-2xl font-bold">{pizza.nom}</h3>
        <p className="text-sm text-brand-charcoal/70 mt-1 line-clamp-2">{pizza.description}</p>
        <p className="text-xs text-brand-charcoal/50 mt-2 italic">{pizza.ingredients.join(' · ')}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {pizza.tailles.map((t) => (
            <button
              key={t.taille}
              onClick={() => setTaille(t)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition ${
                taille.taille === t.taille
                  ? 'bg-brand-charcoal text-white border-brand-charcoal'
                  : 'bg-white text-brand-charcoal/70 border-brand-charcoal/15 hover:border-brand-tomato'
              }`}
            >
              {t.taille} · {t.prix.toFixed(2)}€
            </button>
          ))}
        </div>

        <div className="mt-auto pt-5 flex items-center justify-between">
          <div>
            <span className="text-xs text-brand-charcoal/50">À partir de</span>
            <div className="font-display font-bold text-2xl text-brand-tomato">{taille.prix.toFixed(2)}€</div>
          </div>
          <button
            onClick={() => add({ pizzaId: pizza.id, nom: pizza.nom, taille: taille.taille, prix: taille.prix, image: pizza.image })}
            className="btn-primary !py-2.5 !px-4 text-sm"
            aria-label={`Ajouter ${pizza.nom} au panier`}
          >
            <Plus size={16} /> Ajouter
          </button>
        </div>
      </div>
    </article>
  );
}
