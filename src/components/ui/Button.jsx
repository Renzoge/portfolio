import styles from './Button.module.css';

/**
 * ============================================================================
 * COMPONENTE: Button (src/components/ui/Button.jsx)
 * ============================================================================
 * Componente polimórfico de botón y enlace de acción.
 * Si se pasa la prop `href`, renderiza una etiqueta semántica `<a>`.
 * De lo contrario, renderiza un `<button>`.
 * 
 * Props:
 * - children: Texto o elementos internos del botón
 * - href: (opcional) Si existe, convierte el botón en un link
 * - variant: 'primary' | 'secondary' | 'outline' | 'ghost' (por defecto 'primary')
 * - size: 'sm' | 'md' | 'lg' (por defecto 'md')
 * - icon: (opcional) Elemento React o SVG a mostrar
 * - iconPosition: 'left' | 'right' (por defecto 'left')
 * - target: (opcional) ej: '_blank' para enlaces externos
 * - rel: (opcional) Seguridad para target="_blank" (se autoasigna 'noopener noreferrer')
 * - ...props: Cualquier otra prop HTML (onClick, type, aria-label, etc.)
 */
export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  target,
  rel,
  className = '',
  ...restProps
}) {
  const combinedClassName = [
    styles.button,
    styles[variant] || styles.primary,
    styles[size] || styles.md,
    className
  ].filter(Boolean).join(' ');

  // Si tiene href, se comporta como un enlace <a>
  if (href) {
    const safeRel = target === '_blank' && !rel ? 'noopener noreferrer' : rel;
    return (
      <a href={href} target={target} rel={safeRel} className={combinedClassName} {...restProps}>
        {icon && iconPosition === 'left' && <span className={styles.icon}>{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'right' && <span className={styles.icon}>{icon}</span>}
      </a>
    );
  }

  // De lo contrario, se comporta como un <button>
  return (
    <button className={combinedClassName} {...restProps}>
      {icon && iconPosition === 'left' && <span className={styles.icon}>{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className={styles.icon}>{icon}</span>}
    </button>
  );
}

export default Button;
