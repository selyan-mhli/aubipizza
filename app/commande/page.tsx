import OrderForm from '@/components/OrderForm';

export const metadata = {
  title: 'Commander — AubiPizza Aubignan',
  description: 'Passez votre commande de pizza artisanale à Aubignan : retrait ou livraison.'
};

export default function CommandePage() {
  return (
    <main className="bg-brand-cream min-h-screen">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <header className="mb-10 text-center">
          <p className="text-brand-tomato font-semibold uppercase tracking-widest text-sm">Votre commande</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold mt-2">Finalisez en quelques clics</h1>
          <p className="mt-3 text-brand-charcoal/70">Nous vous rappelons pour confirmer votre commande.</p>
        </header>
        <OrderForm />
      </div>
    </main>
  );
}
