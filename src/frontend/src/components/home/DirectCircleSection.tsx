import Section from '../common/Section';
import Container from '../common/Container';
import DirectCircleForm from '../forms/DirectCircleForm';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

export default function DirectCircleSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <Section background="estate-green">
      <Container>
        <div
          ref={ref}
          className={`max-w-2xl mx-auto transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="section-headline mb-6">Join the Direct Circle</h2>
            <div className="space-y-2 text-charcoal/80">
              <p>Speak to Our Growers</p>
              <p>Request Seasonal Harvest</p>
              <p>Private Farm Visits</p>
            </div>
          </div>

          <DirectCircleForm />
        </div>
      </Container>
    </Section>
  );
}
