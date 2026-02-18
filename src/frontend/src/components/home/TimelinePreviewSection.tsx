import Section from '../common/Section';
import Container from '../common/Container';
import { useSequentialReveal } from '../../hooks/useSequentialReveal';

const phases = [
  { name: 'Winter', description: 'The orchard rests beneath snow' },
  { name: 'Spring', description: 'Blossoms awaken the trees' },
  { name: 'Summer', description: 'Fruit ripens in mountain sun' },
  { name: 'Harvest', description: 'The season of gathering' },
];

export default function TimelinePreviewSection() {
  const { ref, visibleItems } = useSequentialReveal<HTMLDivElement>(phases.length, 300);

  return (
    <Section background="cream">
      <Container>
        <div ref={ref}>
          <h2 className="section-headline text-center mb-16">The Ritual of Growth</h2>

          <div className="relative max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              {phases.map((phase, index) => (
                <div
                  key={phase.name}
                  className={`flex flex-col items-center transition-all duration-700 ${
                    visibleItems.includes(index)
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full mb-4 transition-all duration-500 ${
                      visibleItems.includes(index) ? 'bg-gold scale-100' : 'bg-gold/30 scale-75'
                    }`}
                  />
                  <p className="text-sm font-serif text-charcoal mb-2">{phase.name}</p>
                  <p className="text-xs text-charcoal/60 text-center max-w-[120px]">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="absolute top-[8px] left-0 right-0 h-px bg-gold/30" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
