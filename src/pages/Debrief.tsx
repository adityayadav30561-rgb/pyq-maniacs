import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Character, type Mood } from '../components/guide/Characters';
import { Confetti, CountUp, Reveal } from '../components/ui';
import { MARKING, fmtClock, testById, testQuestions, type Attempt } from '../data/content';
import { SUBJECTS, subjectById } from '../data/subjects';
import { useGame } from '../store/game';

const NONE: Attempt[] = [];

function grade(pct: number): { name: string; mood: Mood; line: string } {
  if (pct >= 0.85) return { name: 'Sharpshooter', mood: 'cheer', line: 'Exceptional. The selection board would be proud.' };
  if (pct >= 0.65) return { name: 'Marksman', mood: 'happy', line: 'Strong showing. Tighten the weak sections and you are there.' };
  if (pct >= 0.4) return { name: 'Rifleman', mood: 'think', line: 'Decent. Review every wrong answer below before your next attempt.' };
  return { name: 'Recruit', mood: 'sad', line: 'Rough day on the range. Drill the PYQs, then come back stronger.' };
}

export default function Debrief() {
  const { id = '' } = useParams();
  const t = testById(id);
  const attempts = useGame((s) => s.attempts[id]) ?? NONE;
  const [filter, setFilter] = React.useState<'all' | 'wrong' | 'skipped'>('all');
  if (!t || !attempts.length) return <Navigate to="/tests" replace />;
  const a = attempts[attempts.length - 1];
  const qs = testQuestions(t);
  const pct = Math.max(0, a.score) / a.max;
  const g = grade(pct);
  const xp = Math.max(10, Math.round(a.score * 2)) + 25;

  const bySubject = SUBJECTS.map((s) => {
    const idx = qs.map((q, k) => (q.subject === s.id ? k : -1)).filter((k) => k >= 0);
    const right = idx.filter((k) => a.answers[k] === qs[k].a).length;
    return { s, n: idx.length, right };
  }).filter((x) => x.n);

  const rows = qs.map((q, k) => ({ q, k, ans: a.answers[k] })).filter(({ q, ans }) =>
    filter === 'all' ? true : filter === 'skipped' ? ans == null : ans != null && ans !== q.a);

  return (
    <div className="wrap page" style={{ maxWidth: 980 }}>
      {pct >= 0.65 && <Confetti />}
      <motion.div className="panel" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ padding: 28, overflow: 'hidden' }}>
        <div className="hazard" style={{ position: 'absolute', top: 0, left: 0, right: 0, borderRadius: 0, height: 6 }} />
        <div className="row" style={{ gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <Character who={pct >= 0.4 ? 'chhotu' : 'ustaad'} mood={g.mood} size={140} />
          <div className="grow" style={{ minWidth: 240 }}>
            <div className="eyebrow">Debrief · {t.codename}</div>
            <h1 style={{ fontSize: 40, margin: '6px 0' }}>{t.title}</h1>
            <motion.div initial={{ scale: 0, rotate: -15 }} animate={{ scale: 1, rotate: -3 }} transition={{ delay: 0.6, type: 'spring', stiffness: 300 }}
              style={{ display: 'inline-block', padding: '6px 16px', border: '3px solid var(--gold)', borderRadius: 10, fontFamily: 'var(--display)', fontSize: 24, color: 'var(--gold)', margin: '6px 0' }}>
              GRADE: {g.name.toUpperCase()}
            </motion.div>
            <p className="muted" style={{ margin: '8px 0 0' }}>{g.line}</p>
          </div>
          <div className="center">
            <div className="big-num" style={{ fontSize: 64, color: 'var(--gold)' }}><CountUp value={a.score} decimals={2} /></div>
            <div className="muted cond" style={{ fontWeight: 800 }}>OUT OF {a.max}</div>
          </div>
        </div>
        <div className="grid g4" style={{ marginTop: 22 }}>
          {[
            { l: 'Correct', v: a.correct, c: 'var(--green)', sub: `+${(a.correct * MARKING.correct).toFixed(0)} marks` },
            { l: 'Wrong', v: a.wrong, c: 'var(--red)', sub: `${(a.wrong * MARKING.wrong).toFixed(2)} marks` },
            { l: 'Skipped', v: a.skipped, c: 'var(--muted)', sub: '0 marks' },
            { l: 'Time', v: fmtClock(a.secs), c: 'var(--sand)', sub: `+${xp} XP earned` },
          ].map((s, k) => (
            <motion.div key={s.l} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 + k * 0.1, type: 'spring' }} style={{ background: '#0b0f08', borderRadius: 14, padding: 14, border: '2px solid var(--line)' }}>
              <div className="muted cond" style={{ fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: 13 }}>{s.l}</div>
              <div className="big-num" style={{ color: s.c, fontSize: 36 }}>{s.v}</div>
              <div className="muted cond" style={{ fontWeight: 700 }}>{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Reveal>
        <div className="panel" style={{ marginTop: 18 }}>
          <div className="eyebrow">Subject breakdown</div>
          <div className="col" style={{ marginTop: 12, gap: 12 }}>
            {bySubject.map(({ s, n, right }, k) => (
              <div key={s.id} className="row" style={{ gap: 12 }}>
                <span style={{ width: 230, fontWeight: 700 }} className="cond">{s.icon} {s.name}</span>
                <div className="grow" style={{ height: 22, background: '#0b0f08', borderRadius: 8, border: '2px solid var(--line)', overflow: 'hidden' }}>
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${(right / n) * 100}%` }} viewport={{ once: true }} transition={{ delay: k * 0.08, duration: 0.8 }} style={{ height: '100%', background: s.color }} />
                </div>
                <span className="cond" style={{ width: 50, textAlign: 'right', fontWeight: 800 }}>{right}/{n}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="row" style={{ margin: '28px 0 12px', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <h2 style={{ fontSize: 28 }}>Answer review</h2>
        <div className="row" style={{ gap: 6 }}>
          {(['all', 'wrong', 'skipped'] as const).map((f) => <button key={f} className={`btn sm ${filter === f ? '' : 'ghost'}`} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
      </div>
      <div className="col">
        {rows.map(({ q, k, ans }) => {
          const ok = ans === q.a;
          const s = subjectById(q.subject);
          return (
            <Reveal key={q.id} y={14}>
              <div className="panel" style={{ padding: 16, borderLeft: `6px solid ${ans == null ? 'var(--line2)' : ok ? 'var(--green)' : 'var(--red)'}` }}>
                <div className="row" style={{ gap: 8, marginBottom: 6 }}>
                  <b className="cond" style={{ fontSize: 18 }}>Q{k + 1}</b><span className="tag plain">{s.short}</span>
                  <span className="grow" />
                  <span className={`tag ${ans == null ? 'plain' : ok ? 'green' : 'red'}`}>{ans == null ? 'Skipped' : ok ? `+${MARKING.correct}` : MARKING.wrong}</span>
                </div>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>{q.q}</div>
                <div style={{ fontSize: 15 }}>
                  {ans != null && !ok && <div style={{ color: '#ff8a80' }}>✗ Your answer: {q.o[ans]}</div>}
                  <div style={{ color: '#a5e88a' }}>✓ Correct: {q.o[q.a]}</div>
                  <div className="muted" style={{ marginTop: 4 }}>{q.e}</div>
                </div>
              </div>
            </Reveal>
          );
        })}
        {!rows.length && <p className="muted center">Nothing here. 🎯</p>}
      </div>

      <div className="row" style={{ justifyContent: 'center', gap: 12, marginTop: 26, flexWrap: 'wrap' }}>
        <Link to={`/test/${t.id}`} className="btn">Reattempt</Link>
        <Link to="/tests" className="btn ghost">All tests</Link>
        <Link to="/hq" className="btn olive">HQ</Link>
      </div>
    </div>
  );
}
