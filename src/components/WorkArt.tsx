import { useId } from 'react';
import type { ArtVariant } from '../data/content';

const SANS = "'Space Grotesk Variable', 'Helvetica Neue', sans-serif";
const MONO = "'JetBrains Mono Variable', 'Courier New', monospace";
const SERIF = "'Instrument Serif', Georgia, serif";
const BLACK = 'Anton, Impact, sans-serif';

/**
 * Bespoke, code-drawn campaign key visuals for each case study.
 * Vector-only (crisp at any size), zero image requests, subtly animated with CSS.
 */
export function WorkArt({ variant }: { variant: ArtVariant }) {
  const raw = useId();
  const p = raw.replace(/[^a-zA-Z0-9]/g, '');
  const u = (name: string) => `url(#${p}-${name})`;

  if (variant === 'aurelia') return <AureliaArt p={p} u={u} />;
  if (variant === 'ritual') return <RitualArt p={p} u={u} />;
  if (variant === 'tilt') return <TiltArt p={p} u={u} />;
  return <HaloArt p={p} u={u} />;
}

type ArtProps = { p: string; u: (name: string) => string };

/* ══════════════════════════════════════════════════════════════
   01 — AURELIA · The Glow Edit
   ══════════════════════════════════════════════════════════════ */
function AureliaArt({ p, u }: ArtProps) {
  return (
    <svg className="work-art-svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBEFE6" />
          <stop offset="0.36" stopColor="#EADAF5" />
          <stop offset="0.68" stopColor="#B698F0" />
          <stop offset="1" stopColor="#5F3FD8" />
        </linearGradient>
        <linearGradient id={`${p}-word`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={`${p}-bottle`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F6E7FF" stopOpacity="0.92" />
          <stop offset="0.16" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="0.4" stopColor="#D7C4FF" stopOpacity="0.92" />
          <stop offset="0.62" stopColor="#F8ECFF" stopOpacity="0.96" />
          <stop offset="0.84" stopColor="#A786F2" stopOpacity="0.94" />
          <stop offset="1" stopColor="#EAD9FF" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={`${p}-cap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6D6A7C" />
          <stop offset="0.16" stopColor="#FDFDFF" />
          <stop offset="0.38" stopColor="#A9A5BC" />
          <stop offset="0.56" stopColor="#FFFFFF" />
          <stop offset="0.78" stopColor="#6F6982" />
          <stop offset="1" stopColor="#E8E2F2" />
        </linearGradient>
        <linearGradient id={`${p}-chrome`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.22" stopColor="#C7B4FF" />
          <stop offset="0.45" stopColor="#5A3FE6" />
          <stop offset="0.64" stopColor="#FF8FD0" />
          <stop offset="0.82" stopColor="#F4EEFF" />
          <stop offset="1" stopColor="#8B6BF0" />
        </linearGradient>
        <linearGradient id={`${p}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#E3D0FF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#7657E8" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={`${p}-drop`} cx="0.32" cy="0.28" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.4" stopColor="#F4DEFF" />
          <stop offset="0.82" stopColor="#A583EE" />
          <stop offset="1" stopColor="#6E4AD8" />
        </radialGradient>
        <linearGradient id={`${p}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3B1AB8" stopOpacity="0" />
          <stop offset="1" stopColor="#3B1AB8" stopOpacity="0.5" />
        </linearGradient>
        <filter id={`${p}-blur60`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="58" />
        </filter>
        <filter id={`${p}-blur18`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id={`${p}-blur8`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Backdrop */}
      <rect width="800" height="600" fill={u('bg')} />
      <circle cx="112" cy="108" r="178" fill="#FFC5E2" opacity="0.62" filter={u('blur60')} />
      <circle cx="706" cy="126" r="156" fill="#D7FF3F" opacity="0.36" filter={u('blur60')} />
      <circle cx="660" cy="540" r="230" fill="#3A18B2" opacity="0.55" filter={u('blur60')} />
      <circle cx="118" cy="458" r="150" fill="#FF9ACB" opacity="0.28" filter={u('blur60')} />

      {/* Chrome liquid ribbon looping behind the hero product */}
      <g className="art-float-b">
        <path
          d="M96 344 C162 446 330 520 510 458 C642 412 714 302 652 226 C606 170 525 205 548 262 C566 306 634 298 668 252"
          fill="none"
          stroke={u('chrome')}
          strokeWidth="36"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M96 344 C162 446 330 520 510 458 C642 412 714 302 652 226 C606 170 525 205 548 262 C566 306 634 298 668 252"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.55"
          transform="translate(-4 -8)"
        />
      </g>

      {/* Oversized wordmark */}
      <text
        x="400"
        y="392"
        textAnchor="middle"
        fontFamily={SERIF}
        fontSize="206"
        letterSpacing="3"
        fill={u('word')}
      >
        AURELIA
      </text>

      {/* Header microtype */}
      <text x="48" y="62" fontFamily={SANS} fontWeight="600" fontSize="15" letterSpacing="4.5" fill="#2A1650">
        AURELIA
      </text>
      <text x="49" y="81" fontFamily={MONO} fontSize="9" letterSpacing="1.8" fill="#2A1650" opacity="0.72">
        SKIN, ENGINEERED · EST. 2019
      </text>
      <text x="752" y="62" textAnchor="end" fontFamily={MONO} fontSize="10" letterSpacing="1.6" fill="#2A1650" opacity="0.8">
        THE GLOW EDIT / 001
      </text>

      {/* Floating glass sphere */}
      <g className="art-float-c">
        <circle cx="655" cy="146" r="46" fill={u('glass')} stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.5" />
        <ellipse cx="640" cy="126" rx="16" ry="9" fill="#FFFFFF" opacity="0.7" transform="rotate(-32 640 126)" />
        <path d="M684 182 C694 168 698 152 696 136" fill="none" stroke="#D7FF3F" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* Puddle / plinth of liquid chrome */}
      <ellipse cx="400" cy="512" rx="190" ry="36" fill="#3B1AB8" opacity="0.38" filter={u('blur18')} />
      <ellipse cx="400" cy="506" rx="184" ry="27" fill={u('chrome')} opacity="0.9" />
      <ellipse cx="384" cy="498" rx="126" ry="13" fill="#FFFFFF" opacity="0.32" />
      <path
        d="M226 508 C268 480 314 540 370 512 C430 484 500 548 568 504 C592 488 604 512 580 520 C504 556 430 506 372 532 C312 558 262 506 226 508 Z"
        fill={u('chrome')}
        opacity="0.82"
      />

      {/* Serum bottle */}
      <g transform="translate(400 304) rotate(-7)">
        {/* cap */}
        <rect x="-36" y="-152" width="72" height="254" rx="34" fill={u('bottle')} />
        <rect x="-30" y="-184" width="60" height="44" rx="6" fill={u('cap')} />
        <rect x="-42" y="-216" width="84" height="64" rx="15" fill={u('cap')} />
        <rect x="-42" y="-168" width="84" height="9" fill="#3A2A5C" opacity="0.55" />
        <rect x="-8" y="-209" width="16" height="48" rx="8" fill="#FFFFFF" opacity="0.5" />
        <rect x="-24" y="-148" width="48" height="22" rx="6" fill={u('cap')} />

        {/* body highlights */}
        <rect x="-66" y="-128" width="132" height="256" rx="36" fill={u('bottle')} stroke="#FFFFFF" strokeOpacity="0.72" strokeWidth="1.6" />
        <rect x="-66" y="-128" width="132" height="256" rx="36" fill={u('side')} />
        <rect x="-50" y="-108" width="13" height="196" rx="6.5" fill="#FFFFFF" opacity="0.66" />
        <rect x="-31" y="-110" width="4" height="150" rx="2" fill="#FFFFFF" opacity="0.35" />
        <path d="M6 112 C30 108 48 92 52 66" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.4" />

        {/* label */}
        <rect x="-44" y="-44" width="88" height="122" rx="10" fill="#FFFFFF" fillOpacity="0.24" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1" />
        <text x="0" y="0" textAnchor="middle" fontFamily={SERIF} fontSize="25" letterSpacing="3" fill="#261344">
          AURELIA
        </text>
        <line x1="-24" y1="14" x2="24" y2="14" stroke="#261344" strokeOpacity="0.45" strokeWidth="1" />
        <text x="0" y="34" textAnchor="middle" fontFamily={MONO} fontSize="8.5" letterSpacing="1.6" fill="#261344">
          SERUM N° 07
        </text>
        <text x="0" y="49" textAnchor="middle" fontFamily={MONO} fontSize="6.8" letterSpacing="1.2" fill="#261344" opacity="0.72">
          ENGINEERED GLOW
        </text>
        <path d="M0 58c.9 3.2 2.1 4.4 5.4 5.4-3.3.9-4.5 2.1-5.4 5.4-.9-3.3-2.1-4.5-5.4-5.4 3.3-1 4.5-2.2 5.4-5.4Z" fill="#2A1650" />
      </g>

      {/* Floating droplets */}
      <g className="art-float-a">
        <circle cx="262" cy="196" r="17" fill={u('drop')} />
        <ellipse cx="257" cy="190" rx="5" ry="3" fill="#FFFFFF" opacity="0.7" />
      </g>
      <g className="art-float-b">
        <circle cx="556" cy="430" r="12" fill={u('drop')} />
        <ellipse cx="552" cy="426" rx="3.5" ry="2" fill="#FFFFFF" opacity="0.7" />
      </g>
      <g className="art-float-c">
        <circle cx="286" cy="432" r="8" fill={u('drop')} />
        <circle cx="596" cy="332" r="6" fill={u('drop')} />
        <circle cx="318" cy="150" r="5" fill={u('drop')} />
      </g>

      {/* Acid-lime seal */}
      <g transform="translate(612 458) rotate(10)">
        <g className="art-float-b">
          <circle r="30" fill="#D7FF3F" />
          <circle r="24" fill="none" stroke="#0B1F12" strokeWidth="1" strokeDasharray="2 3" />
          <path d="M0 -13c1 6.6 2.8 8.4 9.6 9.6C2.8 5.2 1 7-0 13.6-1 7-2.8 5.2-9.6 3.6-2.8 2.4-1 .6 0-13Z" fill="#0B1F12" />
        </g>
      </g>

      {/* Footer microtype */}
      <text x="48" y="556" fontFamily={MONO} fontSize="9.5" letterSpacing="1.8" fill="#FFFFFF" opacity="0.82">
        +312% REVENUE · 4.8× ROAS
      </text>
      <text x="752" y="556" textAnchor="end" fontFamily={MONO} fontSize="9.5" letterSpacing="1.8" fill="#FFFFFF" opacity="0.72">
        ENGINEERED GLOW / 2026
      </text>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   02 — RITUAL · Pop Culture
   ══════════════════════════════════════════════════════════════ */
function RitualArt({ p, u }: ArtProps) {
  return (
    <svg className="work-art-svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8FF73" />
          <stop offset="0.5" stopColor="#C9FF32" />
          <stop offset="1" stopColor="#96E500" />
        </linearGradient>
        <radialGradient id={`${p}-sun`} cx="0.38" cy="0.32" r="0.85">
          <stop offset="0" stopColor="#FFF8C8" />
          <stop offset="0.42" stopColor="#FFD84A" />
          <stop offset="0.8" stopColor="#FF9A1F" />
          <stop offset="1" stopColor="#FF6B1A" />
        </radialGradient>
        <linearGradient id={`${p}-can`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#04120A" />
          <stop offset="0.16" stopColor="#12361E" />
          <stop offset="0.38" stopColor="#246235" />
          <stop offset="0.56" stopColor="#143E22" />
          <stop offset="0.8" stopColor="#0A2413" />
          <stop offset="1" stopColor="#030D07" />
        </linearGradient>
        <linearGradient id={`${p}-chrome`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6F7672" />
          <stop offset="0.18" stopColor="#FFFFFF" />
          <stop offset="0.42" stopColor="#A7AEAA" />
          <stop offset="0.6" stopColor="#FFFFFF" />
          <stop offset="0.82" stopColor="#707873" />
          <stop offset="1" stopColor="#E6EAE7" />
        </linearGradient>
        <linearGradient id={`${p}-chromeTop`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#C3C9C5" />
          <stop offset="1" stopColor="#7B827E" />
        </linearGradient>
        <linearGradient id={`${p}-wave`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FBFFE8" />
          <stop offset="0.5" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E8FF9A" />
        </linearGradient>
        <radialGradient id={`${p}-puddle`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="0.7" stopColor="#F4FFD0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F4FFD0" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${p}-dots`} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2.1" fill="#0B1F12" />
        </pattern>
        <clipPath id={`${p}-canClip`}>
          <rect x="-90" y="-182" width="180" height="362" rx="26" />
        </clipPath>
        <filter id={`${p}-blur20`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id={`${p}-shadow`} x="-40%" y="-80%" width="180%" height="260%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <rect width="800" height="600" fill={u('bg')} />

      {/* Halftone corner */}
      <rect x="-8" y="-8" width="258" height="176" fill={u('dots')} opacity="0.2" />

      {/* Citrus sun */}
      <g transform="translate(594 190)">
        <g className="art-spin-slow">
          <circle r="142" fill={u('sun')} />
          <circle r="142" fill="none" stroke="#FFF4B8" strokeWidth="7" opacity="0.85" />
          <circle r="118" fill="none" stroke="#FFF4B8" strokeWidth="2.5" opacity="0.8" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="-28"
              x2="0"
              y2="-116"
              stroke="#FFF4B8"
              strokeWidth="2.5"
              opacity="0.72"
              transform={`rotate(${i * 30})`}
            />
          ))}
          <circle r="28" fill="#FFF6C7" opacity="0.92" />
        </g>
      </g>

      {/* Oversized wordmark bleeding off the bottom edge */}
      <text x="400" y="601" textAnchor="middle" fontFamily={BLACK} fontSize="274" fill="#0B1F12" textLength="760" lengthAdjust="spacingAndGlyphs">
        RITUAL
      </text>

      {/* Puddle + backdrop splash */}
      <ellipse cx="388" cy="516" rx="264" ry="58" fill={u('puddle')} />
      <g className="art-float-b">
        <path
          d="M156 462 C202 386 264 428 286 480 C310 420 390 382 414 444 C444 380 520 402 536 478 C576 422 650 438 668 492"
          fill="none"
          stroke={u('wave')}
          strokeWidth="17"
          strokeLinecap="round"
          opacity="0.92"
        />
      </g>

      {/* Shadow under the can */}
      <ellipse cx="392" cy="524" rx="150" ry="22" fill="#0B1F12" opacity="0.36" filter={u('shadow')} />

      {/* The can */}
      <g transform="translate(386 268) rotate(-13)">
        {/* body */}
        <rect x="-90" y="-182" width="180" height="362" rx="26" fill={u('can')} />

        <g clipPath={u('canClip')}>
          {/* lime energy ring */}
          <circle cx="54" cy="-108" r="78" fill="#D7FF3F" />
          <circle cx="54" cy="-108" r="62" fill="none" stroke="#0B1F12" strokeWidth="2" strokeDasharray="3 5" />
          <path d="M54 -142c3 20 8.6 25.6 29 29-20.4 3.4-26 9-29 29-3-20-8.6-25.6-29-29 20.4-3.4 26-9 29-29Z" fill="#0B1F12" />

          {/* can label */}
          <text x="0" y="-32" textAnchor="middle" fontFamily={MONO} fontSize="9.5" letterSpacing="4.2" fill="#F2FFD9">
            SPARKLING
          </text>
          <text x="0" y="42" textAnchor="middle" fontFamily={BLACK} fontSize="66" letterSpacing="0.5" fill="#E4FF7A">
            RITUAL
          </text>
          <line x1="-46" y1="56" x2="46" y2="56" stroke="#D7FF3F" strokeWidth="1.4" opacity="0.7" />
          <text x="0" y="76" textAnchor="middle" fontFamily={MONO} fontSize="9" letterSpacing="2" fill="#F2FFD9">
            YUZU + LIME
          </text>
          <text x="0" y="94" textAnchor="middle" fontFamily={MONO} fontSize="6.8" letterSpacing="1.4" fill="#F2FFD9" opacity="0.72">
            ZERO SUGAR · 355ML
          </text>

          {/* cylindrical highlights & shadow */}
          <rect x="-70" y="-164" width="15" height="322" rx="7.5" fill="#FFFFFF" opacity="0.2" />
          <rect x="-48" y="-164" width="4" height="250" rx="2" fill="#FFFFFF" opacity="0.16" />
          <rect x="60" y="-164" width="30" height="330" fill="#000000" opacity="0.22" />
          <text x="80" y="118" textAnchor="middle" fontFamily={MONO} fontSize="7" letterSpacing="1.6" fill="#E4FF7A" opacity="0.8" transform="rotate(-90 80 118)">
            POP CULTURE · 03
          </text>
        </g>

        {/* condensation */}
        <g fill="#FFFFFF" opacity="0.55">
          <ellipse cx="-52" cy="-58" rx="3.2" ry="5.4" />
          <ellipse cx="-38" cy="18" rx="2.6" ry="4.4" />
          <ellipse cx="44" cy="-28" rx="3" ry="5" />
          <ellipse cx="26" cy="116" rx="2.4" ry="4" />
          <ellipse cx="-58" cy="106" rx="2.8" ry="4.6" />
          <ellipse cx="60" cy="66" rx="2" ry="3.4" />
        </g>
        <path d="M-52 -58 C-56 -50 -56 -44 -52 -44 C-48 -44 -48 -50 -52 -58Z" fill="#FFFFFF" opacity="0.35" />

        {/* top lid */}
        <rect x="-91" y="-190" width="182" height="22" rx="11" fill={u('chrome')} />
        <ellipse cx="0" cy="-190" rx="91" ry="16" fill={u('chromeTop')} stroke="#FFFFFF" strokeOpacity="0.7" />
        <ellipse cx="0" cy="-190" rx="75" ry="11" fill="#9DA49F" />
        <ellipse cx="0" cy="-191" rx="66" ry="8.5" fill="#C9CEC9" />
        <ellipse cx="16" cy="-191" rx="15" ry="5.5" fill="none" stroke="#6F7672" strokeWidth="2" />
        <rect x="-5" y="-194" width="16" height="6" rx="3" fill="#7D8580" />
        {/* bottom rim */}
        <path d="M-88 162 C-88 176 88 176 88 162 L88 174 C88 190 -88 190 -88 174 Z" fill={u('chrome')} />
      </g>

      {/* Foreground splash ribbon */}
      <g className="art-float-a">
        <path
          d="M168 540 C230 486 286 558 350 512 C388 486 402 512 442 514 C502 518 536 470 604 494"
          fill="none"
          stroke="#FBFFE8"
          strokeWidth="13"
          strokeLinecap="round"
          opacity="0.92"
        />
        <path
          d="M214 552 C262 520 302 556 352 536"
          fill="none"
          stroke="#0B1F12"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.4"
        />
      </g>

      {/* Flying citrus slices */}
      <g transform="translate(632 420)">
        <g className="art-float-b">
          <circle r="47" fill={u('sun')} />
          <circle r="47" fill="none" stroke="#FFF4B8" strokeWidth="6" />
          <circle r="36" fill="none" stroke="#FFF4B8" strokeWidth="2" opacity="0.85" />
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1="0" y1="-9" x2="0" y2="-35" stroke="#FFF4B8" strokeWidth="2" opacity="0.8" transform={`rotate(${i * 45})`} />
          ))}
          <circle r="8" fill="#FFF6C7" />
        </g>
      </g>
      <g transform="translate(172 190)">
        <g className="art-float-c">
          <circle r="34" fill={u('sun')} />
          <circle r="34" fill="none" stroke="#FFF4B8" strokeWidth="5" />
          <circle r="25" fill="none" stroke="#FFF4B8" strokeWidth="1.8" opacity="0.8" />
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1="0" y1="-6" x2="0" y2="-24" stroke="#FFF4B8" strokeWidth="2" opacity="0.8" transform={`rotate(${i * 60})`} />
          ))}
        </g>
      </g>

      {/* Droplets */}
      <g fill={u('sun')}>
        <g className="art-float-a">
          <circle cx="262" cy="374" r="10" />
          <circle cx="240" cy="418" r="5" />
        </g>
        <g className="art-float-b">
          <circle cx="562" cy="340" r="8" />
          <circle cx="604" cy="372" r="4.5" />
          <circle cx="520" cy="302" r="4" />
        </g>
      </g>

      {/* Sticker */}
      <g transform="translate(690 84) rotate(7)">
        <rect x="-78" y="-21" width="156" height="42" rx="21" fill="#0B1F12" />
        <circle cx="-57" cy="0" r="5" fill="#D7FF3F" />
        <text x="8" y="4" textAnchor="middle" fontFamily={MONO} fontSize="11" letterSpacing="1.8" fill="#F4FFD9">
          NEW DROP · 03
        </text>
      </g>
      <text x="46" y="58" fontFamily={BLACK} fontSize="22" letterSpacing="1.5" fill="#0B1F12">
        RITUAL®
      </text>
      <text x="47" y="78" fontFamily={MONO} fontSize="9" letterSpacing="1.6" fill="#0B1F12" opacity="0.8">
        POP CULTURE / 2026
      </text>
      <text x="46" y="562" fontFamily={MONO} fontSize="9.5" letterSpacing="1.8" fill="#0B1F12" opacity="0.85">
        27M VIEWS · 6.4× ROAS
      </text>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   03 — TILT · Run the Night
   ══════════════════════════════════════════════════════════════ */
function TiltArt({ p, u }: ArtProps) {
  return (
    <svg className="work-art-svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#060112" />
          <stop offset="0.4" stopColor="#190436" />
          <stop offset="0.72" stopColor="#3D0A5F" />
          <stop offset="1" stopColor="#090214" />
        </linearGradient>
        <radialGradient id={`${p}-moon`} cx="0.34" cy="0.28" r="0.8">
          <stop offset="0" stopColor="#FFF3C4" />
          <stop offset="0.26" stopColor="#FFB36B" />
          <stop offset="0.56" stopColor="#FF4FA8" />
          <stop offset="0.82" stopColor="#9B5CFF" />
          <stop offset="1" stopColor="#3B1BA8" />
        </radialGradient>
        <linearGradient id={`${p}-white`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#E9DFFF" />
          <stop offset="1" stopColor="#B79AFF" />
        </linearGradient>
        <linearGradient id={`${p}-chrome`} x1="0" y1="0" x2="0.65" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.2" stopColor="#C9F2FF" />
          <stop offset="0.42" stopColor="#FF8FD8" />
          <stop offset="0.62" stopColor="#FFB56B" />
          <stop offset="0.82" stopColor="#B38CFF" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={`${p}-trail`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FF4FD8" stopOpacity="0" />
          <stop offset="0.45" stopColor="#FF7ADF" stopOpacity="0.85" />
          <stop offset="0.8" stopColor="#FFD08A" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#260747" />
          <stop offset="0.35" stopColor="#15032E" />
          <stop offset="1" stopColor="#060110" />
        </linearGradient>
        <radialGradient id={`${p}-horizon`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FF5C9E" stopOpacity="0.75" />
          <stop offset="0.55" stopColor="#8A3CFF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#8A3CFF" stopOpacity="0" />
        </radialGradient>
        <filter id={`${p}-blur40`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="42" />
        </filter>
        <filter id={`${p}-blur4`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      <rect width="800" height="600" fill={u('bg')} />

      {/* Atmosphere glows */}
      <circle cx="606" cy="160" r="200" fill="#FF3D9A" opacity="0.42" filter={u('blur40')} />
      <circle cx="210" cy="470" r="220" fill="#6B2BFF" opacity="0.35" filter={u('blur40')} />
      <circle cx="746" cy="520" r="150" fill="#FF8A3D" opacity="0.22" filter={u('blur40')} />

      {/* Eclipse */}
      <g transform="translate(604 164)">
        <circle r="146" fill={u('moon')} />
        <circle r="161" fill="none" stroke="#FFB0DD" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="2 7" />
        <circle cx="10" cy="-6" r="132" fill="#0E0322" />
        <path
          d="M-133 44 A140 140 0 0 0 132 56 A134 134 0 0 1 -133 44Z"
          fill="#FFE2A8"
          opacity="0.85"
          filter={u('blur4')}
        />
      </g>

      {/* Horizon floor + perspective light grid */}
      <rect x="0" y="388" width="800" height="212" fill={u('floor')} />
      <ellipse cx="560" cy="392" rx="330" ry="78" fill={u('horizon')} />
      <g stroke="#FF7ADF" strokeWidth="1.2" opacity="0.3">
        <path d="M560 392 L-80 600" />
        <path d="M560 392 L80 600" />
        <path d="M560 392 L220 600" />
        <path d="M560 392 L360 600" />
        <path d="M560 392 L520 600" />
        <path d="M560 392 L700 600" />
        <path d="M560 392 L860 600" />
        <path d="M0 432 H800" opacity="0.55" />
        <path d="M0 486 H800" opacity="0.5" />
        <path d="M0 552 H800" opacity="0.45" />
      </g>

      {/* Speed streaks */}
      <g className="art-float-b">
        <rect x="300" y="150" width="470" height="3.5" rx="1.75" fill={u('trail')} transform="rotate(-17 520 152)" />
        <rect x="382" y="214" width="390" height="2" rx="1" fill={u('trail')} opacity="0.75" transform="rotate(-17 560 215)" />
        <rect x="-60" y="330" width="300" height="2" rx="1" fill={u('trail')} opacity="0.6" transform="rotate(-17 90 331)" />
        <rect x="70" y="516" width="330" height="2.5" rx="1.25" fill={u('trail')} opacity="0.55" transform="rotate(-17 220 517)" />
      </g>

      {/* Campaign typography */}
      <g transform="rotate(-3 400 300)">
        <text x="36" y="246" fontFamily={BLACK} fontSize="198" letterSpacing="-2" fill={u('white')}>
          RUN
        </text>
        <text
          x="394"
          y="246"
          fontFamily={BLACK}
          fontSize="198"
          letterSpacing="-2"
          fill="none"
          stroke="#E6CFFF"
          strokeWidth="2.4"
        >
          THE
        </text>
        <text x="32" y="487" fontFamily={BLACK} fontSize="252" letterSpacing="-3" fill={u('chrome')} stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1">
          NIGHT
        </text>
        {/* Acid-lime accent star */}
        <path
          d="M708 430c4.5 19 9.8 24.3 29 29-19.2 4.7-24.5 10-29 29-4.5-19-9.8-24.3-29-29 19.2-4.7 24.5-10 29-29Z"
          fill="#D7FF3F"
          className="art-pulse"
        />
      </g>

      {/* Iridescent swoosh */}
      <g className="art-float-a">
        <path
          d="M96 546 C214 478 328 558 438 502 C506 468 566 496 604 528"
          fill="none"
          stroke={u('chrome')}
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.85"
        />
      </g>

      {/* Editorial framing */}
      <text x="40" y="54" fontFamily={SANS} fontWeight="700" fontSize="17" letterSpacing="6" fill="#FFFFFF">
        TILT
      </text>
      <text x="109" y="54" fontFamily={MONO} fontSize="9" letterSpacing="2" fill="#D7FF3F">
        PERFORMANCE
      </text>
      <text x="760" y="54" textAnchor="end" fontFamily={MONO} fontSize="9.5" letterSpacing="1.7" fill="#FFFFFF" opacity="0.72">
        SS26 — NIGHT RUN CLUB
      </text>
      <text
        x="778"
        y="300"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9"
        letterSpacing="2.8"
        fill="#FFFFFF"
        opacity="0.55"
        transform="rotate(90 778 300)"
      >
        RUN THE NIGHT — RUN THE NIGHT — RUN THE NIGHT
      </text>
      <text x="40" y="572" fontFamily={MONO} fontSize="9.5" letterSpacing="1.8" fill="#FFFFFF" opacity="0.82">
        +214% DTC REVENUE · 3.9× MER
      </text>
      <text x="760" y="572" textAnchor="end" fontFamily={MONO} fontSize="9.5" letterSpacing="1.8" fill="#FFFFFF" opacity="0.62">
        SHOT AT 3:04 AM
      </text>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   04 — HALO · Home, Reimagined
   ══════════════════════════════════════════════════════════════ */
function HaloArt({ p, u }: ArtProps) {
  return (
    <svg className="work-art-svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${p}-wall`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#04262B" />
          <stop offset="0.48" stopColor="#0E3B3D" />
          <stop offset="1" stopColor="#152B27" />
        </linearGradient>
        <linearGradient id={`${p}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE8B8" />
          <stop offset="0.38" stopColor="#FFC172" />
          <stop offset="0.7" stopColor="#F5884B" />
          <stop offset="1" stopColor="#B94C45" />
        </linearGradient>
        <radialGradient id={`${p}-sun`} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FFFBE2" />
          <stop offset="0.55" stopColor="#FFD987" />
          <stop offset="1" stopColor="#FFB15C" />
        </radialGradient>
        <linearGradient id={`${p}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#402015" />
          <stop offset="0.45" stopColor="#24110D" />
          <stop offset="1" stopColor="#0C0807" />
        </linearGradient>
        <linearGradient id={`${p}-plinth`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5E3528" />
          <stop offset="0.28" stopColor="#C58A61" />
          <stop offset="0.55" stopColor="#E7B287" />
          <stop offset="0.8" stopColor="#9A5E43" />
          <stop offset="1" stopColor="#4E2A20" />
        </linearGradient>
        <linearGradient id={`${p}-speaker`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9C7A62" />
          <stop offset="0.22" stopColor="#F3DCC2" />
          <stop offset="0.5" stopColor="#FFF2E1" />
          <stop offset="0.78" stopColor="#D8B28F" />
          <stop offset="1" stopColor="#7D5A46" />
        </linearGradient>
        <linearGradient id={`${p}-fabric`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4C3A34" />
          <stop offset="0.3" stopColor="#8A6B5C" />
          <stop offset="0.55" stopColor="#A4816E" />
          <stop offset="0.82" stopColor="#6D5145" />
          <stop offset="1" stopColor="#3A2A25" />
        </linearGradient>
        <linearGradient id={`${p}-chrome`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6A584C" />
          <stop offset="0.25" stopColor="#FFF6E8" />
          <stop offset="0.5" stopColor="#C9B29C" />
          <stop offset="0.72" stopColor="#FFFBF3" />
          <stop offset="1" stopColor="#6C5A4E" />
        </linearGradient>
        <linearGradient id={`${p}-beam`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE4B8" stopOpacity="0.5" />
          <stop offset="0.6" stopColor="#FFD094" stopOpacity="0.14" />
          <stop offset="1" stopColor="#FFD094" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#135248" />
          <stop offset="1" stopColor="#041C1D" />
        </linearGradient>
        <pattern id={`${p}-weave`} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="0.85" fill="#FFE6CC" opacity="0.35" />
          <circle cx="3.9" cy="3.9" r="0.7" fill="#1B1210" opacity="0.4" />
        </pattern>
        <clipPath id={`${p}-arch`}>
          <path d="M238 474 L238 224 A162 162 0 0 1 562 224 L562 474 Z" />
        </clipPath>
        <filter id={`${p}-blur30`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
        <filter id={`${p}-blur12`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter id={`${p}-blur4`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Wall */}
      <rect width="800" height="600" fill={u('wall')} />
      {/* architectural side panels */}
      <rect x="0" y="0" width="238" height="474" fill="#03191D" opacity="0.5" />
      <rect x="562" y="0" width="238" height="474" fill="#03191D" opacity="0.38" />
      <rect x="0" y="0" width="800" height="58" fill="#021417" opacity="0.55" />
      <line x1="60" y1="58" x2="60" y2="474" stroke="#FFD9A8" strokeOpacity="0.08" strokeWidth="1.5" />
      <line x1="739" y1="58" x2="739" y2="474" stroke="#FFD9A8" strokeOpacity="0.08" strokeWidth="1.5" />

      {/* Arch window with sunset */}
      <g clipPath={u('arch')}>
        <rect x="220" y="50" width="360" height="440" fill={u('sky')} />
        <circle cx="436" cy="248" r="96" fill={u('sun')} />
        <circle cx="436" cy="248" r="122" fill="#FFE2A6" opacity="0.3" filter={u('blur30')} />
        {/* hazy horizon bands */}
        <rect x="220" y="320" width="360" height="3" fill="#FFE9C2" opacity="0.34" />
        <rect x="220" y="346" width="360" height="6" fill="#FFD9A6" opacity="0.3" />
        <rect x="220" y="382" width="360" height="58" fill="#8E3B3A" opacity="0.45" />
        {/* distant hills */}
        <path d="M220 418 C280 390 330 408 372 396 C424 380 462 402 520 390 C548 384 568 394 590 400 L590 480 L220 480 Z" fill="#5B2A35" opacity="0.9" />
        <path d="M220 438 C282 420 348 436 400 424 C456 412 520 428 590 418 L590 480 L220 480 Z" fill="#351C2A" opacity="0.95" />
      </g>
      {/* arch depth */}
      <path d="M238 474 L238 224 A162 162 0 0 1 562 224 L562 474" fill="none" stroke="#FFDFB5" strokeOpacity="0.36" strokeWidth="2" />
      <path d="M250 474 L250 226 A150 150 0 0 1 550 226 L550 474" fill="none" stroke="#03171A" strokeOpacity="0.6" strokeWidth="4" />
      <path d="M238 224 A162 162 0 0 1 562 224" fill="none" stroke="#FFE6C3" strokeOpacity="0.22" strokeWidth="12" filter={u('blur4')} />

      {/* Floor + light spill */}
      <rect x="0" y="474" width="800" height="126" fill={u('floor')} />
      <path d="M238 474 L562 474 L706 600 L94 600 Z" fill={u('sky')} opacity="0.3" />
      <path d="M286 474 L514 474 L610 600 L190 600 Z" fill="#FFD89C" opacity="0.25" filter={u('blur12')} />
      <line x1="0" y1="474" x2="800" y2="474" stroke="#FFD9A8" strokeOpacity="0.22" strokeWidth="1.5" />

      {/* Plant, right */}
      <g transform="translate(648 0)">
        <ellipse cx="42" cy="548" rx="56" ry="10" fill="#000000" opacity="0.4" filter={u('blur4')} />
        <path
          d="M28 548 C5 498 2 438 12 384 C40 424 48 490 38 548 Z"
          fill={u('leaf')}
        />
        <path
          d="M36 548 C42 482 68 428 112 396 C106 462 80 518 44 548 Z"
          fill={u('leaf')}
        />
        <path
          d="M30 548 C0 520 -18 482 -20 446 C14 466 34 506 36 548 Z"
          fill="#0A2E2E"
        />
        <path d="M20 540 C14 480 14 430 14 396" fill="none" stroke="#FFCF96" strokeOpacity="0.22" strokeWidth="1.2" />
        <path d="M42 540 C60 492 82 448 104 412" fill="none" stroke="#FFCF96" strokeOpacity="0.18" strokeWidth="1.2" />
        <path d="M5 532 C45 532 85 532 96 544 L88 572 C72 584 34 584 22 572 Z" fill="#8C4E35" />
        <path d="M5 532 C45 524 85 524 96 544 C72 552 34 552 5 532 Z" fill="#C07B52" />
      </g>

      {/* Light beam + dust */}
      <path d="M800 0 L800 110 L320 600 L150 600 Z" fill={u('beam')} opacity="0.7" filter={u('blur12')} />
      <g fill="#FFE9C8">
        <g className="art-float-a" opacity="0.65">
          <circle cx="574" cy="172" r="2.2" />
          <circle cx="618" cy="246" r="1.6" />
          <circle cx="530" cy="310" r="1.8" />
          <circle cx="682" cy="340" r="2" />
        </g>
        <g className="art-float-c" opacity="0.5">
          <circle cx="206" cy="282" r="1.7" />
          <circle cx="258" cy="164" r="1.4" />
          <circle cx="322" cy="118" r="1.8" />
        </g>
      </g>

      {/* Plinth */}
      <ellipse cx="400" cy="536" rx="166" ry="20" fill="#000000" opacity="0.5" filter={u('blur12')} />
      <path d="M306 468 L494 468 L512 522 A112 18 0 0 1 288 522 Z" fill={u('plinth')} />
      <ellipse cx="400" cy="522" rx="112" ry="18" fill="#6B3A2B" />
      <ellipse cx="400" cy="468" rx="94" ry="20" fill="#E8B78B" />
      <ellipse cx="400" cy="468" rx="94" ry="20" fill="none" stroke="#FFE0BD" strokeOpacity="0.6" strokeWidth="1.5" />
      <ellipse cx="400" cy="466" rx="68" ry="11" fill="#2A1611" opacity="0.55" filter={u('blur4')} />

      {/* The smart speaker */}
      <g>
        {/* aura */}
        <circle cx="400" cy="334" r="92" fill="#FFE1B2" opacity="0.34" filter={u('blur30')} />
        {/* body */}
        <rect x="346" y="340" width="108" height="128" rx="28" fill={u('speaker')} />
        <rect x="354" y="372" width="92" height="86" rx="22" fill={u('fabric')} />
        <rect x="354" y="372" width="92" height="86" rx="22" fill={u('weave')} />
        <rect x="358" y="354" width="12" height="92" rx="6" fill="#FFFFFF" opacity="0.3" />
        {/* top chrome */}
        <ellipse cx="400" cy="342" rx="54" ry="14" fill={u('chrome')} />
        <ellipse cx="400" cy="341" rx="43" ry="9.5" fill="#3E2B23" />
        <ellipse cx="400" cy="341" rx="33" ry="6.6" fill="none" stroke="#FFE2B6" strokeWidth="3.4" filter={u('blur4')} />
        <ellipse cx="400" cy="341" rx="33" ry="6.6" fill="none" stroke="#FFF4DF" strokeWidth="2.2" />
        <ellipse cx="400" cy="341" rx="6" ry="2" fill="#FFE6C2" />
        {/* floating halo ring */}
        <ellipse cx="400" cy="338" rx="86" ry="22" fill="none" stroke="#FFE3B8" strokeOpacity="0.45" strokeWidth="1.4" transform="rotate(-8 400 338)" />
        <circle cx="486" cy="330" r="3" fill="#FFE8C6" />
      </g>

      {/* Typography */}
      <text x="42" y="102" fontFamily={BLACK} fontSize="98" letterSpacing="10" fill="#FFF1DC">
        HALO
      </text>
      <text x="47" y="128" fontFamily={MONO} fontSize="9.5" letterSpacing="2.4" fill="#FFD9A8">
        HOME, REIMAGINED / 2025
      </text>
      <text x="760" y="56" textAnchor="end" fontFamily={MONO} fontSize="9.5" letterSpacing="1.8" fill="#FFE6C6" opacity="0.78">
        SMART SPEAKER — 01
      </text>
      <text x="42" y="570" fontFamily={MONO} fontSize="9.5" letterSpacing="1.8" fill="#FFE6C6" opacity="0.8">
        −42% CAC · 5.2× ROAS
      </text>
      <text x="760" y="570" textAnchor="end" fontFamily={MONO} fontSize="9.5" letterSpacing="1.8" fill="#FFE6C6" opacity="0.6">
        A QUIETER KIND OF SMART.
      </text>
      <path
        d="M700 468c2.4 9.8 5.2 12.6 15.2 15.2-10 2.6-12.8 5.4-15.2 15.2-2.4-9.8-5.2-12.6-15.2-15.2 10-2.6 12.8-5.4 15.2-15.2Z"
        fill="#D7FF3F"
        className="art-pulse"
      />
    </svg>
  );
}
