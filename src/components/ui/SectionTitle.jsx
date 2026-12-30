import styles from './SectionTitle.module.css';

/**
 * ============================================================================
 * COMPONENTE: SectionTitle (src/components/ui/SectionTitle.jsx)
 * ============================================================================
 * Componente reutilizable para los encabezados de cada sección del portafolio.
 * 
 * Props:
 * - tag: (opcional) Texto corto superior tipo etiqueta técnica (ej: "// 01. Proyectos")
 * - title: (requerido) Título principal h2 de la sección
 * - subtitle: (opcional) Párrafo explicativo debajo del título
 * - centered: (opcional, booleano) Si es true, centra el texto
 */
export function SectionTitle({ tag, title, subtitle, centered = false }) {
  return (
    <div className={`${styles.wrapper} ${centered ? styles.centered : ''}`}>
      {tag && <span className={styles.tag}>{tag}</span>}
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}

export default SectionTitle;
