import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROUTES } from '@/constants/routes';
import { ALL_PRODUCTS } from '@/constants/data';
import { Button } from '@/components/ui/Button';

export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const product = id ? ALL_PRODUCTS.find((p) => p.id === id) : undefined;

  if (!product) {
    return (
      <div className="container-fluid py-16 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">Product not found</h1>
        <Link to={ROUTES.PRODUCTS} className="mt-4 inline-block text-orange-600 hover:underline">
          Back to Products
        </Link>
      </div>
    );
  }

  const { variants } = product;

  return (
    <div className="container-fluid py-12 md:py-16">
      <motion.article
        initial={{ opacity: 0, y: 0.5 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-8 lg:grid-cols-2 lg:gap-12"
      >
        <div className="overflow-hidden rounded-[var(--radius)]">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 md:text-3xl">{product.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-neutral-600">
            {product.fullDescription ?? product.description}
          </p>

          {variants && (
            <div className="mt-8 space-y-4">
              {variants.sizes && (
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900">Size</h3>
                  <p className="mt-1 text-neutral-600">{variants.sizes.join(', ')}</p>
                </div>
              )}
              {variants.pages && (
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900">Pages</h3>
                  <p className="mt-1 text-neutral-600">{variants.pages.join(', ')}</p>
                </div>
              )}
              {variants.bindingTypes && (
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900">Binding Type</h3>
                  <p className="mt-1 text-neutral-600">{variants.bindingTypes.join(', ')}</p>
                </div>
              )}
            </div>
          )}

          <Button to={ROUTES.CONTACT} variant="accent" className="mt-8">
            Enquire Now
          </Button>
        </div>
      </motion.article>
    </div>
  );
}
