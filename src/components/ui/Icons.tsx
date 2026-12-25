import type { SVGProps } from 'react';
import type { ServiceIcon as ServiceIconName } from '../../data/content';

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
};

export function Sparkle({ filled = true, ...props }: IconProps & { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" {...props}>
      <path
        d="M12 1.6c.9 6.5 3.3 9.5 10.4 10.4-7.1.9-9.5 3.9-10.4 10.4C11.1 15.9 8.7 12.9 1.6 12 8.7 11.1 11.1 8.1 12 1.6Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={filled ? 0 : 1.4}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4v16M5 13l7 7 7-7" />
    </svg>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20V4M5 11l7-7 7 7" />
    </svg>
  );
}

export function ChevronLeft(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m14.5 5-7 7 7 7" />
    </svg>
  );
}

export function ChevronRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m9.5 5 7 7-7 7" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 8 8 5.5L20 8" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="8" y="8" width="12" height="12" rx="2.5" />
      <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
    </svg>
  );
}

export function SpinnerIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  );
}

/** Four-point star used as a brand mark. */
export function StarMark(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden focusable="false" {...props}>
      <path
        d="M20 1.5c1.6 11.7 5.3 17 18.5 18.5C25.3 21.5 21.6 26.8 20 38.5 18.4 26.8 14.7 21.5 1.5 20 14.7 18.5 18.4 13.2 20 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Rotating “results not excuses” style stamp. */
export function RoundStamp({ text, ...props }: IconProps & { text: string }) {
  return (
    <svg viewBox="0 0 160 160" aria-hidden focusable="false" {...props}>
      <defs>
        <path id="stamp-circle" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
      </defs>
      <text fontSize="11.4" fontFamily="JetBrains Mono Variable, monospace" letterSpacing="2.6" fill="currentColor">
        <textPath href="#stamp-circle" startOffset="0">
          {text}
        </textPath>
      </text>
      <path
        d="M80 56c1.7 10.6 5.1 15.4 17 17-11.9 1.6-15.3 6.4-17 17-1.7-10.6-5.1-15.4-17-17 11.9-1.6 15.3-6.4 17-17Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ServiceIcon({ name, ...props }: IconProps & { name: ServiceIconName }) {
  switch (name) {
    case 'compass':
      return (
        <svg {...base} {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5 5.5-2.1Z" />
        </svg>
      );
    case 'spark':
      return (
        <svg {...base} {...props}>
          <path d="M11 3c.7 5.2 2.6 7.6 8 8.3-5.4.7-7.3 3.1-8 8.3-.7-5.2-2.6-7.6-8-8.3C8.4 10.6 10.3 8.2 11 3Z" />
          <path d="M19 14.5c.3 2.2 1.1 3.2 3.3 3.5-2.2.3-3 1.3-3.3 3.5-.3-2.2-1.1-3.2-3.3-3.5 2.2-.3 3-1.3 3.3-3.5Z" />
        </svg>
      );
    case 'bolt':
      return (
        <svg {...base} {...props}>
          <path d="M13.2 2.5 4.8 13.4h6.3l-.9 8.1 8.9-11.2h-6.4l.5-7.8Z" />
        </svg>
      );
    case 'cursor':
      return (
        <svg {...base} {...props}>
          <path d="M5 3.8 19 9.7l-6.1 2.2L10.8 18 5 3.8Z" />
          <path d="m13.2 12.2 5.2 5.2" />
        </svg>
      );
    case 'orbit':
      return (
        <svg {...base} {...props}>
          <circle cx="12" cy="12" r="3.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(-32 12 12)" />
          <circle cx="20.2" cy="7.4" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}
