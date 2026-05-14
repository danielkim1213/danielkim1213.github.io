import { useEffect } from 'react';
import MatrixBackground from './components/MatrixBackground.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import AboutSection from './components/AboutSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import { profile } from './data/profile.js';
import { cancelAnimatedScroll, scrollToYAnimated } from './animatedScroll.js';

const HEADER_OFFSET = 72;

function scrollToHash(hash, instant = false) {
  if (!hash || hash === '#') return;
  const id = hash.replace('#', '');
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;

  if (instant) {
    cancelAnimatedScroll();
    window.scrollTo(0, top);
    return;
  }

  scrollToYAnimated(top);
}

export default function App() {
  useEffect(() => {
    const onClick = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const match = document.querySelector(href);
      if (!match) return;
      e.preventDefault();
      scrollToHash(href, false);
      history.pushState(null, '', href);
    };

    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      cancelAnimatedScroll();
    };
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      scrollToHash(window.location.hash, true);
    }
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
            <a className="btn btn--primary" href="#about">
              View profile
            </a>
            <a className="btn btn--ghost" href="#contact">
              Contact
            </a>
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
