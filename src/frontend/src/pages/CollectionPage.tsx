import { useNavigate } from '@tanstack/react-router';
import Container from '../components/common/Container';
import Section from '../components/common/Section';
import { products } from '../data/products';
import { Badge } from '../components/ui/badge';

export default function CollectionPage() {
  const navigate = useNavigate();

  return (
    <div className="pt-20">
      <Section>
        <Container>
          <div className="text-center mb-16">
            <h1 className="section-headline mb-6">The Collection</h1>
            <p className="editorial-text max-w-2xl mx-auto">
              Our seasonal fruits, grown at 6,500 feet in the Himalayas. Each variety reflects
              four decades of pesticide-free farming and the purity of mountain terroir.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {products.map((product) => (
              <div
                key={product.id}
                className="group cursor-pointer"
                onClick={() => navigate({ to: `/collection/${product.id}` })}
              >
                <div className="relative aspect-square overflow-hidden rounded-sm mb-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.limitedHarvest && (
                    <Badge className="absolute top-4 right-4 bg-gold/90 text-charcoal border-0">
                      Limited Harvest
                    </Badge>
                  )}
                </div>

                <h3 className="text-xl font-serif text-charcoal mb-2">{product.name}</h3>
                <p className="text-sm text-charcoal/60 mb-2">Harvest: {product.harvestMonth}</p>
                <p className="text-sm text-charcoal/80 mb-4">{product.tastingNotes}</p>

                <button className="text-sm text-gold hover:text-gold/80 transition-colors underline-grow">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
