import { useEffect } from 'react';
import MatrixBackground from './components/MatrixBackground.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import AboutSection from './components/AboutSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import ScrollLink from './components/ScrollLink.jsx';
import { profile } from './data/profile.js';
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
      <MatrixBackground />
      <SiteHeader />
      <div className="page-bg" aria-hidden="true" />
      <main id="top" className="page">
        <section className="hero">
          <p className="hero__eyebrow">Portfolio</p>
          <h1 className="hero__title">
            {profile.displayName}
            <span className="hero__nickname"> / {profile.preferredName}</span>
          </h1>
          <p className="hero__lede">{profile.headline}</p>
          <div className="hero__actions">
            <ScrollLink className="btn btn--primary" href="#about">
              View profile
            </ScrollLink>
            <ScrollLink className="btn btn--ghost" href="#contact">
              Contact
            </ScrollLink>
          </div>
        </section>

        <AboutSection />
        <ContactSection />
        <ProjectsSection />
      </main>
      <SiteFooter />
    </>
  );
}
