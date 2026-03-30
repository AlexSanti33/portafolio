import { courses } from "../data/portfolio";
import "./Courses.css";

export function Courses() {
  return (
    <section id="cursos" className="section courses">
      <div className="section__inner">
        <p className="section__label">Actualización continua</p>
        <h2 className="section__title">Cursos y capacitaciones</h2>
        <ul className="courses__list">
          {courses.map((c) => (
            <li key={c} className="courses__item">
              <span className="courses__dot" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
