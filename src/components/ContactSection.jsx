import Section from './Section.jsx';
import { contacts } from '../data/contacts.js';

export default function ContactSection() {
  return (
    <Section id="contact" eyebrow="Reach out" title="Contact">
      <div className="contact-grid">
        <div className="about-card">
          <h3 className="card-title">Profiles</h3>
          <ul className="link-stack">
            {contacts.profiles.map((p) => (
              <li key={p.href}>
                <a href={p.href} target="_blank" rel="noreferrer">
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="about-card">
          <h3 className="card-title">Email</h3>
          <ul className="link-stack">
            {contacts.emails.map((e) => (
              <li key={e.address}>
                <span className="muted">{e.label}: </span>
                <a href={e.href}>{e.address}</a>
              </li>
            ))}
          </ul>
        </div>
        {contacts.phone ? (
          <div className="about-card">
            <h3 className="card-title">Phone</h3>
            <p className="contact-phone">
              <a href={contacts.phone.href}>{contacts.phone.display}</a>
            </p>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
