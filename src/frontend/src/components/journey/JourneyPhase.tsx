import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import { useParallax } from '../../hooks/useParallax';

interface JourneyPhaseProps {
  season: string;
  image: string;
  title: string;
  description: string;
  index: number;
}

export default function JourneyPhase({
  season,
  image,
  title,
  description,
  index,
}: JourneyPhaseProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const parallaxOffset = useParallax(0.3);
  const parallaxDirection = index % 2 === 0 ? 1 : -1;

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${image})`,
          transform: `translateY(${parallaxOffset * parallaxDirection}px)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 to-charcoal/30" />

      <div
        className={`relative z-10 container-luxury text-white transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-gold text-sm tracking-widest uppercase mb-4">{season}</p>
          <h2 className="text-5xl md:text-6xl font-serif mb-6">{title}</h2>
          <p className="text-lg text-white/90 leading-relaxed">{description}</p>
        </div>
      </div>
    </section>
  );
}
