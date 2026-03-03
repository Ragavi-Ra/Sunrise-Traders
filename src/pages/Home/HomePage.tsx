import { HeroSection } from './sections/HeroSection';
import { BrandingStrip } from './sections/BrandingStrip';
import { FeaturedProductsSection } from './sections/FeaturedProductsSection';
import { ClientsSection } from './sections/ClientsSection';
import { IndustriesSection } from './sections/IndustriesSection';
import { WhyChooseUsSection } from './sections/WhyChooseUsSection';
import { CtaSection } from './sections/CtaSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandingStrip />
      <FeaturedProductsSection />
      <ClientsSection />
      <IndustriesSection />
      <WhyChooseUsSection />
      <CtaSection />
    </>
  );
}
