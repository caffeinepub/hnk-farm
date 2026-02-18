import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useParallax } from '../hooks/useParallax';

const phases = [
  {
    season: 'Winter',
    image: '/assets/generated/hnk-journey-winter.dim_2400x1400.png',
    title: 'The Season of Rest',
    description:
      'Beneath the Himalayan snow, the orchard sleeps. The trees gather strength, their roots deep in the frozen earth. This is the time of patience, when nature prepares for renewal.',
  },
  {
    season: 'Spring',
    image: '/assets/generated/hnk-journey-spring.dim_2400x1400.png',
    title: 'The Awakening',
    description:
      'As warmth returns to the mountains, blossoms emerge like whispered promises. Each flower holds the potential of fruit, delicate and fleeting. We tend them with reverence, knowing that abundance begins here.',
  },
  {
    season: 'Summer',
    image: '/assets/generated/hnk-journey-summer.dim_2400x1400.png',
    title: 'The Ripening',
    description:
      'Under the mountain sun, fruit swells and sweetens. The orchard hums with life - bees, birds, and the quiet work of growth. We watch, we wait, we protect. Nature does not hurry, and neither do we.',
  },
  {
    season: 'Harvest',
    image: '/assets/generated/hnk-journey-harvest.dim_2400x1400.png',
    title: 'The Gathering',
    description:
      'The season of fulfillment arrives. Each fruit is picked by hand, with care and gratitude. This is the culmination of a year\'s devotion - the moment when the orchard\'s gift becomes yours.',
  },
];

function JourneyPhase({
  phase,
  index,
}: {
  phase: typeof phases[0];
  index: number;
}) {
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
          backgroundImage: `url(${phase.image})`,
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
          <p className="text-gold text-sm tracking-widest uppercase mb-4">{phase.season}</p>
          <h2 className="text-5xl md:text-6xl font-serif mb-6">{phase.title}</h2>
          <p className="text-lg text-white/90 leading-relaxed">{phase.description}</p>
        </div>
      </div>
    </section>
  );
}

export default function JourneyPage() {
  return (
    <div className="pt-20">
      {phases.map((phase, index) => (
        <JourneyPhase key={phase.season} phase={phase} index={index} />
      ))}
    </div>
  );
}
