import { personal } from "../data/portfolio";
import "./Footer.css";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__copy">
          © {year} {personal.name}. Portafolio construido con React y TypeScript.
        </p>
        <div className="site-footer__links">
          <a href={personal.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={`mailto:${personal.email}`}>Correo</a>
          <a href={personal.cvPath} download>
            CV PDF
          </a>
        </div>
      </div>
    </footer>
  );
}
