import { HeroSection } from '@/components/HeroSection';
import { ProofMetrics } from '@/components/ProofMetrics';
import { FeaturedProject } from '@/components/FeaturedProject';
import { CapabilitiesIndex } from '@/components/CapabilitiesIndex';
import { ProjectDossiers } from '@/components/ProjectDossiers';
import { IndustryPartners } from '@/components/IndustryPartners';
import { GroupEntities } from '@/components/GroupEntities';
import { FaqSection } from '@/components/FaqSection';
import { TechnicalBriefingCTA } from '@/components/TechnicalBriefingCTA';

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <ProofMetrics />
      <FeaturedProject />
      <CapabilitiesIndex />
      <ProjectDossiers />
      <IndustryPartners />
      <GroupEntities />
      <FaqSection />
      <TechnicalBriefingCTA />
    </main>
  );
}
