import { useEffect, useRef } from 'react';
import Section from './Section.jsx';
import { featuredProjects, otherProjects } from '../data/projects.js';
import { assetUrl } from '../assetUrl.js';

function YouTubeEmbed({ youtubeId, title }) {
  return (
    <iframe
      title={`${title} demo`}
      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  );
}

// Muted, looping demo that plays only while on screen (and never for reduced-motion users).
function LocalVideo({ file, poster, title }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={assetUrl(file)}
      poster={poster ? assetUrl(poster) : undefined}
      aria-label={`${title} demo`}
      muted
      loop
      playsInline
      controls
      preload="metadata"
    />
  );
}

function ProjectMedia({ project }) {
  if (project.youtubeId) {
    return (
      <div className="project__media">
        <YouTubeEmbed youtubeId={project.youtubeId} title={project.title} />
      </div>
    );
  }
  if (project.video) {
    return (
      <div className="project__media" style={project.aspect ? { aspectRatio: project.aspect } : undefined}>
        <LocalVideo file={project.video} poster={project.poster} title={project.title} />
      </div>
    );
  }
  return <div className="project__media project__media--empty" aria-hidden="true" />;
}

function Tags({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectLinks({ links }) {
  if (!links?.length) return null;
  return (
    <ul className="project__links">
      {links.map((link) => (
        <li key={link.href}>
          <a className="btn btn--ghost btn--sm" href={link.href} target="_blank" rel="noreferrer">
            {link.label}
            <span aria-hidden="true"> ↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project }) {
  return (
    <article className="project">
      <ProjectMedia project={project} />
      <div className="project__body">
        <header className="project__head">
          <h3 className="project__title">{project.title}</h3>
          {project.period ? <p className="project__period">{project.period}</p> : null}
        </header>
        <p className="project__tagline">{project.tagline}</p>
        {project.highlights?.length ? (
          <details className="project__details">
            <summary>Technical details</summary>
            <ul className="project__highlights">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </details>
        ) : null}
        <div className="project__foot">
          <Tags items={project.stack} />
          <ProjectLinks links={project.links} />
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const featured = featuredProjects.filter((p) => !p.hidden);
  const others = otherProjects.filter((p) => !p.hidden);

  return (
    <Section id="projects" title="Projects">
      <div className="project-list">
        {featured.map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}
      </div>

      {others.length ? (
        <>
          <h3 className="subhead">Earlier work</h3>
          <div className="mini-grid">
            {others.map((project) => (
              <article key={project.id} className="mini-card">
                <header className="mini-card__head">
                  <h4>{project.title}</h4>
                  <span className="mini-card__period">{project.period}</span>
                </header>
                <p>{project.description}</p>
                <div className="mini-card__foot">
                  <Tags items={project.stack} />
                  <ProjectLinks links={project.links} />
                </div>
              </article>
            ))}
          </div>
        </>
      ) : null}
    </Section>
  );
}
