import { useEffect } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import { EducationSection, ExperienceSection } from './components/ExperienceSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import { NavigationContext, useSectionNav } from './scrollNav.js';

export default function App() {
  const { activeHash, navigate } = useSectionNav();

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
    const blocks = document.querySelectorAll(
      '.section__title, .project, .mini-card, .timeline__item, .cert-list, .skills__row, .contact-list'
    );
    blocks.forEach((block) => {
      if (block.getBoundingClientRect().top >= window.innerHeight) observer.observe(block);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    let alive = true;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (alive) navigate(hash, { instant: true });
      });
    });
    return () => {
      alive = false;
    };
  }, [navigate]);

  return (
    <NavigationContext.Provider value={navigate}>
      <SiteHeader activeHash={activeHash} />
      <main id="top" className="page">
        <Hero />
        <ProjectsSection />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </NavigationContext.Provider>
  );
}
