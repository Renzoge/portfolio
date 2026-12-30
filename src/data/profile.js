/**
 * ============================================================================
 * DATOS DE PERFIL (src/data/profile.js)
 * ============================================================================
 * Aquí defines tu información personal y profesional básica.
 * Modifica los textos entre comillas con tus datos reales cuando desees personalizarlo.
 */

export const profileData = {
  // Tu nombre completo o nombre profesional que aparecerá en el encabezado y footer
  name: "Renzo Reyes",

  // Titular principal / Rol profesional destacado
  role: "Desarrollador Full Stack & Backend",

  // Titular secundario o lema que acompaña al nombre en el Hero
  headline: "Diseño y construyo arquitecturas backend escalables, APIs robustas e interfaces web intuitivas.",

  // Ubicación o modalidad de trabajo
  location: "Remoto / Lima, Perú",

  // Estado de disponibilidad laboral (se muestra en un indicador visual verde)
  availability: "Disponible para nuevas oportunidades",

  // Breve resumen introductorio para el Hero
  bioShort: "Apasionado por el código limpio, el rendimiento del sistema y la creación de soluciones digitales bien estructuradas que resuelven problemas del mundo real.",

  // Biografía detallada dividida en párrafos para la sección "Sobre mí" (#about)
  aboutParagraphs: [
    "Hola, soy desarrollador de software con enfoque en el desarrollo backend y full stack. Me especializo en construir sistemas distribuidos, optimizar consultas de bases de datos y desarrollar aplicaciones web modernas con React y Node.js.",
    "Mi enfoque de trabajo se basa en escribir código mantenible, priorizar la seguridad y diseñar arquitecturas modulares (como Domain-Driven Design y Arquitectura Hexagonal) que permitan a los proyectos crecer sin fricción técnica.",
    "Cuando no estoy programando, me gusta explorar nuevas herramientas de código abierto, aprender sobre infraestructura en la nube y compartir conocimientos técnicos con otros entusiastas de la tecnología."
  ],

  // Métricas clave o logros destacados para la sección Sobre mí
  highlights: [
    { label: "Años de experiencia", value: "+3" },
    { label: "Proyectos completados", value: "+15" },
    { label: "Uptime en APIs diseñadas", value: "99.9%" },
    { label: "Enfoque principal", value: "Backend & Cloud" }
  ],

  // Enlaces de contacto y redes profesionales (utiliza URLs de ejemplo o tus enlaces reales)
  socialLinks: {
    github: "https://github.com/tu-usuario",
    linkedin: "https://linkedin.com/in/tu-perfil",
    email: "tu-correo@ejemplo.com",
    // Si tienes un CV en PDF o enlace a Google Drive, colócalo aquí:
    resume: "#"
  }
};
