import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { productPath } from '@/constants/routes';
import type { Product } from '@/constants/data';
import { Button } from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 0.5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -0.25, transition: { duration: 0.2 } }}
      className="flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <Link to={productPath(product.id)} className="block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-[3/2] w-full object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4 md:p-6">
        <h3 className="text-lg font-semibold text-neutral-900">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm text-neutral-600">{product.description}</p>
        <Button
          to={productPath(product.id)}
          size="sm"
          variant="accent"
          className="mt-4"
        >
          {variant === 'compact' ? 'View Details' : 'View Product'}
        </Button>
      </div>
    </motion.article>
  );
}
