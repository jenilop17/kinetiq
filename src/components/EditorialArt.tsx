import { useId } from 'react';
import type { PostArt } from '../data/insights';

const MONO = "'JetBrains Mono Variable', 'Courier New', monospace";
const SERIF = "'Instrument Serif', Georgia, serif";
const BLACK = 'Anton, Impact, sans-serif';

/** Code-drawn editorial covers for each article. Vector only, subtle CSS motion. */
export function EditorialArt({ variant }: { variant: PostArt }) {
  const raw = useId();
  const p = raw.replace(/[^a-zA-Z0-9]/g, '');
  if (variant === 'testing') return <TestingArt p={p} />;
  if (variant === 'attention') return <AttentionArt p={p} />;
  if (variant === 'landing') return <LandingArt p={p} />;
  if (variant === 'brand') return <BrandArt p={p} />;
  return <CreatorsArt p={p} />;
}

type ArtProps = { p: string };

const wrap = {
  className: 'poster-svg',
  viewBox: '0 0 800 500',
  preserveAspectRatio: 'xMidYMid slice',
  role: 'img',
} as const;

function TestingArt({ p }: ArtProps) {
  return (
    <svg {...wrap} aria-label="A/B creative testing grid with a winning concept highlighted">
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0C0B16" />
          <stop offset="1" stopColor="#1D1338" />
        </linearGradient>
        <linearGradient id={`${p}-win`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D7FF3F" />
          <stop offset="1" stopColor="#9BE81F" />
        </linearGradient>
        <linearGradient id={`${p}-card1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7C4DFF" />
          <stop offset="1" stopColor="#3A1D8C" />
        </linearGradient>
        <linearGradient id={`${p}-card2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF4FA8" />
          <stop offset="1" stopColor="#8C1D5E" />
        </linearGradient>
        <linearGradient id={`${p}-card3`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF8A3D" />
          <stop offset="1" stopColor="#8C3D10" />
        </linearGradient>
        <filter id={`${p}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>
      <rect width="800" height="500" fill={`url(#${p}-bg)`} />
      <circle cx="690" cy="60" r="180" fill="#7C4DFF" opacity="0.35" filter={`url(#${p}-soft)`} />
      <circle cx="90" cy="470" r="170" fill="#D7FF3F" opacity="0.16" filter={`url(#${p}-soft)`} />
      <g opacity="0.12" stroke="#FFFFFF">
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1={i * 80} y1="0" x2={i * 80} y2="500" />
        ))}
      </g>

      <text x="46" y="64" fontFamily={MONO} fontSize="11" letterSpacing="3" fill="#D7FF3F">
        WEEKLY CREATIVE TEST / 07
      </text>
      <text x="46" y="126" fontFamily={BLACK} fontSize="66" letterSpacing="2" fill="#FFFFFF">
        TEST. LEARN.
      </text>
      <text x="46" y="188" fontFamily={BLACK} fontSize="66" letterSpacing="2" fill="none" stroke="#D7FF3F" strokeWidth="2">
        SCALE.
      </text>

      {/* Cards */}
      <g transform="translate(420 86)">
        <g className="art-float-a">
          <rect x="0" y="24" width="138" height="186" rx="16" fill={`url(#${p}-card1)`} transform="rotate(-6 69 117)" />
          <rect x="18" y="46" width="102" height="58" rx="10" fill="#FFFFFF" opacity="0.18" transform="rotate(-6 69 117)" />
          <circle cx="42" cy="146" r="22" fill="#FFFFFF" opacity="0.22" transform="rotate(-6 69 117)" />
          <rect x="74" y="136" width="48" height="10" rx="5" fill="#FFFFFF" opacity="0.55" transform="rotate(-6 69 117)" />
          <rect x="74" y="154" width="34" height="8" rx="4" fill="#FFFFFF" opacity="0.3" transform="rotate(-6 69 117)" />
        </g>
        <g className="art-float-b">
          <rect x="170" y="20" width="138" height="186" rx="16" fill={`url(#${p}-card2)`} />
          <rect x="188" y="40" width="102" height="58" rx="10" fill="#FFFFFF" opacity="0.18" />
          <circle cx="212" cy="144" r="22" fill="#FFFFFF" opacity="0.22" />
          <rect x="244" y="132" width="48" height="10" rx="5" fill="#FFFFFF" opacity="0.55" />
          <rect x="244" y="150" width="34" height="8" rx="4" fill="#FFFFFF" opacity="0.3" />
        </g>
      </g>

      {/* Winner card */}
      <g transform="translate(462 270)" className="art-float-c">
        <rect x="0" y="0" width="264" height="164" rx="20" fill={`url(#${p}-win)`} stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" />
        <rect x="20" y="20" width="132" height="76" rx="12" fill="#0B0B0C" opacity="0.9" />
        <path d="M76 42 L102 58 L76 74 Z" fill="#D7FF3F" />
        <text x="166" y="48" fontFamily={MONO} fontSize="10" letterSpacing="2" fill="#0B0B0C">
          WINNER
        </text>
        <text x="166" y="88" fontFamily={BLACK} fontSize="42" letterSpacing="1" fill="#0B0B0C">
          4.8×
        </text>
        <text x="20" y="126" fontFamily={MONO} fontSize="10" letterSpacing="1.8" fill="#0B0B0C" opacity="0.8">
          HOOK RATE 41% · CPA −32%
        </text>
        <rect x="20" y="138" width="224" height="6" rx="3" fill="#0B0B0C" opacity="0.18" />
        <rect x="20" y="138" width="176" height="6" rx="3" fill="#0B0B0C" />
        <path d="M246 22 c2.4 14 8 19.6 22 22 -14 2.4 -19.6 8 -22 22 -2.4 -14 -8 -19.6 -22 -22 14 -2.4 19.6 -8 22 -22Z" fill="#0B0B0C" />
      </g>

      {/* Small line chart */}
      <g transform="translate(54 250)">
        <rect width="330" height="200" rx="18" fill="#FFFFFF" opacity="0.05" stroke="#FFFFFF" strokeOpacity="0.1" />
        <text x="22" y="34" fontFamily={MONO} fontSize="9.5" letterSpacing="2" fill="#FFFFFF" opacity="0.6">
          CONCEPTS TESTED / WEEK
        </text>
        <g>
          {[
            [22, 6, 0.4],
            [58, 9, 0.55],
            [94, 5, 0.32],
            [130, 12, 0.7],
            [166, 8, 0.46],
            [202, 14, 0.82],
            [238, 11, 0.64],
            [274, 16, 0.95],
          ].map(([x, h, o], i) => (
            <rect key={i} x={x} y={166 - h * 7} width="20" height={h * 7} rx="5" fill={i === 7 ? '#D7FF3F' : '#FFFFFF'} opacity={i === 7 ? 1 : o} />
          ))}
        </g>
        <path d="M32 138 L68 128 L104 142 L140 112 L176 122 L212 92 L248 98 L288 60" fill="none" stroke="#FF4FA8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="288" cy="60" r="7" fill="#FF4FA8" className="art-pulse" />
        <line x1="20" y1="170" x2="310" y2="170" stroke="#FFFFFF" strokeOpacity="0.2" />
      </g>
    </svg>
  );
}

function AttentionArt({ p }: ArtProps) {
  return (
    <svg {...wrap} aria-label="An eye-like set of concentric rings with a rising arrow from attention to revenue">
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1B0620" />
          <stop offset="0.55" stopColor="#3D0B46" />
          <stop offset="1" stopColor="#0A0414" />
        </linearGradient>
        <linearGradient id={`${p}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFD1F0" />
          <stop offset="0.45" stopColor="#FF4FA8" />
          <stop offset="1" stopColor="#7C4DFF" />
        </linearGradient>
        <linearGradient id={`${p}-lime`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D7FF3F" />
          <stop offset="1" stopColor="#7CFFEC" />
        </linearGradient>
        <filter id={`${p}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <rect width="800" height="500" fill={`url(#${p}-bg)`} />
      <circle cx="560" cy="250" r="230" fill="#FF4FA8" opacity="0.24" filter={`url(#${p}-soft)`} />
      <text x="34" y="466" fontFamily={BLACK} fontSize="190" letterSpacing="4" fill="#FFFFFF" opacity="0.05">
        ATTENTION
      </text>

      {/* Rings */}
      <g transform="translate(548 250)">
        <circle r="212" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="3 12" className="art-spin-slow" />
        <circle r="172" fill="none" stroke={`url(#${p}-ring)`} strokeWidth="2.5" opacity="0.85" />
        <circle r="130" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" />
        <circle r="92" fill={`url(#${p}-ring)`} opacity="0.22" />
        <circle r="92" fill="none" stroke={`url(#${p}-ring)`} strokeWidth="22" />
        <circle r="54" fill="#0B0414" />
        <circle r="54" fill="none" stroke="#FFD1F0" strokeWidth="2" />
        <circle r="22" fill={`url(#${p}-lime)`} className="art-pulse" />
        <circle cx="-42" cy="-48" r="8" fill="#FFFFFF" opacity="0.85" />
        {/* Arc marks */}
        <g stroke="#D7FF3F" strokeWidth="4" strokeLinecap="round">
          <path d="M-172 0 A172 172 0 0 1 -62 -160" fill="none" />
          <path d="M150 -84 A172 172 0 0 1 172 0" fill="none" opacity="0.6" />
        </g>
      </g>

      {/* Copy */}
      <g transform="translate(48 60)">
        <text fontFamily={MONO} fontSize="11" letterSpacing="3" fill="#FF8FD0">
          BORROWED → OWNED
        </text>
        <text y="62" fontFamily={BLACK} fontSize="64" letterSpacing="2" fill="#FFFFFF">
          STOP THEM.
        </text>
        <text y="122" fontFamily={BLACK} fontSize="64" letterSpacing="2" fill="#FF4FA8">
          KEEP THEM.
        </text>
        <text y="164" fontFamily={MONO} fontSize="11" letterSpacing="2.4" fill="#FFFFFF" opacity="0.62">
          3s HOOK · 30s STORY · 30d BRAND
        </text>
      </g>

      {/* Rising arrow */}
      <g transform="translate(70 290)">
        <rect width="264" height="142" rx="20" fill="#0A0414" opacity="0.7" stroke="#FFFFFF" strokeOpacity="0.14" />
        <text x="20" y="30" fontFamily={MONO} fontSize="9.5" letterSpacing="2" fill="#FFFFFF" opacity="0.6">
          ATTENTION → DESIRE → REVENUE
        </text>
        <path d="M22 104 C60 100 74 76 108 82 C142 88 158 58 192 52 C210 49 224 40 240 28" fill="none" stroke={`url(#${p}-lime)`} strokeWidth="5" strokeLinecap="round" />
        <path d="M214 26 L242 26 L236 54" fill="none" stroke="#D7FF3F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="22" cy="104" r="6" fill="#FF4FA8" />
        <circle cx="108" cy="82" r="6" fill="#FF4FA8" />
        <circle cx="192" cy="52" r="6" fill="#FF4FA8" />
      </g>
    </svg>
  );
}

function LandingArt({ p }: ArtProps) {
  return (
    <svg {...wrap} aria-label="A landing page wireframe with a rising conversion curve">
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#07130F" />
          <stop offset="0.6" stopColor="#0F2A1E" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id={`${p}-lime`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E7FF7A" />
          <stop offset="1" stopColor="#B7F000" />
        </linearGradient>
        <linearGradient id={`${p}-screen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#121A16" />
          <stop offset="1" stopColor="#0B0F0D" />
        </linearGradient>
        <linearGradient id={`${p}-hero`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7C4DFF" />
          <stop offset="1" stopColor="#FF4FA8" />
        </linearGradient>
        <filter id={`${p}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>
      <rect width="800" height="500" fill={`url(#${p}-bg)`} />
      <circle cx="140" cy="110" r="190" fill="#D7FF3F" opacity="0.16" filter={`url(#${p}-soft)`} />
      <circle cx="690" cy="430" r="190" fill="#7C4DFF" opacity="0.28" filter={`url(#${p}-soft)`} />

      <text x="42" y="58" fontFamily={MONO} fontSize="11" letterSpacing="3" fill="#D7FF3F">
        LANDING PAGE TEARDOWN / 09 BLOCKS
      </text>
      <text x="42" y="128" fontFamily={BLACK} fontSize="72" letterSpacing="2" fill="#FFFFFF">
        THE PAGE
      </text>
      <text x="42" y="196" fontFamily={SERIF} fontStyle="italic" fontSize="76" fill="#D7FF3F">
        that closes.
      </text>

      {/* Browser mockup */}
      <g transform="translate(402 74)" className="art-float-b">
        <rect x="0" y="0" width="352" height="392" rx="22" fill={`url(#${p}-screen)`} stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="2" />
        <rect x="0" y="0" width="352" height="38" rx="22" fill="#FFFFFF" opacity="0.06" />
        <circle cx="24" cy="19" r="5" fill="#FF6A3D" />
        <circle cx="42" cy="19" r="5" fill="#FFD23D" />
        <circle cx="60" cy="19" r="5" fill="#D7FF3F" />
        <rect x="96" y="10" width="196" height="18" rx="9" fill="#FFFFFF" opacity="0.08" />
        <text x="194" y="22" textAnchor="middle" fontFamily={MONO} fontSize="7.5" letterSpacing="1.4" fill="#FFFFFF" opacity="0.55">
          yourbrand.com/offer
        </text>

        {/* Hero */}
        <rect x="20" y="56" width="184" height="16" rx="4" fill="#FFFFFF" opacity="0.88" />
        <rect x="20" y="80" width="142" height="16" rx="4" fill="#FFFFFF" opacity="0.6" />
        <rect x="20" y="108" width="150" height="7" rx="3.5" fill="#FFFFFF" opacity="0.28" />
        <rect x="20" y="122" width="120" height="7" rx="3.5" fill="#FFFFFF" opacity="0.2" />
        <rect x="20" y="144" width="96" height="28" rx="14" fill={`url(#${p}-lime)`} />
        <text x="68" y="162" textAnchor="middle" fontFamily={MONO} fontSize="7.5" letterSpacing="1.4" fill="#07130F">
          ADD TO CART
        </text>
        <rect x="232" y="56" width="100" height="116" rx="14" fill={`url(#${p}-hero)`} />
        <circle cx="282" cy="104" r="30" fill="#FFFFFF" opacity="0.24" />
        <path d="M272 90 L296 104 L272 118 Z" fill="#FFFFFF" />

        {/* Feature tiles */}
        {[
          [20, 196],
          [126, 196],
          [232, 196],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect width="100" height="74" rx="12" fill="#FFFFFF" opacity="0.06" />
            <circle cx="20" cy="20" r="9" fill={i === 1 ? '#D7FF3F' : '#7C4DFF'} />
            <rect x="36" y="16" width="48" height="7" rx="3.5" fill="#FFFFFF" opacity="0.7" />
            <rect x="14" y="42" width="72" height="5" rx="2.5" fill="#FFFFFF" opacity="0.25" />
            <rect x="14" y="54" width="54" height="5" rx="2.5" fill="#FFFFFF" opacity="0.18" />
          </g>
        ))}

        {/* Proof row */}
        <rect x="20" y="288" width="312" height="34" rx="10" fill="#FFFFFF" opacity="0.06" />
        <g fill="#D7FF3F">
          {Array.from({ length: 5 }).map((_, i) => (
            <circle key={i} cx={36 + i * 16} cy="305" r="4" />
          ))}
        </g>
        <rect x="132" y="301" width="124" height="8" rx="4" fill="#FFFFFF" opacity="0.45" />
        <rect x="264" y="301" width="52" height="8" rx="4" fill="#D7FF3F" opacity="0.7" />
        {/* Sticky CTA */}
        <rect x="20" y="338" width="312" height="36" rx="10" fill="#D7FF3F" />
        <text x="176" y="361" textAnchor="middle" fontFamily={MONO} fontSize="9" letterSpacing="2" fill="#07130F">
          STICKY ACTION BAR / MOBILE
        </text>
        {/* Cursor */}
        <g transform="translate(206 168)" className="art-float-a">
          <path d="M0 0 L0 34 L9 26 L16 42 L23 39 L16 23 L28 22 Z" fill="#FFFFFF" stroke="#07130F" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      </g>

      {/* Floating stat */}
      <g transform="translate(46 300)" className="art-float-c">
        <rect width="232" height="112" rx="18" fill="#D7FF3F" />
        <text x="20" y="36" fontFamily={MONO} fontSize="9.5" letterSpacing="1.8" fill="#07130F" opacity="0.78">
          CONVERSION RATE
        </text>
        <text x="20" y="88" fontFamily={BLACK} fontSize="52" letterSpacing="1" fill="#07130F">
          8.2%
        </text>
        <path d="M168 78 L194 58 L214 66 L222 42" fill="none" stroke="#07130F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M204 42 L224 40 L222 60" fill="none" stroke="#07130F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <text x="44" y="452" fontFamily={MONO} fontSize="10" letterSpacing="2.4" fill="#FFFFFF" opacity="0.5">
        LCP 3.2s · ZERO LAYOUT SHIFT · ONE PRIMARY CTA
      </text>
    </svg>
  );
}

function BrandArt({ p }: ArtProps) {
  return (
    <svg {...wrap} aria-label="A bold desire typographic poster with a warm sun and arch">
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A120B" />
          <stop offset="0.55" stopColor="#6B2A1C" />
          <stop offset="1" stopColor="#12060A" />
        </linearGradient>
        <linearGradient id={`${p}-sun`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE3A8" />
          <stop offset="0.48" stopColor="#FF8A5B" />
          <stop offset="1" stopColor="#FF3D9A" />
        </linearGradient>
        <linearGradient id={`${p}-arch`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FF8A5B" />
          <stop offset="0.5" stopColor="#FFE3A8" />
          <stop offset="1" stopColor="#FF4FA8" />
        </linearGradient>
        <linearGradient id={`${p}-lime`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D7FF3F" />
          <stop offset="1" stopColor="#FFF6C8" />
        </linearGradient>
        <filter id={`${p}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
      </defs>
      <rect width="800" height="500" fill={`url(#${p}-bg)`} />
      <circle cx="560" cy="270" r="220" fill="#FF6A3D" opacity="0.4" filter={`url(#${p}-soft)`} />

      {/* Arch + sun */}
      <g transform="translate(430 36)">
        <path d="M20 424 L20 184 A146 146 0 0 1 312 184 L312 424 Z" fill={`url(#${p}-arch)`} />
        <path d="M44 424 L44 190 A122 122 0 0 1 288 190 L288 424 Z" fill="#2A120B" />
        <circle cx="166" cy="214" r="92" fill={`url(#${p}-sun)`} className="art-pulse" />
        <path d="M60 424 L60 300 Q166 250 272 300 L272 424 Z" fill="#FFE3A8" opacity="0.92" />
        <path d="M60 424 L60 342 Q166 296 272 342 L272 424 Z" fill="#FF8A5B" opacity="0.75" />
        <g fill="#2A120B" opacity="0.8">
          <path d="M166 392 C176 348 206 330 248 330 C238 374 208 392 166 392 Z" />
          <path d="M166 392 C156 348 126 330 84 330 C94 374 124 392 166 392 Z" opacity="0.75" />
        </g>
        <text x="166" y="462" textAnchor="middle" fontFamily={MONO} fontSize="10" letterSpacing="4" fill="#FFE3A8">
          A FEELING, NOT A FEATURE
        </text>
      </g>

      {/* Copy */}
      <g transform="translate(44 66)">
        <text fontFamily={MONO} fontSize="11" letterSpacing="3" fill="#FFB38A">
          BRAND BUILDING / PLAYBOOK
        </text>
        <text y="108" fontFamily={BLACK} fontSize="142" letterSpacing="2" fill="#FFFFFF">
          DESIRE
        </text>
        <text y="196" fontFamily={SERIF} fontStyle="italic" fontSize="88" fill="#D7FF3F">
          before demand.
        </text>
        <text y="236" fontFamily={MONO} fontSize="10.5" letterSpacing="2.2" fill="#FFFFFF" opacity="0.6">
          DISTINCTIVENESS · MEANING · RITUAL
        </text>
      </g>

      {/* Sticker */}
      <g transform="translate(50 350) rotate(-5)">
        <rect width="264" height="72" rx="36" fill={`url(#${p}-lime)`} />
        <text x="132" y="34" textAnchor="middle" fontFamily={BLACK} fontSize="24" letterSpacing="1.4" fill="#2A120B">
          DISCOUNTS RENT ATTENTION.
        </text>
        <text x="132" y="56" textAnchor="middle" fontFamily={MONO} fontSize="10" letterSpacing="2.2" fill="#2A120B">
          BRANDS OWN IT.
        </text>
      </g>
    </svg>
  );
}

function CreatorsArt({ p }: ArtProps) {
  return (
    <svg {...wrap} aria-label="Three creator video cards with play buttons and engagement counters">
      <defs>
        <linearGradient id={`${p}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0D0B1E" />
          <stop offset="0.55" stopColor="#241356" />
          <stop offset="1" stopColor="#4A0F4E" />
        </linearGradient>
        <linearGradient id={`${p}-c1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF8A3D" />
          <stop offset="1" stopColor="#FF3D9A" />
        </linearGradient>
        <linearGradient id={`${p}-c2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7C4DFF" />
          <stop offset="1" stopColor="#3A1D8C" />
        </linearGradient>
        <linearGradient id={`${p}-c3`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D7FF3F" />
          <stop offset="1" stopColor="#42B883" />
        </linearGradient>
        <linearGradient id={`${p}-lime`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D7FF3F" />
          <stop offset="1" stopColor="#7CFFEC" />
        </linearGradient>
        <filter id={`${p}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>
      <rect width="800" height="500" fill={`url(#${p}-bg)`} />
      <circle cx="120" cy="420" r="200" fill="#FF4FA8" opacity="0.25" filter={`url(#${p}-soft)`} />
      <circle cx="700" cy="80" r="190" fill="#7C4DFF" opacity="0.45" filter={`url(#${p}-soft)`} />
      <g opacity="0.1" stroke="#FFFFFF">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={i * 110} y1="0" x2={i * 110} y2="500" />
        ))}
      </g>

      <text x="42" y="56" fontFamily={MONO} fontSize="11" letterSpacing="3" fill="#D7FF3F">
        CREATOR-LED GROWTH / THE NEW MEDIA PLAN
      </text>
      <text x="42" y="118" fontFamily={BLACK} fontSize="64" letterSpacing="2" fill="#FFFFFF">
        BORROW TRUST.
      </text>
      <text x="42" y="180" fontFamily={BLACK} fontSize="64" letterSpacing="2" fill="none" stroke="#D7FF3F" strokeWidth="2">
        OWN THE FEED.
      </text>

      {/* Phones */}
      {[
        { x: 400, y: 196, rot: -9, fill: `${p}-c1`, name: '@maya.makes', stat: '2.1M views', cls: 'art-float-a' },
        { x: 548, y: 156, rot: 5, fill: `${p}-c2`, name: '@theo.tests', stat: '840K views', cls: 'art-float-b' },
        { x: 668, y: 218, rot: 12, fill: `${p}-c3`, name: '@run.with.us', stat: '3.4M views', cls: 'art-float-c' },
      ].map((card) => (
        <g key={card.name} transform={`translate(${card.x} ${card.y}) rotate(${card.rot})`} className={card.cls}>
          <rect x="0" y="0" width="150" height="236" rx="22" fill="#0B0B0C" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="2" />
          <rect x="9" y="9" width="132" height="218" rx="15" fill={`url(#${card.fill})`} />
          {/* silhouette */}
          <circle cx="75" cy="106" r="27" fill="#0B0B0C" opacity="0.5" />
          <path d="M32 228 C32 172 118 172 118 228 Z" fill="#0B0B0C" opacity="0.5" />
          {/* play */}
          <circle cx="75" cy="126" r="26" fill="#FFFFFF" opacity="0.92" />
          <path d="M68 114 L88 126 L68 138 Z" fill="#0B0B0C" />
          {/* UI */}
          <rect x="20" y="20" width="52" height="16" rx="8" fill="#0B0B0C" opacity="0.5" />
          <circle cx="29" cy="28" r="3.5" fill="#D7FF3F" />
          <text x="37" y="31" fontFamily={MONO} fontSize="6" letterSpacing="0.8" fill="#FFFFFF">
            LIVE
          </text>
          <text x="18" y="196" fontFamily={MONO} fontSize="8" letterSpacing="0.8" fill="#FFFFFF" opacity="0.92">
            {card.name}
          </text>
          <text x="18" y="212" fontFamily={BLACK} fontSize="14" letterSpacing="0.8" fill="#FFFFFF">
            {card.stat}
          </text>
          <path d="M116 190 c1.4 8 4.6 11.4 12.6 12.6 -8 1.2 -11.2 4.6 -12.6 12.6 -1.4 -8 -4.6 -11.4 -12.6 -12.6 8 -1.2 11.2 -4.6 12.6 -12.6Z" fill="#FFFFFF" opacity="0.85" />
        </g>
      ))}

      {/* Signal bars */}
      <g transform="translate(44 236)">
        <rect width="306" height="186" rx="20" fill="#0B0B0C" opacity="0.62" stroke="#FFFFFF" strokeOpacity="0.14" />
        <text x="22" y="34" fontFamily={MONO} fontSize="9.5" letterSpacing="2" fill="#FFFFFF" opacity="0.6">
          CREATOR MIX / 3 TIERS
        </text>
        {[
          ['SEEDS', '40 / mo', 0.5],
          ['AMPLIFIERS', '12', 0.72],
          ['ANCHORS', '4', 0.9],
        ].map(([label, value, w], i) => (
          <g key={label as string} transform={`translate(22 ${62 + i * 38})`}>
            <text fontFamily={MONO} fontSize="8.5" letterSpacing="1.6" fill="#FFFFFF" opacity="0.72">
              {label as string}
            </text>
            <rect x="0" y="10" width="262" height="8" rx="4" fill="#FFFFFF" opacity="0.1" />
            <rect x="0" y="10" width={262 * (w as number)} height="8" rx="4" fill={i === 2 ? '#D7FF3F' : '#FF4FA8'} />
            <text x="262" y="8" textAnchor="end" fontFamily={MONO} fontSize="8" letterSpacing="1" fill="#FFFFFF" opacity="0.7">
              {value as string}
            </text>
          </g>
        ))}
      </g>

      <g transform="translate(44 444)">
        <rect width="410" height="38" rx="19" fill="#D7FF3F" />
        <text x="205" y="24" textAnchor="middle" fontFamily={MONO} fontSize="9.5" letterSpacing="1.8" fill="#0B0B0C">
          BRIEF THE TERRITORY. NOT THE SCRIPT.
        </text>
      </g>
    </svg>
  );
}
