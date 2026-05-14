import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function AboutSection() {
  const resumeHref = `/${profile.resumeFileName}`;

  return (
    <Section id="about" eyebrow="Background" title="About">
      <div className="about-grid">
        <div className="about-card about-card--lead">
          <p className="about-name">
            {profile.displayName}
            <span className="about-nickname"> (“{profile.preferredName}”)</span>
          </p>
          <p className="about-headline">{profile.headline}</p>
          <p className="about-summary">{profile.summary}</p>
          <a className="btn btn--primary" href={resumeHref} target="_blank" rel="noreferrer">
            Download resume (PDF)
          </a>
        </div>
        <div className="about-card">
          <h3 className="card-title">Quick facts</h3>
          <dl className="fact-list">
            {profile.facts.map((row) => (
              <div key={row.label} className="fact-list__row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about-card about-card--wide">
          <h3 className="card-title">Skills</h3>
          <ul className="skill-pills" aria-label="Skills">
            {profile.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
