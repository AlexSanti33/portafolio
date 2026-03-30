import { useEffect, useState } from "react";
import { headerTechLogos } from "../data/portfolio";
import { BrandLogoImg } from "./BrandLogoImg";
import "./Header.css";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#objetivo", label: "Objetivo" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#educacion", label: "Educación" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#blandas", label: "Blandas" },
  { href: "#cursos", label: "Cursos" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="site-header__inner">
        <a
          href="#inicio"
          className="site-header__tech"
          onClick={() => setOpen(false)}
          aria-label="Ir al inicio — stack: Java, Spring Boot, Docker, OpenTelemetry"
        >
          {headerTechLogos.map((logo) => (
            <BrandLogoImg
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              size="sm"
              className="site-header__tech-icon"
            />
          ))}
        </a>
        <nav className={`site-header__nav ${open ? "site-header__nav--open" : ""}`}>
          <ul className="site-header__links">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="site-header__link"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="site-header__menu"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
