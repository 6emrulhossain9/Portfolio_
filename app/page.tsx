import { BroadsheetHeader } from '@/components/BroadsheetHeader';
import { FrontPageHero } from '@/components/FrontPageHero';
import { ProjectsSection } from '@/components/ProjectsSection';
import { MirandaMiddleBand } from '@/components/MirandaMiddleBand';
import { ResumeSection } from '@/components/ResumeSection';
import { PhotographySection } from '@/components/PhotographySection';
import { ContactFooter } from '@/components/ContactFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <BroadsheetHeader />
      <main>
        <FrontPageHero />
        <ProjectsSection />
        <MirandaMiddleBand />
        <ResumeSection />
        <PhotographySection />
      </main>
      <ContactFooter />
    </div>
  );
}
