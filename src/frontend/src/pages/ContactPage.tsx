import Container from '../components/common/Container';
import Section from '../components/common/Section';

export default function ContactPage() {
  return (
    <div className="pt-20">
      <Section>
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="section-headline mb-8">Contact</h1>

            <div className="space-y-8 text-left">
              <div>
                <h3 className="text-xl font-serif text-charcoal mb-3">Location</h3>
                <p className="text-charcoal/70">
                  HNK Farm
                  <br />
                  Shimla, Himachal Pradesh
                  <br />
                  India
                </p>
              </div>

              <div>
                <h3 className="text-xl font-serif text-charcoal mb-3">Visit Us</h3>
                <p className="editorial-text">
                  We welcome visitors to experience our orchard firsthand. To arrange a private
                  farm visit, please submit a request through our Direct Circle page.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-serif text-charcoal mb-3">Inquiries</h3>
                <p className="editorial-text">
                  For harvest reservations, wholesale inquiries, or general questions, please use
                  the Direct Circle form to reach our team directly.
                </p>
              </div>
            </div>

            <div className="mt-12">
              <a
                href="/direct-circle"
                className="gold-button inline-block"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
