import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ChevronDown } from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { Button } from '@/components/ui/Button';
import { COMPANY_INFO, FAQS } from '@/constants/data';

const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0698500000003!2d77.209!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1';

export function ContactPage() {
  return (
    <>
      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 0.5 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h1 className="text-2xl font-bold text-neutral-900 md:text-3xl">Contact Information</h1>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <span className="font-medium text-neutral-900">Address</span>
                  <p className="text-neutral-600">{COMPANY_INFO.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <span className="font-medium text-neutral-900">Phone</span>
                  <p className="text-neutral-600">{COMPANY_INFO.phone}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <span className="font-medium text-neutral-900">Email</span>
                  <p className="text-neutral-600">{COMPANY_INFO.email}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <span className="font-medium text-neutral-900">Working Hours</span>
                  <p className="text-neutral-600">{COMPANY_INFO.workingHours}</p>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 0.5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="mb-4 text-xl font-semibold text-neutral-900">Contact Form</h2>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-4"
            >
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-neutral-700">Name</span>
                <input
                  type="text"
                  required
                  className="rounded-[var(--radius)] border border-neutral-300 p-3 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-neutral-700">Email</span>
                <input
                  type="email"
                  required
                  className="rounded-[var(--radius)] border border-neutral-300 p-3 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-neutral-700">Phone</span>
                <input
                  type="tel"
                  required
                  className="rounded-[var(--radius)] border border-neutral-300 p-3 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-neutral-700">Message</span>
                <textarea
                  required
                  rows={5}
                  className="rounded-[var(--radius)] border border-neutral-300 p-3 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                />
              </label>
              <Button type="submit" variant="accent" className="w-fit">
                Submit
              </Button>
            </form>
          </motion.div>
        </div>
      </SectionWrapper>

      <section className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16">
        <div className="container-fluid">
          <h2 className="mb-6 text-2xl font-bold text-neutral-900">Find Us</h2>
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[var(--radius)]">
            <iframe
              src={MAP_EMBED}
              title="Sunrise Traders location"
              className="h-full w-full"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <SectionWrapper title="FAQ">
        <div className="mx-auto max-w-[40rem]">
          <FaqAccordion items={FAQS} />
        </div>
      </SectionWrapper>
    </>
  );
}

function FaqAccordion({
  items,
}: {
  items: ReadonlyArray<{ q: string; a: string }>;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-neutral-200">
      {items.map((item, i) => (
        <div key={i}>
          <button
            type="button"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 py-4 text-left"
            aria-expanded={openIndex === i}
          >
            <span className="font-medium text-neutral-900">{item.q}</span>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform ${
                openIndex === i ? 'rotate-180' : ''
              }`}
            />
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="pb-4 text-neutral-600">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
