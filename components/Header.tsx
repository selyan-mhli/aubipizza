'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ShoppingBag, Phone, Pizza, Menu, X } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

export default function Header() {
  const { count, setOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '/#carte', label: 'Carte' },
    { href: '/#avis', label: 'Avis' },
    { href: '/#faq', label: 'FAQ' },
    { href: '/#contact', label: 'Contact' }
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-brand-cream/85 border-b border-brand-charcoal/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 py-3 sm:py-4 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-tomato text-white grid place-items-center shadow-md group-hover:rotate-12 transition">
            <Pizza size={18} />
          </span>
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight">AubiPizza</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-brand-tomato transition">{l.label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="tel:+33490000000" className="hidden sm:inline-flex btn-ghost !py-2 !px-4 text-sm">
            <Phone size={16} /> 04 90 00 00 00
          </a>
          <a href="tel:+33490000000" className="sm:hidden w-10 h-10 rounded-full bg-white border border-brand-charcoal/10 grid place-items-center text-brand-tomato" aria-label="Appeler">
            <Phone size={18} />
          </a>
          <button onClick={() => setOpen(true)} className="relative btn-primary !py-2 !px-3 sm:!px-4 text-sm" aria-label="Panier">
            <ShoppingBag size={16} />
            <span className="hidden sm:inline">Panier</span>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-brand-gold text-brand-charcoal text-xs font-bold grid place-items-center">
                {count}
              </span>
            )}
          </button>
          <button onClick={() => setMenuOpen(true)} className="md:hidden w-10 h-10 rounded-full bg-white border border-brand-charcoal/10 grid place-items-center" aria-label="Menu">
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      <div className={`md:hidden fixed inset-0 z-50 transition ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div onClick={() => setMenuOpen(false)} className={`absolute inset-0 bg-black/50 transition-opacity ${menuOpen ? 'opacity-100' : 'opacity-0'}`} />
        <aside className={`absolute top-0 right-0 h-full w-72 max-w-[85%] bg-brand-cream shadow-2xl transition-transform ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between p-5 border-b">
            <span className="font-display text-xl font-bold">Menu</span>
            <button onClick={() => setMenuOpen(false)} aria-label="Fermer" className="w-9 h-9 rounded-full bg-white grid place-items-center">
              <X size={18} />
            </button>
          </div>
          <nav className="flex flex-col p-4 gap-1 text-base font-semibold">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="px-3 py-3 rounded-xl hover:bg-white transition">
                {l.label}
              </a>
            ))}
            <a href="/commande" onClick={() => setMenuOpen(false)} className="btn-primary mt-4">Commander</a>
            <a href="tel:+33490000000" className="btn-ghost mt-2"><Phone size={16} /> 04 90 00 00 00</a>
          </nav>
        </aside>
      </div>
    </header>
  );
}
