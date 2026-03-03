import { motion } from 'framer-motion';
import { FileText, BookOpen, Printer, IndianRupee } from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { WHY_CHOOSE_US } from '@/constants/data';

const ICONS = {
  'file-text': FileText,
  'book-open': BookOpen,
  printer: Printer,
  'badge-indian-rupee': IndianRupee,
};

export function WhyChooseUsSection() {
  return (
    <SectionWrapper title="Why Choose Us">
      <div className="grid gap-8 md:grid-cols-2">
        {WHY_CHOOSE_US.map((item, i) => {
          const Icon = ICONS[item.icon];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 0.5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-4 rounded-[var(--radius)] border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-1 text-sm text-neutral-600">
                  We deliver on our promise of quality and reliability.
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
