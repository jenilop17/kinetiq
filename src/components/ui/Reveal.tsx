import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { observeReveal } from '../../lib/scroll';

type RevealProps = {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
  /** Delay in ms */
  delay?: number;
  /** Vertical travel in px */
  y?: number;
  /** Optional id for in-page anchor targets */
  id?: string;
  style?: CSSProperties;
};

/**
 * Scroll-triggered reveal wrapper. Uses a CSS class toggle driven by IntersectionObserver,
 * so there is no React re-render cost while scrolling.
 */
export function Reveal({ as: Tag = 'div', className = '', children, delay = 0, y = 28, id, style }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    return observeReveal(ref.current);
  }, []);

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`reveal ${className}`.trim()}
      style={{ ...style, ['--reveal-delay' as string]: `${delay}ms`, ['--reveal-y' as string]: `${y}px` }}
    >
      {children}
    </Tag>
  );
}
