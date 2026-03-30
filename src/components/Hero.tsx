import { personal } from "../data/portfolio";
import "./Hero.css";

export function Hero() {
  return (
    <section id="inicio" className="hero section section--tight">
      <div className="section__inner">
        <p className="hero__badge">
          {personal.yearsExperience}+ años · Backend & integración
        </p>
        <h1 className="hero__title">{personal.name}</h1>
        <p className="hero__subtitle">{personal.title}</p>
        <p className="hero__headline">{personal.headline}</p>
        <div className="hero__meta">
          <span>
            C.P. {personal.postalCode}
          </span>
          <span aria-hidden="true">·</span>
          <a href={`mailto:${personal.email}`}>{personal.email}</a>
          <span aria-hidden="true">·</span>
          <a href={`tel:${personal.phone.replace(/\s/g, "")}`}>{personal.phone}</a>
        </div>
        <div className="hero__actions">
          <a className="btn btn--primary" href={personal.cvPath} download>
            Descargar CV (PDF)
          </a>
          <a
            className="btn btn--ghost"
            href={personal.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub @{personal.githubUser}
          </a>
        </div>
      </div>
    </section>
  );
}
