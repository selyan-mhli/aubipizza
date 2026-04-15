import type { Metadata, Viewport } from 'next';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#C1272D'
};
import './globals.css';
import { CartProvider } from '@/lib/cart-context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

export const metadata: Metadata = {
  title: 'AubiPizza — Pizzeria artisanale à Aubignan (84)',
  description:
    "Pizzeria artisanale à Aubignan. Pizzas au feu de bois, ingrédients frais, livraison rapide à Aubignan, Caromb, Sarrians et Carpentras. Commandez en ligne.",
  keywords: ['pizzeria Aubignan', 'pizza Aubignan', 'livraison pizza Vaucluse', 'AubiPizza'],
  openGraph: {
    title: 'AubiPizza — Pizzeria artisanale à Aubignan',
    description: 'Pizzas artisanales au feu de bois, livrées chaudes à Aubignan et alentours.',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'AubiPizza'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>
          <Header />
          {children}
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
