import { Phone, MapPin, Clock, Truck } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="bg-brand-charcoal text-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 grid md:grid-cols-2 gap-10 md:gap-12 items-start">
        <div>
          <p className="text-brand-gold font-semibold uppercase tracking-widest text-sm">Contact</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2">On vous attend à Aubignan</h2>
          <p className="mt-4 text-white/70 max-w-md">Une question, une envie, une commande spéciale ? Appelez-nous, on se fait un plaisir de vous répondre.</p>

          <div className="mt-8 space-y-5">
            <a href="tel:+33490000000" className="flex items-center gap-4 group">
              <span className="w-12 h-12 rounded-xl bg-brand-tomato/20 grid place-items-center text-brand-tomato group-hover:bg-brand-tomato group-hover:text-white transition">
                <Phone size={20} />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-white/50">Téléphone</div>
                <div className="font-bold text-lg">04 90 00 00 00</div>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-xl bg-brand-gold/20 grid place-items-center text-brand-gold">
                <MapPin size={20} />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-white/50">Adresse</div>
                <div className="font-bold">12 rue de la République, 84810 Aubignan</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-xl bg-brand-basil/20 grid place-items-center text-brand-basil">
                <Clock size={20} />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-white/50">Horaires</div>
                <div className="font-bold">Mar–Dim · 18h–22h</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-xl bg-white/10 grid place-items-center">
                <Truck size={20} />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-white/50">Zone de livraison</div>
                <div className="font-bold">Aubignan, Caromb, Loriol, Sarrians, Carpentras (7 km)</div>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden aspect-square md:aspect-auto md:h-[450px] shadow-2xl">
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=5.025%2C44.095%2C5.055%2C44.115&layer=mapnik&marker=44.105%2C5.040"
            className="w-full h-full border-0"
            loading="lazy"
            title="Plan AubiPizza Aubignan"
          />
        </div>
      </div>
    </section>
  );
}
