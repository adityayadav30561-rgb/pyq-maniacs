import React from 'react';
import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Insignia } from './insignia/Insignia';
import { Star } from './insignia/svgParts';
import { Character } from './guide/Characters';
import { Icon } from './Icon';
import { useGame } from '../store/game';
import { fmt, rankById, rankProgress } from '../data/ranks';

/** Counts up to a number with a spring. */
export function CountUp({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const sp = useSpring(0, { stiffness: 60, damping: 18 });
  const txt = useTransform(sp, (v) => (decimals ? v.toFixed(decimals) : fmt(Math.round(v))));
  React.useEffect(() => { sp.set(value); }, [value, sp]);
  return <motion.span>{txt}</motion.span>;
}

export function XpBar({ pct, height = 18 }: { pct: number; height?: number }) {
  return (
    <div className="xpbar" style={{ height }}>
      <motion.div className="fill" initial={{ width: 0 }} animate={{ width: `${Math.max(3, pct * 100)}%` }} transition={{ type: 'spring', stiffness: 70, damping: 16 }} />
    </div>
  );
}

/** The player's rank, insignia and progress to the next promotion. */
export function RankCard({ compact = false }: { compact?: boolean }) {
  const xp = useGame((s) => s.xp);
  const { cur, next, pct, into, span } = rankProgress(xp);
  return (
    <div className="row" style={{ gap: compact ? 12 : 20, alignItems: 'center' }}>
      <motion.div whileHover={{ rotate: [-4, 4, 0], scale: 1.06 }} style={{ flex: 'none' }}>
        <Insignia rank={cur.id} size={compact ? 46 : 74} />
      </motion.div>
      <div className="grow">
        <div className="eyebrow" style={{ fontSize: 12 }}>{cur.gazetted ? 'Gazetted officer' : 'Current rank'}</div>
        <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontStretch: '112%', fontSize: compact ? 20 : 'clamp(22px, 4vw, 28px)', margin: '2px 0 10px' }}>{cur.name}</div>
        <XpBar pct={pct} />
        <div className="row cond" style={{ justifyContent: 'space-between', marginTop: 6, fontWeight: 700, fontSize: 15 }}>
          <span><CountUp value={xp} /> XP</span>
          <span className="muted">{next ? `${fmt(span - into)} XP to ${next.abbr}` : 'Top of the ladder'}</span>
        </div>
      </div>
    </div>
  );
}

/** A burst of confetti: paper bits in tricolour and brass. */
export function Confetti({ count = 80 }: { count?: number }) {
  const reduce = useReducedMotion();
  const bits = React.useMemo(() => Array.from({ length: count }, (_, i) => ({
    i, x: (Math.random() - 0.5) * 900, y: -200 - Math.random() * 500, r: Math.random() * 720 - 360,
    c: ['#FF9933', '#FFFFFF', '#138808', '#E8BD4C', '#E0463C', '#5B7FF0'][i % 6], w: 6 + Math.random() * 8, d: 1.6 + Math.random() * 1.6,
  })), [count]);
  if (reduce) return null;
  return (
    <div aria-hidden style={{ position: 'fixed', left: '50%', top: '55%', pointerEvents: 'none', zIndex: 120 }}>
      {bits.map((b) => (
        <motion.div key={b.i}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{ x: [0, b.x * 0.6, b.x], y: [0, b.y, b.y + 900], rotate: b.r * 3, opacity: [1, 1, 0] }}
          transition={{ duration: b.d, ease: 'easeOut', times: [0, 0.35, 1] }}
          style={{ position: 'absolute', width: b.w, height: b.w * 0.45, background: b.c, borderRadius: 2 }}
        />
      ))}
    </div>
  );
}

/** "+25 XP" pop-ups that fly up from the top-right whenever XP is awarded. */
export function XpPopups() {
  const events = useGame((s) => s.xpEvents);
  const drop = useGame((s) => s.dropXpEvent);
  React.useEffect(() => {
    if (!events.length) return;
    const t = setTimeout(() => drop(events[0].id), 1800);
    return () => clearTimeout(t);
  }, [events, drop]);
  return (
    <div style={{ position: 'fixed', top: 80, right: 18, zIndex: 90, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end', pointerEvents: 'none' }}>
      <AnimatePresence>
        {events.slice(0, 4).map((e) => (
          <motion.div key={e.id}
            initial={{ opacity: 0, y: 30, scale: 0.5 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -40, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            className="chip" style={{ borderColor: 'var(--gold-l)', background: '#fff', fontSize: 17, boxShadow: '0 8px 20px rgba(30,36,22,.15)' }}
          >
            <Star size={22} /> <span style={{ color: 'var(--gold)' }}>+{e.amount} XP</span>
            {e.label && <span className="muted" style={{ fontSize: 15, fontWeight: 600 }}>{e.label}</span>}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/** Full-screen promotion ceremony: the new insignia drops in, Ustaad salutes, confetti flies. */
export function PromotionCeremony() {
  const pending = useGame((s) => s.pendingPromotion);
  const clear = useGame((s) => s.clearPromotion);
  const callsign = useGame((s) => s.callsign);
  const rank = pending ? rankById(pending) : null;
  return (
    <AnimatePresence>
      {rank && (
        <motion.div key={rank.id} role="dialog" aria-label="Promotion"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'grid', placeItems: 'center', background: 'var(--olive)', color: 'var(--on-olive)', padding: 20 }}
        >
          <Confetti />
          <div className="center" style={{ position: 'relative', maxWidth: 560 }}>
            <motion.div className="eyebrow" style={{ color: 'var(--gold-l)' }} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>Promotion order</motion.div>
            <motion.h1 initial={{ scale: 3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 180, damping: 12, delay: 0.3 }}
              style={{ fontSize: 'clamp(40px, 8vw, 68px)', color: '#fff' }}>
              Promoted
            </motion.h1>
            <div className="row" style={{ justifyContent: 'center', alignItems: 'flex-end', gap: 10, margin: '18px 0 8px' }}>
              <motion.div initial={{ x: -120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.1, type: 'spring' }}>
                <Character who="ustaad" mood="salute" size={130} />
              </motion.div>
              <motion.div initial={{ y: -500, rotate: -30 }} animate={{ y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 9, delay: 0.6 }}>
                <Insignia rank={rank.id} size={110} />
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }}>
              <h2 style={{ fontSize: 34 }}>{rank.name}</h2>
              <p style={{ fontSize: 17, opacity: 0.85 }}>
                {callsign || 'Recruit'}, you've earned your {rank.abbr} insignia. Unlocked: {rank.perk}
              </p>
              <button className="btn lg gold" onClick={clear}>Jai Hind</button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Pop-in on scroll for sections and cards. */
export function Reveal({ children, delay = 0, y = 30, className, style }: { children: React.ReactNode; delay?: number; y?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <motion.div className={className} style={style}
      initial={{ opacity: 0, y, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 160, damping: 18, delay }}>
      {children}
    </motion.div>
  );
}

/** Page title with a character beside it. */
export function PageHead({ eyebrow, title, sub, who = 'ustaad', mood = 'happy', right }: { eyebrow: string; title: string; sub?: React.ReactNode; who?: 'ustaad' | 'chhotu'; mood?: Parameters<typeof Character>[0]['mood']; right?: React.ReactNode }) {
  return (
    <div className="row" style={{ alignItems: 'flex-end', gap: 16, marginBottom: 22, flexWrap: 'wrap' }}>
      <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }} className="hide-sm">
        <Character who={who} mood={mood} size={76} />
      </motion.div>
      <div className="grow">
        <motion.div className="eyebrow" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>{eyebrow}</motion.div>
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 }} style={{ fontSize: 'clamp(28px, 4.4vw, 40px)', margin: '6px 0 4px' }}>{title}</motion.h1>
        {sub && <motion.p className="muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} style={{ margin: 0, fontSize: 17 }}>{sub}</motion.p>}
      </div>
      {right}
    </div>
  );
}

/** Lock overlay for enrolled-only content when previewing as a visitor. */
export function Locked({ small }: { small?: boolean }) {
  return (
    <div className="lock">
      <div>
        <div style={{ color: 'var(--olive)', display: 'flex', justifyContent: 'center', marginBottom: 4 }}><Icon name="lock" size={small ? 22 : 28} /></div>
        <div className="cond" style={{ fontWeight: 700, fontSize: small ? 13 : 14 }}>Enrolled students only</div>
      </div>
    </div>
  );
}

export const SampleBadge = () => <span className="tag plain" title="Sample content for the design demo. Real PYQs arrive later.">Sample</span>;
