import type { ElementType, ReactNode } from 'react';

const TITLE_GRADIENT = 'linear-gradient(90deg, #7F9AB4 20.19%, #F4F4F5 66.83%)';

type GradientTextProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

/**
 * Text filled with the brand's blue-grey to white gradient, used for page titles.
 *
 * The vertical padding stops tight line heights clipping descenders out of the
 * gradient, and the matching negative margin keeps it from affecting layout.
 */
export default function GradientText({
  as: Component = 'span',
  className = '',
  children,
}: GradientTextProps) {
  return (
    <Component
      className={`-my-[0.12em] bg-clip-text py-[0.12em] text-transparent ${className}`}
      style={{ backgroundImage: TITLE_GRADIENT }}
    >
      {children}
    </Component>
  );
}
