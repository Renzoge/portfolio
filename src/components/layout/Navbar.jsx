import { useState, useEffect } from 'react';
import { profileData } from '../../data/profile';
import Button from '../ui/Button';
import styles from './Navbar.module.css';

/**
 * ============================================================================
 * COMPONENTE: Navbar (src/components/layout/Navbar.jsx)
 * ============================================================================
 * Barra de navegación principal del portafolio.
 * Características:
 * - Fija en la parte superior con efecto de desenfoque de fondo (glassmorphism).
 * - Enlaces directos a las anclas de cada sección (#about, #projects, #skills, #contact).
 * - Menú responsive con botón tipo hamburguesa accesible (aria-expanded).
 * - Cierre automático del menú móvil al hacer clic en un enlace o pulsar la tecla Escape.
 */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Sobre mí', href: '#about', index: '01' },
    { label: 'Proyectos', href: '#projects', index: '02' },
    { label: 'Habilidades', href: '#skills', index: '03' },
    { label: 'Contacto', href: '#contact', index: '04' }
  ];

  // Alternar apertura/cierre del menú móvil
  const toggleMenu = () => setIsOpen((prev) => !prev);

  // Cerrar menú móvil al seleccionar cualquier ancla
  const closeMenu = () => setIsOpen(false);

  // Cerrar menú con la tecla 'Escape' para mejorar la accesibilidad
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        {/* Identidad / Logotipo */}
        <a href="#hero" className={styles.brand} onClick={closeMenu}>
          <span className={styles.brandPrompt}>&gt;</span>
          <span className={styles.brandText}>{profileData.name}</span>
        </a>

        {/* Navegación para pantallas medianas y grandes */}
        <nav aria-label="Navegación principal de escritorio">
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.navLink}>
                  <span className={styles.navIndex}>{link.index}.</span>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <div className={styles.navCta}>
                <Button href="#contact" variant="outline" size="sm">
                  Hablemos
                </Button>
              </div>
            </li>
          </ul>
        </nav>

        {/* Botón Hamburguesa para móviles */}
        <button
          type="button"
          className={styles.menuToggle}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
        >
          {isOpen ? (
            // Icono Cerrar (X)
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            // Icono Hamburguesa
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <line x1="4" y1="6" x2="20" y2="6"></line>
              <line x1="4" y1="18" x2="20" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Menú Móvil Desplegable */}
      <nav
        className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}
        aria-label="Navegación móvil"
      >
        <ul className={styles.mobileNavList}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.mobileNavLink} onClick={closeMenu}>
                <span className={styles.navIndex}>{link.index}.</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.mobileNavActions}>
          <Button href="#contact" variant="primary" size="md" onClick={closeMenu} style={{ width: '100%' }}>
            Contáctame
          </Button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
