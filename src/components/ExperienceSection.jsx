import Section from './Section.jsx';
import { timeline, certificates } from '../data/experience.js';

export default function ExperienceSection() {
  return (
    <Section id="experience" title="Education & experience">
      <ol className="timeline">
        {timeline.map((item) => (
          <li key={item.id} className="timeline__item">
            <div className="timeline__meta">
              <span className="timeline__period">{item.period}</span>
              {item.location ? <span className="timeline__location">{item.location}</span> : null}
            </div>
            <div className="timeline__body">
              <h3 className="timeline__title">{item.title}</h3>
              <p className="timeline__subtitle">{item.subtitle}</p>
              {item.points?.length ? (
                <ul className="timeline__points">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="subhead">Certificates</h3>
      <ul className="cert-list">
        {certificates.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </Section>
  );
}
