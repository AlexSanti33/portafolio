export interface BrandLogo {
  src: string;
  alt: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  client?: string;
  period: string;
  summary?: string;
  achievements: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  specialty: string;
  status: string;
  endDate: string;
}

export interface SkillCategory {
  name: string;
  items: string;
}

export interface SoftSkill {
  title: string;
  description: string;
}

export const personal = {
  name: "Alejandro Javier Santiago García",
  title: "Ingeniero de Software Senior",
  headline:
    "Backend, microservicios y arquitectura para sectores financiero, salud y retail.",
  email: "santiago.jav27@gmail.com",
  phone: "+52 55 4491 9408",
  /** Código postal (no cédula profesional) */
  postalCode: "13319",
  github: "https://github.com/AlexSanti33",
  githubUser: "AlexSanti33",
  cvPath: "/CV_Alejandro-Javier-Santiago-Garcia-2026.pdf",
  yearsExperience: 8,
} as const;

/** Logos del stack en la barra superior (simpleicons CDN, color claro sobre fondo oscuro) */
export const headerTechLogos: BrandLogo[] = [
  { src: "https://cdn.simpleicons.org/openjdk/ffffff", alt: "Java" },
  { src: "https://cdn.simpleicons.org/springboot/6DB33F", alt: "Spring Boot" },
  { src: "https://cdn.simpleicons.org/docker/2496ED", alt: "Docker" },
  { src: "https://cdn.simpleicons.org/opentelemetry/F5A800", alt: "OpenTelemetry" },
];

export const objective =
  "Ingeniero de Software Senior con 8 años de experiencia en el desarrollo de soluciones backend para el sector financiero, salud y retail. Sólida experiencia en arquitectura de microservicios con Java y el ecosistema Spring, con experiencia en la modernización de sistemas legacy y optimización de rendimiento. Apasionado por la calidad del software: principios SOLID, Clean Code, seguridad y pruebas automatizadas para entregables robustos y escalables. Busco posicionarme como líder técnico o arquitecto de soluciones para aportar visión estratégica y excelencia técnica en proyectos de transformación digital.";

export const experience: ExperienceItem[] = [
  {
    role: "Software Backend Engineer",
    company: "Wizeline",
    client: "Grupo Salinas — Banco Azteca",
    period: "Agosto 2025 — Actualidad",
    achievements: [
      "Diseño e implementación de funcionalidades middleware para la app Banco Azteca con Java 8, Spring Boot y MongoDB; APIs alineadas con OWASP Top 10.",
      "Integración con servicios SOAP para conectar con sistemas legacy.",
      "Controlador global de excepciones que redujo código repetitivo y mejoró mantenibilidad; SOLID y desarrollo seguro (prevención de beans completos, menos errores en compilación).",
      "Pruebas unitarias con JUnit y Mockito con ~100% de cobertura en nuevas funcionalidades; MockMvc para pruebas integrales de handlers de excepciones.",
      "Observabilidad con ELK (Kibana) y AWS CloudWatch tras integraciones.",
      "Certificación de servicios nuevos cumpliendo requisitos de seguridad al 100%.",
    ],
  },
  {
    role: "Software Developer Sr",
    company: "Motion Corp",
    period: "Abril 2024 — Agosto 2025",
    achievements: [
      "Optimización de integración ICHISAL: de ~100 GB/día de almacenamiento a menos de 500 MB/día (~95% menos) rediseñando canales en Mirth Connect y la estrategia de procesamiento y almacenamiento.",
      "Eliminación de cuellos de botella en Mirth Connect: refactor de lógica y consultas MySQL; tiempo de ejecución ~95% menor; relación consultas BD de 4:1 a 1:1.",
      "Conector reutilizable para SIGLAS con Java 17, Spring Boot 3 y OpenAPI, evitando integraciones a medida por cliente.",
      "Estándares de calidad: cobertura JaCoCo obligatoria, Checkstyle, revisión OWASP Top 10; revisor y aprobador de PRs en GitHub.",
      "Despliegues en AWS EC2 y bases de datos en AWS RDS.",
      "Nuevas funcionalidades en sistema MUS: Java 8, Spring, MyBatis, MariaDB y PrimeFaces.",
      "Colaboración en estabilización de integraciones con estándar HL7.",
    ],
  },
  {
    role: "Desarrollador Java Sr",
    company: "Truper",
    period: "Mayo 2022 — Abril 2024",
    achievements: [
      "Microservicios nuevos y mantenimiento con Java 17, Spring Boot 3 y Spring Cloud (resiliencia); Zipkin para monitoreo.",
      "Participación en reuniones con usuarios finales para diseño de soluciones.",
      "Optimización de consultas complejas en SQL Server que sobrecargaban la base de datos.",
      "JWT y Spring Security en procesos batch; Spring Batch y Thymeleaf para envío automatizado de reportes por correo a dirección general.",
      "Funcionalidades en sistema legado: Java 8, Java EE, JSP y JavaScript (módulo de indicadores de ventas a clientes en USA).",
      "Consumo de servicios SOAP de SAP con Apache CXF.",
    ],
  },
  {
    role: "Desarrollador Backend Java",
    company: "NTT Data",
    period: "Agosto 2018 — Mayo 2022",
    summary:
      "Especialista en integraciones de sistemas de salud a gran escala: más de 18 sistemas heterogéneos conectados para instituciones gubernamentales.",
    achievements: [
      "Integraciones críticas para expediente clínico: LIS y RIS con plataformas IMSS e ISSSTE (Mirth Connect, ActiveMQ, Mule ESB).",
      "Transformaciones JSON ↔ HL7 v2 y FHIR para interoperabilidad clínica.",
      "Integración reutilizable para SIMOC: lógica de negocio y transformaciones con Java 8, Spring y PostgreSQL; despliegue en múltiples hospitales.",
      "Integración SIMEF: exportación de información médico-financiera (PostgreSQL, Mirth Connect, scripts Bash para ETL).",
      "Monolito modular: Spring, JPA, JDBC; clientes SOAP y REST para consumos externos.",
    ],
  },
];

export const education: EducationItem = {
  institution: "Tecnológico Nacional de México — Campus Tláhuac",
  degree: "Ingeniería en Sistemas Computacionales",
  specialty: "Seguridad informática",
  status: "Titulado con cédula profesional",
  endDate: "Agosto 2018",
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Backend",
    items:
      "Java (7, 8, 11, 17), Spring Framework (Boot, MVC, Batch, Data, Security), Spring Cloud (Gateway, Eureka, Config Server, Circuit Breaker), JPA, Hibernate, MyBatis",
  },
  {
    name: "Arquitectura",
    items:
      "Microservicios, REST, SOAP, patrones GoF, SOLID, Clean Code, DDD, middleware",
  },
  {
    name: "Integración",
    items: "Mirth Connect, Mule ESB, Apache CXF, ActiveMQ, Kafka",
  },
  {
    name: "Bases de datos",
    items: "SQL Server, PostgreSQL, MySQL, MariaDB, Redis",
  },
  {
    name: "Frontend",
    items: "React, TypeScript, AngularJS, JSP, PrimeFaces, JavaScript, jQuery, Bootstrap",
  },
  {
    name: "DevOps / Cloud",
    items: "Docker, Jenkins, AWS (EC2, RDS, CloudWatch), OpenShift, NGINX, Git (GitHub, GitLab, Bitbucket)",
  },
  {
    name: "Calidad y testing",
    items: "JUnit, Mockito, MockMvc, JaCoCo, SonarLint, Black Duck, OWASP Top 10",
  },
  {
    name: "Monitoreo",
    items: "ELK (Elasticsearch, Logstash, Kibana), Zipkin, Micrometer",
  },
  {
    name: "Idioma",
    items: "Inglés nivel B1",
  },
];

export const softSkills: SoftSkill[] = [
  {
    title: "Comunicación",
    description:
      "Comunicación efectiva; adapto el mensaje al perfil de cada integrante del equipo.",
  },
  {
    title: "Liderazgo",
    description:
      "Participación activa en decisiones, propuestas orientadas al usuario y estimaciones detalladas de proyectos.",
  },
  {
    title: "Independencia",
    description:
      "Asumo la responsabilidad completa de mis entregas y uso los recursos disponibles para entender requerimientos a fondo.",
  },
  {
    title: "Trabajo en equipo",
    description:
      "Me adapto rápido, aporto en resultados a corto plazo y propongo soluciones en reuniones, con confianza y respeto hacia el trabajo del equipo.",
  },
];

export const courses: string[] = [
  "Desarrollo de software con Cursor",
  "AI-Assisted coding for developer",
  "Large Language Models (LLMs) Concepts",
  "AI Ethics Course",
  "Observabilidad de microservicios Java con OpenTelemetry",
  "OWASP Top 10 API + Seguridad en APIs",
  "Scrum Essentials",
  "Microservicios y APIs REST con Spring Boot, OAuth2 y Docker",
  "Spring Cloud y Spring Boot (edición 2024)",
  "Angular y Spring Boot: creación de web app full stack",
  "React + Spring Boot: creación de web app full stack",
  "Mule ESB desde cero",
  "Curso de certificación profesional desarrollador Java",
  "Curso de AngularJS en español",
];
