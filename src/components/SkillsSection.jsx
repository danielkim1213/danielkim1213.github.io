import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="skills">
        {profile.skills.map((group) => (
          <div key={group.group} className="skills__row">
            <dt>{group.group}</dt>
            <dd>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
