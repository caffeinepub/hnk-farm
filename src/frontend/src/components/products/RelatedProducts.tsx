import { useNavigate } from '@tanstack/react-router';
import { products, type Product } from '../../data/products';

interface RelatedProductsProps {
  currentProductId: string;
}

export default function RelatedProducts({ currentProductId }: RelatedProductsProps) {
  const navigate = useNavigate();
  const relatedProducts = products.filter((p) => p.id !== currentProductId).slice(0, 2);

  return (
    <div>
      <h3 className="text-2xl font-serif text-charcoal mb-8">Related Seasonal Fruits</h3>

      <div className="grid md:grid-cols-2 gap-8">
        {relatedProducts.map((product) => (
          <div
            key={product.id}
            className="group cursor-pointer"
            onClick={() => navigate({ to: `/collection/${product.id}` })}
          >
            <div className="aspect-square overflow-hidden rounded-sm mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h4 className="text-lg font-serif text-charcoal mb-1">{product.name}</h4>
            <p className="text-sm text-charcoal/60">{product.harvestMonth}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
