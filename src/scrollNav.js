import { createContext, useCallback, useEffect, useRef, useState } from 'react';
import { cancelAnimatedScroll, scrollToYAnimated, scrollToYInstant } from './animatedScroll.js';

export const NavigationContext = createContext(null);

function headerHeight() {
  return document.querySelector('.site-header').offsetHeight;
}

export function useSectionNav() {
  const [activeHash, setActiveHash] = useState('#top');
  const navigating = useRef(false);
  const lastY = useRef(null);

  const navigate = useCallback((hash, { instant = false } = {}) => {
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight();
    navigating.current = true;
    setActiveHash(hash);

    const finish = () => {
      navigating.current = false;
      lastY.current = window.scrollY;
      history.replaceState(history.state, '', hash);
    };
    if (instant) {
      scrollToYInstant(top);
      finish();
    } else {
      scrollToYAnimated(top, finish);
    }
  }, []);

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')];
    const hashes = ['#top', ...sections.map((section) => `#${section.id}`)];
    const track = () => {
      const y = window.scrollY;
      if (navigating.current || y === lastY.current) return;
      const movingUp = lastY.current !== null && y < lastY.current;
      lastY.current = y;
      const remaining = document.documentElement.scrollHeight - window.innerHeight - y;
      const line = headerHeight() + window.innerHeight * 0.22;
      const current = sections.findLastIndex((section, index) => {
        const sectionsBelow = sections.length - index - 1;
        // Only apply the rounded bottom tolerance when approaching the footer.
        if (!sectionsBelow) return section.getBoundingClientRect().top <= line || (!movingUp && remaining <= 2);
        return section.getBoundingClientRect().top <= line || remaining <= sectionsBelow * 120;
      });
      setActiveHash((previous) => {
        // A tall viewport can fit multiple destinations at the same scroll position.
        if (movingUp && current + 1 > hashes.indexOf(previous)) return previous;
        return hashes[current + 1];
      });
    };
    const interrupt = () => {
      if (!navigating.current) return;
      cancelAnimatedScroll();
      navigating.current = false;
      lastY.current = window.scrollY;
    };
    const onKey = (event) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) interrupt();
    };

    track();
    window.addEventListener('scroll', track, { passive: true });
    window.addEventListener('resize', track);
    window.addEventListener('wheel', interrupt, { passive: true });
    window.addEventListener('touchstart', interrupt, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimatedScroll();
      window.removeEventListener('scroll', track);
      window.removeEventListener('resize', track);
      window.removeEventListener('wheel', interrupt);
      window.removeEventListener('touchstart', interrupt);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return { activeHash, navigate };
}
