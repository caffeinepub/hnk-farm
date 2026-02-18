import { ChevronDown } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export default function HeroSection() {
  const navigate = useNavigate();

  const scrollToOrchard = () => {
    const element = document.getElementById('orchard');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/assets/generated/hnk-hero-orchard.dim_2400x1400.png)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-charcoal/40" />

      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <h1 className="hero-headline mb-6">
          Estate-Grown in the Himalayas
        </h1>
        <p className="hero-subheadline mb-12">
          Four Decades of Pesticide-Free Farming
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={scrollToOrchard} className="gold-button">
            Explore the Orchard
          </button>
          <button
            onClick={() => navigate({ to: '/collection' })}
            className="gold-button gold-button-filled"
          >
            Reserve
          </button>
        </div>
      </div>

      <button
        onClick={scrollToOrchard}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-all animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
