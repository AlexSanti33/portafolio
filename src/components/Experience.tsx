import { experience } from "../data/portfolio";
import "./Experience.css";

export function Experience() {
  return (
    <section id="experiencia" className="section experience">
      <div className="section__inner">
        <p className="section__label">Trayectoria</p>
        <h2 className="section__title">Experiencia y proyectos</h2>
        <p className="section__lead">
          Roles en empresas del sector tecnológico y salud, con detalle de impacto
          técnico, integraciones y prácticas de calidad en cada etapa.
        </p>
        <div className="experience__timeline">
          {experience.map((job) => (
            <article key={`${job.company}-${job.period}`} className="job-card">
              <div className="job-card__marker" aria-hidden="true" />
              <header className="job-card__header">
                <div>
                  <h3 className="job-card__role">{job.role}</h3>
                  <p className="job-card__company">
                    {job.company}
                    {job.client ? (
                      <>
                        {" "}
                        <span className="job-card__client">· {job.client}</span>
                      </>
                    ) : null}
                  </p>
                </div>
                <time className="job-card__period">{job.period}</time>
              </header>
              {job.summary ? <p className="job-card__summary">{job.summary}</p> : null}
              <ul className="job-card__list">
                {job.achievements.map((item, i) => (
                  <li key={`${job.company}-${i}`}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
