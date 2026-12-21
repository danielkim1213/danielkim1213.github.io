import { useEffect } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import { cancelAnimatedScroll } from './animatedScroll.js';
import { navigateToHash } from './scrollNav.js';

export default function App() {
  useEffect(() => {
    return () => cancelAnimatedScroll();
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    let alive = true;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (alive) navigateToHash(hash, { instant: true });
      });
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <SiteHeader />
      <main id="top" className="page">
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
