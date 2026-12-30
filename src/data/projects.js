/**
 * ============================================================================
 * DATOS DE PROYECTOS (src/data/projects.js)
 * ============================================================================
 * Lista de proyectos destacados para mostrar en la sección #projects.
 * Cada objeto contiene información técnica, retos, tecnologías y enlaces.
 * Puedes agregar, editar o quitar proyectos modificando este arreglo.
 */

import gatewayImg from '../assets/project-gateway.svg';
import analyticsImg from '../assets/project-analytics.svg';
import ecommerceImg from '../assets/project-ecommerce.svg';

export const projectsData = [
  {
    // Identificador único (usado para la prop key de React)
    id: "nexus-gateway",

    // Título descriptivo del proyecto
    title: "Nexus API Gateway & Task Queue",

    // Resumen breve del propósito del proyecto
    description: "Gateway de alta concurrencia y orquestador de colas asíncronas para microservicios con rate limiting distribuido y telemetría en tiempo real.",

    // El problema o desafío que dio origen a la solución técnica
    problem: "Las APIs internas sufrían caídas por picos de tráfico no controlados y las tareas pesadas (generación de PDFs y sincronización de terceros) bloqueaban el event loop.",

    // Arreglo de tecnologías y herramientas utilizadas
    stack: ["Node.js", "Express", "Redis", "BullMQ", "Docker", "Prometheus"],

    // Decisiones de arquitectura y fundamentos técnicos tomados durante el desarrollo
    technicalDecisions: "Implementación del algoritmo Token Bucket sobre Redis para rate limiting por IP/token en milisegundos, desacoplamiento con BullMQ para procesar 10k trabajos/segundo en background y Circuit Breaker para evitar fallos en cascada.",

    // Enlaces al repositorio y a la demo en vivo
    demoUrl: "https://demo-nexus.ejemplo.com",
    repoUrl: "https://github.com/tu-usuario/nexus-api-gateway",

    // Imagen o gráfico visual representativo del proyecto
    image: gatewayImg,
    imageAlt: "Diagrama de arquitectura del API Gateway mostrando Redis y cola de tareas BullMQ"
  },
  {
    id: "devpulse-monitoring",
    title: "DevPulse - Plataforma de Métricas y Logs en Tiempo Real",
    description: "Aplicación Full Stack para centralización de telemetría de servidores, visualización de logs distribuidos y alertas automáticas por anomalías.",
    problem: "Los desarrolladores tardaban más de 25 minutos en correlacionar logs de múltiples contenedores cuando ocurría un error 500 en producción.",
    stack: ["React", "Node.js", "WebSockets", "TimescaleDB", "PostgreSQL", "TailwindCSS"],
    technicalDecisions: "Arquitectura basada en eventos con WebSockets para streaming bidireccional de baja latencia (<30ms). Particionamiento temporal en TimescaleDB para consultas analíticas de millones de eventos sin degradar el rendimiento.",
    demoUrl: "https://devpulse.ejemplo.com",
    repoUrl: "https://github.com/tu-usuario/devpulse-monitoring",
    image: analyticsImg,
    imageAlt: "Tablero analítico de DevPulse con gráficas de latencia y métricas de ingesta"
  },
  {
    id: "omnicommerce-api",
    title: "OmniCommerce API & Checkout Idempotente",
    description: "Motor backend de comercio electrónico con control de inventario concurrente, transacciones ACID y soporte para pagos con Stripe.",
    problem: "Ventas flash causaban ventas duplicadas (over-selling) debido a condiciones de carrera concurrentes en la base de datos al comprar el último artículo.",
    stack: ["Node.js", "TypeScript (Node)", "PostgreSQL", "Knex.js", "Stripe API", "Jest"],
    technicalDecisions: "Aislamiento de transacciones con bloqueo pesimista (SELECT ... FOR UPDATE) a nivel fila durante el checkout, claves de idempotencia en peticiones de cobro para evitar cargos dobles ante fallas de red y suite de pruebas de carga con k6.",
    demoUrl: "https://ecommerce-api.ejemplo.com",
    repoUrl: "https://github.com/tu-usuario/omnicommerce-backend",
    image: ecommerceImg,
    imageAlt: "Flujo de transacciones distribuidas y código de servicio de checkout con PostgreSQL"
  }
];
