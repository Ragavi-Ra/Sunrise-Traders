import { motion } from 'framer-motion';
import { PLACEHOLDER_IMAGE } from '@/constants/assets';

const CLIENT_COUNT = 6;

export function ClientsSection() {
  return (
    <section className="bg-neutral-50 py-12 md:py-16">
      <div className="container-fluid">
        <motion.h2
          initial={{ opacity: 0, y: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-center text-2xl font-bold text-neutral-900 md:text-3xl"
        >
          Trusted by Leading Institutions & Businesses
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 0.5 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-[40rem] text-center text-neutral-600"
        >
          Supplying notebooks to educational institutions, corporates, and distributors across India.
        </motion.p>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: CLIENT_COUNT }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 0.5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-center rounded-[var(--radius)] border border-neutral-200 bg-white p-6 grayscale transition-all hover:grayscale-0 hover:shadow-md"
            >
              <img
                src={PLACEHOLDER_IMAGE}
                alt={`Client ${i + 1}`}
                className="max-h-12 w-auto object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
