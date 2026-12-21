import Section from './Section.jsx';
import { contacts } from '../data/contacts.js';

export default function ContactSection() {
  const rows = [
    ...contacts.emails.map((e) => ({ label: `Email (${e.label.toLowerCase()})`, text: e.address, href: e.href })),
    ...contacts.profiles.map((p) => ({
      label: p.label,
      text: p.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
      href: p.href,
      external: true,
    })),
    ...(contacts.phone ? [{ label: 'Phone', text: contacts.phone.display, href: contacts.phone.href }] : []),
  ];

  return (
    <Section id="contact" title="Contact">
      <p className="contact-lede">Email is the fastest way to reach me.</p>
      <dl className="contact-list">
        {rows.map((row) => (
          <div key={row.href} className="contact-list__row">
            <dt>{row.label}</dt>
            <dd>
              <a href={row.href} {...(row.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {row.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
