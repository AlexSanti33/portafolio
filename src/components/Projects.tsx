import { useEffect, useState } from "react";
import { personal } from "../data/portfolio";
import {
  GITHUB_REPOS_API,
  GITHUB_USER,
  type GitHubRepoJson,
  resolveRepoSummary,
  sortReposForDisplay,
} from "../data/githubRepos";
import "./Projects.css";

export function Projects() {
  const [repos, setRepos] = useState<GitHubRepoJson[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(GITHUB_REPOS_API, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) {
          throw new Error(`GitHub respondió ${res.status}`);
        }
        const data: unknown = await res.json();
        if (!Array.isArray(data)) {
          throw new Error("Respuesta inesperada de la API");
        }
        const list = data as GitHubRepoJson[];
        const visible = list.filter((r) => !r.fork && !r.archived);
        const sorted = sortReposForDisplay(visible, GITHUB_USER);
        if (!cancelled) {
          setRepos(sorted);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "No se pudieron cargar los repositorios");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="proyectos" className="section projects">
      <div className="section__inner">
        <p className="section__label">GitHub</p>
        <h2 className="section__title">Proyectos en repositorio</h2>
        <p className="section__lead">
          Listado generado desde la API pública de GitHub del usuario{" "}
          <a href={personal.github} target="_blank" rel="noreferrer">
            @{personal.githubUser}
          </a>
          . Cada tarjeta resume el propósito del repositorio según su descripción oficial o un texto
          derivado del nombre y el stack.
        </p>

        {error ? (
          <p className="projects__error" role="alert">
            {error}. Puedes ver los repositorios directamente en{" "}
            <a href={personal.github} target="_blank" rel="noreferrer">
              github.com/{personal.githubUser}
            </a>
            .
          </p>
        ) : null}

        {!error && repos === null ? (
          <p className="projects__loading">Cargando repositorios…</p>
        ) : null}

        {repos && repos.length === 0 ? (
          <p className="projects__empty">No hay repositorios públicos para mostrar.</p>
        ) : null}

        {repos && repos.length > 0 ? (
          <ul className="projects__grid">
            {repos.map((repo) => (
              <li key={repo.name}>
                <article className="project-card">
                  <div className="project-card__top">
                    <h3 className="project-card__name">{repo.name}</h3>
                    {repo.language ? (
                      <span className="project-card__lang">{repo.language}</span>
                    ) : null}
                  </div>
                  <p className="project-card__summary">{resolveRepoSummary(repo)}</p>
                  {repo.topics && repo.topics.length > 0 ? (
                    <ul className="project-card__topics">
                      {repo.topics.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  ) : null}
                  <a
                    className="project-card__link"
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver en GitHub →
                  </a>
                </article>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
