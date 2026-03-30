import { education } from "../data/portfolio";
import "./Education.css";

export function Education() {
  return (
    <section id="educacion" className="section education">
      <div className="section__inner">
        <p className="section__label">Formación</p>
        <h2 className="section__title">Educación</h2>
        <article className="education__card">
          <p className="education__date">{education.endDate}</p>
          <h3 className="education__institution">{education.institution}</h3>
          <p className="education__degree">{education.degree}</p>
          <ul className="education__details">
            <li>
              <strong>Especialidad:</strong> {education.specialty}
            </li>
            <li>
              <strong>Estatus:</strong> {education.status}
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
