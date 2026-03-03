import { motion } from 'framer-motion';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/Button';

export function CtaSection() {
  return (
    <section className="bg-gradient-to-r from-orange-500 to-green-600 py-16 md:py-20">
      <div className="container-fluid text-center">
        <motion.h2
          initial={{ opacity: 0, y: 0.5 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-white md:text-3xl lg:text-4xl"
        >
          Looking for Bulk Notebook Supply?
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 0.5 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-8"
        >
          <Button to={ROUTES.CONTACT} variant="surfaceAccent" size="lg">
            Get in Touch Today
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
