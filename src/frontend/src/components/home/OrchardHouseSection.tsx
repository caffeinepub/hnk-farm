import Section from '../common/Section';
import Container from '../common/Container';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

export default function OrchardHouseSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <Section id="orchard" background="cream">
      <Container>
        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-16 items-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="aspect-[4/5] overflow-hidden rounded-sm">
            <img
              src="/assets/generated/hnk-orchard-house-portrait.dim_1600x2000.png"
              alt="The Orchard House"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-gold text-sm tracking-widest uppercase mb-4">Since 1986</p>
              <h2 className="section-headline mb-4">A Family Orchard</h2>
              <h3 className="text-2xl font-serif text-charcoal/80 mb-6">Founded on Health</h3>
              <div className="w-16 h-px bg-gold mb-6" />
              <p className="editorial-text">
                "In the shadow of the Himalayas, our family has tended these orchards for four
                decades. Every tree, every fruit, carries the wisdom of pesticide-free farming and
                the purity of mountain air. This is not just agriculture—it is a commitment to
                health, to heritage, and to the land that sustains us."
              </p>
            </div>

            <button className="gold-button">Read More</button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
