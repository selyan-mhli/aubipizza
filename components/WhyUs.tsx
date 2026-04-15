import { Wheat, Truck, Heart, Leaf } from 'lucide-react';

const items = [
  { icon: Wheat, title: 'Pâte maison', text: 'Pétrie chaque matin et maturée 48h pour une digestion légère.' },
  { icon: Leaf, title: 'Produits frais', text: 'Tomates, légumes et fromages sélectionnés chez nos producteurs locaux.' },
  { icon: Truck, title: 'Livraison Aubignan', text: 'Chez vous chaud en 20–30 minutes, dans un rayon de 7 km.' },
  { icon: Heart, title: 'Passion artisanale', text: "Un pizzaiolo passionné, au feu de bois, comme en Italie." }
];

export default function WhyUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-5 py-14 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-brand-tomato font-semibold uppercase tracking-widest text-sm">Pourquoi AubiPizza ?</p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2">Le goût authentique, près de chez vous</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="bg-white rounded-2xl p-6 card-hover border border-brand-charcoal/5">
            <div className="w-12 h-12 rounded-xl bg-brand-tomato/10 grid place-items-center text-brand-tomato mb-4">
              <Icon size={22} />
            </div>
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="mt-2 text-sm text-brand-charcoal/70">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
