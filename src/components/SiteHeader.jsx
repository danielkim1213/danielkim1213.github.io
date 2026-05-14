const navItems = [
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
  { href: '#projects', label: 'Projects' },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-logo" href="#top">
          <span className="site-logo__mark">DK</span>
          <span className="site-logo__text">Daniel Kim</span>
        </a>
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
