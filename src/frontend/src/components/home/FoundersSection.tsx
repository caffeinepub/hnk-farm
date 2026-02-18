import Section from '../common/Section';
import Container from '../common/Container';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

const founders = [
  {
    name: 'Harish Kumar',
    image: '/assets/generated/hnk-founder-1-bw.dim_1000x1200.png',
    quote: 'The land teaches patience, and patience yields purity.',
  },
  {
    name: 'Neelam Sharma',
    image: '/assets/generated/hnk-founder-2-bw.dim_1000x1200.png',
    quote: 'Every harvest is a conversation with nature.',
  },
  {
    name: 'Karan Singh',
    image: '/assets/generated/hnk-founder-3-bw.dim_1000x1200.png',
    quote: 'We grow not just fruit, but a legacy of care.',
  },
];

export default function FoundersSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <Section>
      <Container>
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="section-headline text-center mb-16">The Custodians of the Orchard</h2>

          <div className="grid md:grid-cols-3 gap-12">
            {founders.map((founder) => (
              <div key={founder.name} className="text-center">
                <div className="aspect-[5/6] overflow-hidden rounded-sm mb-6 grayscale">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-serif text-charcoal mb-2">{founder.name}</h3>
                <div className="w-8 h-px bg-gold mx-auto mb-4" />
                <p className="text-sm text-charcoal/70 italic">"{founder.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
