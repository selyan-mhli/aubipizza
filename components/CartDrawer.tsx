'use client';
import Link from 'next/link';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

export default function CartDrawer() {
  const { items, open, setOpen, updateQty, remove, total } = useCart();
  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-5 border-b">
          <h3 className="font-display text-2xl font-bold flex items-center gap-2"><ShoppingBag size={20} /> Votre panier</h3>
          <button onClick={() => setOpen(false)} aria-label="Fermer" className="p-2 hover:bg-brand-cream rounded-full"><X size={20} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 && (
            <div className="text-center text-brand-charcoal/60 py-16">
              <div className="text-5xl mb-3">🍕</div>
              Votre panier est vide.
            </div>
          )}
          {items.map((i) => (
            <div key={i.id} className="flex gap-3 bg-brand-cream rounded-2xl p-3">
              <img src={i.image} alt={i.nom} className="w-20 h-20 rounded-xl object-cover" />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold">{i.nom}</div>
                    <div className="text-xs text-brand-charcoal/60">{i.taille}</div>
                  </div>
                  <button onClick={() => remove(i.id)} className="text-brand-charcoal/40 hover:text-brand-tomato" aria-label="Supprimer"><Trash2 size={16} /></button>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-white rounded-full p-1">
                    <button onClick={() => updateQty(i.id, i.quantite - 1)} className="w-7 h-7 rounded-full hover:bg-brand-cream grid place-items-center" aria-label="Moins"><Minus size={14} /></button>
                    <span className="w-6 text-center font-semibold text-sm">{i.quantite}</span>
                    <button onClick={() => updateQty(i.id, i.quantite + 1)} className="w-7 h-7 rounded-full hover:bg-brand-cream grid place-items-center" aria-label="Plus"><Plus size={14} /></button>
                  </div>
                  <div className="font-bold text-brand-tomato">{(i.prix * i.quantite).toFixed(2)}€</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="border-t p-5 space-y-3">
            <div className="flex justify-between text-lg">
              <span className="font-semibold">Total</span>
              <span className="font-display font-bold text-brand-tomato text-2xl">{total.toFixed(2)}€</span>
            </div>
            <Link href="/commande" onClick={() => setOpen(false)} className="btn-primary w-full">Passer commande</Link>
          </div>
        )}
      </aside>
    </>
  );
}
