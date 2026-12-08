import { motion, useReducedMotion } from 'framer-motion';
import { FacetStar, METALS } from '../insignia/svgParts';

export type Mood = 'happy' | 'cheer' | 'think' | 'sad' | 'salute' | 'shout' | 'wave';
export type Who = 'ustaad' | 'chhotu';

const SKIN = { ustaad: '#C68A5C', ustaadShade: '#A66F47', chhotu: '#E0A57A', chhotuShade: '#C4865C' };
const OLIVE = '#4F5F36', OLIVE_D = '#36421F', KHAKI = '#C9B98A', KHAKI_D = '#A8976A', INK = '#24180F';

/** Eyes that blink every few seconds. */
function Eyes({ cx1, cx2, cy, r, mood, big }: { cx1: number; cx2: number; cy: number; r: number; mood: Mood; big?: boolean }) {
  const reduce = useReducedMotion();
  if (mood === 'happy' || mood === 'cheer') {
    // Closed happy arcs.
    return (
      <g stroke={INK} strokeWidth={big ? 4 : 3.4} strokeLinecap="round" fill="none">
        <path d={`M${cx1 - r} ${cy + 2} Q${cx1} ${cy - r - 2} ${cx1 + r} ${cy + 2}`} />
        <path d={`M${cx2 - r} ${cy + 2} Q${cx2} ${cy - r - 2} ${cx2 + r} ${cy + 2}`} />
      </g>
    );
  }
  const look = mood === 'think' ? { x: 3, y: -3 } : mood === 'sad' ? { x: 0, y: 2 } : { x: 0, y: 0 };
  return (
    <motion.g
      style={{ transformOrigin: `100px ${cy}px`, transformBox: 'view-box' }}
      animate={reduce ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
      transition={{ duration: 4.2, times: [0, 0.9, 0.93, 0.96, 1], repeat: Infinity }}
    >
      {[cx1, cx2].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy={cy} rx={r} ry={r * 1.15} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <circle cx={cx + look.x} cy={cy + look.y + 1} r={r * 0.58} fill={INK} />
          <circle cx={cx + look.x + r * 0.25} cy={cy + look.y - r * 0.2} r={r * 0.2} fill="#fff" />
        </g>
      ))}
    </motion.g>
  );
}

function Arm({ mood, shoulder, sleeve, skin, side, layer }: { mood: Mood; shoulder: [number, number]; sleeve: string; skin: string; side: 1 | -1; layer: 'back' | 'front' }) {
  const reduce = useReducedMotion();
  const [sx, sy] = shoulder;
  const saluting = mood === 'salute' && side === -1;
  if (saluting !== (layer === 'front')) return null;
  if (saluting) {
    // Hand at the brow.
    return (
      <g>
        <path d={`M${sx} ${sy} L${sx - 26} ${sy - 40}`} stroke={sleeve} strokeWidth={20} strokeLinecap="round" />
        <path d={`M${sx - 26} ${sy - 40} L${sx - 4} ${sy - 78}`} stroke={sleeve} strokeWidth={17} strokeLinecap="round" />
        <rect x={sx - 12} y={sy - 96} width={30} height={13} rx={6} fill={skin} stroke={INK} strokeWidth={1.4} transform={`rotate(-28 ${sx} ${sy - 90})`} />
      </g>
    );
  }
  const raised = mood === 'cheer' || (mood === 'wave' && side === 1) || (mood === 'shout' && side === 1);
  // A bust portrait: arms only show when raised.
  if (!raised) return null;
  const up = side * 150;
  return (
    <motion.g
      style={{ transformOrigin: `${sx}px ${sy}px`, transformBox: 'view-box' }}
      initial={{ rotate: up }}
      animate={
        reduce ? { rotate: up } : { rotate: mood === 'wave' ? [up, up - side * 30, up] : [up - side * 6, up + side * 6, up - side * 6] }
      }
      transition={{ duration: mood === 'wave' ? 0.7 : 0.5, repeat: Infinity }}
    >
      <path d={`M${sx} ${sy} L${sx} ${sy + 52}`} stroke={sleeve} strokeWidth={19} strokeLinecap="round" />
      <circle cx={sx} cy={sy + 60} r={10} fill={skin} stroke={INK} strokeWidth={1.5} />
    </motion.g>
  );
}

function Mouth({ mood, cx, cy, w }: { mood: Mood; cx: number; cy: number; w: number }) {
  switch (mood) {
    case 'shout':
      return <ellipse cx={cx} cy={cy + 4} rx={w * 0.45} ry={w * 0.5} fill="#5A1A14" stroke={INK} strokeWidth={1.6} />;
    case 'sad':
      return <path d={`M${cx - w / 2} ${cy + 6} Q${cx} ${cy - 4} ${cx + w / 2} ${cy + 6}`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />;
    case 'think':
      return <path d={`M${cx - w / 3} ${cy + 2} L${cx + w / 2.4} ${cy - 1}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />;
    case 'cheer':
    case 'happy':
    case 'wave':
      return (
        <g>
          <path d={`M${cx - w / 2} ${cy - 2} Q${cx} ${cy + w * 0.75} ${cx + w / 2} ${cy - 2} Z`} fill="#5A1A14" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
          <path d={`M${cx - w / 3} ${cy + w * 0.36} Q${cx} ${cy + w * 0.22} ${cx + w / 3} ${cy + w * 0.36}`} fill="#E8706A" />
        </g>
      );
    default:
      return <path d={`M${cx - w / 2} ${cy} Q${cx} ${cy + w * 0.4} ${cx + w / 2} ${cy}`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />;
  }
}

/** Ustaad: the drill instructor. Beret, handlebar moustache, a heart of gold. */
function Ustaad({ mood }: { mood: Mood }) {
  const brow = mood === 'shout' ? 10 : mood === 'sad' ? -10 : mood === 'think' ? 6 : 0;
  return (
    <g>
      <Arm mood={mood} shoulder={[56, 186]} sleeve={KHAKI} skin={SKIN.ustaad} side={-1} layer="back" />
      <Arm mood={mood} shoulder={[144, 186]} sleeve={KHAKI} skin={SKIN.ustaad} side={1} layer="back" />
      {/* Torso */}
      <path d="M38 240 Q40 176 100 168 Q160 176 162 240 Z" fill={KHAKI} stroke={INK} strokeWidth={2} />
      <path d="M100 172 L100 240" stroke={KHAKI_D} strokeWidth={2} />
      <path d="M86 170 L100 190 L114 170" fill="#E9DDB8" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      {[198, 214, 230].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill={METALS.brass.mid} stroke={INK} strokeWidth={0.8} />)}
      {/* Epaulettes with pips */}
      <rect x={44} y={176} width={34} height={11} rx={4} fill={OLIVE} stroke={INK} strokeWidth={1.4} transform="rotate(12 61 181)" />
      <rect x={122} y={176} width={34} height={11} rx={4} fill={OLIVE} stroke={INK} strokeWidth={1.4} transform="rotate(-12 139 181)" />
      <g transform="rotate(-12 139 181)"><FacetStar cx={139} cy={181.5} r={5} metal={METALS.white} /></g>
      <g transform="rotate(12 61 181)"><FacetStar cx={61} cy={181.5} r={5} metal={METALS.white} /></g>
      {/* Name tape */}
      <rect x={112} y={202} width={34} height={9} rx={2} fill={OLIVE_D} />
      <text x={129} y={209.3} fontSize={7} fill={KHAKI} textAnchor="middle" fontFamily="'Black Ops One', sans-serif">USTAAD</text>


      {/* Neck and head */}
      <rect x={86} y={140} width={28} height={32} rx={8} fill={SKIN.ustaadShade} />
      <ellipse cx={48} cy={104} rx={9} ry={13} fill={SKIN.ustaad} stroke={INK} strokeWidth={1.8} />
      <ellipse cx={152} cy={104} rx={9} ry={13} fill={SKIN.ustaad} stroke={INK} strokeWidth={1.8} />
      <path d="M50 96 Q50 46 100 44 Q150 46 150 96 Q152 150 100 156 Q48 150 50 96 Z" fill={SKIN.ustaad} stroke={INK} strokeWidth={2} />
      {/* Beret, tilted, with a gold star badge */}
      <path d="M42 72 Q44 30 104 26 Q168 26 162 66 Q150 58 102 60 Q62 62 42 72 Z" fill={OLIVE} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <path d="M44 72 Q100 56 160 66" stroke={OLIVE_D} strokeWidth={7} fill="none" strokeLinecap="round" />
      <circle cx={146} cy={30} r={4} fill={OLIVE_D} />
      <FacetStar cx={72} cy={52} r={10} metal={METALS.gold} strokeWidth={0.8} />
      {/* Eyebrows */}
      <g stroke={INK} strokeWidth={6} strokeLinecap="round">
        <line x1={68} y1={84 - brow * 0.2} x2={90} y2={86 + brow * 0.6} />
        <line x1={110} y1={86 + brow * 0.6} x2={132} y2={84 - brow * 0.2} />
      </g>
      <Eyes cx1={80} cx2={120} cy={100} r={7.5} mood={mood} />
      {/* Nose and cheeks */}
      <path d="M100 104 Q108 118 100 122" stroke={SKIN.ustaadShade} strokeWidth={3.2} fill="none" strokeLinecap="round" />
      <circle cx={66} cy={120} r={7} fill="#E07B6A" opacity={0.4} />
      <circle cx={134} cy={120} r={7} fill="#E07B6A" opacity={0.4} />
      <Mouth mood={mood} cx={100} cy={137} w={22} />
      {/* Handlebar moustache, drawn last so it sits over the mouth's top edge */}
      <path d="M100 124 Q86 120 74 126 Q62 132 56 122 Q54 138 72 138 Q88 136 100 130 Q112 136 128 138 Q146 138 144 122 Q138 132 126 126 Q114 120 100 124 Z" fill="#2B1D14" stroke={INK} strokeWidth={1.2} />
      <Arm mood={mood} shoulder={[56, 186]} sleeve={KHAKI} skin={SKIN.ustaad} side={-1} layer="front" />
    </g>
  );
}

/** Cadet Chhotu: an eager recruit with an oversized helmet. */
function Chhotu({ mood }: { mood: Mood }) {
  const brow = mood === 'sad' ? -6 : mood === 'shout' ? 5 : mood === 'think' ? 3 : 0;
  return (
    <g>
      <Arm mood={mood} shoulder={[64, 194]} sleeve={OLIVE} skin={SKIN.chhotu} side={-1} layer="back" />
      <Arm mood={mood} shoulder={[136, 194]} sleeve={OLIVE} skin={SKIN.chhotu} side={1} layer="back" />
      <path d="M48 240 Q50 184 100 178 Q150 184 152 240 Z" fill={OLIVE} stroke={INK} strokeWidth={2} />
      {/* Camo blobs */}
      <path d="M62 210 q8 -8 16 0 q-4 8 -16 0Z M120 220 q10 -6 18 2 q-8 8 -18 -2Z M92 230 q6 -6 12 0 q-6 6 -12 0Z" fill={OLIVE_D} />
      <path d="M88 180 L100 196 L112 180" fill={KHAKI} stroke={INK} strokeWidth={1.4} />
      <rect x={88} y={156} width={24} height={26} rx={8} fill={SKIN.chhotuShade} />
      <ellipse cx={52} cy={118} rx={9} ry={12} fill={SKIN.chhotu} stroke={INK} strokeWidth={1.8} />
      <ellipse cx={148} cy={118} rx={9} ry={12} fill={SKIN.chhotu} stroke={INK} strokeWidth={1.8} />
      <ellipse cx={100} cy={116} rx={50} ry={50} fill={SKIN.chhotu} stroke={INK} strokeWidth={2} />
      {/* Oversized helmet */}
      <path d="M36 98 Q34 30 100 26 Q166 30 164 98 Q100 84 36 98 Z" fill={OLIVE} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <path d="M28 100 Q100 80 172 100" stroke={OLIVE_D} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M60 52 q10 -10 20 0 q-10 8 -20 0Z M116 44 q10 -6 20 4 q-12 6 -20 -4Z M88 70 q8 -6 16 0 q-8 6 -16 0Z" fill={OLIVE_D} />
      <path d="M70 40 Q84 32 96 34" stroke="#7E9060" strokeWidth={4} strokeLinecap="round" fill="none" />
      <g stroke={INK} strokeWidth={4} strokeLinecap="round">
        <line x1={72} y1={106 - brow * 0.3} x2={88} y2={104 + brow * 0.5} />
        <line x1={112} y1={104 + brow * 0.5} x2={128} y2={106 - brow * 0.3} />
      </g>
      <Eyes cx1={82} cx2={118} cy={122} r={10} mood={mood} big />
      <g fill="#B5734B" opacity={0.7}>
        <circle cx={70} cy={138} r={1.6} /><circle cx={76} cy={141} r={1.6} /><circle cx={124} cy={141} r={1.6} /><circle cx={130} cy={138} r={1.6} />
      </g>
      <circle cx={70} cy={146} r={8} fill="#F08C7A" opacity={0.4} />
      <circle cx={130} cy={146} r={8} fill="#F08C7A" opacity={0.4} />
      <Mouth mood={mood} cx={100} cy={148} w={20} />
      <Arm mood={mood} shoulder={[64, 194]} sleeve={OLIVE} skin={SKIN.chhotu} side={-1} layer="front" />
    </g>
  );
}

/**
 * A guide character. Bobs gently while idle, hops when cheering, droops when sad.
 */
export function Character({ who = 'ustaad', mood = 'happy', size = 160, className }: { who?: Who; mood?: Mood; size?: number; className?: string }) {
  const reduce = useReducedMotion();
  const bob = reduce
    ? {}
    : mood === 'cheer'
      ? { y: [0, -18, 0], transition: { duration: 0.6, repeat: Infinity, ease: 'easeOut' as const } }
      : mood === 'sad'
        ? { y: [4, 6, 4], transition: { duration: 2.4, repeat: Infinity } }
        : { y: [0, -5, 0], rotate: [0, -1.5, 0, 1.5, 0], transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' as const } };
  return (
    <motion.svg viewBox="0 0 200 240" width={size} height={size * 1.2} className={className} animate={bob} style={{ overflow: 'visible' }} aria-hidden>
      <ellipse cx={100} cy={238} rx={60} ry={6} fill="#000" opacity={0.25} />
      {who === 'ustaad' ? <Ustaad mood={mood} /> : <Chhotu mood={mood} />}
    </motion.svg>
  );
}
