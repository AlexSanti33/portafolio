/** Usuario analizado: https://github.com/AlexSanti33 */

export const GITHUB_USER = "AlexSanti33";

export const GITHUB_REPOS_API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated&type=owner`;

export type GitHubRepoJson = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  archived: boolean;
  topics?: string[];
};

/** Textos cuando GitHub no trae descripción o para corregir typos */
const FALLBACK_SUMMARY: Record<string, string> = {
  prueba: "Proyecto en Java para pruebas o experimentación.",
  "kafka-producer": "Productor de mensajes hacia Apache Kafka (Java / Spring).",
  "kafka-consumer": "Consumidor de mensajes desde Apache Kafka (Java).",
  "microservice-with-kafka": "Ejemplo o plantilla de microservicios integrados con Kafka.",
  "tienda-patito-back": "Backend (Java) para la aplicación tienda Patito.",
  "empleados-api": "API REST para gestión de empleados (Java).",
  "test-marck": "Repositorio de pruebas o spikes en Java.",
  "tienda-patito-front": "Frontend en TypeScript para la tienda Patito (complemento del backend).",
  "report-ms": "Microservicio para generación o entrega de reportes (Java).",
  "report-listener": "Servicio listener que procesa eventos o colas relacionadas con reportes (Java).",
  "registry-server": "Servidor de descubrimiento tipo Eureka para arquitectura de microservicios (Spring Cloud).",
  gateway: "API Gateway para enrutar y agregar peticiones entre microservicios (Spring Cloud Gateway).",
  "config-server": "Spring Cloud Config Server: configuración centralizada para microservicios.",
  "companies-crud-fallback": "CRUD de compañías con patrones de resiliencia y fallback entre servicios (Java).",
  "microservicio-crud-companies": "Microservicio CRUD dedicado al dominio de empresas (Java).",
  "auth-server": "Servidor de autenticación / autorización (OAuth2, JWT o Spring Security, según el repo).",
  "usuarios-con-spring-scurity-jwt":
    "Backend de usuarios con Spring Security y autenticación JWT (nombre del repo conserva el typo “scurity”).",
  "get-public-ip": "Utilidad o endpoint en Java para obtener la IP pública del cliente.",
};

/** Sustituye descripción de la API cuando conviene un texto más claro */
const OVERRIDES: Record<string, string> = {
  facturacion:
    "Sistema de facturación con Spring Security en modo stateless (corrección de la descripción original en GitHub).",
  AlexSanti33:
    "Repositorio especial del perfil de GitHub: README visible en la página de usuario y archivos de configuración.",
};

export function resolveRepoSummary(repo: Pick<GitHubRepoJson, "name" | "description" | "language">): string {
  if (OVERRIDES[repo.name]) {
    return OVERRIDES[repo.name];
  }
  const fromApi = repo.description?.trim();
  if (fromApi) {
    return fromApi;
  }
  const fb = FALLBACK_SUMMARY[repo.name];
  if (fb) {
    return fb;
  }
  const lang = repo.language ? ` · ${repo.language}` : "";
  return `Repositorio público en GitHub${lang}.`;
}

export function sortReposForDisplay(repos: GitHubRepoJson[], profileRepoName: string): GitHubRepoJson[] {
  return [...repos].sort((a, b) => {
    const aProfile = a.name === profileRepoName ? 1 : 0;
    const bProfile = b.name === profileRepoName ? 1 : 0;
    if (aProfile !== bProfile) {
      return aProfile - bProfile;
    }
    return a.name.localeCompare(b.name, "es");
  });
}
