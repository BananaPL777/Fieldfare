import React from 'react';

type Size = '6h' | '12h' | 'day' | '3day' | '7day' | '30day';
type Variation =
  | 'standard'
  | 'high-protein'
  | 'keto'
  | 'coeliac'
  | 'lactose-intolerant'
  | 'vegan';

interface Props {
  size: string;
  variation: string;
  kcal: number;
}

const SIZE_INFO: Record<Size, {
  label: string;
  labelSize: number;
  subtitle: string;
  weight: string;
}> = {
  '6h':    { label: '6H',     labelSize: 70, subtitle: '6-Hour Ration',   weight: '280 g' },
  '12h':   { label: '12H',    labelSize: 66, subtitle: '12-Hour Ration',  weight: '480 g' },
  'day':   { label: '24H',    labelSize: 66, subtitle: '24-Hour Ration',  weight: '900 g' },
  '3day':  { label: '3-DAY',  labelSize: 52, subtitle: '3-Day Bundle',    weight: '2.7 kg' },
  '7day':  { label: '7-DAY',  labelSize: 52, subtitle: '7-Day Bundle',    weight: '6.3 kg' },
  '30day': { label: '30-DAY', labelSize: 44, subtitle: '30-Day Bundle',   weight: '27 kg' },
};

const VARIATION_INFO: Record<Variation, {
  label: string;
  tag: string;
  color1: string;
  color2: string;
  stripe: string;
}> = {
  'standard':           { label: 'STANDARD',     tag: 'BALANCED MACROS',       color1: '#1e3e1c', color2: '#2e5628', stripe: '#4a7842' },
  'high-protein':       { label: 'HIGH PROTEIN', tag: '40%+ PROTEIN',          color1: '#5e1c12', color2: '#822418', stripe: '#a83020' },
  'keto':               { label: 'KETO',         tag: 'LOW CARB · HIGH FAT',   color1: '#161616', color2: '#242424', stripe: '#3a3a3a' },
  'coeliac':            { label: 'COELIAC',       tag: 'CERTIFIED GLUTEN-FREE', color1: '#6a4010', color2: '#8a5818', stripe: '#b07828' },
  'lactose-intolerant': { label: 'LACTOSE FREE', tag: 'COMPLETELY DAIRY-FREE', color1: '#1a3048', color2: '#243e5c', stripe: '#344e70' },
  'vegan':              { label: 'VEGAN',         tag: '100% PLANT-BASED',      color1: '#12381e', color2: '#1c4e28', stripe: '#2e6a3a' },
};

const FALLBACK_SIZE: typeof SIZE_INFO[Size] =
  { label: '?', labelSize: 60, subtitle: 'Ration Pack', weight: '—' };
const FALLBACK_VAR: typeof VARIATION_INFO[Variation] =
  { label: 'FIELDFARE', tag: '', color1: '#1e3e1c', color2: '#2e5628', stripe: '#4a7842' };

function fmtKcal(k: number): string {
  if (k >= 10000) return `${Math.round(k / 1000)}k kcal`;
  if (k >= 1000)  return `${(k / 1000).toFixed(1).replace('.0', '')}k kcal`;
  return `${k} kcal`;
}

export default function RationPackImage({ size, variation, kcal }: Props) {
  const s = SIZE_INFO[size as Size]     ?? FALLBACK_SIZE;
  const v = VARIATION_INFO[variation as Variation] ?? FALLBACK_VAR;
  const uid = `rp-${size}-${variation}`.replace(/[^a-z0-9-]/g, '');

  return (
    <svg
      viewBox="0 0 400 420"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-label={`${s.subtitle} — ${v.label}`}
    >
      <defs>
        {/* Foil metallic gradient — warm earthy silver */}
        <linearGradient id={`foil-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#b2a898" />
          <stop offset="8%"   stopColor="#d8d0c4" />
          <stop offset="20%"  stopColor="#c4bcb0" />
          <stop offset="34%"  stopColor="#e8e0d4" />
          <stop offset="48%"  stopColor="#f0ebe0" />
          <stop offset="58%"  stopColor="#e4dcd0" />
          <stop offset="72%"  stopColor="#cec6b8" />
          <stop offset="84%"  stopColor="#ddd6c8" />
          <stop offset="100%" stopColor="#b0a898" />
        </linearGradient>

        {/* Vertical sheen — light from top */}
        <linearGradient id={`sheen-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="white" stopOpacity="0.28" />
          <stop offset="35%"  stopColor="white" stopOpacity="0.04" />
          <stop offset="72%"  stopColor="black" stopOpacity="0.03" />
          <stop offset="100%" stopColor="black" stopOpacity="0.20" />
        </linearGradient>

        {/* Crimp band */}
        <linearGradient id={`crimp-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#9e9688" />
          <stop offset="25%"  stopColor="#bcb4a8" />
          <stop offset="55%"  stopColor="#cac2b4" />
          <stop offset="80%"  stopColor="#b4ac9e" />
          <stop offset="100%" stopColor="#9c9488" />
        </linearGradient>

        {/* Variation header gradient */}
        <linearGradient id={`hdr-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor={v.color2} />
          <stop offset="100%" stopColor={v.color1} />
        </linearGradient>

        {/* Header sheen */}
        <linearGradient id={`hdrsheen-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="white" stopOpacity="0.12" />
          <stop offset="100%" stopColor="black" stopOpacity="0.10" />
        </linearGradient>

        {/* Drop shadow */}
        <filter id={`shadow-${uid}`} x="-10%" y="-8%" width="128%" height="130%">
          <feDropShadow dx="2" dy="6" stdDeviation="10" floodColor="#00000038" />
        </filter>

        {/* Clip to pack body */}
        <clipPath id={`clip-${uid}`}>
          <rect x="58" y="32" width="284" height="356" rx="5" />
        </clipPath>
      </defs>

      {/* Ground shadow ellipse */}
      <ellipse cx="200" cy="398" rx="118" ry="11" fill="black" opacity="0.09" />

      {/* ── Main pack body ──────────────────────────── */}
      <g filter={`url(#shadow-${uid})`}>
        <rect x="58" y="32" width="284" height="356" rx="5"
          fill={`url(#foil-${uid})`} />
      </g>

      {/* Foil sheen overlay */}
      <rect x="58" y="32" width="284" height="356" rx="5"
        fill={`url(#sheen-${uid})`} />

      {/* Content clipped to pack body */}
      <g clipPath={`url(#clip-${uid})`}>

        {/* ── TOP CRIMP BAND ─────────────────────── */}
        <rect x="58" y="32" width="284" height="32" fill={`url(#crimp-${uid})`} />
        {/* Crimp horizontal ridges */}
        {[40, 46, 52, 58].map(y => (
          <line key={y} x1="58" y1={y} x2="342" y2={y}
            stroke="#8e867a" strokeWidth="0.8" opacity="0.55" />
        ))}
        {/* Seal border line */}
        <line x1="58" y1="64" x2="342" y2="64" stroke="#7a726a" strokeWidth="1.8" />

        {/* ── BOTTOM CRIMP BAND ──────────────────── */}
        <rect x="58" y="356" width="284" height="32" fill={`url(#crimp-${uid})`} />
        {[362, 368, 374, 380].map(y => (
          <line key={y} x1="58" y1={y} x2="342" y2={y}
            stroke="#8e867a" strokeWidth="0.8" opacity="0.55" />
        ))}
        <line x1="58" y1="356" x2="342" y2="356" stroke="#7a726a" strokeWidth="1.8" />

        {/* ── VARIATION COLOUR HEADER ────────────── */}
        <rect x="58" y="64" width="284" height="78" fill={`url(#hdr-${uid})`} />
        <rect x="58" y="64" width="284" height="78" fill={`url(#hdrsheen-${uid})`} />

        {/* Thin accent stripe at bottom of header */}
        <rect x="58" y="138" width="284" height="4" fill={v.stripe} opacity="0.7" />

        {/* Brand name */}
        <text x="200" y="102"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="20" fontWeight="bold" letterSpacing="5"
          fill="white" opacity="0.95">
          FIELDFARE
        </text>

        {/* Thin rule under brand */}
        <line x1="148" y1="109" x2="252" y2="109"
          stroke="white" strokeWidth="0.5" opacity="0.25" />

        {/* Variation label */}
        <text x="200" y="123"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="9" fontWeight="700" letterSpacing="3"
          fill="white" opacity="0.80">
          {v.label}
        </text>

        {/* Tag line */}
        <text x="200" y="136"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="6.5" letterSpacing="1.5"
          fill="white" opacity="0.50">
          {v.tag}
        </text>

        {/* ── CREAM LABEL AREA ───────────────────── */}
        <rect x="70" y="150" width="260" height="196" rx="2"
          fill="#f6f1e7" />
        <rect x="70" y="150" width="260" height="196" rx="2"
          fill="none" stroke="#ddd5c5" strokeWidth="0.8" />

        {/* Colour stripe at top of label */}
        <rect x="70" y="150" width="260" height="5"
          fill={v.stripe} opacity="0.65" />

        {/* Size — dominant text, centred */}
        <text
          x="200"
          y={220 + (70 - s.labelSize) * 0.25}
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize={s.labelSize}
          fontWeight="bold"
          letterSpacing="-1"
          fill="#192818">
          {s.label}
        </text>

        {/* Subtitle */}
        <text x="200" y="238"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="7.5" letterSpacing="3" fontWeight="500"
          fill="#6a6a58">
          {s.subtitle.toUpperCase()}
        </text>

        {/* Divider */}
        <line x1="110" y1="250" x2="290" y2="250"
          stroke="#ddd5c5" strokeWidth="1" />

        {/* Kcal */}
        <text x="200" y="272"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="22" fontWeight="bold"
          fill="#192818">
          {fmtKcal(kcal)}
        </text>

        {/* Net weight */}
        <text x="200" y="291"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="7.5" letterSpacing="2"
          fill="#8a8878">
          NET WT {s.weight}
        </text>

        {/* Icon labels row */}
        <text x="148" y="315"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="6.5" fill="#9a9888">
          💧 WATERPROOF
        </text>
        <text x="254" y="315"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="6.5" fill="#9a9888">
          ⏱ 5-YR SHELF LIFE
        </text>

        {/* Decorative barcode strip */}
        <g transform="translate(150, 323)">
          {[2,1,2,1.5,1,2.5,1,2,1.5,2,1,2,1.5,1,2,1,2.5,1,2,1.5,2,1].map((w, i) => {
            let x = 0;
            for (let j = 0; j < i; j++) x += ([2,1,2,1.5,1,2.5,1,2,1.5,2,1,2,1.5,1,2,1,2.5,1,2,1.5,2,1][j] || 1.5) + 1.2;
            return <rect key={i} x={x} y={0} width={w} height={10}
              fill="#7a7868" opacity="0.40" />;
          })}
          <text x="50" y="19"
            textAnchor="middle"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="5" fill="#9a9888">
            FF-{size.toUpperCase()}-{variation.slice(0, 3).toUpperCase()}
          </text>
        </g>

      </g>

      {/* Edge highlights for subtle depth */}
      <line x1="58" y1="32" x2="58" y2="388" stroke="white"   strokeWidth="1.5" opacity="0.35" />
      <line x1="342" y1="32" x2="342" y2="388" stroke="black" strokeWidth="1.5" opacity="0.10" />
    </svg>
  );
}
