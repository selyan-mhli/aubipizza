'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { CartItem } from '@/types';

interface CartCtx {
  items: CartItem[];
  add: (item: Omit<CartItem, 'id' | 'quantite'>) => void;
  updateQty: (id: string, q: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  total: number;
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem('aubipizza-cart');
    if (raw) try { setItems(JSON.parse(raw)); } catch {}
  }, []);
  useEffect(() => { localStorage.setItem('aubipizza-cart', JSON.stringify(items)); }, [items]);

  const add: CartCtx['add'] = (item) => {
    setItems((prev) => {
      const key = `${item.pizzaId}-${item.taille}`;
      const existing = prev.find((p) => p.id === key);
      if (existing) return prev.map((p) => p.id === key ? { ...p, quantite: p.quantite + 1 } : p);
      return [...prev, { ...item, id: key, quantite: 1 }];
    });
    setOpen(true);
  };
  const updateQty = (id: string, q: number) =>
    setItems((prev) => q <= 0 ? prev.filter((p) => p.id !== id) : prev.map((p) => p.id === id ? { ...p, quantite: q } : p));
  const remove = (id: string) => setItems((prev) => prev.filter((p) => p.id !== id));
  const clear = () => setItems([]);

  const total = items.reduce((s, i) => s + i.prix * i.quantite, 0);
  const count = items.reduce((s, i) => s + i.quantite, 0);

  return <Ctx.Provider value={{ items, add, updateQty, remove, clear, total, count, open, setOpen }}>{children}</Ctx.Provider>;
}

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart hors provider');
  return c;
};
