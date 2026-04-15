import { Pizza } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-white/70 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 py-12 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="w-9 h-9 rounded-full bg-brand-tomato grid place-items-center"><Pizza size={18} /></span>
            <span className="font-display text-xl font-bold">AubiPizza</span>
          </div>
          <p className="mt-3 text-white/60">Pizzeria artisanale au feu de bois, au cœur d'Aubignan depuis 2015.</p>
        </div>
        <div>
          <div className="text-white font-bold mb-3">Navigation</div>
          <ul className="space-y-2">
            <li><a href="/#carte" className="hover:text-white">Notre carte</a></li>
            <li><a href="/#avis" className="hover:text-white">Avis clients</a></li>
            <li><a href="/#faq" className="hover:text-white">FAQ</a></li>
            <li><a href="/commande" className="hover:text-white">Commander</a></li>
          </ul>
        </div>
        <div>
          <div className="text-white font-bold mb-3">Contact</div>
          <ul className="space-y-2">
            <li>12 rue de la République</li>
            <li>84810 Aubignan</li>
            <li><a href="tel:+33490000000" className="hover:text-white">04 90 00 00 00</a></li>
            <li>contact@aubipizza.fr</li>
          </ul>
        </div>
        <div>
          <div className="text-white font-bold mb-3">Horaires</div>
          <ul className="space-y-2">
            <li>Lundi — Fermé</li>
            <li>Mardi — Dimanche</li>
            <li>18h00 — 22h00</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} AubiPizza · Pizzeria à Aubignan · Tous droits réservés
      </div>
    </footer>
  );
}
