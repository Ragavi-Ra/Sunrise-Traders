import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionWrapperProps {
  children: ReactNode;
  title?: string;
  className?: string;
  id?: string;
}

export function SectionWrapper({ children, title, className = '', id }: SectionWrapperProps) {
  return (
    <section id={id} className={`py-12 md:py-16 lg:py-20 ${className}`.trim()}>
      <div className="container-fluid">
        {title && (
          <motion.h2
            initial={{ opacity: 0, y: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.4 }}
            className="mb-8 text-center text-2xl font-bold text-neutral-900 md:text-3xl"
          >
            {title}
          </motion.h2>
        )}
        {children}
      </div>
    </section>
  );
}
