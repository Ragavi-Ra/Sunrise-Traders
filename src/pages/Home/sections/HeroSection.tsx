import { motion } from 'framer-motion';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/Button';

const HEADING_WORDS = [
  { text: 'Crafting', color: '#FF7A00' },
  { text: 'Quality', color: '#28A745' },
  { text: 'Notebooks', color: '#007BFF' },
  { text: 'for', color: '#FF7A00' },
  { text: 'Every', color: '#28A745' },
  { text: 'Generation', color: '#007BFF' },
];

export function HeroSection() {
  return (
    <section
      className="relative flex min-h-[100vh] min-h-[100dvh] flex-col overflow-hidden"
      style={{
        backgroundImage: 'url("/hero/Hero%20image.svg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Text area - centered on tablet/laptop, default on mobile */}
      <div className="container-fluid relative z-10 flex flex-1 flex-col justify-center py-16 text-left md:items-center md:text-center md:py-24">
        <div className="max-w-[32rem] md:mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 0.5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-[2.75rem]"
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              lineHeight: 1.2,
            }}
          >
            {HEADING_WORDS.map(({ text, color }) => (
              <span key={text} style={{ color }} className="inline">
                {text}{' '}
              </span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 0.5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="mt-6 text-lg text-neutral-600 md:text-xl"
          >
            Trusted manufacturing partner delivering excellence in every page.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 0.5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="mt-10 flex flex-wrap justify-start gap-4 md:justify-center"
          >
            <Button to={ROUTES.PRODUCTS} variant="accentElevated">
              View Products
            </Button>
            <Button to={ROUTES.CONTACT} variant="primaryOutline">
              Contact Us
            </Button>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
