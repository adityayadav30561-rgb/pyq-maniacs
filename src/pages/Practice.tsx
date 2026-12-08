import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Character, type Mood } from '../components/guide/Characters';
import { Confetti, SampleBadge } from '../components/ui';
import { QUESTIONS, shuffle, type Question } from '../data/questions';
import { subjectById } from '../data/subjects';
import { canAccess, useGame } from '../store/game';

const PRAISE = ['Bullseye!', 'Sharp shooting!', 'Textbook!', 'On target!', 'Shabash!', 'Outstanding!'];
const CONSOLE = ['Regroup, recruit.', 'Shake it off.', 'Learn and move.', 'Next one is yours.'];

const multiplier = (combo: number) => (combo >= 5 ? 2 : combo >= 3 ? 1.5 : 1);

function useDeck(run: number): { deck: Question[]; title: string; lockedOut: number } {
  const [params] = useSearchParams();
  const viewAs = useGame((s) => s.viewAs);
  return React.useMemo(() => {
    const subject = params.get('subject');
    const year = params.get('year');
    let pool = QUESTIONS;
    let title = 'Mixed drill';
    if (subject) { pool = pool.filter((q) => q.subject === subject); title = subjectById(subject).name; }
    else if (year) { pool = pool.filter((q) => q.year === Number(year)); title = `CAPF ${year}`; }
    const open = pool.filter((q) => canAccess(q.access, viewAs));
    const deck = shuffle(open).slice(0, subject || year ? 12 : 10);
    return { deck, title, lockedOut: pool.length - open.length };
  }, [params, viewAs, run]);
}

export default function Practice() {
  const [run, setRun] = React.useState(0);
  const { deck, title, lockedOut } = useDeck(run);
  const record = useGame((s) => s.recordAnswer);
  const [i, setI] = React.useState(0);
  const [pick, setPick] = React.useState<number | null>(null);
  const [combo, setCombo] = React.useState(0);
  const [best, setBest] = React.useState(0);
  const [score, setScore] = React.useState({ right: 0, xp: 0 });
  const [shake, setShake] = React.useState(0);
  const [line, setLine] = React.useState('');

  React.useEffect(() => { setI(0); setPick(null); setCombo(0); setBest(0); setScore({ right: 0, xp: 0 }); }, [deck, run]);

  const q = deck[i];
  const finished = i >= deck.length;

  const answer = React.useCallback((k: number) => {
    if (pick != null || !q) return;
    setPick(k);
    const right = k === q.a;
    const nextCombo = right ? combo + 1 : 0;
    const xp = right ? Math.round(10 * multiplier(nextCombo)) : 0;
    setCombo(nextCombo);
    setBest((b) => Math.max(b, nextCombo));
    setScore((s) => ({ right: s.right + (right ? 1 : 0), xp: s.xp + xp }));
    setLine(right ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : CONSOLE[Math.floor(Math.random() * CONSOLE.length)]);
    if (!right) setShake((n) => n + 1);
    record(q.id, q.subject, right, xp);
  }, [pick, q, combo, record]);

  const next = React.useCallback(() => { setPick(null); setI((n) => n + 1); }, []);

  // Keyboard: A-D or 1-4 to answer, Enter for next.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = 'abcd'.indexOf(e.key.toLowerCase());
      const n = '1234'.indexOf(e.key);
      if (pick == null && (k >= 0 || n >= 0)) answer(k >= 0 ? k : n);
      else if (pick != null && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); next(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pick, answer, next]);

  if (!deck.length) {
    return (
      <div className="wrap page center">
        <Character who="ustaad" mood="sad" size={160} />
        <h2 style={{ marginTop: 10 }}>Nothing open here yet</h2>
        <p className="muted">{lockedOut ? `${lockedOut} questions here are for enrolled students.` : 'No questions match.'}</p>
        <Link to="/pyq" className="btn">Back to the Arsenal</Link>
      </div>
    );
  }

  if (finished) {
    const acc = score.right / deck.length;
    const mood: Mood = acc >= 0.8 ? 'cheer' : acc >= 0.5 ? 'happy' : 'think';
    return (
      <div className="wrap page" style={{ maxWidth: 720 }}>
        {acc >= 0.8 && <Confetti />}
        <motion.div className="panel center" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring' }} style={{ padding: 30 }}>
          <Character who={acc >= 0.5 ? 'chhotu' : 'ustaad'} mood={mood} size={150} />
          <div className="eyebrow" style={{ marginTop: 6 }}>Drill complete · {title}</div>
          <h1 style={{ fontSize: 46, margin: '6px 0 16px' }}>{acc >= 0.8 ? 'Outstanding!' : acc >= 0.5 ? 'Well fought!' : 'Back to the drawing board'}</h1>
          <div className="grid g3" style={{ marginBottom: 22 }}>
            {[{ l: 'Correct', v: `${score.right}/${deck.length}` }, { l: 'XP earned', v: `+${score.xp}` }, { l: 'Best combo', v: `${best}🔥` }].map((s, k) => (
              <motion.div key={s.l} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 + k * 0.12, type: 'spring' }} style={{ background: '#0b0f08', borderRadius: 14, padding: 14, border: '2px solid var(--line)' }}>
                <div className="big-num" style={{ color: k === 1 ? 'var(--gold)' : 'var(--sand)' }}>{s.v}</div>
                <div className="muted cond" style={{ fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.l}</div>
              </motion.div>
            ))}
          </div>
          <div className="row" style={{ justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => setRun((r) => r + 1)}>Drill again</button>
            <Link to="/pyq" className="btn ghost">Arsenal</Link>
            <Link to="/duel" className="btn red">Duel someone ⚔️</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const s = subjectById(q.subject);
  const right = pick != null && pick === q.a;
  const mult = multiplier(combo);

  return (
    <div className="wrap page" style={{ maxWidth: 860 }}>
      {/* Top bar: progress, combo, XP */}
      <div className="row" style={{ gap: 14, marginBottom: 18 }}>
        <Link to="/pyq" className="btn sm ghost" aria-label="Quit drill">✕</Link>
        <div className="grow row" style={{ gap: 4 }}>
          {deck.map((_, k) => (
            <motion.div key={k} className="grow" animate={{ scaleY: k === i ? 1.6 : 1 }}
              style={{ height: 10, borderRadius: 5, background: k < i ? 'var(--gold)' : k === i ? 'var(--khaki)' : 'var(--line)' }} />
          ))}
        </div>
        <motion.div key={combo} className="chip" initial={{ scale: 1.6 }} animate={{ scale: 1 }} style={{ borderColor: combo >= 3 ? '#ff9a3c' : 'var(--line)', color: combo >= 3 ? '#ffb46b' : undefined }}>
          {combo >= 3 ? '🔥' : '⚡'} {combo} {mult > 1 && <span style={{ color: 'var(--gold)' }}>x{mult}</span>}
        </motion.div>
        <div className="chip hide-sm">⭐ {score.xp}</div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={`${run}-${i}`} initial={{ x: 80, opacity: 0, rotate: 2 }} animate={{ x: 0, opacity: 1, rotate: 0 }} exit={{ x: -80, opacity: 0, rotate: -2 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
          <div key={shake} className={`panel ${shake && pick != null && !right ? 'shake' : ''}`} style={{ padding: 24, borderTop: `6px solid ${s.color}` }}>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
              <span className="tag" style={{ color: s.color, borderColor: `${s.color}88`, background: `${s.color}22` }}>{s.icon} {s.short}</span>
              <span className="tag plain">CAPF {q.year}</span>
              <SampleBadge />
              <span className="muted cond grow" style={{ textAlign: 'right', fontWeight: 700 }}>Q {i + 1} / {deck.length}</span>
            </div>
            <h2 style={{ fontFamily: 'var(--body)', fontWeight: 700, fontSize: 'clamp(20px, 3vw, 26px)', lineHeight: 1.35, marginBottom: 18 }}>{q.q}</h2>
            <div className="col" style={{ gap: 12 }}>
              {q.o.map((o, k) => {
                const cls = pick == null ? '' : k === q.a ? 'right' : k === pick ? 'wrong' : '';
                return (
                  <motion.button key={k} className={`opt ${cls}`} disabled={pick != null} onClick={() => answer(k)}
                    initial={{ opacity: 0, x: 20 }} animate={cls === 'right' ? { opacity: 1, x: 0, scale: [1, 1.04, 1] } : { opacity: 1, x: 0 }}
                    transition={{ delay: pick == null ? 0.08 * k : 0 }}>
                    <span className="key">{'ABCD'[k]}</span><span className="grow">{o}</span>
                    {cls === 'right' && <motion.span initial={{ scale: 0 }} animate={{ scale: 1, rotate: 360 }}>✅</motion.span>}
                    {cls === 'wrong' && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>❌</motion.span>}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Feedback from the guides */}
      <AnimatePresence>
        {pick != null && (
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} className="row" style={{ alignItems: 'flex-end', marginTop: 14, gap: 4 }}>
            <Character who={right ? 'chhotu' : 'ustaad'} mood={right ? (combo >= 3 ? 'cheer' : 'happy') : 'think'} size={100} />
            <div className="speech grow" style={{ marginBottom: 20, background: right ? '#dff5cf' : '#fbe1dc' }}>
              <div className="who" style={{ color: right ? 'var(--green-d)' : 'var(--red-d)' }}>
                {line} {right && <span>+{Math.round(10 * mult)} XP{mult > 1 ? ` (x${mult} combo)` : ''}</span>}
              </div>
              {q.e}
              <div className="row" style={{ justifyContent: 'flex-end', marginTop: 10 }}>
                <motion.button className={`btn sm ${right ? 'green' : ''}`} onClick={next} autoFocus animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1 }}>
                  {i + 1 < deck.length ? 'Next ›' : 'Finish'}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {pick == null && <p className="muted cond center" style={{ marginTop: 16, fontWeight: 600 }}>Tip: press A–D to answer, Enter for the next one.</p>}
    </div>
  );
}
