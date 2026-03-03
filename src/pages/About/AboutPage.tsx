import { motion } from 'framer-motion';
import { PLACEHOLDER_IMAGE } from '@/constants/assets';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { TIMELINE } from '@/constants/data';

export function AboutPage() {
  return (
    <>
      <SectionWrapper>
        <motion.div
          initial={{ opacity: 0, y: 0.5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-[50rem]"
        >
          <h1 className="mb-6 text-2xl font-bold text-neutral-900 md:text-3xl">
            Company Overview
          </h1>
          <p className="text-lg leading-relaxed text-neutral-600">
            Sunrise Traders has grown from a small-scale operation to a trusted name in notebook
            manufacturing. Our mission is to deliver premium quality notebooks that meet the needs
            of students, professionals, and institutions across India. We combine traditional
            craftsmanship with modern production standards.
          </p>
        </motion.div>
      </SectionWrapper>

      <section className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16">
        <div className="container-fluid">
          <motion.h2
            initial={{ opacity: 0, y: 0.5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 text-2xl font-bold text-neutral-900"
          >
            Founder
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 0.5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8"
          >
            <img
              src={PLACEHOLDER_IMAGE}
              alt="Founder"
              className="aspect-square w-full max-w-[20rem] rounded-[var(--radius)] object-cover"
            />
            <div>
              <h3 className="text-xl font-semibold text-neutral-900">Founder Name</h3>
              <p className="mt-4 text-neutral-600">
                With a vision to bring quality stationery to every corner of India, our founder
                started Sunrise Traders with a small workshop. Today, that vision has grown into a
                pan-India operation serving thousands of institutions and distributors.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <SectionWrapper title="Company History">
        <div className="mx-auto max-w-[40rem]">
          <div className="space-y-8">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -0.5 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex shrink-0 flex-col items-center">
                  <span className="text-lg font-bold text-orange-600">{item.year}</span>
                  <div className="mt-2 h-full w-0.5 bg-neutral-200" />
                </div>
                <div className="pb-8">
                  <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
                  <p className="mt-1 text-neutral-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
