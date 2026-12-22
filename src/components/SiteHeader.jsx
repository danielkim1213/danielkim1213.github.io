import { useLayoutEffect, useRef } from 'react';
import ScrollLink from './ScrollLink.jsx';
import { profile } from '../data/profile.js';
import { assetUrl } from '../assetUrl.js';

const navItems = [
  { href: '#top', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteHeader({ activeHash }) {
  const navRef = useRef(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const link = nav.querySelector('[aria-current]');
    if (!link) return;
    const positionDot = () => {
      const rect = link.getBoundingClientRect();
      const center = rect.left + rect.width / 2 - nav.getBoundingClientRect().left;
      nav.style.setProperty('--dot-x', `${center}px`);
    };
    positionDot();
    const observer = new ResizeObserver(positionDot);
    observer.observe(nav);
    nav.querySelectorAll('a').forEach((a) => observer.observe(a));
    return () => observer.disconnect();
  }, [activeHash]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <ScrollLink className="site-logo" href="#top">
          <svg viewBox="0 0 34 26" width="34" height="26" aria-hidden="true">
            <path d="M2 3h5v4h5v4h5v5h-5v4H7v4H2v-5h5v-4h5v-3H7V8H2zM18 19h14v5H18z" fill="currentColor" />
          </svg>
          {profile.preferredName} Kim
        </ScrollLink>
        <nav className="site-nav" aria-label="Primary" ref={navRef}>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <ScrollLink href={item.href} aria-current={item.href === activeHash ? 'location' : undefined}>
                  {item.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </nav>
        <a className="site-nav__resume" href={assetUrl(profile.resumeFile)} target="_blank" rel="noreferrer">
          Resume
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3 13 13 3M4 3h9v9" />
          </svg>
        </a>
      </div>
    </header>
  );
}
