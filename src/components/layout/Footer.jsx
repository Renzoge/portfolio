import { profileData } from '../../data/profile';
import styles from './Footer.module.css';

/**
 * ============================================================================
 * COMPONENTE: Footer (src/components/layout/Footer.jsx)
 * ============================================================================
 * Pie de página del sitio.
 * Características:
 * - Año de copyright calculado de forma dinámica (new Date().getFullYear()).
 * - Enlaces directos a redes profesionales (LinkedIn, GitHub y Correo) con íconos SVG accesibles.
 * - Enlace accesible de retorno al inicio ("Volver arriba").
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        {/* Fila superior: Marca y Enlaces de Redes */}
        <div className={styles.topRow}>
          <div className={styles.brandCol}>
            <span className={styles.brandName}>{profileData.name}</span>
            <p className={styles.tagline}>{profileData.role}</p>
          </div>

          <ul className={styles.socialLinks} aria-label="Enlaces a perfiles profesionales">
            {/* GitHub */}
            <li>
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Perfil de GitHub (se abre en nueva pestaña)"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
                <span>GitHub</span>
              </a>
            </li>

            {/* LinkedIn */}
            <li>
              <a
                href={profileData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Perfil de LinkedIn (se abre en nueva pestaña)"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
                <span>LinkedIn</span>
              </a>
            </li>

            {/* Correo Electrónico */}
            <li>
              <a
                href={`mailto:${profileData.socialLinks.email}`}
                className={styles.socialLink}
                aria-label={`Enviar correo a ${profileData.socialLinks.email}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>Email</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Fila inferior: Copyright y Volver arriba */}
        <div className={styles.bottomRow}>
          <p>© {currentYear} {profileData.name}. Construido con React y CSS Modules sin librerías externas.</p>
          <a href="#hero" className={styles.backToTop}>
            <span>Volver arriba</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="19" x2="12" y2="5"></line>
              <polyline points="5 12 12 5 19 12"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
