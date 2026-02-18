import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import Container from '../components/common/Container';
import Section from '../components/common/Section';
import QuantitySelector from '../components/products/QuantitySelector';
import RelatedProducts from '../components/products/RelatedProducts';
import ReservationForm from '../components/reservations/ReservationForm';
import { getProductById } from '../data/products';
import { Badge } from '../components/ui/badge';

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/collection/$productId' });
  const navigate = useNavigate();
  const product = getProductById(productId);
  const [quantity, setQuantity] = useState(5);

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif text-charcoal mb-4">Product Not Found</h1>
          <button
            onClick={() => navigate({ to: '/collection' })}
            className="text-gold hover:text-gold/80 transition-colors underline"
          >
            Return to Collection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <Section>
        <Container>
          <div className="grid md:grid-cols-2 gap-16 mb-24">
            <div className="relative aspect-square overflow-hidden rounded-sm">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.limitedHarvest && (
                <Badge className="absolute top-6 right-6 bg-gold/90 text-charcoal border-0">
                  Limited Harvest
                </Badge>
              )}
            </div>

            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-serif text-charcoal mb-4">{product.name}</h1>
                <p className="text-charcoal/70 mb-6">Harvest Window: {product.harvestWindow}</p>

                <div className="space-y-4 mb-8">
                  <div>
                    <h3 className="text-sm font-semibold text-charcoal/60 uppercase tracking-wide mb-2">
                      Tasting Notes
                    </h3>
                    <p className="text-charcoal">{product.tastingNotes}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-charcoal/60 uppercase tracking-wide mb-2">
                      Elevation
                    </h3>
                    <p className="text-charcoal">{product.elevation}</p>
                  </div>
                </div>

                <div className="w-full h-px bg-charcoal/10 my-8" />

                <div className="space-y-6">
                  <div>
                    <Label className="text-charcoal mb-3 block">Quantity (kg)</Label>
                    <QuantitySelector value={quantity} onChange={setQuantity} />
                  </div>

                  <ReservationForm
                    productType={product.fruitType}
                    quantity={quantity}
                    productName={product.name}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-charcoal/10 pt-16 mb-16">
            <div className="max-w-3xl mx-auto space-y-12">
              <div>
                <h3 className="text-2xl font-serif text-charcoal mb-4">From Bloom to Harvest</h3>
                <p className="editorial-text">
                  Each {product.name.toLowerCase()} begins as a delicate blossom in spring,
                  nurtured through summer's warmth, and harvested at peak ripeness. Our
                  pesticide-free approach ensures that every fruit carries the pure essence of the
                  Himalayas.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-charcoal mb-4">Soil Philosophy</h3>
                <p className="editorial-text">
                  For four decades, we have enriched our soil naturally, allowing it to breathe and
                  regenerate. This living earth, combined with mountain spring water and clean air,
                  creates fruit of exceptional character and vitality.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-charcoal/10 pt-16">
            <RelatedProducts currentProductId={product.id} />
          </div>
        </Container>
      </Section>
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={`text-sm font-medium ${className}`}>{children}</label>;
}
