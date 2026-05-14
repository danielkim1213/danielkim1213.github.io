import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function AboutSection() {
  const resumeHref = `/${profile.resumeFileName}`;

  return (
    <Section id="about" eyebrow="Background" title="About">
      <div className="about-layout">
        <div className="about-panel about-panel--intro">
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
        <aside className="about-panel about-panel--skills" aria-label="Skills">
          <h3 className="card-title">Skills</h3>
          <ul className="skill-pills">
            {profile.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
