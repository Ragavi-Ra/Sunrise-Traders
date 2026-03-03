import { motion } from 'framer-motion';
import {
  School,
  GraduationCap,
  Building2,
  Store,
  Landmark,
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { INDUSTRIES } from '@/constants/data';

const ICONS = {
  school: School,
  'graduation-cap': GraduationCap,
  building: Building2,
  store: Store,
  landmark: Landmark,
};

export function IndustriesSection() {
  return (
    <SectionWrapper title="Industries We Serve">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {INDUSTRIES.map((item, i) => {
          const Icon = ICONS[item.icon];
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 0.5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex flex-col rounded-[var(--radius)] border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.description}</p>
            </motion.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
