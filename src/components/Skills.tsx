import { skillCategories } from "../data/portfolio";
import "./Skills.css";

export function Skills() {
  return (
    <section id="habilidades" className="section skills">
      <div className="section__inner">
        <p className="section__label">Stack</p>
        <h2 className="section__title">Conocimientos técnicos</h2>
        <p className="section__lead">
          Tecnologías y herramientas alineadas con backend, integración, cloud y
          calidad de software.
        </p>
        <div className="skills__grid">
          {skillCategories.map((cat) => (
            <div key={cat.name} className="skill-chip">
              <h3 className="skill-chip__name">{cat.name}</h3>
              <p className="skill-chip__items">{cat.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
