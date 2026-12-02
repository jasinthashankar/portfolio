import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { BackToTop } from './components/BackToTop';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CreativeSideSection } from './components/CreativeSideSection';
import { CustomCursor } from './components/CustomCursor';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { AmbientBackdrop } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { SnapshotBentoSection } from './components/SnapshotBentoSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080B16] text-[#F4F3FF]">
        <AmbientBackdrop />

        {/* Skip to content link for accessibility */}
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-[#695CFF] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#F4F3FF]"
        >
          Skip to main content
        </a>

        <PageLoader />
        <CustomCursor />
        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <CreativeSideSection />
          <SnapshotBentoSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
