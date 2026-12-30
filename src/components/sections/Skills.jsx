import { skillsData } from '../../data/skills';
import SectionTitle from '../ui/SectionTitle';
import styles from './Skills.module.css';

/**
 * ============================================================================
 * COMPONENTE: Skills (src/components/sections/Skills.jsx)
 * ============================================================================
 * Sección de stack tecnológico y habilidades técnicas.
 * Características:
 * - Agrupación estructurada por categorías (Backend, Bases de Datos, Frontend, DevOps).
 * - Chips interactivos para cada habilidad con efectos hover sutiles.
 * - Iconografía representativa para cada área técnica.
 * - Diseño adaptable de 2 columnas en desktop a 1 columna en móvil.
 */
export function Skills() {
  // Íconos SVG para cada categoría según su ID
  const getCategoryIcon = (id) => {
    switch (id) {
      case 'backend':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
            <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
            <line x1="6" y1="6" x2="6.01" y2="6"></line>
            <line x1="6" y1="18" x2="6.01" y2="18"></line>
          </svg>
        );
      case 'databases':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
          </svg>
        );
      case 'frontend':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
        );
      default:
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
          </svg>
        );
    }
  };

  return (
    <section id="skills" className={styles.skills} aria-label="Habilidades Técnicas">
      <div className="container">
        <SectionTitle
          tag="// 03. herramientas & tecnologías"
          title="Habilidades Técnicas"
          subtitle="Conjunto de tecnologías, librerías y herramientas con las que construyo soluciones robustas a diario."
        />

        <div className={styles.categoriesGrid}>
          {skillsData.map((category) => (
            <div key={category.id} className={styles.categoryCard}>
              <div className={styles.categoryHeader}>
                <h3 className={styles.categoryTitle}>
                  <span className={styles.categoryIcon}>{getCategoryIcon(category.id)}</span>
                  <span>{category.title}</span>
                </h3>
                <p className={styles.categoryDescription}>{category.description}</p>
              </div>

              <ul className={styles.skillList} aria-label={`Habilidades de ${category.title}`}>
                {category.skills.map((skill, index) => (
                  <li key={index} className={styles.skillItem}>
                    <span className={styles.bullet} aria-hidden="true">▸</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
