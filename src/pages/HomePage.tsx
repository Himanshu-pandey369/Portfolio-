import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { OtherProjectsSection } from '@/components/sections/OtherProjectsSection';
import { DeveloperJourneySection } from '@/components/sections/DeveloperJourneySection';
import { DsaSnapshotSection } from '@/components/sections/DsaSnapshotSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection />
      <OtherProjectsSection />
      <DeveloperJourneySection />
      <DsaSnapshotSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
