import ScrollLink from './ScrollLink.jsx';

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
  { href: '#projects', label: 'Projects' },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <ScrollLink className="site-logo" href="#top">
          <span className="site-logo__mark">DK</span>
          <span className="site-logo__text">Daniel Kim</span>
        </ScrollLink>
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <ScrollLink href={item.href}>{item.label}</ScrollLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
