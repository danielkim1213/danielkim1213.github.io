import ScrollLink from './ScrollLink.jsx';
import { profile } from '../data/profile.js';
import { contacts } from '../data/contacts.js';
import { assetUrl } from '../assetUrl.js';

export default function Hero() {
  const email = contacts.emails[0];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="hero__eyebrow">{profile.role}</p>
      <h1 id="hero-title" className="hero__title">
        {profile.name}
        <span className="hero__alias"> ({profile.preferredName})</span>
      </h1>
      <p className="hero__lede">{profile.intro}</p>
      <div className="hero__actions">
        <ScrollLink className="btn btn--primary" href="#projects">
          View projects
        </ScrollLink>
        <a className="btn btn--ghost" href={assetUrl(profile.resumeFile)} target="_blank" rel="noreferrer">
          Resume (PDF)
        </a>
      </div>
      <ul className="hero__links" aria-label="Links">
        {contacts.profiles.map((p) => (
          <li key={p.href}>
            <a href={p.href} target="_blank" rel="noreferrer">
              {p.label}
            </a>
          </li>
        ))}
        <li>
          <a href={email.href}>{email.address}</a>
        </li>
      </ul>
    </section>
  );
}
