import ScrollLink from './ScrollLink.jsx';
import { profile } from '../data/profile.js';
import { contacts } from '../data/contacts.js';

const icons = {
  GitHub: <path fill="currentColor" d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.55v-2.15c-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.02 1.76 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.27-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04a4.45 4.45 0 0 1 1.18 3.09c0 4.42-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.16c0 .3.21.66.8.55A11.5 11.5 0 0 0 12 .8Z" />,
  LinkedIn: <path fill="currentColor" fillRule="evenodd" d="M3.5 1.5h17a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2v-17a2 2 0 0 1 2-2ZM6.4 4.4a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 1 0 0-3.7ZM4.8 9.6v9.7H8V9.6Zm5.4 0v9.7h3.2v-4.8c0-3 3.4-3.2 3.4 0v4.8H20v-5.6c0-5.1-5.2-5.1-6.7-2.8V9.6Z" />,
};

export default function Hero() {
  const email = contacts.emails[0];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="hero__eyebrow">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="m1 9 11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v7" />
          </svg>
          {profile.role}
        </p>
        <h1 id="hero-title" className="hero__title">
          {profile.name}<span className="hero__alias"> ({profile.preferredName})</span>
        </h1>
        <p className="hero__lede">{profile.intro}</p>
        <div className="hero__actions">
          <ScrollLink className="btn btn--primary" href="#projects">
            View projects
            <svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M9 2v14m-6-6 6 6 6-6" />
            </svg>
          </ScrollLink>
          <ScrollLink className="btn btn--ghost" href="#contact">Get in touch</ScrollLink>
        </div>
        <ul className="hero__links" aria-label="Links">
          {contacts.profiles.map((p) => (
            <li key={p.href}>
              <a href={p.href} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">{icons[p.label]}</svg>
                {p.label}
              </a>
            </li>
          ))}
          <li>
            <a href={email.href}>
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              {email.address}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
