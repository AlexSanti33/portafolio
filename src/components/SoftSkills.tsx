import { softSkills } from "../data/portfolio";
import "./SoftSkills.css";

export function SoftSkills() {
  return (
    <section id="blandas" className="section soft-skills">
      <div className="section__inner">
        <p className="section__label">Personales</p>
        <h2 className="section__title">Habilidades blandas</h2>
        <div className="card-grid card-grid--2">
          {softSkills.map((s) => (
            <article key={s.title} className="soft-card">
              <h3 className="soft-card__title">{s.title}</h3>
              <p className="soft-card__text">{s.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
