import Section from '../common/Section';
import Container from '../common/Container';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

const testimonials = [
  {
    quote: 'The finest apples we have tasted. Pure, crisp, and full of character.',
    location: 'Delhi',
  },
  {
    quote: 'A revelation in fruit. You can taste the mountain air in every bite.',
    location: 'Mumbai',
  },
  {
    quote: 'HNK Farm has redefined what we expect from our produce. Simply exceptional.',
    location: 'Bangalore',
  },
];

export default function TestimonialsSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <Section background="cream">
      <Container>
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="section-headline text-center mb-16">From Our Patrons</h2>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="text-center">
                <p className="text-lg font-serif text-charcoal/90 italic mb-4">
                  "{testimonial.quote}"
                </p>
                <p className="text-sm text-charcoal/60">— {testimonial.location}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
