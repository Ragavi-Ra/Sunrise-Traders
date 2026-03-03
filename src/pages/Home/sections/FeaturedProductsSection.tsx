import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from '@/components/ui/ProductCard';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { useEmblaCarouselWithArrows } from '@/hooks/useEmblaCarousel';
import { FEATURED_PRODUCTS } from '@/constants/data';

const GAP_REM = 1.5; // 1.5rem between slides (gap-6)

export function FeaturedProductsSection() {
  const { emblaRef, scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useEmblaCarouselWithArrows({
      align: 'start',
      loop: true,
      dragFree: false,
      containScroll: 'trimSnaps',
    });

  return (
    <SectionWrapper title="Featured Products">
      <div className="relative px-4 sm:px-10 md:px-14">
        <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div
            className="flex"
            style={{ marginLeft: `-${GAP_REM}rem` }}
          >
            {FEATURED_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="flex min-w-0 flex-col pl-6 [flex:0_0_calc(88%+1.5rem)] sm:[flex:0_0_calc((100%+1.5rem)/2)] lg:[flex:0_0_calc((100%+1.5rem)/2)]"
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
          className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition-opacity hover:opacity-90 disabled:opacity-30 sm:h-12 sm:w-12"
          aria-label="Previous"
        >
          <ChevronLeft className="h-5 w-5 text-neutral-700 sm:h-6 sm:w-6" />
        </button>
        <button
          type="button"
          onClick={scrollNext}
          disabled={!canScrollNext}
          className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition-opacity hover:opacity-90 disabled:opacity-30 sm:h-12 sm:w-12"
          aria-label="Next"
        >
          <ChevronRight className="h-5 w-5 text-neutral-700 sm:h-6 sm:w-6" />
        </button>
      </div>
    </SectionWrapper>
  );
}
