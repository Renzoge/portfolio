import styles from './Card.module.css';

/**
 * ============================================================================
 * COMPONENTE: Card (src/components/ui/Card.jsx)
 * ============================================================================
 * Contenedor visual tipo tarjeta con elevación, bordes estilizados y
 * soporte opcional para efectos hover.
 * 
 * Props:
 * - children: Contenido interno de la tarjeta
 * - hoverable: (booleano) Activa elevación y brillo al pasar el cursor (hover)
 * - as: (string) Etiqueta HTML a renderizar ('div', 'article', etc.) por defecto 'div'
 * - className: (string) Clases CSS adicionales
 */
export function Card({
  children,
  hoverable = false,
  as: Component = 'div',
  className = '',
  ...restProps
}) {
  const cardClasses = [
    styles.card,
    hoverable ? styles.hoverable : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <Component className={cardClasses} {...restProps}>
      {children}
    </Component>
  );
}

export default Card;
