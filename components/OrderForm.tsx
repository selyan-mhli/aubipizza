'use client';
import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

type Mode = 'retrait' | 'livraison';

export default function OrderForm() {
  const { items, total, clear } = useCart();
  const [mode, setMode] = useState<Mode>('retrait');
  const [form, setForm] = useState({ nom: '', tel: '', email: '', adresse: '', ville: 'Aubignan', cp: '', creneau: '', notes: '' });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const fraisLivraison = mode === 'livraison' && total < 25 ? 3 : 0;
  const grandTotal = total + fraisLivraison;

  function validate() {
    const e: Record<string, string> = {};
    if (!form.nom.trim()) e.nom = 'Requis';
    if (!/^[0-9 +.\-()]{8,}$/.test(form.tel)) e.tel = 'Téléphone invalide';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Email invalide';
    if (!form.creneau) e.creneau = 'Choisissez un créneau';
    if (mode === 'livraison') {
      if (!form.adresse.trim()) e.adresse = 'Requis';
      if (!/^\d{5}$/.test(form.cp)) e.cp = 'Code postal invalide';
    }
    if (items.length === 0) e.panier = 'Votre panier est vide';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    console.log('Commande AubiPizza', { mode, form, items, grandTotal });
    setSent(true);
    clear();
  }

  if (sent) {
    return (
      <div className="bg-white rounded-3xl p-10 text-center shadow-lg max-w-xl mx-auto animate-fade-up">
        <CheckCircle2 className="mx-auto text-brand-basil" size={64} />
        <h2 className="font-display text-3xl font-bold mt-4">Commande envoyée !</h2>
        <p className="mt-3 text-brand-charcoal/70">Merci {form.nom || ''} 🍕 — nous vous rappelons sous quelques minutes au <strong>{form.tel}</strong> pour confirmer votre commande.</p>
        <a href="/" className="btn-ghost mt-6">Retour à l'accueil</a>
      </div>
    );
  }

  const input = 'w-full bg-brand-cream rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-tomato';

  return (
    <form onSubmit={onSubmit} className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="font-display text-2xl font-bold mb-4">1. Mode de commande</h3>
          <div className="grid grid-cols-2 gap-3">
            {(['retrait', 'livraison'] as Mode[]).map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => setMode(m)}
                className={`p-4 rounded-2xl border-2 text-left transition ${mode === m ? 'border-brand-tomato bg-brand-tomato/5' : 'border-brand-charcoal/10 hover:border-brand-tomato/40'}`}
              >
                <div className="font-bold capitalize">{m === 'retrait' ? 'Retrait sur place' : 'Livraison'}</div>
                <div className="text-xs text-brand-charcoal/60 mt-1">
                  {m === 'retrait' ? 'Gratuit, prêt en 20 min' : total >= 25 ? 'Offerte dès 25€' : '3€ (offerte dès 25€)'}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="font-display text-2xl font-bold mb-4">2. Vos coordonnées</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold">Nom complet *</label>
              <input className={input} value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
              {errors.nom && <p className="text-xs text-brand-tomato mt-1">{errors.nom}</p>}
            </div>
            <div>
              <label className="text-xs font-semibold">Téléphone *</label>
              <input className={input} value={form.tel} onChange={(e) => setForm({ ...form, tel: e.target.value })} placeholder="06 ..." />
              {errors.tel && <p className="text-xs text-brand-tomato mt-1">{errors.tel}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold">Email (optionnel)</label>
              <input type="email" className={input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              {errors.email && <p className="text-xs text-brand-tomato mt-1">{errors.email}</p>}
            </div>
            {mode === 'livraison' && (
              <>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold">Adresse *</label>
                  <input className={input} value={form.adresse} onChange={(e) => setForm({ ...form, adresse: e.target.value })} />
                  {errors.adresse && <p className="text-xs text-brand-tomato mt-1">{errors.adresse}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold">Code postal *</label>
                  <input className={input} value={form.cp} onChange={(e) => setForm({ ...form, cp: e.target.value })} />
                  {errors.cp && <p className="text-xs text-brand-tomato mt-1">{errors.cp}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold">Ville *</label>
                  <input className={input} value={form.ville} onChange={(e) => setForm({ ...form, ville: e.target.value })} />
                </div>
              </>
            )}
            <div>
              <label className="text-xs font-semibold">Créneau souhaité *</label>
              <select className={input} value={form.creneau} onChange={(e) => setForm({ ...form, creneau: e.target.value })}>
                <option value="">Choisir…</option>
                <option>Dès que possible</option>
                <option>19h00</option><option>19h30</option><option>20h00</option>
                <option>20h30</option><option>21h00</option><option>21h30</option>
              </select>
              {errors.creneau && <p className="text-xs text-brand-tomato mt-1">{errors.creneau}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold">Notes (allergies, étage…)</label>
              <textarea className={input} rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>
          </div>
        </div>
      </div>

      <aside className="bg-white rounded-3xl p-6 shadow-sm h-fit lg:sticky lg:top-24">
        <h3 className="font-display text-2xl font-bold mb-4">Récapitulatif</h3>
        {items.length === 0 ? (
          <p className="text-sm text-brand-charcoal/60">Ajoutez des pizzas depuis la carte.</p>
        ) : (
          <ul className="space-y-3 mb-4 text-sm">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between">
                <span>{i.quantite}× {i.nom} <span className="text-brand-charcoal/50">({i.taille})</span></span>
                <span className="font-semibold">{(i.prix * i.quantite).toFixed(2)}€</span>
              </li>
            ))}
          </ul>
        )}
        <div className="border-t pt-3 space-y-2 text-sm">
          <div className="flex justify-between"><span>Sous-total</span><span>{total.toFixed(2)}€</span></div>
          {mode === 'livraison' && (
            <div className="flex justify-between"><span>Livraison</span><span>{fraisLivraison === 0 ? 'Offerte' : fraisLivraison + '€'}</span></div>
          )}
          <div className="flex justify-between text-lg pt-2 border-t">
            <span className="font-bold">Total</span>
            <span className="font-display font-bold text-brand-tomato">{grandTotal.toFixed(2)}€</span>
          </div>
        </div>
        {errors.panier && <p className="text-xs text-brand-tomato mt-3">{errors.panier}</p>}
        <button type="submit" className="btn-primary w-full mt-5">Envoyer la commande</button>
        <p className="text-xs text-brand-charcoal/50 mt-3 text-center">Paiement sur place ou à la livraison.</p>
      </aside>
    </form>
  );
}
