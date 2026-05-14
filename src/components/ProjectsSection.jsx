import Section from './Section.jsx';
import { projects } from '../data/projects.js';

function VideoEmbed({ youtubeId, title }) {
  const src = `https://www.youtube.com/embed/${youtubeId}?rel=0`;
  return (
    <div className="video-frame">
      <iframe
        title={title}
        src={src}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects">
      <div className="project-list">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-card__text">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.links?.length ? (
                <ul className="project-links">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <VideoEmbed youtubeId={project.youtubeId} title={project.title} />
          </article>
        ))}
      </div>
    </Section>
  );
}
