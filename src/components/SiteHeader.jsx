import ScrollLink from './ScrollLink.jsx';
import { profile } from '../data/profile.js';
import { assetUrl } from '../assetUrl.js';

const navItems = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <ScrollLink className="site-logo" href="#top">
          {profile.preferredName} Kim
        </ScrollLink>
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <ScrollLink href={item.href}>{item.label}</ScrollLink>
              </li>
            ))}
            <li>
              <a className="site-nav__resume" href={assetUrl(profile.resumeFile)} target="_blank" rel="noreferrer">
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
