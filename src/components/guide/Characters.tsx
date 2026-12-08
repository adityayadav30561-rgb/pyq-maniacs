import { motion, useReducedMotion } from 'framer-motion';
import { FacetStar, METALS } from '../insignia/svgParts';

/**
 * The guide characters, drawn as classic cartoon clip-art: full body, chunky
 * proportions, thick ink outlines and flat colour with one shade tone.
 *
 * Ustaad: a burly, stern drill instructor with a grey walrus moustache.
 * Cadet Chhotu: a skinny, eager recruit lost under an oversized helmet.
 */
export type Mood = 'happy' | 'cheer' | 'think' | 'sad' | 'salute' | 'shout' | 'wave';
export type Who = 'ustaad' | 'chhotu';

const INK = '#1B1A14';
const SW = 3;
const C = {
  olive: '#5E7A3A', oliveD: '#4A622C', oliveL: '#7E9C52',
  khaki: '#C8B07A', khakiD: '#A8915C', shirt: '#E4D3A0',
  boot: '#24231D', grey: '#BCC1C4', greyD: '#8E959B',
  gold: '#F2C230',
};

type ArmPose = 'down' | 'droop' | 'up' | 'wave' | 'hold' | 'salute' | 'chin';

/** Which way each arm goes for a mood. L is the arm on the viewer's left. */
function armsFor(mood: Mood, holding: boolean): { L: ArmPose; R: ArmPose } {
  const R: ArmPose = mood === 'cheer' || mood === 'shout' ? 'up' : mood === 'wave' ? 'wave' : mood === 'salute' ? 'salute' : mood === 'think' ? 'chin' : mood === 'sad' ? 'droop' : 'down';
  const L: ArmPose = holding ? 'hold' : mood === 'cheer' ? 'up' : mood === 'sad' ? 'droop' : 'down';
  return { L, R };
}

type Body = { px: number; py: number; len: number; thick: number; fist: number; sleeve: string; skin: string };

/**
 * A cartoon fist pointing down local +y from (0,0), with a thumb wrapped over the
 * inner side (`inner` = -1 or 1 along local x) and knuckle creases.
 */
function Hand({ r, skin, inner }: { r: number; skin: string; inner: number }) {
  return (
    <g>
      <path d={`M${-r * 0.8} ${-r * 0.1} Q${-r * 1.05} ${r * 0.9} ${-r * 0.3} ${r * 1.25} Q${r * 0.2} ${r * 1.45} ${r * 0.75} ${r * 1.1} Q${r * 1.1} ${r * 0.6} ${r * 0.8} ${-r * 0.1} Z`}
        fill={skin} stroke={INK} strokeWidth={SW} />
      <path d={`M${-r * 0.35} ${r * 0.85} q${r * 0.12} ${r * 0.28} ${r * 0.02} ${r * 0.5} M${r * 0.15} ${r * 0.9} q${r * 0.12} ${r * 0.28} ${r * 0.02} ${r * 0.5}`}
        stroke={INK} strokeWidth={SW * 0.65} fill="none" strokeLinecap="round" />
      <ellipse cx={inner * r * 0.62} cy={r * 0.48} rx={r * 0.34} ry={r * 0.52} transform={`rotate(${inner * -18} ${inner * r * 0.62} ${r * 0.48})`}
        fill={skin} stroke={INK} strokeWidth={SW * 0.85} />
    </g>
  );
}

/** A rolled sleeve cuff across the wrist, centred on (0,0), local x across the arm. */
function Cuff({ w, h, color }: { w: number; h: number; color: string }) {
  return <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.45} fill={color} stroke={INK} strokeWidth={SW} />;
}

/**
 * One arm, drawn hanging straight down from the shoulder at (0,0) in local space:
 * a single tapered sleeve that bulges a touch at the elbow, a fabric fold, a cuff and a fist.
 * The top has no outline so it melts into the jacket instead of looking bolted on.
 */
function ArmShape({ b, side }: { b: Body; side: -1 | 1 }) {
  const { len: L, thick: t, fist, sleeve, skin } = b;
  const o = side; // outward along local x
  const bend = o * t * 0.12;
  const w0 = t * 0.56, we = t * 0.5, ww = t * 0.36;
  const cap = t * 0.3; // where the rounded shoulder cap meets the straight sides
  // Rounded shoulder cap, so no square corner pokes out above the jacket.
  const fill = `M${-w0} ${cap} Q${-w0} ${-t * 0.4} 0 ${-t * 0.45} Q${w0} ${-t * 0.4} ${w0} ${cap} C${w0} ${L * 0.38} ${we + bend} ${L * 0.62} ${ww} ${L} L${-ww} ${L} C${-we + bend} ${L * 0.62} ${-w0} ${L * 0.38} ${-w0} ${cap} Z`;
  const edgeStart = (x: number) => `M${x} ${t * 0.3} C${x} ${L * 0.38} `;
  return (
    <g>
      <g transform={`translate(0 ${L + fist * 0.05})`}><Hand r={fist} skin={skin} inner={-o} /></g>
      <path d={fill} fill={sleeve} />
      {/* Shade down the inner side for some roundness */}
      <path d={`${edgeStart(-o * w0 * 0.62)}${-o * we * 0.62 + bend} ${L * 0.62} ${-o * ww * 0.6} ${L}`} stroke={C.oliveD} strokeWidth={t * 0.26} fill="none" strokeLinecap="round" opacity={0.8} />
      {/* Outlines only down the two sides */}
      <path d={`M${o * w0 * 0.2} ${-t * 0.44} Q${o * w0} ${-t * 0.4} ${o * w0} ${cap} C${o * w0} ${L * 0.38} ${o * we + bend} ${L * 0.62} ${o * ww} ${L}`} stroke={INK} strokeWidth={SW} fill="none" strokeLinecap="round" />
      <path d={`${edgeStart(-o * w0)}${-o * we + bend} ${L * 0.62} ${-o * ww} ${L}`} stroke={INK} strokeWidth={SW} fill="none" strokeLinecap="round" />
      {/* Elbow fold */}
      <path d={`M${-o * t * 0.38 + bend} ${L * 0.5} q${o * t * 0.2} ${t * 0.1} ${o * t * 0.34} ${-t * 0.05}`} stroke={INK} strokeWidth={SW * 0.7} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 ${L - t * 0.08})`}><Cuff w={ww * 2 + t * 0.2} h={t * 0.34} color={C.oliveD} /></g>
    </g>
  );
}

/**
 * A straight arm that rotates about the shoulder: down, up, waving or holding the sign.
 * Uses native SVG rotation (with SMIL for the loops) so the pivot is exactly the shoulder.
 */
function SwingArm({ b, side, pose }: { b: Body; side: -1 | 1; pose: ArmPose }) {
  const reduce = useReducedMotion();
  const { px, py } = b;
  // Degrees, clockwise. A hanging arm points down; `out` swings the hand away from the body.
  const out = -side;
  const base = pose === 'down' ? out * 6 : pose === 'droop' ? -out * 3 : pose === 'up' ? out * 135 : pose === 'wave' ? out * 125 : 82;
  const swing = pose === 'up' ? [base - out * 10, base + out * 8] : pose === 'wave' ? [base - out * 12, base + out * 22] : null;
  return (
    <g transform={`rotate(${base} ${px} ${py})`}>
      {swing && !reduce && (
        <animateTransform attributeName="transform" type="rotate" dur={pose === 'wave' ? '0.6s' : '0.45s'} repeatCount="indefinite"
          values={`${swing[0]} ${px} ${py};${swing[1]} ${px} ${py};${swing[0]} ${px} ${py}`} />
      )}
      <g transform={`translate(${px} ${py})`}><ArmShape b={b} side={side} /></g>
    </g>
  );
}

const deg = (dx: number, dy: number) => (Math.atan2(dy, dx) * 180) / Math.PI;

/**
 * Bent arms for the salute and the fist-on-chin "thinking" pose (viewer's right arm).
 * The upper arm and forearm share one ink-under-colour stroke, tapering into the forearm,
 * so the elbow is a continuous bend rather than two tubes joined.
 */
function BentArm({ b, pose }: { b: Body; pose: 'salute' | 'chin' }) {
  const { px, py, len, thick: t, fist, sleeve, skin } = b;
  const k = len / 58;
  const salute = pose === 'salute';
  const ex = salute ? px + 24 * k : px - 2 * k, ey = salute ? py - 26 * k : py + 50 * k;
  const hx = salute ? px - 26 * k : px - 40 * k, hy = salute ? py - 58 * k : py + 14 * k;
  const upper = `M${px} ${py} Q${(px + ex) / 2 + 6 * k} ${(py + ey) / 2} ${ex} ${ey}`;
  const fore = `M${ex} ${ey} L${hx} ${hy}`;
  const a = deg(hx - ex, hy - ey) - 90; // local +y along the forearm
  return (
    <g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={upper} stroke={INK} strokeWidth={t + SW * 2} />
        <path d={fore} stroke={INK} strokeWidth={t * 0.8 + SW * 2} />
        <path d={upper} stroke={sleeve} strokeWidth={t} />
        <path d={fore} stroke={sleeve} strokeWidth={t * 0.8} />
      </g>
      {/* Elbow crease */}
      <path d={`M${ex - 6 * k} ${ey + (salute ? 6 : -8) * k} q${4 * k} ${(salute ? -3 : 3) * k} ${8 * k} 0`} stroke={INK} strokeWidth={SW * 0.7} fill="none" strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${a})`}>
        {salute ? (
          // Flat hand at the brow, fingers together
          <path d={`M${-fist * 0.6} ${-fist * 0.1} L${-fist * 0.7} ${fist * 1.6} Q${0} ${fist * 2.1} ${fist * 0.7} ${fist * 1.6} L${fist * 0.6} ${-fist * 0.1} Z`} fill={skin} stroke={INK} strokeWidth={SW} />
        ) : (
          <Hand r={fist * 0.9} skin={skin} inner={1} />
        )}
        <Cuff w={t * 0.95} h={t * 0.34} color={C.oliveD} />
      </g>
    </g>
  );
}

function Arms({ b, side, pose, layer }: { b: Body; side: -1 | 1; pose: ArmPose; layer: 'mid' | 'front' }) {
  const bent = pose === 'salute' || pose === 'chin';
  if (bent !== (layer === 'front')) return null;
  return bent ? <BentArm b={b} pose={pose as 'salute' | 'chin'} /> : <SwingArm b={b} side={side} pose={pose} />;
}

/** Eyes that blink every few seconds. */
function Blink({ cy, children }: { cy: number; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.g style={{ transformOrigin: `110px ${cy}px`, transformBox: 'view-box' }}
      animate={reduce ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }} transition={{ duration: 4.5, times: [0, 0.9, 0.93, 0.96, 1], repeat: Infinity }}>
      {children}
    </motion.g>
  );
}

/* ------------------------------ Ustaad ------------------------------ */

const U_SKIN = '#E2A27E', U_SKIN_D = '#C4835F', U_NOSE = '#E58E73';

function UstaadFace({ mood }: { mood: Mood }) {
  // Positive brow angle pulls the inner ends down: a stern scowl.
  const brow = mood === 'shout' ? 16 : mood === 'sad' ? -16 : mood === 'cheer' ? -4 : mood === 'happy' || mood === 'wave' ? 4 : 10;
  const closed = mood === 'happy' || mood === 'cheer';
  return (
    <g>
      <g transform={`rotate(${-brow} 104 98)`}>
        <path d="M66 98 Q70 84 88 86 Q102 88 106 98 Q96 102 86 100 Q74 100 66 98 Z" fill={C.grey} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      </g>
      <g transform={`rotate(${brow} 116 98)`}>
        <path d="M154 98 Q150 84 132 86 Q118 88 114 98 Q124 102 134 100 Q146 100 154 98 Z" fill={C.grey} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      </g>
      {closed ? (
        <g stroke={INK} strokeWidth={SW + 0.5} fill="none" strokeLinecap="round">
          <path d="M78 110 Q88 102 98 110" /><path d="M122 110 Q132 102 142 110" />
        </g>
      ) : mood === 'shout' ? (
        <g>
          <circle cx={88} cy={110} r={8} fill="#fff" stroke={INK} strokeWidth={SW} /><circle cx={88} cy={110} r={2.6} fill={INK} />
          <circle cx={132} cy={110} r={8} fill="#fff" stroke={INK} strokeWidth={SW} /><circle cx={132} cy={110} r={2.6} fill={INK} />
        </g>
      ) : (
        <Blink cy={109}>
          {[88, 132].map((x) => (
            <g key={x}>
              <path d={`M${x - 10} 109 L${x + 10} 107 Q${x + 6} 116 ${x} 116 Q${x - 7} 116 ${x - 10} 109 Z`} fill="#fff" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
              <circle cx={x + (mood === 'think' ? 3 : 1)} cy={mood === 'sad' ? 112 : 111} r={3.4} fill={INK} />
            </g>
          ))}
        </Blink>
      )}
      <ellipse cx={110} cy={124} rx={13} ry={12} fill={U_NOSE} stroke={INK} strokeWidth={SW} />
      <ellipse cx={105} cy={119} rx={3.5} ry={2.5} fill="#fff" opacity={0.55} />
      {mood === 'shout' ? (
        <g><ellipse cx={110} cy={152} rx={12} ry={11} fill="#5B1B14" stroke={INK} strokeWidth={SW} /><ellipse cx={110} cy={158} rx={7} ry={4} fill="#E06A5C" /></g>
      ) : mood === 'cheer' ? (
        <path d="M96 147 Q110 166 124 147 Z" fill="#5B1B14" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      ) : mood === 'sad' ? (
        <path d="M100 156 Q110 148 120 156" stroke={INK} strokeWidth={SW} fill="none" strokeLinecap="round" />
      ) : mood === 'think' || mood === 'salute' ? (
        <path d="M102 152 L120 151" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
      ) : (
        <path d="M100 150 Q110 158 120 150" stroke={INK} strokeWidth={SW} fill="none" strokeLinecap="round" />
      )}
      {/* Walrus moustache */}
      <path d="M110 132 Q98 127 86 132 Q72 138 62 130 Q58 148 76 152 Q96 154 110 144 Q124 154 144 152 Q162 148 158 130 Q148 138 134 132 Q122 127 110 132 Z"
        fill={C.grey} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M110 134 L110 143 M90 138 Q84 144 76 145 M130 138 Q136 144 144 145" stroke={C.greyD} strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  );
}

function Ustaad({ mood, holding }: { mood: Mood; holding: boolean }) {
  const arms = armsFor(mood, holding);
  const L: Body = { px: 40, py: 138, len: 56, thick: 26, fist: 17, sleeve: C.olive, skin: U_SKIN };
  const R: Body = { ...L, px: 180 };
  return (
    <g strokeLinejoin="round">
      {/* Boots and trousers */}
      <path d="M76 250 H104 V272 H58 Q58 258 76 250 Z" fill={C.boot} stroke={INK} strokeWidth={SW} />
      <path d="M116 250 H144 Q162 258 162 272 H116 Z" fill={C.boot} stroke={INK} strokeWidth={SW} />
      <path d="M68 210 H152 L148 254 H114 L110 232 L106 254 H72 Z" fill={C.khaki} stroke={INK} strokeWidth={SW} />
      <path d="M130 222 L128 252" stroke={C.khakiD} strokeWidth={2.5} />
      {/* Barrel chest */}
      <path d="M46 120 Q24 126 26 158 L36 198 Q46 216 110 218 Q174 216 184 198 L194 158 Q196 126 174 120 L136 110 H84 Z" fill={C.olive} stroke={INK} strokeWidth={SW} />
      <path d="M176 128 Q190 140 186 170 L180 196 Q172 208 150 212 Q176 190 176 128 Z" fill={C.oliveD} />
      {/* Shirt, tie, lapels */}
      <path d="M90 110 L110 148 L130 110 Z" fill={C.shirt} stroke={INK} strokeWidth={SW} />
      <path d="M105 118 H115 L119 146 L110 158 L101 146 Z" fill={C.khaki} stroke={INK} strokeWidth={SW} />
      <path d="M84 110 L110 150 L98 162 L74 124 Z" fill={C.olive} stroke={INK} strokeWidth={SW} />
      <path d="M136 110 L110 150 L122 162 L146 124 Z" fill={C.olive} stroke={INK} strokeWidth={SW} />
      {/* Pocket flaps, ribbon bar, buttons */}
      <path d="M50 160 H84 V168 L67 174 L50 168 Z" fill={C.olive} stroke={INK} strokeWidth={SW} />
      <path d="M136 160 H170 V168 L153 174 L136 168 Z" fill={C.olive} stroke={INK} strokeWidth={SW} />
      <g stroke={INK} strokeWidth={1.5}>
        {['#C0272D', '#FFFFFF', '#F2C230', '#24307A', '#FF9933', '#138808'].map((c, i) => <rect key={c} x={137 + i * 5.5} y={148} width={5.5} height={7} fill={c} />)}
      </g>
      {[182, 198].map((y) => <circle key={y} cx={110} cy={y} r={4} fill={C.gold} stroke={INK} strokeWidth={2} />)}
      <rect x={58} y={204} width={104} height={12} rx={3} fill={C.boot} stroke={INK} strokeWidth={SW} />
      <rect x={100} y={202} width={20} height={16} rx={3} fill="none" stroke={C.gold} strokeWidth={3.5} />
      {/* Shoulder boards with stars */}
      <path d="M36 124 L84 112 L86 126 L40 138 Z" fill={C.oliveL} stroke={INK} strokeWidth={SW} />
      <path d="M184 124 L136 112 L134 126 L180 138 Z" fill={C.oliveL} stroke={INK} strokeWidth={SW} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <FacetStar cx={50 + i * 12} cy={128 - i * 3} r={5.5} metal={METALS.gold} strokeWidth={1} />
          <FacetStar cx={170 - i * 12} cy={128 - i * 3} r={5.5} metal={METALS.gold} strokeWidth={1} />
        </g>
      ))}

      <Arms b={L} side={-1} pose={arms.L} layer="mid" />
      <Arms b={R} side={1} pose={arms.R} layer="mid" />

      {/* Head: ears, grey sideburns, jowly face */}
      <ellipse cx={62} cy={104} rx={8} ry={12} fill={U_SKIN} stroke={INK} strokeWidth={SW} />
      <ellipse cx={158} cy={104} rx={8} ry={12} fill={U_SKIN} stroke={INK} strokeWidth={SW} />
      <path d="M64 80 H156 Q164 122 152 144 Q134 162 110 162 Q86 162 68 144 Q56 122 64 80 Z" fill={U_SKIN} stroke={INK} strokeWidth={SW} />
      <path d="M150 96 Q160 124 148 146 Q140 154 130 158 Q150 136 150 96 Z" fill={U_SKIN_D} opacity={0.6} />
      <path d="M64 82 L74 82 L72 112 Q66 104 64 82 Z" fill={C.grey} stroke={INK} strokeWidth={SW} />
      <path d="M156 82 L146 82 L148 112 Q154 104 156 82 Z" fill={C.grey} stroke={INK} strokeWidth={SW} />
      <UstaadFace mood={mood} />
      {/* Helmet with a gold star */}
      <path d="M56 84 Q54 16 110 14 Q166 16 164 84 Z" fill={C.olive} stroke={INK} strokeWidth={SW} />
      <path d="M72 40 Q84 24 104 20" stroke={C.oliveL} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M46 88 Q110 66 174 88 Q178 98 168 98 Q110 80 52 98 Q42 98 46 88 Z" fill={C.oliveD} stroke={INK} strokeWidth={SW} />
      <FacetStar cx={110} cy={46} r={15} metal={METALS.gold} strokeWidth={1.4} />

      <Arms b={L} side={-1} pose={arms.L} layer="front" />
      <Arms b={R} side={1} pose={arms.R} layer="front" />
    </g>
  );
}

/* --------------------------- Cadet Chhotu --------------------------- */

const K_SKIN = '#E8B48A';

function ChhotuFace({ mood }: { mood: Mood }) {
  const closed = mood === 'happy' || mood === 'cheer';
  const brow = mood === 'sad' ? -10 : mood === 'shout' ? 8 : mood === 'think' ? 4 : 0;
  return (
    <g>
      <g stroke={INK} strokeWidth={SW + 0.5} strokeLinecap="round">
        <line x1={80} y1={98} x2={98} y2={98} transform={`rotate(${-brow} 98 98)`} />
        <line x1={122} y1={98} x2={140} y2={98} transform={`rotate(${brow} 122 98)`} />
      </g>
      {closed ? (
        <g stroke={INK} strokeWidth={SW + 0.5} fill="none" strokeLinecap="round">
          <path d="M80 114 Q90 104 100 114" /><path d="M120 114 Q130 104 140 114" />
        </g>
      ) : (
        <Blink cy={112}>
          {[90, 130].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={112} rx={10} ry={12} fill="#fff" stroke={INK} strokeWidth={SW} />
              <circle cx={x + (mood === 'think' ? 3 : 1)} cy={mood === 'sad' ? 116 : mood === 'think' ? 108 : 113} r={mood === 'shout' ? 3.5 : 5.5} fill={INK} />
              <circle cx={x + 3} cy={109} r={1.8} fill="#fff" />
            </g>
          ))}
        </Blink>
      )}
      <path d="M108 120 Q104 130 110 132" stroke={INK} strokeWidth={SW} fill="none" strokeLinecap="round" />
      <circle cx={74} cy={132} r={7} fill="#F08C7A" opacity={0.45} />
      <circle cx={146} cy={132} r={7} fill="#F08C7A" opacity={0.45} />
      <g fill="#B7744C">{[[70, 124], [77, 127], [143, 127], [150, 124]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={1.5} />)}</g>
      {mood === 'shout' ? (
        <ellipse cx={110} cy={146} rx={8} ry={9} fill="#5B1B14" stroke={INK} strokeWidth={SW} />
      ) : mood === 'sad' ? (
        <path d="M98 148 Q110 140 122 148" stroke={INK} strokeWidth={SW} fill="none" strokeLinecap="round" />
      ) : mood === 'think' ? (
        <path d="M102 145 Q110 143 118 147" stroke={INK} strokeWidth={SW} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <path d="M94 140 Q110 162 126 140 Z" fill="#5B1B14" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M97 141 H123 L121 145 H99 Z" fill="#fff" />
        </g>
      )}
    </g>
  );
}

function Chhotu({ mood, holding }: { mood: Mood; holding: boolean }) {
  const arms = armsFor(mood, holding);
  const L: Body = { px: 66, py: 160, len: 44, thick: 15, fist: 11, sleeve: C.olive, skin: K_SKIN };
  const R: Body = { ...L, px: 154 };
  return (
    <g strokeLinejoin="round">
      {/* Big boots on skinny legs */}
      <path d="M84 254 H106 V274 H66 Q66 260 84 254 Z" fill={C.boot} stroke={INK} strokeWidth={SW} />
      <path d="M114 254 H136 Q154 260 154 274 H114 Z" fill={C.boot} stroke={INK} strokeWidth={SW} />
      <path d="M84 212 H136 L134 256 H114 L110 236 L106 256 H86 Z" fill={C.khaki} stroke={INK} strokeWidth={SW} />
      {/* Narrow torso */}
      <path d="M74 154 Q60 158 62 178 L68 214 H152 L158 178 Q160 158 146 154 L128 148 H92 Z" fill={C.olive} stroke={INK} strokeWidth={SW} />
      <path d="M96 148 L110 172 L124 148 Z" fill={C.shirt} stroke={INK} strokeWidth={SW} />
      <path d="M76 186 H98 V192 L87 196 L76 192 Z M122 186 H144 V192 L133 196 L122 192 Z" fill={C.olive} stroke={INK} strokeWidth={2.5} />
      <circle cx={110} cy={196} r={3.2} fill={C.gold} stroke={INK} strokeWidth={1.6} />
      <rect x={66} y={206} width={88} height={10} rx={3} fill={C.boot} stroke={INK} strokeWidth={SW} />
      <rect x={102} y={204} width={16} height={14} rx={3} fill="none" stroke={C.gold} strokeWidth={3} />
      <Arms b={L} side={-1} pose={arms.L} layer="mid" />
      <Arms b={R} side={1} pose={arms.R} layer="mid" />
      {/* Head and an oversized helmet */}
      <ellipse cx={62} cy={112} rx={8} ry={11} fill={K_SKIN} stroke={INK} strokeWidth={SW} />
      <ellipse cx={158} cy={112} rx={8} ry={11} fill={K_SKIN} stroke={INK} strokeWidth={SW} />
      <path d="M62 96 Q62 162 110 164 Q158 162 158 96 Z" fill={K_SKIN} stroke={INK} strokeWidth={SW} />
      <ChhotuFace mood={mood} />
      <g transform="rotate(-5 110 70)">
        <path d="M52 92 Q48 22 110 20 Q172 22 168 92 Z" fill={C.olive} stroke={INK} strokeWidth={SW} />
        <path d="M70 44 Q82 28 102 24" stroke={C.oliveL} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M40 96 Q110 72 180 96 Q184 106 172 106 Q110 86 48 106 Q36 106 40 96 Z" fill={C.oliveD} stroke={INK} strokeWidth={SW} />
        <path d="M62 60 q8 -8 16 0 q-8 6 -16 0 Z M130 46 q10 -6 18 2 q-10 6 -18 -2 Z" fill={C.oliveD} />
      </g>
      <Arms b={L} side={-1} pose={arms.L} layer="front" />
      <Arms b={R} side={1} pose={arms.R} layer="front" />
    </g>
  );
}

/**
 * A guide character. Bobs while idle, hops when cheering, slumps when sad, shakes when shouting.
 * `holding` swings the viewer's-left fist out to grip a sign or speech panel beside it.
 */
export function Character({ who = 'ustaad', mood = 'happy', size = 160, holding = false, className }: { who?: Who; mood?: Mood; size?: number; holding?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const bob = reduce
    ? {}
    : mood === 'cheer'
      ? { y: [0, -16, 0], transition: { duration: 0.55, repeat: Infinity, ease: 'easeOut' as const } }
      : mood === 'sad'
        ? { y: [3, 6, 3], transition: { duration: 2.4, repeat: Infinity } }
        : mood === 'shout'
          ? { x: [0, -2, 2, 0], transition: { duration: 0.25, repeat: Infinity, repeatDelay: 1.2 } }
          : { y: [0, -4, 0], transition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' as const } };
  return (
    <motion.svg viewBox="0 0 220 282" width={size} height={(size * 282) / 220} className={className} animate={bob} style={{ overflow: 'visible' }} aria-hidden>
      <ellipse cx={110} cy={276} rx={66} ry={6} fill="#000" opacity={0.28} />
      {who === 'ustaad' ? <Ustaad mood={mood} holding={holding} /> : <Chhotu mood={mood} holding={holding} />}
    </motion.svg>
  );
}
