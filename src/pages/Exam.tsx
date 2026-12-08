import React from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Character } from '../components/guide/Characters';
import { SampleBadge } from '../components/ui';
import { MARKING, fmtClock, scoreAttempt, testById, testQuestions } from '../data/content';
import { subjectById } from '../data/subjects';
import { canAccess, useGame } from '../store/game';

type Status = 'unseen' | 'seen' | 'answered' | 'review' | 'review-answered';
const STATUS_STYLE: Record<Status, { bg: string; fg: string; label: string }> = {
  unseen: { bg: '#0b0f08', fg: 'var(--muted)', label: 'Not visited' },
  seen: { bg: '#5a1f1a', fg: '#ffb3ab', label: 'Not answered' },
  answered: { bg: '#2f6b1c', fg: '#e5ffd8', label: 'Answered' },
  review: { bg: '#4b3584', fg: '#e3d8ff', label: 'Marked for review' },
  'review-answered': { bg: '#4b3584', fg: '#e3d8ff', label: 'Answered + marked' },
};

/** Briefing before the timer starts, with a 3-2-1 countdown. */
function Briefing({ onStart, title, codename, n, mins }: { onStart: () => void; title: string; codename: string; n: number; mins: number }) {
  const [count, setCount] = React.useState<number | null>(null);
  React.useEffect(() => {
    if (count == null) return;
    if (count === 0) { onStart(); return; }
    const t = setTimeout(() => setCount(count - 1), 700);
    return () => clearTimeout(t);
  }, [count, onStart]);
  return (
    <div className="wrap page" style={{ maxWidth: 760 }}>
      <AnimatePresence>
        {count != null && count > 0 && (
          <motion.div key={count} initial={{ scale: 3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.3, opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 90, display: 'grid', placeItems: 'center', background: 'rgba(8,10,6,.85)', fontFamily: 'var(--display)', fontSize: 180, color: 'var(--gold)', textShadow: '0 10px 0 #5a3f08' }}>
            {count}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="panel" style={{ padding: 28 }}>
        <div className="row" style={{ alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
          <Character who="ustaad" mood="shout" size={120} />
          <div className="grow">
            <div className="eyebrow">Mission briefing · {codename}</div>
            <h1 style={{ fontSize: 40, margin: '6px 0 12px' }}>{title}</h1>
            <ul style={{ lineHeight: 1.9, paddingLeft: 20, margin: 0, fontSize: 17 }}>
              <li><b>{n}</b> questions in <b>{mins} minutes</b>. The clock does not stop.</li>
              <li><b style={{ color: 'var(--green)' }}>+{MARKING.correct}</b> for a right answer, <b style={{ color: 'var(--red)' }}>{MARKING.wrong}</b> for a wrong one, 0 for skipped.</li>
              <li>Mark doubtful questions <b style={{ color: '#b9a3ff' }}>for review</b> and come back via the palette.</li>
              <li>The test submits itself when time runs out.</li>
            </ul>
          </div>
        </div>
        <div className="row" style={{ justifyContent: 'flex-end', gap: 12, marginTop: 22 }}>
          <Link to="/tests" className="btn ghost">Abort</Link>
          <button className="btn lg red" onClick={() => setCount(3)}>Begin operation ›</button>
        </div>
      </div>
    </div>
  );
}

export default function Exam() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  const t = testById(id);
  const viewAs = useGame((s) => s.viewAs);
  const recordTest = useGame((s) => s.recordTest);
  const qs = React.useMemo(() => (t ? testQuestions(t) : []), [t]);
  const [started, setStarted] = React.useState(false);
  const [i, setI] = React.useState(0);
  const [answers, setAnswers] = React.useState<(number | null)[]>(() => qs.map(() => null));
  const [status, setStatus] = React.useState<Status[]>(() => qs.map((_, k) => (k === 0 ? 'seen' : 'unseen')));
  const [left, setLeft] = React.useState((t?.mins ?? 0) * 60);
  const [confirm, setConfirm] = React.useState(false);
  const startedAt = React.useRef(0);
  const submitted = React.useRef(false);

  const submit = React.useCallback(() => {
    if (!t || submitted.current) return;
    submitted.current = true;
    const secs = Math.round((Date.now() - startedAt.current) / 1000);
    recordTest(t.id, scoreAttempt(t, answers, secs));
    nav(`/debrief/${t.id}`, { replace: true });
  }, [t, answers, recordTest, nav]);

  React.useEffect(() => {
    if (!started) return;
    const id = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(id);
  }, [started]);
  React.useEffect(() => { if (started && left <= 0) submit(); }, [left, started, submit]);

  const start = React.useCallback(() => { startedAt.current = Date.now(); setStarted(true); }, []);

  if (!t) return <Navigate to="/tests" replace />;
  if (!canAccess(t.access, viewAs)) return <Navigate to="/tests" replace />;
  if (!started) return <Briefing onStart={start} title={t.title} codename={t.codename} n={qs.length} mins={t.mins} />;

  const q = qs[i];
  const sub = subjectById(q.subject);
  const go = (k: number) => {
    setStatus((st) => st.map((v, j) => (j === k && v === 'unseen' ? 'seen' : v)));
    setI(k);
  };
  const choose = (k: number) => {
    setAnswers((a) => a.map((v, j) => (j === i ? k : v)));
    setStatus((st) => st.map((v, j) => (j === i ? (v.startsWith('review') ? 'review-answered' : 'answered') : v)));
  };
  const clear = () => {
    setAnswers((a) => a.map((v, j) => (j === i ? null : v)));
    setStatus((st) => st.map((v, j) => (j === i ? (v.startsWith('review') ? 'review' : 'seen') : v)));
  };
  const toggleReview = () => setStatus((st) => st.map((v, j) => {
    if (j !== i) return v;
    const has = answers[i] != null;
    return v.startsWith('review') ? (has ? 'answered' : 'seen') : has ? 'review-answered' : 'review';
  }));
  const counts = { answered: answers.filter((a) => a != null).length, review: status.filter((s) => s.startsWith('review')).length };
  const danger = left <= 60;

  return (
    <div className="wrap page" style={{ paddingTop: 18 }}>
      {/* Exam header */}
      <div className="panel row" style={{ padding: '12px 18px', marginBottom: 16, flexWrap: 'wrap', gap: 12, position: 'sticky', top: 78, zIndex: 20 }}>
        <div className="grow">
          <div className="eyebrow" style={{ fontSize: 12 }}>{t.codename}</div>
          <b style={{ fontSize: 18 }}>{t.title}</b>
        </div>
        <motion.div className="chip" animate={danger ? { scale: [1, 1.12, 1] } : undefined} transition={{ repeat: Infinity, duration: 1 }}
          style={{ fontSize: 26, padding: '6px 16px', borderColor: danger ? 'var(--red)' : 'var(--gold)', color: danger ? '#ff8a80' : 'var(--gold)' }}>
          ⏱ {fmtClock(Math.max(0, left))}
        </motion.div>
        <button className="btn sm red" onClick={() => setConfirm(true)}>Submit</button>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: 16, alignItems: 'start' }} data-grid="stack">
        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div key={i} className="panel" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.18 }} style={{ padding: 24 }}>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
              <span className="tag" style={{ color: sub.color, borderColor: `${sub.color}88`, background: `${sub.color}22` }}>{sub.icon} {sub.short}</span>
              <SampleBadge />
              <span className="grow muted cond" style={{ textAlign: 'right', fontWeight: 700 }}>Question {i + 1} of {qs.length}</span>
            </div>
            <h2 style={{ fontFamily: 'var(--body)', fontWeight: 700, fontSize: 22, lineHeight: 1.4, marginBottom: 18 }}>{q.q}</h2>
            <div className="col" style={{ gap: 10 }}>
              {q.o.map((o, k) => (
                <motion.button key={k} className={`opt ${answers[i] === k ? 'picked' : ''}`} onClick={() => choose(k)} whileTap={{ scale: 0.98 }}>
                  <span className="key">{'ABCD'[k]}</span>{o}
                </motion.button>
              ))}
            </div>
            <div className="row" style={{ marginTop: 20, gap: 10, flexWrap: 'wrap' }}>
              <button className="btn sm ghost" disabled={i === 0} onClick={() => go(i - 1)}>‹ Prev</button>
              <button className="btn sm ghost" onClick={clear} disabled={answers[i] == null}>Clear</button>
              <button className="btn sm" style={{ ['--c' as string]: '#8d72e0', ['--c-d' as string]: '#4b3584', ['--t' as string]: '#fff' }} onClick={toggleReview}>
                {status[i].startsWith('review') ? 'Unmark' : 'Mark for review'}
              </button>
              <span className="grow" />
              {i + 1 < qs.length ? <button className="btn sm green" onClick={() => go(i + 1)}>Save & next ›</button> : <button className="btn sm red" onClick={() => setConfirm(true)}>Finish</button>}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Palette */}
        <div className="panel" style={{ position: 'sticky', top: 170 }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>Question palette</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, maxHeight: 300, overflowY: 'auto', padding: 2 }}>
            {qs.map((_, k) => {
              const st = STATUS_STYLE[status[k]];
              return (
                <motion.button key={k} onClick={() => go(k)} whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}
                  style={{ position: 'relative', aspectRatio: '1', borderRadius: 10, cursor: 'pointer', fontFamily: 'var(--cond)', fontWeight: 800, fontSize: 15, background: st.bg, color: st.fg, border: `2px solid ${k === i ? 'var(--gold)' : 'var(--line2)'}` }}>
                  {k + 1}
                  {status[k] === 'review-answered' && <span style={{ position: 'absolute', right: 2, bottom: 0, fontSize: 9 }}>✔</span>}
                </motion.button>
              );
            })}
          </div>
          <div className="col" style={{ gap: 6, marginTop: 14, fontSize: 14 }}>
            {(Object.keys(STATUS_STYLE) as Status[]).map((k) => (
              <div key={k} className="row" style={{ gap: 8 }}><span style={{ width: 16, height: 16, borderRadius: 5, background: STATUS_STYLE[k].bg, border: '2px solid var(--line2)' }} />{STATUS_STYLE[k].label}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Submit confirmation */}
      <AnimatePresence>
        {confirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, zIndex: 95, background: 'rgba(5,7,4,.8)', display: 'grid', placeItems: 'center', padding: 16 }}>
            <motion.div className="panel center" initial={{ scale: 0.7, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.7 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} style={{ maxWidth: 440, padding: 26 }}>
              <Character who="chhotu" mood={counts.answered === qs.length ? 'cheer' : 'think'} size={110} />
              <h2 style={{ margin: '6px 0 12px' }}>Submit the test?</h2>
              <div className="row" style={{ justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
                <span className="tag green">{counts.answered} answered</span>
                <span className="tag red">{qs.length - counts.answered} skipped</span>
                <span className="tag" style={{ color: '#c8b6ff', borderColor: '#4b3584', background: '#4b358433' }}>{counts.review} for review</span>
              </div>
              <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
                <button className="btn ghost" onClick={() => setConfirm(false)}>Keep going</button>
                <button className="btn red" onClick={submit}>Submit ›</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
