import { profileData } from '../../data/profile';
import SectionTitle from '../ui/SectionTitle';
import styles from './About.module.css';

/**
 * ============================================================================
 * COMPONENTE: About (src/components/sections/About.jsx)
 * ============================================================================
 * Sección "Sobre mí" con enfoque profesional y personal.
 * Características:
 * - Narrativa estructurada en párrafos sobre experiencia y mentalidad.
 * - Tarjetas con métricas cuantitativas clave (años de exp, proyectos, uptime).
 * - Lista de principios técnicos (código limpio, arquitectura modular, pruebas).
 */
export function About() {
  return (
    <section id="about" className={styles.about} aria-label="Sobre mí">
      <div className="container">
        <SectionTitle
          tag="// 01. trayectoria & filosofía"
          title="Sobre mí"
          subtitle="Conoce mi experiencia diseñando soluciones de software, mi mentalidad técnica y cómo abordo los desafíos en cada proyecto."
        />

        <div className={styles.grid}>
          {/* Columna de narrativa personal */}
          <div className={styles.narrative}>
            {profileData.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <p>
              Creo firmemente en la <strong>comunicación asertiva</strong> dentro de los equipos,
              en la importancia de mantener una <strong>documentación clara</strong> y en escribir
              código testeable que resista el paso del tiempo.
            </p>
          </div>

          {/* Columna de métricas y principios */}
          <div>
            <div className={styles.highlightsList}>
              {profileData.highlights.map((item, index) => (
                <div key={index} className={styles.metricCard}>
                  <span className={styles.metricValue}>{item.value}</span>
                  <span className={styles.metricLabel}>{item.label}</span>
                </div>
              ))}
            </div>

            {/* Tarjeta de principios de ingeniería */}
            <div className={styles.principlesCard}>
              <h3 className={styles.principlesTitle}>
                <span>⚙</span> Principios de ingeniería
              </h3>
              <ul className={styles.principlesList}>
                <li>
                  <span className={styles.checkIcon}>✓</span>
                  <span>Priorizar la simplicidad sobre la sobre-ingeniería</span>
                </li>
                <li>
                  <span className={styles.checkIcon}>✓</span>
                  <span>Seguridad y control de accesos desde el día cero</span>
                </li>
                <li>
                  <span className={styles.checkIcon}>✓</span>
                  <span>Consultas SQL optimizadas e índices estratégicos</span>
                </li>
                <li>
                  <span className={styles.checkIcon}>✓</span>
                  <span>Automatización mediante CI/CD y pruebas confiables</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
