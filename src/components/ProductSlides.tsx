import type { ReactNode } from 'react';
import type { ArtVariant } from '../data/content';

const MONO = "'JetBrains Mono Variable', 'Courier New', monospace";
const SERIF = "'Instrument Serif', Georgia, serif";
const BLACK = 'Anton, Impact, sans-serif';

export type ProductSlide = {
  /** Short label shown in the filmstrip and captions */
  label: string;
  /** One-line description for the caption bar and screen readers */
  caption: string;
  render: () => ReactNode;
};

const svgProps = {
  className: 'prod-svg',
  viewBox: '0 0 1200 750',
  preserveAspectRatio: 'xMidYMid slice',
  'aria-hidden': true,
  focusable: false,
} as const;

/* ══════════════════════════════════════════════════════════════
   AURELIA — The Glow Edit
   ══════════════════════════════════════════════════════════════ */

function AureliaHero() {
  return (
    <svg {...svgProps}>
      <defs>
        <radialGradient id="au1-bg" cx="0.62" cy="0.34" r="0.95">
          <stop offset="0" stopColor="#7C56F2" />
          <stop offset="0.4" stopColor="#3A2190" />
          <stop offset="1" stopColor="#0B0517" />
        </radialGradient>
        <radialGradient id="au1-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F2E4FF" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#C8A8FF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#B698F0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="au1-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4E3A93" />
          <stop offset="0.12" stopColor="#F8F0FF" />
          <stop offset="0.34" stopColor="#E2D0FF" />
          <stop offset="0.56" stopColor="#B493F6" />
          <stop offset="0.78" stopColor="#FAF2FF" />
          <stop offset="1" stopColor="#6E50C4" />
        </linearGradient>
        <linearGradient id="au1-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB3E2" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7C56F2" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="au1-chrome" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#615E76" />
          <stop offset="0.18" stopColor="#FFFFFF" />
          <stop offset="0.4" stopColor="#A9A4C2" />
          <stop offset="0.6" stopColor="#FFFFFF" />
          <stop offset="0.82" stopColor="#7A7594" />
          <stop offset="1" stopColor="#EDE8F8" />
        </linearGradient>
        <linearGradient id="au1-label" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#EDE1FF" />
        </linearGradient>
        <linearGradient id="au1-ped" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2E1F5C" />
          <stop offset="0.28" stopColor="#BCA6FF" />
          <stop offset="0.52" stopColor="#FFFFFF" />
          <stop offset="0.76" stopColor="#8B6CE8" />
          <stop offset="1" stopColor="#251647" />
        </linearGradient>
        <linearGradient id="au1-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.05" />
          <stop offset="0.3" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="0.55" stopColor="#FF9AD5" stopOpacity="0.9" />
          <stop offset="0.8" stopColor="#B698F0" stopOpacity="0.8" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.08" />
        </linearGradient>
        <filter id="au1-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#au1-bg)" />
      <circle cx="740" cy="270" r="360" fill="url(#au1-glow)" className="p-pulse" />
      <circle cx="200" cy="640" r="240" fill="#FF8FD0" opacity="0.2" filter="url(#au1-blur)" />
      <circle cx="1010" cy="620" r="180" fill="#B698F0" opacity="0.22" filter="url(#au1-blur)" />

      {/* Halo rings */}
      <circle cx="600" cy="350" r="300" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="2 10" />
      <circle cx="600" cy="350" r="252" fill="none" stroke="url(#au1-ring)" strokeWidth="3" className="p-spin-slow" />
      <circle cx="600" cy="350" r="212" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />

      {/* Sparkles */}
      <g fill="#FFFFFF">
        <path d="M292 214c2 16 9 23 26 26-17 3-24 10-26 26-2-16-9-23-26-26 17-3 24-10 26-26Z" opacity="0.9" className="p-twinkle" />
        <path d="M928 192c1.6 12 7 18 20 20-13 2-18.4 8-20 20-1.6-12-7-18-20-20 13-2 18.4-8 20-20Z" opacity="0.75" className="p-twinkle p-delay-1" />
        <path d="M880 548c1.2 9 5 13 15 15-10 2-13.8 6-15 15-1.2-9-5-13-15-15 10-2 13.8-6 15-15Z" opacity="0.7" className="p-twinkle p-delay-2" />
        <circle cx="340" cy="470" r="3" opacity="0.6" />
        <circle cx="960" cy="380" r="2.5" opacity="0.5" />
        <circle cx="250" cy="330" r="2" opacity="0.5" />
      </g>

      {/* Floor + pedestal */}
      <ellipse cx="600" cy="666" rx="330" ry="46" fill="#04010B" opacity="0.6" />
      <ellipse cx="600" cy="632" rx="272" ry="50" fill="url(#au1-ped)" />
      <ellipse cx="600" cy="614" rx="272" ry="48" fill="#D9CBFF" opacity="0.3" />
      <ellipse cx="600" cy="610" rx="238" ry="40" fill="#23134E" opacity="0.85" />
      <ellipse cx="600" cy="610" rx="238" ry="40" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
      <ellipse cx="600" cy="612" rx="108" ry="16" fill="#0B041C" opacity="0.7" />

      {/* Bottle */}
      <g className="p-float">
        <ellipse cx="600" cy="352" rx="118" ry="212" fill="#C7A8FF" opacity="0.35" filter="url(#au1-blur)" />

        {/* Dropper cap */}
        <rect x="566" y="74" width="68" height="42" rx="20" fill="url(#au1-chrome)" />
        <rect x="556" y="106" width="88" height="90" rx="14" fill="url(#au1-chrome)" />
        <g stroke="rgba(40,32,70,0.3)" strokeWidth="2">
          <line x1="574" y1="118" x2="574" y2="186" />
          <line x1="588" y1="118" x2="588" y2="186" />
          <line x1="602" y1="118" x2="602" y2="186" />
          <line x1="616" y1="118" x2="616" y2="186" />
          <line x1="630" y1="118" x2="630" y2="186" />
        </g>
        <rect x="560" y="190" width="80" height="20" rx="7" fill="url(#au1-chrome)" />
        <rect x="572" y="84" width="10" height="24" rx="5" fill="#FFFFFF" opacity="0.65" />

        {/* Neck + body */}
        <rect x="570" y="208" width="60" height="46" rx="8" fill="url(#au1-glass)" stroke="rgba(255,255,255,0.45)" />
        <path
          d="M524 258 Q524 226 558 220 L642 220 Q676 226 676 258 L676 584 Q676 614 646 620 L554 620 Q524 614 524 584 Z"
          fill="url(#au1-glass)"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.5"
        />
        {/* Serum inside */}
        <path d="M536 330 L536 580 Q536 604 558 608 L642 608 Q664 604 664 580 L664 330 Z" fill="url(#au1-liquid)" />
        <ellipse cx="600" cy="330" rx="64" ry="10" fill="#FFE1F4" opacity="0.45" />
        {/* Glass highlights */}
        <rect x="538" y="250" width="9" height="330" rx="4.5" fill="#FFFFFF" opacity="0.5" />
        <rect x="654" y="280" width="5" height="150" rx="2.5" fill="#FFFFFF" opacity="0.32" />

        {/* Label */}
        <rect x="544" y="336" width="112" height="188" rx="9" fill="url(#au1-label)" />
        <rect x="544" y="336" width="112" height="188" rx="9" fill="none" stroke="rgba(60,35,130,0.2)" />
        <text x="600" y="376" textAnchor="middle" fontFamily={BLACK} fontSize="22" letterSpacing="3.5" fill="#1B0F3D">
          AURELIA
        </text>
        <line x1="564" y1="389" x2="636" y2="389" stroke="#1B0F3D" strokeOpacity="0.3" />
        <text x="600" y="418" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="23" fill="#4B2AB5">
          The Glow Edit
        </text>
        <text x="600" y="444" textAnchor="middle" fontFamily={MONO} fontSize="6.4" letterSpacing="1.6" fill="#1B0F3D" opacity="0.8">
          PEPTIDE GLOW SERUM
        </text>
        <text x="600" y="504" textAnchor="middle" fontFamily={MONO} fontSize="6" letterSpacing="1.4" fill="#1B0F3D" opacity="0.55">
          30 ML / 1.0 FL OZ
        </text>
        <path d="M600 460c1.4 8.6 4.9 12.2 13.6 13.6-8.7 1.4-12.2 5-13.6 13.6-1.4-8.6-4.9-12.2-13.6-13.6 8.7-1.4 12.2-5 13.6-13.6Z" fill="#7C56F2" opacity="0.8" />

        {/* Droplet on the shoulder */}
        <path d="M652 232c8 13 13 21 13 28a13 13 0 1 1-26 0c0-7 5-15 13-28Z" fill="#F3E6FF" opacity="0.75" />
        <ellipse cx="648" cy="256" rx="3" ry="5" fill="#FFFFFF" opacity="0.9" />
      </g>
    </svg>
  );
}

function AureliaTexture() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="au2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF7EF" />
          <stop offset="0.4" stopColor="#E9D9FF" />
          <stop offset="0.75" stopColor="#B18CF5" />
          <stop offset="1" stopColor="#5A39CF" />
        </linearGradient>
        <radialGradient id="au2-blob" cx="0.34" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.28" stopColor="#FBEFFF" />
          <stop offset="0.55" stopColor="#E0C8FF" />
          <stop offset="0.82" stopColor="#AE8BF5" />
          <stop offset="1" stopColor="#6C49DB" />
        </radialGradient>
        <radialGradient id="au2-blob2" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.4" stopColor="#FFD5F1" />
          <stop offset="0.8" stopColor="#FF8FD0" />
          <stop offset="1" stopColor="#B14BD1" />
        </radialGradient>
        <linearGradient id="au2-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A1C93" stopOpacity="0" />
          <stop offset="1" stopColor="#3A1C93" stopOpacity="0.45" />
        </linearGradient>
        <filter id="au2-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#au2-bg)" />

      {/* Soft halo */}
      <circle cx="320" cy="180" r="300" fill="#FFFFFF" opacity="0.35" filter="url(#au2-soft)" />
      <circle cx="980" cy="120" r="200" fill="#FF8FD0" opacity="0.3" filter="url(#au2-soft)" />

      {/* Serum smear */}
      <g className="p-float-slow">
        <path
          d="M118 486 C96 392 196 300 330 296 C448 292 502 208 636 196 C772 184 882 260 878 380 C874 486 742 518 612 522 C470 526 388 612 264 600 C188 592 132 556 118 486 Z"
          fill="#3D1F9B"
          opacity="0.28"
          filter="url(#au2-soft)"
          transform="translate(0 26)"
        />
        <path
          d="M112 470 C92 380 190 286 326 282 C446 278 500 194 634 182 C770 170 884 246 880 368 C876 474 740 506 610 510 C468 514 386 600 260 588 C184 580 128 544 112 470 Z"
          fill="url(#au2-blob)"
        />
        <path
          d="M156 458 C142 390 228 324 336 320 C444 316 512 244 632 234 C748 224 830 282 826 370 C822 448 716 474 608 478 C482 482 394 548 286 538 C218 532 166 512 156 458 Z"
          fill="url(#au2-shade)"
          opacity="0.5"
        />
        {/* Specular swirl */}
        <path
          d="M208 394 C244 322 344 300 430 318 C512 336 548 288 640 268"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="20"
          strokeLinecap="round"
          opacity="0.8"
          filter="url(#au2-soft)"
        />
        <path
          d="M214 396 C250 326 346 304 432 322 C514 340 550 292 642 272"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.9"
        />
        <ellipse cx="770" cy="300" rx="46" ry="18" fill="#FFFFFF" opacity="0.55" transform="rotate(-26 770 300)" />
      </g>

      {/* Pink serum ribbon */}
      <g className="p-float">
        <path
          d="M560 560 C650 498 800 520 920 468 C1010 430 1060 456 1088 500 C1052 566 932 606 802 618 C694 628 606 612 560 560 Z"
          fill="url(#au2-blob2)"
          opacity="0.92"
        />
        <ellipse cx="846" cy="548" rx="58" ry="16" fill="#FFFFFF" opacity="0.6" transform="rotate(-18 846 548)" />
      </g>

      {/* Droplets */}
      <g>
        <circle cx="986" cy="212" r="34" fill="url(#au2-blob)" />
        <ellipse cx="974" cy="198" rx="9" ry="6" fill="#FFFFFF" opacity="0.9" transform="rotate(-24 974 198)" />
        <circle cx="1048" cy="296" r="17" fill="url(#au2-blob)" />
        <circle cx="930" cy="148" r="12" fill="#FFFFFF" opacity="0.8" />
        <circle cx="196" cy="640" r="22" fill="url(#au2-blob2)" />
        <circle cx="146" cy="592" r="9" fill="#FFFFFF" opacity="0.8" />
        <circle cx="500" cy="146" r="16" fill="url(#au2-blob)" />
      </g>

      {/* Label chip */}
      <g transform="translate(84 84)">
        <rect width="252" height="58" rx="29" fill="rgba(255,255,255,0.62)" stroke="rgba(60,30,140,0.25)" />
        <circle cx="32" cy="29" r="7" fill="#7C56F2" />
        <text x="52" y="34" fontFamily={MONO} fontSize="11" letterSpacing="2.2" fill="#2A1466">
          TEXTURE 03 — GLOW SERUM
        </text>
      </g>
    </svg>
  );
}

function AureliaRitual() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="au3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1E0F45" />
          <stop offset="0.55" stopColor="#3B1C78" />
          <stop offset="1" stopColor="#160A2D" />
        </linearGradient>
        <linearGradient id="au3-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9F6" />
          <stop offset="0.45" stopColor="#D3B6FF" />
          <stop offset="1" stopColor="#6E48DB" />
        </linearGradient>
        <radialGradient id="au3-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE0B8" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#FF9A6A" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FF9A6A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="au3-shelf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6EBFF" />
          <stop offset="1" stopColor="#8E6BE8" />
        </linearGradient>
        <linearGradient id="au3-bottle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6A4FC2" />
          <stop offset="0.2" stopColor="#FBF4FF" />
          <stop offset="0.55" stopColor="#D5BDFF" />
          <stop offset="0.82" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#7C5BD8" />
        </linearGradient>
        <linearGradient id="au3-jar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#F3E4FF" />
          <stop offset="1" stopColor="#B396F3" />
        </linearGradient>
        <radialGradient id="au3-floor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#B698F0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#B698F0" stopOpacity="0" />
        </radialGradient>
        <filter id="au3-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#au3-bg)" />

      {/* Glow + arch mirror */}
      <ellipse cx="900" cy="300" rx="320" ry="330" fill="url(#au3-lamp)" opacity="0.85" />
      <ellipse cx="590" cy="650" rx="430" ry="120" fill="url(#au3-floor)" />
      <g>
        <path d="M400 560 L400 300 A200 200 0 0 1 800 300 L800 560 Z" fill="url(#au3-arch)" opacity="0.92" />
        <path d="M400 560 L400 300 A200 200 0 0 1 800 300 L800 560" fill="none" stroke="#FFE9F6" strokeWidth="10" opacity="0.65" />
        <path d="M438 556 L438 306 A162 162 0 0 1 762 306 L762 556" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
        {/* Reflection inside mirror */}
        <ellipse cx="600" cy="560" rx="150" ry="22" fill="#2A1466" opacity="0.35" />
      </g>

      {/* Counter */}
      <rect x="0" y="560" width="1200" height="190" fill="#211045" />
      <rect x="0" y="560" width="1200" height="10" fill="url(#au3-shelf)" />
      <rect x="0" y="570" width="1200" height="180" fill="#150930" opacity="0.65" />
      <ellipse cx="600" cy="592" rx="330" ry="24" fill="#08031A" opacity="0.55" />

      {/* Lamp orb */}
      <circle cx="986" cy="300" r="120" fill="#FFD7A8" opacity="0.28" filter="url(#au3-blur)" />
      <rect x="982" y="380" width="8" height="180" rx="4" fill="#C9B3FF" opacity="0.55" />
      <circle cx="986" cy="300" r="52" fill="#FFE6C4" className="p-pulse" />
      <circle cx="986" cy="300" r="52" fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />

      {/* Product 1 — tall serum (left) */}
      <g className="p-float-slow">
        <ellipse cx="470" cy="594" rx="56" ry="10" fill="#08031A" opacity="0.6" />
        <rect x="456" y="432" width="28" height="34" rx="5" fill="#D9C8FF" />
        <rect x="446" y="402" width="48" height="42" rx="9" fill="#EDE2FF" />
        <path d="M438 474 Q438 462 452 460 L488 460 Q502 462 502 474 L502 584 Q502 594 490 596 L450 596 Q438 594 438 584 Z" fill="url(#au3-bottle)" />
        <rect x="452" y="492" width="36" height="62" rx="5" fill="#FFFDF8" />
        <text x="470" y="512" textAnchor="middle" fontFamily={BLACK} fontSize="9" letterSpacing="1" fill="#1B0F3D">AURELIA</text>
        <path d="M470 520c.8 5 2.8 7 7.8 7.8-5 .8-7 2.8-7.8 7.8-.8-5-2.8-7-7.8-7.8 5-.8 7-2.8 7.8-7.8Z" fill="#7C56F2" />
        <text x="470" y="546" textAnchor="middle" fontFamily={MONO} fontSize="4.6" letterSpacing=".8" fill="#2A1466">GLOW SERUM</text>
        <rect x="445" y="482" width="5" height="100" rx="2.5" fill="#FFFFFF" opacity="0.55" />
      </g>

      {/* Product 2 — cream jar (center) */}
      <g>
        <ellipse cx="614" cy="598" rx="82" ry="12" fill="#08031A" opacity="0.6" />
        <rect x="540" y="490" width="148" height="26" rx="10" fill="#EFE2FF" />
        <rect x="546" y="512" width="136" height="84" rx="20" fill="url(#au3-jar)" />
        <rect x="546" y="512" width="136" height="84" rx="20" fill="none" stroke="rgba(255,255,255,0.6)" />
        <text x="614" y="548" textAnchor="middle" fontFamily={BLACK} fontSize="16" letterSpacing="2.4" fill="#1B0F3D">AURELIA</text>
        <text x="614" y="566" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="15" fill="#5B3AC4">the glow edit</text>
        <text x="614" y="582" textAnchor="middle" fontFamily={MONO} fontSize="5.4" letterSpacing="1.2" fill="#2A1466" opacity="0.7">RICH GLOW CREAM</text>
        <rect x="556" y="524" width="6" height="56" rx="3" fill="#FFFFFF" opacity="0.6" />
      </g>

      {/* Product 3 — carton (right) */}
      <g>
        <ellipse cx="748" cy="596" rx="60" ry="9" fill="#08031A" opacity="0.6" />
        <rect x="704" y="454" width="88" height="140" rx="6" fill="#F5ECFF" />
        <rect x="704" y="454" width="20" height="140" rx="6" fill="#C9B0FF" />
        <text x="752" y="500" textAnchor="middle" fontFamily={BLACK} fontSize="15" letterSpacing="2" fill="#1B0F3D">AURELIA</text>
        <line x1="722" y1="512" x2="782" y2="512" stroke="#1B0F3D" strokeOpacity="0.3" />
        <text x="752" y="536" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="16" fill="#4B2AB5">the glow edit</text>
        <path d="M752 552c1.2 7 4 9.8 11 11-7 1.2-9.8 4-11 11-1.2-7-4-9.8-11-11 7-1.2 9.8-4 11-11Z" fill="#7C56F2" />
        <text x="752" y="586" textAnchor="middle" fontFamily={MONO} fontSize="5" letterSpacing="1" fill="#2A1466" opacity="0.65">BRIGHTENING DUO</text>
      </g>

      {/* Floating particles */}
      <g fill="#FFFFFF">
        <circle cx="352" cy="252" r="3" opacity="0.7" className="p-twinkle" />
        <circle cx="868" cy="162" r="2.4" opacity="0.6" className="p-twinkle p-delay-1" />
        <circle cx="912" cy="480" r="2.8" opacity="0.6" className="p-twinkle p-delay-2" />
        <circle cx="310" cy="430" r="2" opacity="0.5" />
        <path d="M842 220c1.4 8.6 4.9 12.2 13.6 13.6-8.7 1.4-12.2 5-13.6 13.6-1.4-8.6-4.9-12.2-13.6-13.6 8.7-1.4 12.2-5 13.6-13.6Z" opacity="0.8" />
      </g>
    </svg>
  );
}

function AureliaCollection() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="au4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBF3EA" />
          <stop offset="0.5" stopColor="#E6D6FB" />
          <stop offset="1" stopColor="#A684F0" />
        </linearGradient>
        <linearGradient id="au4-step" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#EADFFF" />
          <stop offset="1" stopColor="#B697F4" />
        </linearGradient>
        <linearGradient id="au4-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#553FA6" />
          <stop offset="0.16" stopColor="#FAF3FF" />
          <stop offset="0.5" stopColor="#D4BEFB" />
          <stop offset="0.8" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#6F52CA" />
        </linearGradient>
        <linearGradient id="au4-chrome" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#726E8A" />
          <stop offset="0.22" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#B3AEC9" />
          <stop offset="0.72" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#7C7796" />
        </linearGradient>
        <linearGradient id="au4-carton" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="0.6" stopColor="#F1E6FF" />
          <stop offset="1" stopColor="#CDB5F8" />
        </linearGradient>
        <linearGradient id="au4-pink" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D290F0" />
          <stop offset="0.4" stopColor="#FFE6F7" />
          <stop offset="0.75" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E58BD8" />
        </linearGradient>
        <filter id="au4-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#au4-bg)" />

      {/* Background wordmark */}
      <text x="600" y="405" textAnchor="middle" fontFamily={BLACK} fontSize="330" letterSpacing="14" fill="#FFFFFF" opacity="0.34">
        AURELIA
      </text>

      {/* Sun disc */}
      <circle cx="984" cy="160" r="190" fill="#FFFFFF" opacity="0.36" />
      <circle cx="984" cy="160" r="130" fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
      <circle cx="984" cy="160" r="96" fill="#FF9AD5" opacity="0.45" />

      {/* Floor */}
      <rect x="0" y="600" width="1200" height="150" fill="#7C56F2" opacity="0.18" />
      <ellipse cx="600" cy="640" rx="470" ry="46" fill="#3A2190" opacity="0.22" filter="url(#au4-shadow)" />

      {/* Carton (left back) */}
      <g>
        <ellipse cx="270" cy="626" rx="92" ry="12" fill="#3A2190" opacity="0.3" />
        <rect x="186" y="318" width="168" height="306" rx="10" fill="url(#au4-carton)" />
        <rect x="186" y="318" width="34" height="306" rx="10" fill="#C5A9F6" opacity="0.7" />
        <text x="278" y="386" textAnchor="middle" fontFamily={BLACK} fontSize="30" letterSpacing="4" fill="#1B0F3D">AURELIA</text>
        <line x1="220" y1="404" x2="336" y2="404" stroke="#1B0F3D" strokeOpacity="0.25" />
        <text x="278" y="448" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="40" fill="#4B2AB5">The Glow</text>
        <text x="278" y="488" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="40" fill="#4B2AB5">Edit</text>
        <path d="M278 520c2.4 14 8 20 22 22-14 2.4-19.6 8-22 22-2.4-14-8-20-22-22 14-2.4 19.6-8 22-22Z" fill="#7C56F2" />
        <text x="278" y="596" textAnchor="middle" fontFamily={MONO} fontSize="9" letterSpacing="2" fill="#1B0F3D" opacity="0.65">THE COMPLETE EDIT — 3 STEPS</text>
      </g>

      {/* Tall serum (center-left) */}
      <g className="p-float-slow">
        <ellipse cx="470" cy="636" rx="84" ry="12" fill="#3A2190" opacity="0.32" />
        <rect x="451" y="208" width="38" height="30" rx="14" fill="url(#au4-chrome)" />
        <rect x="446" y="230" width="48" height="58" rx="8" fill="url(#au4-chrome)" />
        <rect x="452" y="284" width="36" height="20" rx="5" fill="url(#au4-glass)" />
        <path d="M418 332 Q418 306 448 302 L492 302 Q522 306 522 332 L522 606 Q522 628 500 632 L440 632 Q418 628 418 606 Z" fill="url(#au4-glass)" stroke="rgba(255,255,255,0.6)" />
        <rect x="432" y="404" width="76" height="150" rx="8" fill="#FFFDF8" />
        <text x="470" y="438" textAnchor="middle" fontFamily={BLACK} fontSize="16" letterSpacing="2.6" fill="#1B0F3D">AURELIA</text>
        <line x1="446" y1="448" x2="494" y2="448" stroke="#1B0F3D" strokeOpacity="0.25" />
        <text x="470" y="474" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="20" fill="#4B2AB5">Glow Serum</text>
        <text x="470" y="500" textAnchor="middle" fontFamily={MONO} fontSize="5.4" letterSpacing="1.2" fill="#1B0F3D" opacity="0.7">PEPTIDE CONCENTRATE</text>
        <path d="M470 520c1.2 7 4 9.8 11 11-7 1.2-9.8 4-11 11-1.2-7-4-9.8-11-11 7-1.2 9.8-4 11-11Z" fill="#7C56F2" />
        <text x="470" y="544" textAnchor="middle" fontFamily={MONO} fontSize="5" letterSpacing="1" fill="#1B0F3D" opacity="0.6">30 ML / 1.0 FL OZ</text>
        <rect x="428" y="326" width="8" height="270" rx="4" fill="#FFFFFF" opacity="0.55" />
      </g>

      {/* Cream jar (center-right) */}
      <g>
        <ellipse cx="650" cy="640" rx="110" ry="14" fill="#3A2190" opacity="0.32" />
        <rect x="546" y="510" width="208" height="38" rx="14" fill="url(#au4-chrome)" />
        <rect x="556" y="544" width="188" height="96" rx="26" fill="url(#au4-glass)" />
        <rect x="556" y="544" width="188" height="96" rx="26" fill="none" stroke="rgba(255,255,255,0.6)" />
        <text x="650" y="586" textAnchor="middle" fontFamily={BLACK} fontSize="24" letterSpacing="3.6" fill="#1B0F3D">AURELIA</text>
        <text x="650" y="608" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="22" fill="#4B2AB5">Rich Glow Cream</text>
        <text x="650" y="626" textAnchor="middle" fontFamily={MONO} fontSize="6" letterSpacing="1.4" fill="#1B0F3D" opacity="0.65">BARRIER REPAIR — 50 ML</text>
        <rect x="570" y="556" width="8" height="70" rx="4" fill="#FFFFFF" opacity="0.55" />
      </g>

      {/* Pink cleanser tube (right) */}
      <g className="p-float">
        <ellipse cx="884" cy="642" rx="80" ry="11" fill="#3A2190" opacity="0.3" />
        <rect x="838" y="596" width="92" height="36" rx="8" fill="url(#au4-chrome)" />
        <path d="M826 346 L942 346 L932 596 L836 596 Z" fill="url(#au4-pink)" />
        <path d="M826 346 L942 346 L938 388 L830 388 Z" fill="#FFFFFF" opacity="0.55" />
        <text x="884" y="448" textAnchor="middle" fontFamily={BLACK} fontSize="22" letterSpacing="3" fill="#3A1B7A" transform="rotate(90 884 470)" opacity="0">AURELIA</text>
        <text x="884" y="460" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="30" fill="#4B1E8F">Glow</text>
        <text x="884" y="492" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="30" fill="#4B1E8F">Cleanse</text>
        <text x="884" y="524" textAnchor="middle" fontFamily={MONO} fontSize="6" letterSpacing="1.4" fill="#3A1B7A" opacity="0.75">GEL-TO-OIL — 120 ML</text>
        <path d="M884 540c1.4 8 4.6 11.4 12.6 12.6-8 1.2-11.2 4.6-12.6 12.6-1.4-8-4.6-11.4-12.6-12.6 8-1.2 11.2-4.6 12.6-12.6Z" fill="#3A1B7A" opacity="0.7" />
        <rect x="838" y="360" width="6" height="226" rx="3" fill="#FFFFFF" opacity="0.55" />
      </g>

      {/* Dotted texture */}
      <g fill="#1B0F3D" opacity="0.18">
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 8 }).map((__, c) => <circle key={`${r}-${c}`} cx={82 + c * 14} cy={92 + r * 14} r="2" />),
        )}
      </g>
      <text x="84" y="236" fontFamily={MONO} fontSize="11" letterSpacing="2.6" fill="#1B0F3D" opacity="0.6">
        THE GLOW EDIT / RANGE 2026
      </text>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   RITUAL — Pop Culture
   ══════════════════════════════════════════════════════════════ */

function RitualCan({
  x,
  y,
  w,
  h,
  title,
  flavor,
  body,
  bodyDark,
  accent,
  rotate = 0,
  scale = 1,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  flavor: string;
  body: string;
  bodyDark: string;
  accent: string;
  rotate?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* body */}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.11} fill={`url(#${bodyDark})`} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.11} fill={body} opacity="0.92" />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.11} fill={`url(#${bodyDark})`} opacity="0.5" />
      {/* left + right shading */}
      <rect x={-w / 2} y={-h} width={w * 0.16} height={h} rx={w * 0.08} fill="#000000" opacity="0.28" />
      <rect x={w / 2 - w * 0.14} y={-h} width={w * 0.14} height={h} rx={w * 0.06} fill="#000000" opacity="0.34" />
      {/* highlight stripe */}
      <rect x={-w * 0.28} y={-h + h * 0.07} width={w * 0.09} height={h * 0.86} rx={w * 0.045} fill="#FFFFFF" opacity="0.5" />

      {/* top lid */}
      <ellipse cx="0" cy={-h} rx={w / 2} ry={w * 0.13} fill="#D7DDD9" />
      <ellipse cx="0" cy={-h} rx={w / 2 - 5} ry={w * 0.13 - 4} fill={`url(#${accent})`} />
      <ellipse cx="0" cy={-h} rx={w * 0.16} ry={w * 0.045} fill="#3A3F3C" />
      <ellipse cx={-w * 0.05} cy={-h - 2} rx={w * 0.07} ry={w * 0.02} fill="#FFFFFF" opacity="0.55" />
      <ellipse cx="0" cy={-h + 2} rx={w / 2} ry={w * 0.13} fill="none" stroke="#FFFFFF" strokeOpacity="0.5" />

      {/* bottom rim */}
      <path d={`M${-w / 2} ${-w * 0.08} Q0 ${w * 0.07} ${w / 2} ${-w * 0.08} L${w / 2} ${-w * 0.02} Q0 ${w * 0.13} ${-w / 2} ${-w * 0.02} Z`} fill="#C7CEC9" opacity="0.85" />

      {/* labels */}
      <text x="0" y={-h * 0.68} textAnchor="middle" fontFamily={BLACK} fontSize={w * 0.33} letterSpacing={w * 0.03} fill="#FFFFFF">
        {title}
      </text>
      <text x="0" y={-h * 0.56} textAnchor="middle" fontFamily={MONO} fontSize={w * 0.075} letterSpacing={w * 0.03} fill="#FFFFFF" opacity="0.85">
        SPARKLING {flavor}
      </text>
      <line x1={-w * 0.22} y1={-h * 0.5} x2={w * 0.22} y2={-h * 0.5} stroke="#FFFFFF" strokeOpacity="0.45" />

      {/* flavour mark — three dots + wave */}
      <circle cx={-w * 0.16} cy={-h * 0.32} r={w * 0.1} fill={accent} />
      <circle cx={w * 0.04} cy={-h * 0.34} r={w * 0.14} fill="#FFFFFF" opacity="0.92" />
      <circle cx={w * 0.19} cy={-h * 0.3} r={w * 0.07} fill={accent} opacity="0.85" />
      <path
        d={`M${-w * 0.3} ${-h * 0.14} Q${-w * 0.1} ${-h * 0.2} 0 ${-h * 0.14} T${w * 0.3} ${-h * 0.14}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={w * 0.035}
        strokeLinecap="round"
        opacity="0.8"
      />
      <text x="0" y={-h * 0.06} textAnchor="middle" fontFamily={MONO} fontSize={w * 0.07} letterSpacing={w * 0.02} fill="#FFFFFF" opacity="0.75">
        330ML · 0% SUGAR
      </text>
      {/* droplets */}
      <circle cx={w * 0.3} cy={-h * 0.82} r={w * 0.035} fill="#FFFFFF" opacity="0.5" />
      <circle cx={-w * 0.3} cy={-h * 0.42} r={w * 0.025} fill="#FFFFFF" opacity="0.45" />
      <circle cx={w * 0.26} cy={-h * 0.24} r={w * 0.02} fill="#FFFFFF" opacity="0.4" />
    </g>
  );
}

function RitualLineup() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ri1-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B2414" />
          <stop offset="0.55" stopColor="#06170D" />
          <stop offset="1" stopColor="#030D07" />
        </linearGradient>
        <radialGradient id="ri1-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF3A6" />
          <stop offset="0.45" stopColor="#FFC53D" />
          <stop offset="0.8" stopColor="#FF8A1F" />
          <stop offset="1" stopColor="#FF6B1A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ri1-chrome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#C9D0CC" />
          <stop offset="1" stopColor="#7E8682" />
        </linearGradient>
        <linearGradient id="ri1-lime" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0FF9C" />
          <stop offset="0.5" stopColor="#C9FF32" />
          <stop offset="1" stopColor="#83CC00" />
        </linearGradient>
        <linearGradient id="ri1-orange" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF2B0" />
          <stop offset="0.5" stopColor="#FFC13B" />
          <stop offset="1" stopColor="#FF6B1A" />
        </linearGradient>
        <linearGradient id="ri1-pink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD1EC" />
          <stop offset="0.5" stopColor="#FF6FAE" />
          <stop offset="1" stopColor="#C22B86" />
        </linearGradient>
        <linearGradient id="ri1-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E4A2B" />
          <stop offset="1" stopColor="#04110A" />
        </linearGradient>
      </defs>

      <rect width="1200" height="750" fill="url(#ri1-bg)" />

      {/* Sunburst rays */}
      <g opacity="0.16" fill="#C9FF32">
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d="M600 320 L560 -40 L660 -40 Z" transform={`rotate(${i * 25.7} 600 320)`} />
        ))}
      </g>

      {/* Sun */}
      <circle cx="600" cy="318" r="286" fill="url(#ri1-sun)" className="p-pulse" />
      <circle cx="600" cy="318" r="214" fill="none" stroke="#06170D" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 12" />

      {/* Decorative marks */}
      <g fill="#06170D" opacity="0.9">
        <path d="M116 148c3.4 22 12 30.6 34 34-22 3.4-30.6 12-34 34-3.4-22-12-30.6-34-34 22-3.4 30.6-12 34-34Z" />
        <path d="M1080 190c2.6 17 9.4 23.8 26 26-16.6 2.2-23.4 9-26 26-2.6-17-9.4-23.8-26-26 16.6-2.2 23.4-9 26-26Z" opacity="0.8" />
        <path d="M170 500c2 13 7 20 20 22-13 2-18 9-20 22-2-13-7-20-20-22 13-2 18-9 20-22Z" opacity="0.6" />
      </g>

      {/* Floor */}
      <rect x="0" y="600" width="1200" height="150" fill="url(#ri1-floor)" />
      <ellipse cx="600" cy="618" rx="390" ry="38" fill="#000000" opacity="0.55" />

      {/* Cans */}
      <g className="p-float-slow">
        <ellipse cx="428" cy="620" rx="96" ry="16" fill="#000000" opacity="0.6" />
        <RitualCan x={428} y={612} w={168} h={352} title="RITUAL" flavor="LIME" body="#A6E400" bodyDark="ri1-lime" accent="ri1-chrome" rotate={-7} />
      </g>
      <g className="p-float">
        <ellipse cx="772" cy="622" rx="96" ry="16" fill="#000000" opacity="0.6" />
        <RitualCan x={772} y={612} w={168} h={352} title="RITUAL" flavor="BERRY" body="#E9539E" bodyDark="ri1-pink" accent="ri1-chrome" rotate={7} />
      </g>
      <g className="p-float-slow">
        <ellipse cx="600" cy="648" rx="112" ry="20" fill="#000000" opacity="0.68" />
        <RitualCan x={600} y={632} w={200} h={412} title="RITUAL" flavor="PEACH" body="#FFB53B" bodyDark="ri1-orange" accent="ri1-chrome" />
      </g>

      {/* Bubbles */}
      <g fill="#FFFFFF">
        <circle cx="316" cy="300" r="6" opacity="0.5" className="p-rise" />
        <circle cx="266" cy="352" r="3.4" opacity="0.45" className="p-rise p-delay-1" />
        <circle cx="892" cy="282" r="5" opacity="0.5" className="p-rise p-delay-2" />
        <circle cx="940" cy="356" r="3" opacity="0.4" className="p-rise p-delay-1" />
        <circle cx="704" cy="130" r="4" opacity="0.45" className="p-rise p-delay-2" />
        <circle cx="486" cy="118" r="3" opacity="0.4" className="p-rise" />
      </g>

      {/* Top-left brand chip */}
      <g transform="translate(72 72)">
        <rect width="230" height="56" rx="28" fill="#06170D" opacity="0.72" />
        <circle cx="30" cy="28" r="8" fill="#C9FF32" />
        <text x="50" y="33" fontFamily={MONO} fontSize="11" letterSpacing="2.2" fill="#E8FF9A">
          DROP 01 —02—03 / 2026
        </text>
      </g>
    </svg>
  );
}

function RitualMacro() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ri2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8FF73" />
          <stop offset="0.5" stopColor="#B8F21E" />
          <stop offset="1" stopColor="#5D9F00" />
        </linearGradient>
        <radialGradient id="ri2-lid" cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.3" stopColor="#DFE6E2" />
          <stop offset="0.62" stopColor="#9AA6A0" />
          <stop offset="0.85" stopColor="#E9EFEB" />
          <stop offset="1" stopColor="#7A857F" />
        </radialGradient>
        <linearGradient id="ri2-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0B2A15" />
          <stop offset="0.28" stopColor="#2F7B45" />
          <stop offset="0.6" stopColor="#17472A" />
          <stop offset="0.85" stopColor="#0A2513" />
          <stop offset="1" stopColor="#06170D" />
        </linearGradient>
        <linearGradient id="ri2-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF9A1F" />
          <stop offset="0.5" stopColor="#FFE04A" />
          <stop offset="1" stopColor="#FFF8C8" />
        </linearGradient>
        <radialGradient id="ri2-orange" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF2B0" />
          <stop offset="0.55" stopColor="#FFC13B" />
          <stop offset="1" stopColor="#FF6B1A" />
        </radialGradient>
        <filter id="ri2-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <clipPath id="ri2-clip">
          <circle cx="820" cy="380" r="292" />
        </clipPath>
      </defs>

      <rect width="1200" height="750" fill="url(#ri2-bg)" />

      {/* Big bursts behind */}
      <circle cx="140" cy="640" r="230" fill="#FF6B1A" opacity="0.55" />
      <circle cx="150" cy="650" r="150" fill="none" stroke="#06170D" strokeWidth="2" strokeDasharray="3 12" opacity="0.5" />
      <path d="M0 110 Q330 0 660 120 T1200 70 L1200 0 L0 0 Z" fill="#FFFFFF" opacity="0.25" />

      {/* Can top — huge cropped disc */}
      <ellipse cx="880" cy="470" rx="360" ry="330" fill="#0E2F1A" opacity="0.5" filter="url(#ri2-shadow)" />
      <g className="p-float-slow">
        <circle cx="850" cy="380" r="300" fill="url(#ri2-body)" />
        <circle cx="850" cy="380" r="264" fill="url(#ri2-lid)" />
        <circle cx="850" cy="380" r="206" fill="none" stroke="#6E7A74" strokeWidth="3" opacity="0.6" />
        <circle cx="850" cy="380" r="158" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.55" />
        {/* ring pull */}
        <g transform="rotate(-24 850 380)">
          <rect x="760" y="344" width="190" height="74" rx="37" fill="#B6C0BB" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="782" y="360" width="146" height="42" rx="21" fill="#4B5550" />
          <rect x="790" y="366" width="130" height="14" rx="7" fill="#FFFFFF" opacity="0.5" />
          <circle cx="790" cy="381" r="14" fill="#E9EFEB" stroke="#7A857F" strokeWidth="3" />
          <ellipse cx="870" cy="346" rx="34" ry="7" fill="#FFFFFF" opacity="0.8" transform="rotate(8 870 346)" />
        </g>
        {/* glare */}
        <path d="M668 236 A260 260 0 0 1 980 168" fill="none" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Citrus wheel */}
      <g className="p-float" transform="translate(236 330) rotate(-14)">
        <circle r="138" fill="#0B2A15" opacity="0.35" transform="translate(10 16)" />
        <circle r="132" fill="#F5FFB0" />
        <circle r="118" fill="url(#ri2-orange)" />
        <circle r="104" fill="#FFF4C2" />
        <circle r="96" fill="url(#ri2-ring)" />
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d="M0 0 L-22 -88 A92 92 0 0 1 22 -88 Z" fill="#FFB53B" stroke="#FFF4C2" strokeWidth="5" transform={`rotate(${i * 45})`} />
        ))}
        <circle r="12" fill="#FFF4C2" />
        <path d="M-60 -102 Q-96 -70 -104 -30" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Fizz bubbles */}
      <g>
        {[
          { x: 520, y: 170, r: 18 },
          { x: 560, y: 108, r: 9 },
          { x: 468, y: 260, r: 11 },
          { x: 606, y: 236, r: 7 },
          { x: 506, y: 420, r: 14 },
          { x: 438, y: 500, r: 8 },
          { x: 1118, y: 300, r: 12 },
          { x: 1150, y: 420, r: 7 },
        ].map((b, i) => (
          <g key={i} className={`p-rise p-delay-${i % 3}`}>
            <circle cx={b.x} cy={b.y} r={b.r} fill="#FFFFFF" opacity="0.32" />
            <circle cx={b.x} cy={b.y} r={b.r} fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
            <circle cx={b.x - b.r * 0.3} cy={b.y - b.r * 0.3} r={b.r * 0.25} fill="#FFFFFF" opacity="0.9" />
          </g>
        ))}
      </g>

      {/* Condensation on can edge */}
      <g clipPath="url(#ri2-clip)" fill="#FFFFFF">
        <circle cx="640" cy="560" r="7" opacity="0.55" />
        <circle cx="688" cy="606" r="4" opacity="0.5" />
        <circle cx="1050" cy="600" r="6" opacity="0.5" />
        <circle cx="1084" cy="540" r="3.4" opacity="0.5" />
      </g>

      {/* Sticker */}
      <g transform="translate(84 600) rotate(-4)">
        <rect width="330" height="72" rx="16" fill="#06170D" />
        <text x="26" y="33" fontFamily={BLACK} fontSize="24" letterSpacing="1.5" fill="#C9FF32">
          CRACK IT OPEN
        </text>
        <text x="26" y="54" fontFamily={MONO} fontSize="9" letterSpacing="2" fill="#FFFFFF" opacity="0.75">
          PEACH WAVE — DROP 02
        </text>
      </g>
    </svg>
  );
}

function RitualIngredients() {
  return (
    <svg {...svgProps}>
      <defs>
        <radialGradient id="ri3-bg" cx="0.5" cy="0.4" r="0.9">
          <stop offset="0" stopColor="#143F23" />
          <stop offset="0.6" stopColor="#081F11" />
          <stop offset="1" stopColor="#030D07" />
        </radialGradient>
        <radialGradient id="ri3-lime" cx="0.38" cy="0.34" r="0.8">
          <stop offset="0" stopColor="#FBFFD6" />
          <stop offset="0.35" stopColor="#D7FF3F" />
          <stop offset="0.8" stopColor="#7FBD00" />
          <stop offset="1" stopColor="#3F6B00" />
        </radialGradient>
        <radialGradient id="ri3-peach" cx="0.36" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#FFF3C4" />
          <stop offset="0.32" stopColor="#FFC172" />
          <stop offset="0.72" stopColor="#FF7A3D" />
          <stop offset="1" stopColor="#C8324E" />
        </radialGradient>
        <radialGradient id="ri3-berry" cx="0.36" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#FFD3EC" />
          <stop offset="0.4" stopColor="#FF5CA8" />
          <stop offset="0.85" stopColor="#A3126B" />
          <stop offset="1" stopColor="#5C0A3E" />
        </radialGradient>
        <linearGradient id="ri3-ice" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#B9EEE2" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id="ri3-splash" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C9FF32" />
          <stop offset="0.5" stopColor="#F6FFC2" />
          <stop offset="1" stopColor="#FF9A1F" />
        </linearGradient>
        <filter id="ri3-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#ri3-bg)" />
      <ellipse cx="600" cy="380" rx="560" ry="330" fill="#1C5A33" opacity="0.4" filter="url(#ri3-soft)" />

      {/* Splash ribbon */}
      <path
        d="M60 520 C220 420 300 560 470 470 C640 380 700 520 880 430 C1000 370 1090 420 1150 360"
        fill="none"
        stroke="url(#ri3-splash)"
        strokeWidth="54"
        strokeLinecap="round"
        opacity="0.85"
        className="p-float-slow"
      />
      <path
        d="M60 520 C220 420 300 560 470 470 C640 380 700 520 880 430 C1000 370 1090 420 1150 360"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* Lime wheel */}
      <g transform="translate(304 336) rotate(-12)" className="p-float">
        <circle r="150" fill="#000000" opacity="0.35" transform="translate(12 18)" />
        <circle r="146" fill="#4C8300" />
        <circle r="132" fill="#E9FF7A" />
        <circle r="120" fill="url(#ri3-lime)" />
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d="M0 0 L-26 -108 A112 112 0 0 1 26 -108 Z" fill="#D7FF3F" stroke="#F8FFD8" strokeWidth="5" transform={`rotate(${i * 45 + 22.5})`} />
        ))}
        <circle r="14" fill="#F8FFD8" />
        <circle r="110" fill="none" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="2" />
      </g>

      {/* Peach */}
      <g transform="translate(620 372)" className="p-float-slow">
        <ellipse cx="10" cy="180" rx="130" ry="26" fill="#000000" opacity="0.35" />
        <path d="M0 -142 C98 -142 150 -60 144 34 C138 132 66 176 0 176 C-66 176 -138 132 -144 34 C-150 -60 -98 -142 0 -142 Z" fill="url(#ri3-peach)" />
        <path d="M0 -142 C34 -142 40 130 0 176 C-30 130 -34 -142 0 -142 Z" fill="#B82E45" opacity="0.4" />
        <ellipse cx="-62" cy="-58" rx="34" ry="56" fill="#FFFFFF" opacity="0.38" transform="rotate(-26 -62 -58)" />
        <ellipse cx="52" cy="88" rx="20" ry="30" fill="#FFE9B0" opacity="0.25" transform="rotate(30 52 88)" />
        {/* Leaf */}
        <path d="M18 -144 C72 -220 164 -206 186 -142 C128 -102 58 -102 18 -144 Z" fill="#2E7B3C" />
        <path d="M18 -144 C78 -160 128 -156 184 -142" fill="none" stroke="#9BE36A" strokeWidth="4" opacity="0.7" />
        <path d="M12 -146 C6 -176 2 -192 -8 -214" fill="none" stroke="#5A3A1C" strokeWidth="10" strokeLinecap="round" />
      </g>

      {/* Berries */}
      <g className="p-float">
        {[
          { x: 902, y: 268, r: 62 },
          { x: 994, y: 330, r: 52 },
          { x: 892, y: 380, r: 46 },
        ].map((b, i) => (
          <g key={i} transform={`translate(${b.x} ${b.y})`}>
            <circle r={b.r} fill="url(#ri3-berry)" />
            <path d={`M${-b.r * 0.28} ${-b.r * 0.72} l${b.r * 0.12} ${b.r * 0.3} l${b.r * 0.26} ${-b.r * 0.14} l${-b.r * 0.14} ${b.r * 0.28} l${b.r * 0.28} ${b.r * 0.12} l${-b.r * 0.34} ${b.r * 0.05} l${b.r * 0.06} ${b.r * 0.3} l${-b.r * 0.24} ${-b.r * 0.26} l${-b.r * 0.14} ${b.r * 0.26} l${-b.r * 0.02} ${-b.r * 0.3} l${-b.r * 0.3} ${-b.r * 0.02} l${b.r * 0.24} ${-b.r * 0.16} Z`} fill="#2E7B3C" transform={`translate(0 ${-b.r * 0.82}) scale(0.7)`} />
            <ellipse cx={-b.r * 0.34} cy={-b.r * 0.36} rx={b.r * 0.2} ry={b.r * 0.32} fill="#FFFFFF" opacity="0.45" transform={`rotate(-28 ${-b.r * 0.34} ${-b.r * 0.36})`} />
          </g>
        ))}
      </g>

      {/* Ice cubes */}
      <g>
        <g transform="translate(760 590) rotate(-14)">
          <rect x="-60" y="-52" width="120" height="104" rx="16" fill="url(#ri3-ice)" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
          <rect x="-42" y="-36" width="44" height="20" rx="8" fill="#FFFFFF" opacity="0.6" />
        </g>
        <g transform="translate(158 566) rotate(12)">
          <rect x="-48" y="-42" width="96" height="84" rx="14" fill="url(#ri3-ice)" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
          <rect x="-32" y="-28" width="34" height="16" rx="7" fill="#FFFFFF" opacity="0.6" />
        </g>
      </g>

      {/* Drops */}
      <g fill="#FFFFFF">
        <circle cx="520" cy="150" r="6" opacity="0.6" />
        <circle cx="452" cy="110" r="3" opacity="0.5" />
        <circle cx="1080" cy="180" r="5" opacity="0.5" />
        <circle cx="1108" cy="560" r="4" opacity="0.4" />
      </g>

      <g transform="translate(72 70)">
        <rect width="286" height="56" rx="28" fill="#FFFFFF" opacity="0.1" />
        <circle cx="30" cy="28" r="7" fill="#C9FF32" />
        <text x="50" y="33" fontFamily={MONO} fontSize="11" letterSpacing="2.2" fill="#E8FF9A">
          REAL FRUIT · LOUD FLAVOUR
        </text>
      </g>
    </svg>
  );
}

function RitualDropDay() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ri4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF29A" />
          <stop offset="0.4" stopColor="#C9FF32" />
          <stop offset="1" stopColor="#5FBF00" />
        </linearGradient>
        <linearGradient id="ri4-warm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB13B" />
          <stop offset="1" stopColor="#FF5A1F" />
        </linearGradient>
        <linearGradient id="ri4-pink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF8FCB" />
          <stop offset="1" stopColor="#E12B86" />
        </linearGradient>
        <linearGradient id="ri4-chrome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#C9D0CC" />
          <stop offset="1" stopColor="#6F7873" />
        </linearGradient>
        <radialGradient id="ri4-splash" cx="0.5" cy="0.6" r="0.6">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#E8FF73" />
          <stop offset="1" stopColor="#A4E500" />
        </radialGradient>
      </defs>

      <rect width="1200" height="750" fill="url(#ri4-bg)" />

      {/* Big typography */}
      <text x="600" y="300" textAnchor="middle" fontFamily={BLACK} fontSize="236" letterSpacing="4" fill="#06170D">
        POP CULTURE
      </text>
      <text x="600" y="300" textAnchor="middle" fontFamily={BLACK} fontSize="236" letterSpacing="4" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.35" transform="translate(8 8)">
        POP CULTURE
      </text>
      <g transform="translate(600 356)">
        <rect x="-168" y="-33" width="336" height="66" rx="33" fill="#06170D" />
        <text x="0" y="10" textAnchor="middle" fontFamily={MONO} fontSize="22" letterSpacing="6" fill="#C9FF32">
          THREE DROPS. 48 HOURS.
        </text>
      </g>

      {/* Splash crown */}
      <path
        d="M240 640 C270 520 360 470 420 560 C450 430 560 430 590 560 C630 450 720 440 750 560 C800 460 890 470 930 600 L960 700 L220 700 Z"
        fill="url(#ri4-splash)"
        opacity="0.92"
      />
      <path d="M200 680 C360 610 500 660 600 630 C720 596 840 650 1010 620 L1020 750 L190 750 Z" fill="#0B2414" />

      {/* Confetti */}
      <g>
        <rect x="124" y="110" width="70" height="22" rx="11" fill="#FF5A1F" transform="rotate(-28 159 121)" className="p-float" />
        <rect x="1010" y="96" width="86" height="24" rx="12" fill="#E12B86" transform="rotate(24 1053 108)" className="p-float-slow" />
        <rect x="152" y="400" width="56" height="20" rx="10" fill="#06170D" transform="rotate(18 180 410)" className="p-float-slow" />
        <rect x="982" y="420" width="60" height="20" rx="10" fill="#FFFFFF" transform="rotate(-20 1012 430)" className="p-float" />
        <circle cx="250" cy="240" r="16" fill="#FFFFFF" opacity="0.8" className="p-twinkle" />
        <circle cx="946" cy="250" r="12" fill="#06170D" className="p-twinkle p-delay-1" />
        <path d="M330 130c3 19 10.6 26.6 30 30-19.4 3.4-27 11-30 30-3-19-10.6-26.6-30-30 19.4-3.4 27-11 30-30Z" fill="#06170D" />
        <path d="M884 158c2.4 15.6 8.6 21.8 24 24-15.4 2.2-21.6 8.4-24 24-2.4-15.6-8.6-21.8-24-24 15.4-2.2 21.6-8.4 24-24Z" fill="#FFFFFF" />
      </g>

      {/* Cans popping out of the splash */}
      <g className="p-float">
        <RitualCan x={400} y={668} w={124} h={262} title="RITUAL" flavor="LIME" body="#A6E400" bodyDark="ri1-lime" accent="ri1-chrome" rotate={-12} />
      </g>
      <g className="p-float-slow">
        <RitualCan x={806} y={676} w={124} h={262} title="RITUAL" flavor="BERRY" body="#E9539E" bodyDark="ri1-pink" accent="ri1-chrome" rotate={11} />
      </g>
      <g>
        <RitualCan x={600} y={700} w={156} h={336} title="RITUAL" flavor="PEACH" body="#FFB53B" bodyDark="ri1-orange" accent="ri1-chrome" />
      </g>

      {/* Foreground droplets */}
      <g fill="#E8FF73">
        <circle cx="310" cy="590" r="12" />
        <circle cx="896" cy="586" r="9" />
        <circle cx="506" cy="470" r="6" />
        <circle cx="684" cy="450" r="5" />
      </g>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   TILT — Run the Night
   ══════════════════════════════════════════════════════════════ */

function TiltShoe() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ti1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0A0620" />
          <stop offset="0.5" stopColor="#1B0B3E" />
          <stop offset="1" stopColor="#3A0F4A" />
        </linearGradient>
        <radialGradient id="ti1-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFD0F0" />
          <stop offset="0.35" stopColor="#FF4FA8" />
          <stop offset="0.72" stopColor="#7C4DFF" />
          <stop offset="1" stopColor="#1B0B3E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ti1-upper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2B1B5C" />
          <stop offset="0.45" stopColor="#4C2AA8" />
          <stop offset="1" stopColor="#1A0F3A" />
        </linearGradient>
        <linearGradient id="ti1-sole" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FF8A3D" />
          <stop offset="0.45" stopColor="#FFE45C" />
          <stop offset="0.72" stopColor="#D7FF3F" />
          <stop offset="1" stopColor="#59E6FF" />
        </linearGradient>
        <linearGradient id="ti1-refl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EFFFFF" />
          <stop offset="0.5" stopColor="#9DF7FF" />
          <stop offset="1" stopColor="#FF8FE0" />
        </linearGradient>
        <linearGradient id="ti1-mesh" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0D0725" />
          <stop offset="1" stopColor="#2A175C" />
        </linearGradient>
        <filter id="ti1-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id="ti1-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="34" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#ti1-bg)" />
      <circle cx="850" cy="250" r="330" fill="url(#ti1-moon)" opacity="0.75" className="p-pulse" />
      <circle cx="850" cy="250" r="190" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="3 12" />
      <circle cx="850" cy="250" r="250" fill="none" stroke="#FF8FE0" strokeOpacity="0.22" strokeWidth="1" />

      {/* Road lines */}
      <g opacity="0.5">
        <path d="M0 660 L1200 610" stroke="#FF8FE0" strokeWidth="2" strokeDasharray="42 30" />
        <path d="M0 700 L1200 648" stroke="#7C4DFF" strokeWidth="1" />
        <path d="M0 618 L1200 574" stroke="#7C4DFF" strokeWidth="1" opacity="0.6" />
      </g>

      {/* Giant background type */}
      <text x="80" y="238" fontFamily={BLACK} fontSize="188" letterSpacing="4" fill="#FFFFFF" opacity="0.07">
        RUN THE
      </text>
      <text x="80" y="408" fontFamily={BLACK} fontSize="188" letterSpacing="4" fill="#FFFFFF" opacity="0.07">
        NIGHT
      </text>

      {/* Shoe shadow / glow */}
      <ellipse cx="650" cy="620" rx="330" ry="34" fill="#FF4FA8" opacity="0.4" filter="url(#ti1-soft)" />
      <ellipse cx="650" cy="616" rx="270" ry="18" fill="#05020E" opacity="0.7" />

      {/* Sneaker */}
      <g className="p-float">
        {/* Outsole */}
        <path
          d="M338 572 C332 608 356 626 402 628 L884 628 C934 628 964 610 976 584 L996 548 C1000 534 986 520 968 524 L900 538 C760 566 560 558 400 514 C362 504 342 534 338 572 Z"
          fill="url(#ti1-sole)"
        />
        <path
          d="M340 574 C360 598 420 604 520 606 L840 606 C900 606 946 596 982 560"
          fill="none"
          stroke="#1A0F3A"
          strokeOpacity="0.35"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Midsole */}
        <path
          d="M344 548 C360 560 420 574 560 580 C720 588 880 574 968 528 L990 500 C900 548 720 558 540 544 C430 536 372 520 350 506 Z"
          fill="#F4F1EA"
        />
        {/* Upper */}
        <path
          d="M354 512 C384 452 452 404 552 380 C596 370 628 384 660 410 C708 450 742 474 806 482 C886 492 942 478 982 440 L984 492 C906 540 762 558 580 544 C470 536 392 520 354 512 Z"
          fill="url(#ti1-upper)"
          stroke="#8E6CFF"
          strokeOpacity="0.5"
          strokeWidth="2"
        />
        {/* Toe box mesh */}
        <path
          d="M780 484 C866 490 934 474 982 440 L984 492 C920 526 842 540 762 542 C764 520 770 502 780 484 Z"
          fill="url(#ti1-mesh)"
          opacity="0.85"
        />
        <path d="M792 500 C850 506 910 494 964 464" fill="none" stroke="url(#ti1-refl)" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M796 518 C850 522 902 512 952 488" fill="none" stroke="url(#ti1-refl)" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        {/* Heel counter */}
        <path
          d="M354 512 C372 472 408 436 458 412 C470 448 466 492 448 520 C410 520 378 518 354 512 Z"
          fill="#13092E"
          stroke="#FF4FA8"
          strokeOpacity="0.6"
          strokeWidth="2"
        />
        <path d="M398 482 C406 460 424 440 446 428" fill="none" stroke="url(#ti1-refl)" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        {/* Collar */}
        <path
          d="M458 412 C500 394 552 380 600 382 C622 384 638 398 640 416 C612 410 548 418 478 440 Z"
          fill="#0B0520"
        />
        <path d="M478 416 C522 400 566 392 606 394" fill="none" stroke="#FF8FE0" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        {/* Swoosh-like reflective stripe */}
        <path
          d="M500 502 C566 456 640 434 724 438 C784 442 832 458 868 480 C790 478 690 502 588 536 C552 532 520 520 500 502 Z"
          fill="url(#ti1-refl)"
          opacity="0.92"
        />
        <path
          d="M518 500 C580 462 650 444 722 448"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.8"
        />
        {/* Laces */}
        <g stroke="#F4F1EA" strokeWidth="6" strokeLinecap="round">
          <line x1="612" y1="416" x2="646" y2="434" />
          <line x1="632" y1="406" x2="668" y2="426" />
          <line x1="654" y1="400" x2="690" y2="422" />
          <line x1="678" y1="400" x2="712" y2="424" />
        </g>
        <g stroke="#FF4FA8" strokeWidth="2" strokeLinecap="round">
          <line x1="600" y1="430" x2="640" y2="446" />
          <line x1="668" y1="436" x2="706" y2="452" />
        </g>
        {/* Tongue */}
        <path d="M604 396 C626 378 662 372 692 386 L676 408 C652 398 628 398 612 406 Z" fill="#2B1B5C" stroke="#FF4FA8" strokeOpacity="0.5" />
        {/* Speed lines */}
        <g stroke="#FF4FA8" strokeWidth="4" strokeLinecap="round" opacity="0.75">
          <line x1="80" y1="450" x2="270" y2="450" />
          <line x1="130" y1="486" x2="250" y2="486" opacity="0.55" />
          <line x1="44" y1="520" x2="180" y2="520" opacity="0.4" />
        </g>
      </g>

      {/* Brand lockup */}
      <g transform="translate(76 84)">
        <text fontFamily={BLACK} fontSize="56" letterSpacing="6" fill="#FFFFFF">
          TILT
        </text>
        <rect x="0" y="72" width="196" height="34" rx="17" fill="#D7FF3F" />
        <text x="98" y="95" textAnchor="middle" fontFamily={MONO} fontSize="12" letterSpacing="2.6" fill="#0A0618">
          RUN THE NIGHT
        </text>
      </g>

      <g transform="translate(940 94)">
        <rect width="190" height="50" rx="25" fill="#FFFFFF" opacity="0.08" stroke="#FFFFFF" strokeOpacity="0.2" />
        <circle cx="28" cy="25" r="6" fill="#FF4FA8" className="p-pulse" />
        <text x="46" y="29" fontFamily={MONO} fontSize="10.5" letterSpacing="2" fill="#FFFFFF" opacity="0.84">
          CAMPAIGN 2025
        </text>
      </g>
    </svg>
  );
}

function TiltFabric() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ti2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B0620" />
          <stop offset="0.5" stopColor="#24104C" />
          <stop offset="1" stopColor="#4A0F4E" />
        </linearGradient>
        <linearGradient id="ti2-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.0" />
          <stop offset="0.35" stopColor="#B8F6FF" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#FF9BEA" stopOpacity="0.75" />
          <stop offset="0.75" stopColor="#D7FF3F" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ti2-rib" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.04" />
        </linearGradient>
        <pattern id="ti2-weave" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <rect width="26" height="26" fill="none" />
          <path d="M0 0 L26 26 M26 0 L0 26" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1.5" />
        </pattern>
        <radialGradient id="ti2-dot" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#A9F4FF" />
          <stop offset="1" stopColor="#A9F4FF" stopOpacity="0" />
        </radialGradient>
        <filter id="ti2-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#ti2-bg)" />

      {/* Diagonal fabric folds */}
      <g transform="rotate(-24 600 375)">
        <rect x="-260" y="-60" width="1720" height="220" fill="url(#ti2-rib)" />
        <rect x="-260" y="160" width="1720" height="120" fill="url(#ti2-rib)" opacity="0.7" />
        <rect x="-260" y="282" width="1720" height="260" fill="url(#ti2-rib)" />
        <rect x="-260" y="544" width="1720" height="140" fill="url(#ti2-rib)" opacity="0.55" />
        <rect x="-260" y="686" width="1720" height="240" fill="url(#ti2-rib)" opacity="0.8" />

        {/* Woven texture */}
        <rect x="-260" y="-60" width="1720" height="1000" fill="url(#ti2-weave)" />

        {/* Reflective sheen band */}
        <path d="M-260 356 L1460 280 L1460 420 L-260 520 Z" fill="url(#ti2-sheen)" filter="url(#ti2-blur)" opacity="0.7" />
        <path d="M-260 356 L1460 280 L1460 420 L-260 520 Z" fill="url(#ti2-sheen)" opacity="0.85" className="p-shimmer" />

        {/* Fine reflective dashed lines */}
        <g stroke="#FFFFFF" strokeLinecap="round" opacity="0.75">
          <line x1="-260" y1="332" x2="1460" y2="258" strokeWidth="3" strokeDasharray="2 16" />
          <line x1="-260" y1="386" x2="1460" y2="308" strokeWidth="2" strokeDasharray="30 22" opacity="0.6" />
          <line x1="-260" y1="452" x2="1460" y2="374" strokeWidth="1.5" opacity="0.4" />
        </g>

        {/* Reflective beads */}
        <g>
          {[
            [120, 390, 10],
            [250, 370, 6],
            [420, 352, 12],
            [610, 330, 7],
            [760, 312, 14],
            [930, 292, 8],
            [1080, 274, 11],
          ].map(([cx, cy, r], i) => (
            <g key={i} className={`p-twinkle p-delay-${i % 3}`}>
              <circle cx={cx} cy={cy} r={r * 2.6} fill="url(#ti2-dot)" opacity="0.5" />
              <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" opacity="0.9" />
            </g>
          ))}
        </g>
      </g>

      {/* Top-left label */}
      <g transform="translate(70 68)">
        <rect width="356" height="58" rx="29" fill="#0A0618" opacity="0.72" stroke="#FFFFFF" strokeOpacity="0.18" />
        <circle cx="31" cy="29" r="7" fill="#D7FF3F" />
        <text x="52" y="34" fontFamily={MONO} fontSize="11.5" letterSpacing="2.4" fill="#FFFFFF" opacity="0.88">
          REFLECTIVE BY DESIGN — 3M
        </text>
      </g>

      {/* Bottom-right callout */}
      <g transform="translate(760 604)">
        <rect width="370" height="92" rx="18" fill="#0A0618" opacity="0.8" stroke="#FF4FA8" strokeOpacity="0.4" />
        <text x="24" y="40" fontFamily={BLACK} fontSize="26" letterSpacing="1.6" fill="#FFFFFF">
          SEEN AT 9PM
        </text>
        <text x="24" y="66" fontFamily={MONO} fontSize="10.5" letterSpacing="2" fill="#FF8FE0">
          FABRIC DETAIL / PAID + RETAIL
        </text>
      </g>

      <circle cx="122" cy="652" r="52" fill="none" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.5" />
      <circle cx="122" cy="652" r="34" fill="none" stroke="#D7FF3F" strokeOpacity="0.65" strokeWidth="2" strokeDasharray="4 8" className="p-spin-slow" />
      <path d="M122 636c1.8 9 5.2 12.4 14 14-8.8 1.6-12.2 5-14 14-1.8-9-5.2-12.4-14-14 8.8-1.6 12.2-5 14-14Z" fill="#D7FF3F" />
    </svg>
  );
}

function TiltCity() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ti3-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070318" />
          <stop offset="0.45" stopColor="#2A0D55" />
          <stop offset="0.78" stopColor="#B0287A" />
          <stop offset="1" stopColor="#FF7A3D" />
        </linearGradient>
        <linearGradient id="ti3-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF8A3D" stopOpacity="0.35" />
          <stop offset="0.4" stopColor="#3A0F4A" />
          <stop offset="1" stopColor="#080314" />
        </linearGradient>
        <radialGradient id="ti3-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE9A8" />
          <stop offset="0.4" stopColor="#FF7A6B" />
          <stop offset="0.8" stopColor="#FF3D9A" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FF3D9A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ti3-runner" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B0620" />
          <stop offset="1" stopColor="#3A1466" />
        </linearGradient>
        <linearGradient id="ti3-win" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD98A" />
          <stop offset="1" stopColor="#FF5CA8" />
        </linearGradient>
        <filter id="ti3-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#ti3-sky)" />

      {/* Sun / horizon */}
      <circle cx="820" cy="500" r="330" fill="url(#ti3-sun)" opacity="0.9" />
      <circle cx="820" cy="500" r="128" fill="#FFE9A8" opacity="0.92" />
      <g stroke="#2A0D55" strokeWidth="5" opacity="0.55">
        <line x1="680" y1="470" x2="960" y2="470" />
        <line x1="670" y1="492" x2="970" y2="492" />
        <line x1="686" y1="514" x2="954" y2="514" />
        <line x1="700" y1="536" x2="940" y2="536" />
      </g>

      {/* Stars */}
      <g fill="#FFFFFF">
        <circle cx="120" cy="90" r="2" opacity="0.7" className="p-twinkle" />
        <circle cx="260" cy="150" r="1.6" opacity="0.6" className="p-twinkle p-delay-1" />
        <circle cx="410" cy="80" r="2.2" opacity="0.7" className="p-twinkle p-delay-2" />
        <circle cx="620" cy="120" r="1.5" opacity="0.5" />
        <circle cx="980" cy="90" r="2" opacity="0.6" className="p-twinkle" />
        <circle cx="1100" cy="180" r="1.6" opacity="0.5" />
      </g>

      {/* Skyline back */}
      <g fill="#1A0A3D" opacity="0.9">
        <rect x="0" y="330" width="94" height="250" />
        <rect x="112" y="270" width="70" height="310" />
        <rect x="200" y="370" width="110" height="210" />
        <rect x="326" y="230" width="82" height="350" />
        <rect x="424" y="320" width="100" height="260" />
        <rect x="540" y="380" width="76" height="200" />
        <rect x="980" y="340" width="90" height="240" />
        <rect x="1080" y="270" width="120" height="310" />
        <rect x="882" y="400" width="72" height="180" />
      </g>

      {/* Skyline windows */}
      <g fill="#FFD98A" opacity="0.75">
        {Array.from({ length: 7 }).map((_, r) =>
          Array.from({ length: 4 }).map((__, c) => (
            <rect key={`a-${r}-${c}`} x={130 + c * 12} y={296 + r * 30} width="5" height="12" opacity={0.4 + ((r + c) % 3) * 0.2} />
          )),
        )}
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 4 }).map((__, c) => (
            <rect key={`b-${r}-${c}`} x={342 + c * 13} y={258 + r * 34} width="6" height="13" opacity={0.35 + ((r * c) % 3) * 0.22} />
          )),
        )}
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 5 }).map((__, c) => (
            <rect key={`c-${r}-${c}`} x={1100 + c * 15} y={300 + r * 38} width="7" height="14" opacity={0.3 + ((r + c) % 4) * 0.16} />
          )),
        )}
      </g>

      {/* Bridge */}
      <g stroke="#0B0620" fill="none">
        <path d="M0 580 Q300 470 600 580" strokeWidth="8" />
        <path d="M600 580 Q900 470 1200 580" strokeWidth="8" />
        <g strokeWidth="3" opacity="0.8">
          <line x1="150" y1="532" x2="150" y2="580" />
          <line x1="300" y1="505" x2="300" y2="580" />
          <line x1="450" y1="528" x2="450" y2="580" />
          <line x1="750" y1="528" x2="750" y2="580" />
          <line x1="900" y1="505" x2="900" y2="580" />
          <line x1="1050" y1="532" x2="1050" y2="580" />
        </g>
      </g>

      {/* Road */}
      <rect x="0" y="560" width="1200" height="190" fill="url(#ti3-road)" />
      <path d="M-40 640 L1240 640" stroke="#FF8FE0" strokeWidth="2" opacity="0.35" />
      <path d="M-40 700 L1240 700" stroke="#D7FF3F" strokeWidth="2" opacity="0.2" />

      {/* Runners */}
      <g className="p-run">
        {/* lead runner */}
        <g transform="translate(430 462)">
          <circle cx="58" cy="14" r="20" fill="#0B0620" />
          <path d="M44 36 C64 28 78 42 84 66 L108 106 C114 118 108 130 96 126 L62 112 L34 152 L58 196 L102 236 C114 248 104 262 88 254 L28 216 C18 208 16 196 22 184 L44 142 L12 118 C0 108 2 90 14 78 Z" fill="url(#ti3-runner)" />
          <path d="M86 72 L134 54 L142 70 L96 94 Z" fill="#1F0C48" />
          <path d="M70 190 L116 224 L106 240 L58 208 Z" fill="#1F0C48" />
          <path d="M36 150 L30 190 L46 194 L54 154 Z" fill="#D7FF3F" opacity="0.9" />
          <path d="M48 48 L68 60 L58 78 L40 64 Z" fill="#FF4FA8" opacity="0.85" />
        </g>
        {/* second runner */}
        <g transform="translate(700 504) scale(0.82)">
          <circle cx="58" cy="14" r="20" fill="#0B0620" />
          <path d="M44 36 C64 28 78 42 84 66 L108 106 C114 118 108 130 96 126 L62 112 L34 152 L58 196 L102 236 C114 248 104 262 88 254 L28 216 C18 208 16 196 22 184 L44 142 L12 118 C0 108 2 90 14 78 Z" fill="#2A0F5C" />
          <path d="M48 48 L68 60 L58 78 L40 64 Z" fill="#D7FF3F" opacity="0.9" />
        </g>
        {/* third runner small */}
        <g transform="translate(900 536) scale(0.6)" opacity="0.85">
          <circle cx="58" cy="14" r="20" fill="#0B0620" />
          <path d="M44 36 C64 28 78 42 84 66 L108 106 C114 118 108 130 96 126 L62 112 L34 152 L58 196 L102 236 C114 248 104 262 88 254 L28 216 C18 208 16 196 22 184 L44 142 L12 118 C0 108 2 90 14 78 Z" fill="#3A1466" />
        </g>
        {/* trails */}
        <g stroke="#FF4FA8" strokeWidth="5" strokeLinecap="round" opacity="0.5">
          <line x1="220" y1="590" x2="360" y2="590" />
          <line x1="140" y1="620" x2="300" y2="620" opacity="0.6" />
        </g>
      </g>

      {/* Light streaks */}
      <g filter="url(#ti3-glow)" opacity="0.8">
        <rect x="0" y="632" width="360" height="8" fill="#FF4FA8" />
        <rect x="860" y="668" width="300" height="6" fill="#7C4DFF" />
      </g>

      {/* Hero type */}
      <g transform="translate(70 82)">
        <text fontFamily={BLACK} fontSize="112" letterSpacing="3" fill="#FFFFFF">
          RUN THE
        </text>
        <text y="102" fontFamily={BLACK} fontSize="112" letterSpacing="3" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.75">
          NIGHT
        </text>
        <text y="162" fontFamily={MONO} fontSize="13" letterSpacing="3.4" fill="#D7FF3F">
          THE CITY BELONGS TO WHOEVER IS STILL MOVING
        </text>
      </g>
    </svg>
  );
}

function TiltCities() {
  const cities = ['LONDON', 'NEW YORK', 'PARIS', 'BERLIN', 'TOKYO', 'SEOUL', 'LOS ANGELES', 'TORONTO', 'AMSTERDAM', 'MELBOURNE'];
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ti4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#100726" />
          <stop offset="0.55" stopColor="#2A0D55" />
          <stop offset="1" stopColor="#64145A" />
        </linearGradient>
        <pattern id="ti4-grid" width="54" height="54" patternUnits="userSpaceOnUse">
          <path d="M54 0 L0 0 0 54" fill="none" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
        <linearGradient id="ti4-lime" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F0FF9C" />
          <stop offset="1" stopColor="#D7FF3F" />
        </linearGradient>
        <radialGradient id="ti4-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FF4FA8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF4FA8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="750" fill="url(#ti4-bg)" />
      <rect width="1200" height="750" fill="url(#ti4-grid)" />
      <ellipse cx="850" cy="380" rx="420" ry="330" fill="url(#ti4-halo)" />

      {/* Orbit rings */}
      <g fill="none" stroke="#FFFFFF" strokeOpacity="0.18">
        <ellipse cx="840" cy="380" rx="330" ry="250" strokeWidth="1.5" />
        <ellipse cx="840" cy="380" rx="250" ry="170" strokeWidth="1" strokeDasharray="4 10" />
        <ellipse cx="840" cy="380" rx="170" ry="90" strokeWidth="1" />
      </g>

      {/* Big globe / route arcs */}
      <circle cx="840" cy="380" r="158" fill="#1B0B3E" stroke="#FF8FE0" strokeOpacity="0.45" strokeWidth="2" />
      <g fill="none" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.2">
        <ellipse cx="840" cy="380" rx="158" ry="58" />
        <ellipse cx="840" cy="380" rx="158" ry="112" />
        <ellipse cx="840" cy="380" rx="58" ry="158" />
        <ellipse cx="840" cy="380" rx="112" ry="158" />
        <line x1="682" y1="380" x2="998" y2="380" />
        <line x1="840" y1="222" x2="840" y2="538" />
      </g>
      <path d="M762 300 Q900 250 948 388" fill="none" stroke="#D7FF3F" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 10" className="p-shimmer" />
      <circle cx="762" cy="300" r="8" fill="#D7FF3F" />
      <circle cx="948" cy="388" r="8" fill="#FF4FA8" />
      <circle cx="840" cy="380" r="12" fill="#FFFFFF" className="p-pulse" />

      {/* City pins */}
      {[
        [640, 236, 'LONDON', '#D7FF3F'],
        [1010, 270, 'NEW YORK', '#FF4FA8'],
        [560, 470, 'PARIS', '#FFFFFF'],
        [1070, 480, 'TOKYO', '#D7FF3F'],
        [760, 600, 'MELBOURNE', '#FF8FE0'],
      ].map(([x, y, label, color]) => (
        <g key={label as string} transform={`translate(${x} ${y})`}>
          <line x1="0" y1="0" x2="36" y2="-24" stroke={color as string} strokeOpacity="0.5" />
          <circle cx="0" cy="0" r="7" fill={color as string} />
          <circle cx="0" cy="0" r="14" fill="none" stroke={color as string} strokeOpacity="0.4" />
          <text x="42" y="-20" fontFamily={MONO} fontSize="12" letterSpacing="2.2" fill="#FFFFFF">
            {label as string}
          </text>
        </g>
      ))}

      {/* Left type */}
      <g transform="translate(70 96)">
        <text fontFamily={BLACK} fontSize="172" letterSpacing="4" fill="url(#ti4-lime)">
          10
        </text>
        <text x="232" y="-96" fontFamily={BLACK} fontSize="86" letterSpacing="3" fill="#FFFFFF">
          CITIES
        </text>
        <text x="234" y="-14" fontFamily={BLACK} fontSize="86" letterSpacing="3" fill="none" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2">
          ONE CREW
        </text>
        <text y="24" fontFamily={MONO} fontSize="13" letterSpacing="3" fill="#FF8FE0">
          NIGHT RUN SERIES / 2025
        </text>
      </g>

      {/* City ticker */}
      <g transform="translate(70 668)">
        {cities.map((city, i) => (
          <text key={city} x={i * 109} y="0" fontFamily={MONO} fontSize="11.5" letterSpacing="1.8" fill="#FFFFFF" opacity="0.66">
            {city}
          </text>
        ))}
      </g>
      <rect x="0" y="690" width="1200" height="2" fill="#FFFFFF" opacity="0.12" />
      <rect x="0" y="690" width="420" height="2" fill="#D7FF3F" className="p-shimmer" />
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   HALO — Home, Reimagined
   ══════════════════════════════════════════════════════════════ */

function HaloSpeaker() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ha1-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7E9D8" />
          <stop offset="0.55" stopColor="#E8C9AA" />
          <stop offset="1" stopColor="#B97A5B" />
        </linearGradient>
        <radialGradient id="ha1-sun" cx="0.22" cy="0.16" r="0.6">
          <stop offset="0" stopColor="#FFF8EC" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#FFE3BC" stopOpacity="0.4" />
          <stop offset="1" stopColor="#FFE3BC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ha1-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8E5238" />
          <stop offset="0.18" stopColor="#DB9E7C" />
          <stop offset="0.48" stopColor="#F4D2B8" />
          <stop offset="0.78" stopColor="#C48262" />
          <stop offset="1" stopColor="#7C412C" />
        </linearGradient>
        <linearGradient id="ha1-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF4E6" />
          <stop offset="0.5" stopColor="#EBC8AC" />
          <stop offset="1" stopColor="#B67A5B" />
        </linearGradient>
        <linearGradient id="ha1-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF7D6" />
          <stop offset="0.45" stopColor="#FFC978" />
          <stop offset="1" stopColor="#FF8A5B" />
        </linearGradient>
        <linearGradient id="ha1-table" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7D4633" />
          <stop offset="1" stopColor="#3A1D15" />
        </linearGradient>
        <filter id="ha1-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id="ha1-glowf" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#ha1-bg)" />
      <rect width="1200" height="750" fill="url(#ha1-sun)" />

      {/* Arch backdrop */}
      <path d="M330 640 L330 310 A270 270 0 0 1 870 310 L870 640 Z" fill="#F3DCC4" opacity="0.42" />
      <path d="M330 640 L330 310 A270 270 0 0 1 870 310 L870 640" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="3" />
      <path d="M372 640 L372 316 A228 228 0 0 1 828 316 L828 640" fill="none" stroke="#8E5238" strokeOpacity="0.2" strokeWidth="1.5" />

      {/* Wall shadow lines */}
      <g stroke="#8E5238" strokeOpacity="0.12" strokeWidth="1">
        <line x1="940" y1="0" x2="940" y2="650" />
        <line x1="1010" y1="0" x2="1010" y2="650" />
        <line x1="1080" y1="0" x2="1080" y2="650" />
      </g>

      {/* Plant */}
      <g className="p-sway">
        <path d="M1092 600 C1078 520 1052 460 1012 404" fill="none" stroke="#5C5A35" strokeWidth="6" strokeLinecap="round" />
        <path d="M1012 404 C980 372 954 368 918 376 C946 408 978 420 1012 404 Z" fill="#77754A" />
        <path d="M1042 470 C1006 440 966 438 932 454 C962 484 1004 490 1042 470 Z" fill="#8C8A5B" />
        <path d="M1072 546 C1040 524 1000 526 970 546 C1000 570 1042 570 1072 546 Z" fill="#6B6A42" />
        <path d="M1092 600 C1114 534 1134 478 1120 420" fill="none" stroke="#5C5A35" strokeWidth="5" strokeLinecap="round" />
        <path d="M1120 420 C1136 386 1162 370 1192 366 C1182 400 1158 420 1120 420 Z" fill="#77754A" />
        <path d="M1110 512 C1140 492 1174 494 1198 512 C1172 536 1138 536 1110 512 Z" fill="#8C8A5B" />
      </g>
      <path d="M1026 598 L1164 598 L1140 704 L1050 704 Z" fill="#C99172" />
      <path d="M1026 598 L1164 598" stroke="#F4D2B8" strokeWidth="8" />
      <ellipse cx="1095" cy="714" rx="94" ry="12" fill="#3A1D15" opacity="0.4" filter="url(#ha1-soft)" />

      {/* Console table */}
      <rect x="0" y="596" width="1200" height="34" fill="#F1D5BA" />
      <rect x="0" y="626" width="1200" height="124" fill="url(#ha1-table)" />
      <rect x="0" y="626" width="1200" height="8" fill="#2B140D" opacity="0.4" />
      <ellipse cx="600" cy="610" rx="240" ry="18" fill="#8E5238" opacity="0.32" filter="url(#ha1-soft)" />

      {/* Warm glow behind speaker */}
      <ellipse cx="600" cy="430" rx="250" ry="180" fill="#FFC978" opacity="0.4" filter="url(#ha1-soft)" className="p-pulse" />

      {/* HALO Studio speaker */}
      <g className="p-float-slow">
        {/* Body */}
        <path d="M478 332 L478 560 C478 590 532 612 600 612 C668 612 722 590 722 560 L722 332 Z" fill="url(#ha1-body)" />
        {/* Fabric texture dots */}
        <g fill="#3A1D15" opacity="0.17">
          {Array.from({ length: 9 }).map((_, r) =>
            Array.from({ length: 8 }).map((__, c) => (
              <circle key={`${r}-${c}`} cx={492 + c * 31 + (r % 2) * 15} cy={360 + r * 28} r="2.2" />
            )),
          )}
        </g>
        {/* Base */}
        <ellipse cx="600" cy="588" rx="132" ry="30" fill="#5E3122" opacity="0.45" />
        {/* Top surface */}
        <ellipse cx="600" cy="332" rx="122" ry="42" fill="url(#ha1-top)" />
        <ellipse cx="600" cy="328" rx="122" ry="42" fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" />
        {/* Light ring */}
        <ellipse cx="600" cy="326" rx="94" ry="31" fill="none" stroke="url(#ha1-glow)" strokeWidth="14" filter="url(#ha1-glowf)" className="p-pulse" />
        <ellipse cx="600" cy="326" rx="94" ry="31" fill="none" stroke="url(#ha1-glow)" strokeWidth="11" className="p-pulse" />
        <ellipse cx="600" cy="326" rx="70" ry="21" fill="#8E5238" opacity="0.45" />
        <ellipse cx="600" cy="320" rx="30" ry="9" fill="#FFF4E6" opacity="0.6" />
        {/* Brand on body */}
        <text x="600" y="512" textAnchor="middle" fontFamily={BLACK} fontSize="26" letterSpacing="8" fill="#FFF4E6" opacity="0.92">
          HALO
        </text>
        <text x="600" y="536" textAnchor="middle" fontFamily={MONO} fontSize="8.5" letterSpacing="3" fill="#FFF4E6" opacity="0.65">
          STUDIO · 360° SOUND
        </text>
        {/* Highlight streak */}
        <path d="M506 372 C498 440 500 512 520 566" fill="none" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Type */}
      <g transform="translate(70 92)">
        <text fontFamily={BLACK} fontSize="70" letterSpacing="3" fill="#3A1D15">
          HALO
        </text>
        <text y="44" fontFamily={SERIF} fontStyle="italic" fontSize="42" fill="#8E5238">
          Home, Reimagined
        </text>
      </g>

      <g transform="translate(906 86)">
        <rect width="224" height="54" rx="27" fill="#3A1D15" opacity="0.82" />
        <circle cx="30" cy="27" r="7" fill="#FFC978" className="p-pulse" />
        <text x="52" y="32" fontFamily={MONO} fontSize="11" letterSpacing="2.2" fill="#FFF4E6">
          DESIGN OBJECT FIRST
        </text>
      </g>
    </svg>
  );
}

function HaloRing() {
  return (
    <svg {...svgProps}>
      <defs>
        <radialGradient id="ha2-bg" cx="0.5" cy="0.5" r="0.8">
          <stop offset="0" stopColor="#FFD9A0" />
          <stop offset="0.38" stopColor="#D98B62" />
          <stop offset="0.74" stopColor="#6B3826" />
          <stop offset="1" stopColor="#1D0D09" />
        </radialGradient>
        <radialGradient id="ha2-ring" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.35" stopColor="#FFE3A8" />
          <stop offset="0.72" stopColor="#FF9B5B" />
          <stop offset="1" stopColor="#FF6A3D" stopOpacity="0.2" />
        </radialGradient>
        <linearGradient id="ha2-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF5E8" />
          <stop offset="0.3" stopColor="#E7BF9F" />
          <stop offset="0.6" stopColor="#9E6144" />
          <stop offset="0.82" stopColor="#F2D0B3" />
          <stop offset="1" stopColor="#7A422D" />
        </linearGradient>
        <radialGradient id="ha2-well" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#2A130D" />
          <stop offset="0.7" stopColor="#4E291C" />
          <stop offset="1" stopColor="#7C412C" />
        </radialGradient>
        <filter id="ha2-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
        <filter id="ha2-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#ha2-bg)" />

      {/* Ambient glow */}
      <circle cx="600" cy="380" r="330" fill="#FFC978" opacity="0.32" filter="url(#ha2-blur)" className="p-pulse" />
      <circle cx="600" cy="380" r="300" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="3 14" className="p-spin-slow" />

      {/* Speaker body (top-down view) */}
      <g className="p-float-slow">
        <circle cx="600" cy="392" r="292" fill="#3A1D15" opacity="0.5" filter="url(#ha2-soft)" transform="translate(0 22)" />
        <circle cx="600" cy="380" r="292" fill="url(#ha2-metal)" />
        <circle cx="600" cy="380" r="270" fill="url(#ha2-well)" />
        {/* Fabric texture in the well */}
        <g fill="#F4D2B8" opacity="0.14">
          {Array.from({ length: 12 }).map((_, r) =>
            Array.from({ length: 12 }).map((__, c) => {
              const x = 366 + c * 42 + (r % 2) * 21;
              const y = 200 + r * 34;
              const dx = x - 600;
              const dy = y - 380;
              if (dx * dx + dy * dy > 255 * 255) return null;
              return <circle key={`${r}-${c}`} cx={x} cy={y} r="2.6" />;
            }),
          )}
        </g>
        {/* Light ring */}
        <circle cx="600" cy="380" r="205" fill="none" stroke="#FFB36B" strokeWidth="52" opacity="0.45" filter="url(#ha2-blur)" className="p-pulse" />
        <circle cx="600" cy="380" r="205" fill="none" stroke="url(#ha2-ring)" strokeWidth="34" className="p-pulse" />
        <circle cx="600" cy="380" r="205" fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="3" />
        <circle cx="600" cy="380" r="187" fill="none" stroke="#FFE3A8" strokeOpacity="0.6" strokeWidth="2" />
        <circle cx="600" cy="380" r="223" fill="none" stroke="#FFE3A8" strokeOpacity="0.35" strokeWidth="2" />
        {/* Center cap */}
        <circle cx="600" cy="380" r="86" fill="#2A130D" opacity="0.72" />
        <circle cx="600" cy="380" r="86" fill="none" stroke="#FFE3A8" strokeOpacity="0.4" strokeWidth="2" />
        <text x="600" y="376" textAnchor="middle" fontFamily={BLACK} fontSize="30" letterSpacing="7" fill="#FFF4E6">
          HALO
        </text>
        <text x="600" y="398" textAnchor="middle" fontFamily={MONO} fontSize="9" letterSpacing="3" fill="#FFD9A0" opacity="0.8">
          360° SOUND
        </text>
        {/* Top highlight */}
        <path d="M420 254 A270 270 0 0 1 700 124" fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="10" strokeLinecap="round" filter="url(#ha2-soft)" />
      </g>

      {/* Labels */}
      <g transform="translate(70 84)">
        <text fontFamily={BLACK} fontSize="76" letterSpacing="3" fill="#FFF4E6">
          THE LIGHT
        </text>
        <text y="68" fontFamily={SERIF} fontStyle="italic" fontSize="58" fill="#FFE3A8">
          that sells the feeling.
        </text>
      </g>

      <g transform="translate(884 630)">
        <rect width="250" height="64" rx="32" fill="#1D0D09" opacity="0.72" stroke="#FFE3A8" strokeOpacity="0.3" />
        <circle cx="34" cy="32" r="9" fill="none" stroke="#FFC978" strokeWidth="4" className="p-pulse" />
        <text x="58" y="37" fontFamily={MONO} fontSize="11" letterSpacing="2.2" fill="#FFF4E6">
          ONE WARM GLOW / 360°
        </text>
      </g>

      <g fill="#FFFFFF">
        <circle cx="120" cy="600" r="4" opacity="0.6" className="p-twinkle" />
        <circle cx="180" cy="660" r="2.5" opacity="0.5" className="p-twinkle p-delay-1" />
        <circle cx="1070" cy="180" r="3.5" opacity="0.6" className="p-twinkle p-delay-2" />
        <circle cx="1010" cy="110" r="2" opacity="0.5" />
      </g>
    </svg>
  );
}

function HaloHome() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ha3-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF0E2" />
          <stop offset="0.62" stopColor="#EBCFB2" />
          <stop offset="1" stopColor="#C98F6E" />
        </linearGradient>
        <linearGradient id="ha3-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F5DFC7" />
          <stop offset="1" stopColor="#D6A583" />
        </linearGradient>
        <linearGradient id="ha3-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B6D9EE" />
          <stop offset="0.55" stopColor="#FFD8A8" />
          <stop offset="1" stopColor="#FF9B6B" />
        </linearGradient>
        <linearGradient id="ha3-sofa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D98F6C" />
          <stop offset="1" stopColor="#A95F43" />
        </linearGradient>
        <linearGradient id="ha3-speaker" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6B3826" />
          <stop offset="0.4" stopColor="#E7BF9F" />
          <stop offset="0.72" stopColor="#C68A68" />
          <stop offset="1" stopColor="#5E3020" />
        </linearGradient>
        <radialGradient id="ha3-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF6DA" />
          <stop offset="0.4" stopColor="#FFD28A" stopOpacity="0.65" />
          <stop offset="1" stopColor="#FFD28A" stopOpacity="0" />
        </radialGradient>
        <filter id="ha3-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#ha3-bg)" />
      <rect x="0" y="0" width="1200" height="560" fill="url(#ha3-wall)" opacity="0.8" />

      {/* Window with evening sun */}
      <g>
        <rect x="72" y="96" width="290" height="360" rx="145" fill="url(#ha3-window)" />
        <rect x="72" y="96" width="290" height="360" rx="145" fill="none" stroke="#FFF4E6" strokeWidth="10" />
        <line x1="217" y1="100" x2="217" y2="452" stroke="#FFF4E6" strokeWidth="5" />
        <line x1="76" y1="286" x2="358" y2="286" stroke="#FFF4E6" strokeWidth="5" />
        <circle cx="160" cy="356" r="42" fill="#FFF1C9" opacity="0.85" />
        <ellipse cx="217" cy="500" rx="210" ry="60" fill="#FFD28A" opacity="0.35" filter="url(#ha3-soft)" />
      </g>

      {/* Wall art */}
      <g>
        <rect x="758" y="132" width="152" height="196" rx="8" fill="#FBF0E2" stroke="#8E5238" strokeOpacity="0.35" strokeWidth="6" />
        <circle cx="834" cy="212" r="42" fill="#D98F6C" />
        <path d="M782 306 C806 250 862 250 886 306 Z" fill="#77754A" />
        <path d="M834 170 A42 42 0 0 1 876 212" fill="none" stroke="#FFE3A8" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* Arc floor lamp */}
      <g>
        <ellipse cx="1030" cy="560" rx="70" ry="14" fill="#3A1D15" opacity="0.3" filter="url(#ha3-soft)" />
        <rect x="1012" y="250" width="10" height="300" rx="5" fill="#3A1D15" />
        <path d="M1017 258 C1017 168 938 148 878 176" fill="none" stroke="#3A1D15" strokeWidth="9" strokeLinecap="round" />
        <path d="M846 176 L910 176 L890 226 L866 226 Z" fill="#3A1D15" />
        <ellipse cx="878" cy="258" rx="150" ry="130" fill="url(#ha3-lamp)" opacity="0.9" />
        <ellipse cx="878" cy="228" rx="26" ry="8" fill="#FFF6DA" />
      </g>

      {/* Rug + floor */}
      <rect x="0" y="560" width="1200" height="190" fill="#9E6247" />
      <rect x="0" y="560" width="1200" height="14" fill="#F5DFC7" opacity="0.6" />
      <ellipse cx="560" cy="660" rx="430" ry="70" fill="#C68A68" opacity="0.75" />
      <ellipse cx="560" cy="660" rx="340" ry="50" fill="none" stroke="#F5DFC7" strokeOpacity="0.5" strokeWidth="3" strokeDasharray="14 12" />

      {/* Sofa */}
      <g>
        <rect x="508" y="470" width="560" height="168" rx="34" fill="url(#ha3-sofa)" />
        <rect x="486" y="514" width="66" height="132" rx="28" fill="#B96D50" />
        <rect x="1026" y="514" width="66" height="132" rx="28" fill="#B96D50" />
        <rect x="556" y="420" width="222" height="118" rx="30" fill="#E3A582" />
        <rect x="800" y="420" width="222" height="118" rx="30" fill="#E3A582" />
        <path d="M600 444 C650 430 700 432 738 456 L730 510 L604 510 Z" fill="#F5DFC7" opacity="0.42" />
        <path d="M842 444 C892 430 942 432 980 456 L972 510 L846 510 Z" fill="#F5DFC7" opacity="0.36" />
        <rect x="744" y="500" width="96" height="72" rx="18" fill="#D7FF3F" opacity="0.9" transform="rotate(-8 792 536)" />
        <rect x="676" y="526" width="92" height="58" rx="16" fill="#7C4DFF" opacity="0.88" transform="rotate(5 722 555)" />
        <rect x="540" y="628" width="22" height="44" rx="6" fill="#3A1D15" />
        <rect x="1016" y="628" width="22" height="44" rx="6" fill="#3A1D15" />
      </g>

      {/* Side table + HALO */}
      <g>
        <ellipse cx="410" cy="668" rx="154" ry="24" fill="#3A1D15" opacity="0.35" filter="url(#ha3-soft)" />
        <rect x="280" y="566" width="260" height="20" rx="10" fill="#5E3020" />
        <rect x="300" y="586" width="14" height="84" rx="6" fill="#3A1D15" />
        <rect x="506" y="586" width="14" height="84" rx="6" fill="#3A1D15" />
        <rect x="410" y="504" width="170" height="62" rx="12" fill="#F5DFC7" opacity="0.0" />
        {/* HALO speaker */}
        <g className="p-float-slow">
          <ellipse cx="410" cy="566" rx="74" ry="12" fill="#3A1D15" opacity="0.45" />
          <path d="M340 462 L340 548 C340 562 372 570 410 570 C448 570 480 562 480 548 L480 462 Z" fill="url(#ha3-speaker)" />
          <ellipse cx="410" cy="462" rx="70" ry="22" fill="#F1D0B3" />
          <ellipse cx="410" cy="459" rx="54" ry="16" fill="none" stroke="#FFC978" strokeWidth="9" filter="url(#ha3-soft)" className="p-pulse" />
          <ellipse cx="410" cy="459" rx="54" ry="16" fill="none" stroke="#FFE3A8" strokeWidth="6" className="p-pulse" />
          <ellipse cx="410" cy="459" rx="36" ry="10" fill="#8E5238" opacity="0.5" />
          <text x="410" y="524" textAnchor="middle" fontFamily={BLACK} fontSize="15" letterSpacing="4" fill="#FFF4E6" opacity="0.9">
            HALO
          </text>
        </g>
        {/* Books */}
        <rect x="274" y="552" width="56" height="14" rx="3" fill="#D7FF3F" transform="rotate(-6 302 559)" />
        <rect x="280" y="542" width="48" height="12" rx="3" fill="#7C4DFF" transform="rotate(4 304 548)" />
      </g>

      {/* Copy */}
      <g transform="translate(442 100)">
        <text fontFamily={BLACK} fontSize="86" letterSpacing="3" fill="#3A1D15">
          HOME,
        </text>
        <text y="78" fontFamily={SERIF} fontStyle="italic" fontSize="82" fill="#8E5238">
          reimagined.
        </text>
        <text y="122" fontFamily={MONO} fontSize="12" letterSpacing="3" fill="#5E3020">
          A FEELING YOU CAN SEE IN THREE SECONDS
        </text>
      </g>

      {/* Floating dust motes */}
      <g fill="#FFF6DA">
        <circle cx="310" cy="230" r="4" opacity="0.7" className="p-rise" />
        <circle cx="690" cy="300" r="3" opacity="0.55" className="p-rise p-delay-1" />
        <circle cx="962" cy="340" r="3.5" opacity="0.6" className="p-rise p-delay-2" />
        <circle cx="560" cy="190" r="2.4" opacity="0.5" />
      </g>
    </svg>
  );
}

function HaloFamily() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ha4-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7EADA" />
          <stop offset="0.6" stopColor="#E2BE9E" />
          <stop offset="1" stopColor="#A66A4C" />
        </linearGradient>
        <linearGradient id="ha4-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7A422D" />
          <stop offset="0.22" stopColor="#DCA583" />
          <stop offset="0.52" stopColor="#F7DCC4" />
          <stop offset="0.8" stopColor="#BC7C5B" />
          <stop offset="1" stopColor="#6B3826" />
        </linearGradient>
        <linearGradient id="ha4-body-dark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1B1210" />
          <stop offset="0.28" stopColor="#4A332C" />
          <stop offset="0.55" stopColor="#7C5A4C" />
          <stop offset="0.82" stopColor="#3A2620" />
          <stop offset="1" stopColor="#140D0B" />
        </linearGradient>
        <linearGradient id="ha4-plinth" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C68A68" />
          <stop offset="0.5" stopColor="#F5DFC7" />
          <stop offset="1" stopColor="#A66A4C" />
        </linearGradient>
        <linearGradient id="ha4-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF7D6" />
          <stop offset="0.5" stopColor="#FFC978" />
          <stop offset="1" stopColor="#FF8A5B" />
        </linearGradient>
        <filter id="ha4-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <filter id="ha4-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <rect width="1200" height="750" fill="url(#ha4-bg)" />

      {/* Large HALO watermark */}
      <text x="600" y="330" textAnchor="middle" fontFamily={BLACK} fontSize="310" letterSpacing="24" fill="#FFFFFF" opacity="0.26">
        HALO
      </text>

      {/* Arch niche */}
      <path d="M240 640 L240 270 A360 360 0 0 1 960 270 L960 640 Z" fill="#FFF4E6" opacity="0.3" />
      <path d="M240 640 L240 270 A360 360 0 0 1 960 270 L960 640" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="3" />

      {/* Floor */}
      <rect x="0" y="596" width="1200" height="154" fill="#9A5F45" />
      <rect x="0" y="596" width="1200" height="10" fill="#F5DFC7" opacity="0.55" />
      <ellipse cx="600" cy="690" rx="430" ry="36" fill="#3A1D15" opacity="0.35" filter="url(#ha4-soft)" />

      {/* Plinths */}
      <g>
        <rect x="250" y="560" width="180" height="90" rx="6" fill="url(#ha4-plinth)" />
        <rect x="224" y="640" width="232" height="24" rx="6" fill="#7A422D" />
        <rect x="452" y="520" width="296" height="136" rx="8" fill="url(#ha4-plinth)" />
        <rect x="426" y="646" width="348" height="26" rx="6" fill="#7A422D" />
        <rect x="770" y="526" width="190" height="124" rx="8" fill="url(#ha4-plinth)" />
        <rect x="744" y="640" width="242" height="26" rx="6" fill="#7A422D" />
      </g>

      {/* HALO Mini */}
      <g className="p-float-slow">
        <ellipse cx="340" cy="560" rx="64" ry="12" fill="#3A1D15" opacity="0.4" />
        <path d="M282 486 L282 544 C282 556 308 562 340 562 C372 562 398 556 398 544 L398 486 Z" fill="url(#ha4-body)" />
        <ellipse cx="340" cy="486" rx="58" ry="19" fill="#F7DCC4" />
        <ellipse cx="340" cy="483" rx="42" ry="13" fill="none" stroke="url(#ha4-ring)" strokeWidth="9" filter="url(#ha4-glow)" className="p-pulse" />
        <ellipse cx="340" cy="483" rx="42" ry="13" fill="none" stroke="url(#ha4-ring)" strokeWidth="6" className="p-pulse" />
        <ellipse cx="340" cy="483" rx="27" ry="8" fill="#8E5238" opacity="0.45" />
        <text x="340" y="532" textAnchor="middle" fontFamily={BLACK} fontSize="13" letterSpacing="3.4" fill="#FFF4E6">
          HALO
        </text>
      </g>

      {/* HALO Studio */}
      <g className="p-float">
        <ellipse cx="600" cy="520" rx="96" ry="16" fill="#3A1D15" opacity="0.4" />
        <path d="M520 404 L520 506 C520 526 556 540 600 540 C644 540 680 526 680 506 L680 404 Z" fill="url(#ha4-body)" />
        <ellipse cx="600" cy="404" rx="80" ry="25" fill="#F7DCC4" />
        <ellipse cx="600" cy="400" rx="58" ry="18" fill="none" stroke="url(#ha4-ring)" strokeWidth="12" filter="url(#ha4-glow)" className="p-pulse" />
        <ellipse cx="600" cy="400" rx="58" ry="18" fill="none" stroke="url(#ha4-ring)" strokeWidth="8" className="p-pulse" />
        <ellipse cx="600" cy="400" rx="38" ry="11" fill="#8E5238" opacity="0.45" />
        <text x="600" y="474" textAnchor="middle" fontFamily={BLACK} fontSize="18" letterSpacing="5" fill="#FFF4E6">
          HALO
        </text>
      </g>

      {/* HALO Max (obsidian edition) */}
      <g className="p-float-slow">
        <ellipse cx="865" cy="526" rx="106" ry="18" fill="#3A1D15" opacity="0.45" />
        <path d="M778 386 L778 512 C778 532 816 546 865 546 C914 546 952 532 952 512 L952 386 Z" fill="url(#ha4-body-dark)" />
        <ellipse cx="865" cy="386" rx="87" ry="28" fill="#3A2620" />
        <ellipse cx="865" cy="386" rx="87" ry="28" fill="none" stroke="#8A6A5A" strokeOpacity="0.6" strokeWidth="2" />
        <ellipse cx="865" cy="382" rx="64" ry="20" fill="none" stroke="url(#ha4-ring)" strokeWidth="13" filter="url(#ha4-glow)" className="p-pulse" />
        <ellipse cx="865" cy="382" rx="64" ry="20" fill="none" stroke="url(#ha4-ring)" strokeWidth="9" className="p-pulse" />
        <ellipse cx="865" cy="382" rx="42" ry="12" fill="#1B1210" opacity="0.6" />
        <text x="865" y="466" textAnchor="middle" fontFamily={BLACK} fontSize="20" letterSpacing="5.4" fill="#FFE3A8">
          HALO
        </text>
        <text x="865" y="488" textAnchor="middle" fontFamily={MONO} fontSize="8" letterSpacing="2.4" fill="#FFE3A8" opacity="0.7">
          MAX · OBSIDIAN
        </text>
      </g>

      {/* Labels */}
      <g fontFamily={MONO} fontSize="11" letterSpacing="2.4" fill="#3A1D15" textAnchor="middle">
        <text x="340" y="704">HALO MINI</text>
        <text x="600" y="704">HALO STUDIO</text>
        <text x="865" y="704">HALO MAX</text>
      </g>
      <g fontFamily={MONO} fontSize="9" letterSpacing="2" fill="#FFF4E6" opacity="0.85" textAnchor="middle">
        <text x="340" y="720">$129</text>
        <text x="600" y="720">$249</text>
        <text x="865" y="720">$399</text>
      </g>

      {/* Heading */}
      <g transform="translate(70 88)">
        <text fontFamily={BLACK} fontSize="74" letterSpacing="3" fill="#3A1D15">
          EVERY ROOM,
        </text>
        <text y="66" fontFamily={SERIF} fontStyle="italic" fontSize="66" fill="#8E5238">
          one halo.
        </text>
      </g>

      <g transform="translate(922 84)">
        <rect width="208" height="52" rx="26" fill="#3A1D15" opacity="0.82" />
        <circle cx="28" cy="26" r="7" fill="#FFC978" className="p-pulse" />
        <text x="48" y="31" fontFamily={MONO} fontSize="10.5" letterSpacing="2.2" fill="#FFF4E6">
          THE HALO FAMILY
        </text>
      </g>
    </svg>
  );
}

export const productSlides: Record<ArtVariant, ProductSlide[]> = {
  aurelia: [
    { label: 'The hero serum', caption: 'AURELIA Peptide Glow Serum 30ml — chrome dropper, glass vessel, one very serious promise.', render: () => <AureliaHero /> },
    { label: 'Texture of glow', caption: 'Micro-texture: the lightweight serum that became the hero of 40+ assets a month.', render: () => <AureliaTexture /> },
    { label: 'In the wild', caption: 'From shelf to ritual — the Glow Edit staged for social, retail and unboxing.', render: () => <AureliaRitual /> },
    { label: 'The collection', caption: 'The full edit — cleanser, serum, moisturiser and carton, built as one range.', render: () => <AureliaCollection /> },
  ],
  ritual: [
    { label: 'Flavour drop lineup', caption: 'Three drops, three worlds: LIME RIOT, PEACH WAVE and BERRY DROP — each with its own colour, soundtrack and crew.', render: () => <RitualLineup /> },
    { label: 'Crack open', caption: 'Macro detail: the tab pull, the fizz, the first three seconds that stop the scroll.', render: () => <RitualMacro /> },
    { label: 'Real ingredients', caption: 'Real fruit, loud flavour — the ingredient story turned into a repeatable content format.', render: () => <RitualIngredients /> },
    { label: 'Drop day', caption: 'Sell-out day: 48 hours, three drops, one very loud crowd.', render: () => <RitualDropDay /> },
  ],
  tilt: [
    { label: 'The night shoe', caption: 'The Run the Night colourway — reflective upper, sunset sole, built for the streets after dark.', render: () => <TiltShoe /> },
    { label: 'Reflective by design', caption: 'Fabric that catches headlights — product detail shot for paid social and retail.', render: () => <TiltFabric /> },
    { label: 'The city at 9pm', caption: 'Hero film frames: the city belongs to whoever is still moving.', render: () => <TiltCity /> },
    { label: '10 cities, one crew', caption: 'A 10-city night run series with local crews, film crews and creators in every city.', render: () => <TiltCities /> },
  ],
  halo: [
    { label: 'The speaker', caption: 'HALO Studio in sandstone — industrial design first, smart speaker second.', render: () => <HaloSpeaker /> },
    { label: 'The light ring', caption: '360° sound, one warm glow — the detail that sells the feeling.', render: () => <HaloRing /> },
    { label: 'Home, reimagined', caption: 'Lifestyle stills that show the feeling of a HALO home in the first three seconds.', render: () => <HaloHome /> },
    { label: 'Every room, one halo', caption: 'The family — HALO Mini, HALO Studio and HALO Max.', render: () => <HaloFamily /> },
  ],
};
