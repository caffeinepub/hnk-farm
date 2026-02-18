import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import Section from '../common/Section';
import Container from '../common/Container';
import { products } from '../../data/products';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';
import { Badge } from '../ui/badge';

type Category = 'apple' | 'pear' | 'plum';

export default function CollectionPreviewSection() {
  const [activeCategory, setActiveCategory] = useState<Category>('apple');
  const navigate = useNavigate();
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  const filteredProducts = products.filter((p) => p.category === activeCategory);

  return (
    <Section id="collection">
      <Container>
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="section-headline text-center mb-12">The Seasonal Collection</h2>

          <div className="flex justify-center gap-8 mb-16">
            {(['apple', 'pear', 'plum'] as Category[]).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-lg capitalize transition-all ${
                  activeCategory === category
                    ? 'text-charcoal font-serif border-b-2 border-gold pb-1'
                    : 'text-charcoal/50 hover:text-charcoal/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {filteredProducts.map((product) => (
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
        </div>
      </Container>
    </Section>
  );
}
