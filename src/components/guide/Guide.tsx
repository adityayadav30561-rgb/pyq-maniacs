import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Character, type Mood, type Who } from './Characters';
import { useGame } from '../../store/game';

export type Step = { who?: Who; mood?: Mood; text: string; target?: string };

const NAMES: Record<Who, string> = { ustaad: 'Ustaad', chhotu: 'Cadet Chhotu' };

/** Typewriter text. `**bold**` spans are bolded. */
function Typewriter({ text }: { text: string }) {
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    setN(0);
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setN(text.length); return; }
    const id = setInterval(() => setN((v) => (v >= text.length ? (clearInterval(id), v) : v + 2)), 16);
    return () => clearInterval(id);
  }, [text]);
  const parts = text.split('**');
  let left = n;
  return (
    <span>
      {parts.map((p, i) => {
        const shown = p.slice(0, Math.max(0, left));
        left -= p.length;
        return i % 2 ? <b key={i}>{shown}</b> : <React.Fragment key={i}>{shown}</React.Fragment>;
      })}
    </span>
  );
}

/** Gold ring around the element a step talks about; the rest of the page dims. */
function Spotlight({ selector }: { selector?: string }) {
  const [rect, setRect] = React.useState<DOMRect | null>(null);
  React.useEffect(() => {
    if (!selector) { setRect(null); return; }
    const el = document.querySelector(selector);
    if (!el) { setRect(null); return; }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const update = () => setRect(el.getBoundingClientRect());
    update();
    const t = setInterval(update, 120);
    window.addEventListener('resize', update);
    return () => { clearInterval(t); window.removeEventListener('resize', update); };
  }, [selector]);
  if (!rect) return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'fixed', inset: 0, background: 'rgba(5,7,4,.55)', zIndex: 70 }} />;
  const pad = 10;
  return (
    <motion.div
      initial={false}
      animate={{ left: rect.left - pad, top: rect.top - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 }}
      transition={{ type: 'spring', stiffness: 200, damping: 24 }}
      style={{ position: 'fixed', zIndex: 70, borderRadius: 22, border: '3px solid var(--gold)', boxShadow: '0 0 0 9999px rgba(5,7,4,.62), 0 0 30px rgba(232,189,76,.6)', pointerEvents: 'none' }}
    >
      <motion.div animate={{ opacity: [0.2, 0.7, 0.2] }} transition={{ repeat: Infinity, duration: 1.4 }} style={{ position: 'absolute', inset: -8, borderRadius: 28, border: '2px solid var(--gold)' }} />
    </motion.div>
  );
}

/**
 * A guided tour. Runs once per `tourKey` on the first visit; `<ReplayGuide>` restarts it.
 */
export function GuideTour({ tourKey, steps, delay = 600 }: { tourKey: string; steps: Step[]; delay?: number }) {
  const seen = useGame((s) => s.tours[tourKey]);
  const mark = useGame((s) => s.markTour);
  const [i, setI] = React.useState(0);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (seen) { setOpen(false); return; }
    setI(0);
    const t = setTimeout(() => setOpen(true), delay);
    return () => clearTimeout(t);
  }, [seen, delay]);

  const close = () => { setOpen(false); mark(tourKey); };
  const step = steps[i];
  const who = step?.who ?? 'ustaad';

  // Smaller on phones; the right margin leaves room for a raised arm.
  const guideSize = (who === 'ustaad' ? 150 : 130) * (typeof window !== 'undefined' && window.innerWidth < 600 ? 0.72 : 1);
  return (
    <AnimatePresence>
      {open && step && (
        <motion.div key="tour" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Spotlight selector={step.target} />
          <motion.div
            key={i}
            initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            style={{ position: 'fixed', zIndex: 80, left: 16, right: 16, bottom: 14, display: 'flex', alignItems: 'flex-end', maxWidth: 680, pointerEvents: 'none' }}
          >
            {/* The guide stands to the right and holds the panel up, like a sign. */}
            <div className="speech" style={{ pointerEvents: 'auto', marginBottom: 46, flex: 1, minWidth: 0, position: 'relative', zIndex: 1 }}>
              <div className="who">{NAMES[who]}</div>
              <div style={{ minHeight: 48 }}><Typewriter text={step.text} /></div>
              <div className="row" style={{ marginTop: 12, justifyContent: 'space-between', paddingRight: 14 }}>
                <div className="row tour-dots" style={{ gap: 5 }}>
                  {steps.map((_, k) => <span key={k} style={{ width: k === i ? 18 : 7, height: 7, borderRadius: 4, background: k === i ? '#7a4b00' : '#c3b78f', transition: 'width .2s' }} />)}
                </div>
                <div className="row" style={{ gap: 8 }}>
                  <button className="btn sm ghost" style={{ color: '#1d1405', boxShadow: '0 3px 0 #8f8466, inset 0 0 0 2px #8f8466' }} onClick={close}>Skip</button>
                  <button className="btn sm" onClick={() => (i + 1 < steps.length ? setI(i + 1) : close())}>{i + 1 < steps.length ? 'Next ›' : "Let's go!"}</button>
                </div>
              </div>
            </div>
            <motion.div initial={{ x: 60, rotate: 8 }} animate={{ x: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 14 }}
              style={{ flex: 'none', marginLeft: -4, marginRight: guideSize * 0.3, position: 'relative', zIndex: 2 }}>
              <Character who={who} mood={step.mood ?? 'happy'} holding size={guideSize} />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Small button that replays a page's tour. */
export function ReplayGuide({ tourKey, label = 'Guide me' }: { tourKey: string; label?: string }) {
  const mark = useGame((s) => s.markTour);
  return (
    <motion.button className="btn sm ghost" whileHover={{ rotate: -3 }} onClick={() => mark(tourKey, false)} title="Replay the guided tour">
      🎖️ {label}
    </motion.button>
  );
}
