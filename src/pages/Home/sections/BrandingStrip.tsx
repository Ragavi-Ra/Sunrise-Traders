import { motion } from 'framer-motion';
import { Award, Package, Printer, MapPin } from 'lucide-react';
import { BRANDING_STRIP } from '@/constants/data';

const ICONS = {
  award: Award,
  package: Package,
  printer: Printer,
  map: MapPin,
};

export function BrandingStrip() {
  return (
    <section className="border-y border-neutral-200 bg-white py-6 md:py-8">
      <div className="container-fluid">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {BRANDING_STRIP.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 0.5 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex flex-col items-center gap-2 text-center md:flex-row md:justify-center md:gap-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium text-neutral-700 md:text-base">
                  {item.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
