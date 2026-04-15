import Hero from '@/components/Hero';
import WhyUs from '@/components/WhyUs';
import MenuSection from '@/components/MenuSection';
import Reviews from '@/components/Reviews';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <WhyUs />
      <MenuSection />
      <Reviews />
      <FAQ />
      <Contact />
    </main>
  );
}
