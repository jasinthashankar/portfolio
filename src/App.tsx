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
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0B0E] text-[#F4F0E8]">
        {/* Skip link for keyboard & screen-reader accessibility */}
        <a
          href="#story"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:bg-[#D2F865] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#0B0B0E]"
        >
          Skip to main content
        </a>

        <PageLoader />
        <CustomCursor />
        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <CreativeSideSection />
          <ExperienceSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
