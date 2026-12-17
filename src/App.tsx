import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { JourneySection } from './components/JourneySection';
import { SkillsSection } from './components/SkillsSection';
import { BuildingNowSection } from './components/BuildingNowSection';
import { FooterSection } from './components/FooterSection';
import { ProjectModal } from './components/ProjectModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      gsap.ticker.remove(updateTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToY = useCallback((y: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(y, { duration: 1.0 });
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05050A] text-[#F4F5FA]">
      {/* Subtle Architectural Cyber Grid & Scanline Texture */}
      <div
        aria-hidden="true"
        className="cyber-grid-overlay pointer-events-none fixed inset-0 z-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="cyber-scanlines pointer-events-none fixed inset-0 z-[1] opacity-40"
      />

      <Navbar
        onNavigate={navigateToSection}
        onScrollToTop={scrollToTop}
      />

      <main className="relative z-10">
        <HeroSection
          onExploreWork={() => navigateToSection('projects')}
          onScrollToAbout={() => navigateToSection('about')}
        />

        <AboutSection onExploreWork={() => navigateToSection('projects')} />

        <ProjectsSection
          onSelectProject={(proj) => setSelectedProject(proj)}
          onScrollToY={scrollToY}
        />

        <JourneySection />

        <SkillsSection />

        <BuildingNowSection />
      </main>

      <FooterSection onNavigate={navigateToSection} onScrollToTop={scrollToTop} />

      <ProjectModal
        project={selectedProject}
        onClose={closeProjectModal}
      />
    </div>
  );
}

export default App;
