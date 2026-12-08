import React from 'react';

/** SVG ids must be safe in url(#…) references. */
export function useSvgId(prefix: string) {
  const raw = React.useId();
  return `${prefix}${raw.replace(/[^a-zA-Z0-9]/g, '')}`;
}

export type Metal = { light: string; mid: string; dark: string; edge: string };

export const METALS: Record<'brass' | 'bronze' | 'silver' | 'gold' | 'white', Metal> = {
  brass: { light: '#F6DD86', mid: '#D7AE45', dark: '#A27A22', edge: '#6B4C10' },
  bronze: { light: '#EDC092', mid: '#C27F45', dark: '#82502A', edge: '#55331A' },
  silver: { light: '#FAFBFC', mid: '#C9CED4', dark: '#858E97', edge: '#59616A' },
  gold: { light: '#FCE9A6', mid: '#E2B94C', dark: '#A27821', edge: '#6E4E10' },
  white: { light: '#FFFFFF', mid: '#D5D9DD', dark: '#8E979F', edge: '#4A5258' },
};

const pt = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
};

/**
 * A cut-metal star (ported from the Vardi app): every point is split into a lit and a
 * shaded facet, the way a stamped pip catches light.
 */
export function FacetStar({ cx, cy, r, inner = 0.42, points = 5, metal, rotate = -90, strokeWidth = 0.6 }: {
  cx: number; cy: number; r: number; inner?: number; points?: number; metal: Metal; rotate?: number; strokeWidth?: number;
}) {
  const step = 360 / points;
  const facets: React.ReactNode[] = [];
  const outline: string[] = [];
  for (let k = 0; k < points; k++) {
    const a = rotate + k * step;
    const [ox, oy] = pt(cx, cy, r, a);
    const [ix1, iy1] = pt(cx, cy, r * inner, a - step / 2);
    const [ix2, iy2] = pt(cx, cy, r * inner, a + step / 2);
    const leftLit = Math.cos(((a - step / 4 + 135) * Math.PI) / 180) > 0;
    facets.push(
      <polygon key={`a${k}`} points={`${cx},${cy} ${ix1},${iy1} ${ox},${oy}`} fill={leftLit ? metal.light : metal.mid} />,
      <polygon key={`b${k}`} points={`${cx},${cy} ${ox},${oy} ${ix2},${iy2}`} fill={leftLit ? metal.mid : metal.dark} />,
    );
    outline.push(`${ix1},${iy1}`, `${ox},${oy}`);
  }
  return (
    <g>
      {facets}
      <polygon points={outline.join(' ')} fill="none" stroke={metal.edge} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </g>
  );
}

/** A standalone faceted star, for decoration, XP and ratings. */
export function Star({ size = 24, metal = 'gold', className, style }: { size?: number; metal?: keyof typeof METALS; className?: string; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} style={style} aria-hidden>
      <FacetStar cx={20} cy={21} r={18} metal={METALS[metal]} strokeWidth={1} />
    </svg>
  );
}
