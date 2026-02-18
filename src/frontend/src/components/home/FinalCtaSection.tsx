import { useNavigate } from '@tanstack/react-router';
import Section from '../common/Section';
import Container from '../common/Container';
import GoldButton from '../common/GoldButton';

export default function FinalCtaSection() {
  const navigate = useNavigate();

  return (
    <Section>
      <Container>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="section-headline mb-6">Reserve Your Harvest</h2>
          <p className="editorial-text mb-8">
            Our seasonal fruits are available in limited quantities. Reserve your selection today
            and experience the purity of Himalayan orchards.
          </p>
          <GoldButton onClick={() => navigate({ to: '/collection' })} variant="filled">
            View Collection
          </GoldButton>
        </div>
      </Container>
    </Section>
  );
}
