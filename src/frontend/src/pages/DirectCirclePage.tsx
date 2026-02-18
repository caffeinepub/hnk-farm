import Container from '../components/common/Container';
import Section from '../components/common/Section';
import DirectCircleForm from '../components/forms/DirectCircleForm';

export default function DirectCirclePage() {
  return (
    <div className="pt-20">
      <Section background="estate-green">
        <Container>
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="section-headline mb-6">Join the Direct Circle</h1>
              <div className="space-y-3 text-charcoal/80 text-lg">
                <p>Speak Directly to Our Growers</p>
                <p>Request Seasonal Harvest Allocations</p>
                <p>Arrange Private Farm Visits</p>
              </div>
              <div className="w-16 h-px bg-gold mx-auto mt-8" />
            </div>

            <div className="bg-white/30 backdrop-blur-sm p-8 rounded-sm">
              <DirectCircleForm />
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
