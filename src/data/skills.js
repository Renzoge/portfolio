/**
 * ============================================================================
 * DATOS DE HABILIDADES Y TECNOLOGÍAS (src/data/skills.js)
 * ============================================================================
 * Agrupación de tecnologías y competencias por categorías.
 * Cada categoría incluye un identificador, título, descripción breve y su lista
 * de tecnologías o habilidades técnicas.
 */

export const skillsData = [
  {
    // Identificador único de la categoría
    id: "backend",
    // Título visible de la categoría
    title: "Backend & APIs",
    // Descripción contextual del enfoque
    description: "Diseño de servidores, APIs escalables, seguridad y lógica de negocio.",
    // Lista de tecnologías o herramientas
    skills: [
      "Node.js",
      "Express.js",
      "Arquitectura Hexagonal",
      "RESTful APIs",
      "Autenticación JWT / OAuth",
      "Microservicios",
      "Manejo de Colas (BullMQ)",
      "WebSockets"
    ]
  },
  {
    id: "databases",
    title: "Bases de Datos & Caché",
    description: "Modelado de datos, optimización de queries y persistencia eficiente.",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Modelado Relacional",
      "Indexación & EXPLAIN",
      "Transacciones ACID",
      "Prisma / Knex.js",
      "MongoDB"
    ]
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    description: "Interfaces reactivas, accesibles y optimizadas para la mejor experiencia.",
    skills: [
      "React",
      "JavaScript (ES6+)",
      "HTML5 Semántico",
      "CSS Modules",
      "Diseño Responsivo",
      "Accesibilidad Web (a11y)",
      "Vite",
      "State Management"
    ]
  },
  {
    id: "devops-tools",
    title: "DevOps, Testing & Herramientas",
    description: "Flujos de integración continua, contenedores y calidad de código.",
    skills: [
      "Git & GitHub",
      "Docker & Compose",
      "CI/CD (GitHub Actions)",
      "Pruebas Unitarias (Jest / Vitest)",
      "Postman / Insomnia",
      "Linux / Bash",
      "Clean Code & Refactor",
      "Documentación OpenAPI/Swagger"
    ]
  }
];
