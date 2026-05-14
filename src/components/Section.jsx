export default function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`.trim()}>
      <div className="section__head">
        {eyebrow ? <p className="section__eyebrow">{eyebrow}</p> : null}
        {title ? <h2 className="section__title">{title}</h2> : null}
      </div>
      <div className="section__body">{children}</div>
    </section>
  );
}
