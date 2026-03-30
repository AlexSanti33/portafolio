import { objective } from "../data/portfolio";
import "./Objective.css";

export function Objective() {
  return (
    <section id="objetivo" className="section objective">
      <div className="section__inner">
        <p className="section__label">Enfoque profesional</p>
        <h2 className="section__title">Objetivo</h2>
        <div className="objective__card">
          <p className="objective__text">{objective}</p>
        </div>
      </div>
    </section>
  );
}
