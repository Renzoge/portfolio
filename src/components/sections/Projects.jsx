import { projectsData } from '../../data/projects';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import styles from './Projects.module.css';

/**
 * ============================================================================
 * COMPONENTE: Projects (src/components/sections/Projects.jsx)
 * ============================================================================
 * Sección que presenta el catálogo de proyectos destacados de backend y full stack.
 * Características:
 * - HTML semántico: <section id="projects"> y etiquetas <article> por cada proyecto.
 * - Desglose detallado del problema resuelto y decisiones técnicas tomadas.
 * - Lista de tecnologías (stack tags) estilizadas.
 * - Enlaces directos a repositorio en GitHub y demo en vivo con accesibilidad (alt texts, target="_blank").
 * - Diseño alternado en dos columnas con inversión para proyectos pares.
 */
export function Projects() {
  return (
    <section id="projects" className={styles.projects} aria-label="Proyectos Destacados">
      <div className="container">
        <SectionTitle
          tag="// 02. casos de estudio & código"
          title="Proyectos Destacados"
          subtitle="Una selección de sistemas en producción y arquitecturas diseñadas para resolver problemas concretos de concurrencia, rendimiento y experiencia de usuario."
        />

        <div className={styles.projectsList}>
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 1;

            return (
              <article
                key={project.id}
                className={`${styles.projectArticle} ${isEven ? styles.reverse : ''}`}
                aria-labelledby={`project-title-${project.id}`}
              >
                {/* Columna Multimedia: Diagrama o Preview del Proyecto */}
                <div className={styles.mediaCol}>
                  <img
                    src={project.image}
                    alt={project.imageAlt || `Vista previa del proyecto ${project.title}`}
                    className={styles.projectImage}
                    loading="lazy"
                  />
                </div>

                {/* Columna Informativa: Contexto, Reto, Decisiones y Stack */}
                <div className={styles.infoCol}>
                  <div className={styles.projectHeader}>
                    <span className={styles.projectCategory}>Proyecto Full Stack / Backend</span>
                    <h3 id={`project-title-${project.id}`} className={styles.projectTitle}>
                      {project.title}
                    </h3>
                  </div>

                  <p className={styles.description}>{project.description}</p>

                  {/* Cuadro técnico de reto y soluciones */}
                  <div className={styles.technicalBox}>
                    <div className={styles.techSection}>
                      <span className={styles.techLabel}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="12" y1="8" x2="12" y2="12"></line>
                          <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                        El Problema:
                      </span>
                      <p className={styles.techText}>{project.problem}</p>
                    </div>

                    <div className={styles.techSection}>
                      <span className={styles.techLabel}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Decisiones Técnicas:
                      </span>
                      <p className={styles.techText}>{project.technicalDecisions}</p>
                    </div>
                  </div>

                  {/* Stack tecnológico */}
                  <ul className={styles.stackList} aria-label={`Tecnologías de ${project.title}`}>
                    {project.stack.map((tech, techIdx) => (
                      <li key={techIdx} className={styles.stackTag}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Botones de acción */}
                  <div className={styles.projectActions}>
                    {project.demoUrl && (
                      <Button
                        href={project.demoUrl}
                        target="_blank"
                        variant="primary"
                        size="sm"
                        icon={
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                            <polyline points="15 3 21 3 21 9"></polyline>
                            <line x1="10" y1="14" x2="21" y2="3"></line>
                          </svg>
                        }
                        iconPosition="right"
                        aria-label={`Ver demo en vivo de ${project.title} (se abre en nueva pestaña)`}
                      >
                        Demo en vivo
                      </Button>
                    )}

                    {project.repoUrl && (
                      <Button
                        href={project.repoUrl}
                        target="_blank"
                        variant="secondary"
                        size="sm"
                        icon={
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                          </svg>
                        }
                        aria-label={`Ver código fuente de ${project.title} en GitHub`}
                      >
                        Código
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
