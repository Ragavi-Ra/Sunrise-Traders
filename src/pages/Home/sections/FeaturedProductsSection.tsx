import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from '@/components/ui/ProductCard';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { useEmblaCarouselWithArrows } from '@/hooks/useEmblaCarousel';
import { FEATURED_PRODUCTS } from '@/constants/data';

export function FeaturedProductsSection() {
  const { emblaRef, scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useEmblaCarouselWithArrows({
      align: 'start',
      loop: true,
    });

  return (
    <SectionWrapper title="Featured Products">
      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {FEATURED_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_70%] md:flex-[0_0_45%] lg:flex-[0_0_30%]"
              >
                <ProductCard product={product} variant="compact" />
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={scrollPrev}
          disabled={!canScrollPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 rounded-full bg-white p-2 shadow-md transition-opacity disabled:opacity-30 md:-translate-x-4"
          aria-label="Previous"
        >
          <ChevronLeft className="h-6 w-6 text-neutral-700" />
        </button>
        <button
          type="button"
          onClick={scrollNext}
          disabled={!canScrollNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 rounded-full bg-white p-2 shadow-md transition-opacity disabled:opacity-30 md:translate-x-4"
          aria-label="Next"
        >
          <ChevronRight className="h-6 w-6 text-neutral-700" />
        </button>
      </div>
    </SectionWrapper>
  );
}
