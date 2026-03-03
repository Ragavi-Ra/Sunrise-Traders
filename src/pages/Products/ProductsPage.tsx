import { motion } from 'framer-motion';
import { ProductCard } from '@/components/ui/ProductCard';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { ALL_PRODUCTS } from '@/constants/data';

export function ProductsPage() {
  return (
    <SectionWrapper title="Our Products">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_PRODUCTS.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 0.5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="flex"
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
