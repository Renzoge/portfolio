import { profileData } from '../../data/profile';
import Button from '../ui/Button';
import styles from './Hero.module.css';

/**
 * ============================================================================
 * COMPONENTE: Hero (src/components/sections/Hero.jsx)
 * ============================================================================
 * Sección de bienvenida e impacto inicial del portafolio.
 * Características:
 * - Presentación en primera persona con titular llamativo.
 * - Indicador dinámico de disponibilidad profesional.
 * - Botones de acción directa para ver proyectos (#projects) o contactar (#contact).
 * - Tarjeta técnica estilo terminal interactiva que resume el stack y filosofía.
 */
export function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-label="Introducción">
      <div className={`container ${styles.content}`}>
        {/* Columna de texto principal */}
        <div className={styles.textCol}>
          {/* Badge de disponibilidad */}
          <div className={styles.statusBadge} role="status">
            <span className={styles.statusDot} aria-hidden="true"></span>
            <span>{profileData.availability}</span>
          </div>

          <div>
            <span className={styles.greeting}>Hola, mi nombre es</span>
            <h1 className={styles.title}>
              {profileData.name}
              <span className={styles.roleHighlight}>{profileData.role}</span>
            </h1>
          </div>

          <p className={styles.description}>
            {profileData.headline} {profileData.bioShort}
          </p>

          {/* Botones de acción principal */}
          <div className={styles.actions}>
            <Button href="#projects" variant="primary" size="lg">
              Explorar Proyectos
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Iniciar Conversación
            </Button>
          </div>
        </div>

        {/* Columna visual técnica: Simulación de terminal con perfil estructurado */}
        <div className={styles.visualCol}>
          <div className={styles.terminalCard}>
            <div className={styles.terminalHeader}>
              <span className={`${styles.terminalDot} ${styles.dotRed}`} aria-hidden="true"></span>
              <span className={`${styles.terminalDot} ${styles.dotYellow}`} aria-hidden="true"></span>
              <span className={`${styles.terminalDot} ${styles.dotGreen}`} aria-hidden="true"></span>
              <span className={styles.terminalTitle}>developer-profile.json</span>
            </div>
            <div className={styles.terminalBody}>
              <p className={styles.codeComment}>// Enfoque técnico & arquitectura</p>
              <p>
                <span className={styles.codeKeyword}>const </span>
                <span className={styles.codeVar}>developer </span>
                <span>= </span>
                <span>{'{'}</span>
              </p>
              <p style={{ paddingLeft: '1.25rem' }}>
                <span className={styles.codeProperty}>name:</span> <span className={styles.codeString}>"{profileData.name}"</span>,
              </p>
              <p style={{ paddingLeft: '1.25rem' }}>
                <span className={styles.codeProperty}>focus:</span> <span className={styles.codeString}>["APIs", "Bases de Datos", "Escalabilidad"]</span>,
              </p>
              <p style={{ paddingLeft: '1.25rem' }}>
                <span className={styles.codeProperty}>cleanArchitecture:</span> <span className={styles.codeKeyword}>true</span>,
              </p>
              <p style={{ paddingLeft: '1.25rem' }}>
                <span className={styles.codeProperty}>location:</span> <span className={styles.codeString}>"{profileData.location}"</span>,
              </p>
              <p style={{ paddingLeft: '1.25rem' }}>
                <span className={styles.codeProperty}>status:</span> <span className={styles.codeString}>"Listo para nuevos retos"</span>
              </p>
              <p>
                <span>{'}'};</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
