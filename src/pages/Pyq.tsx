import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GuideTour, ReplayGuide } from '../components/guide/Guide';
import { Locked, PageHead, Reveal, XpBar } from '../components/ui';
import { SUBJECTS } from '../data/subjects';
import { PYQ_YEARS, QUESTIONS } from '../data/questions';
import { canAccess, useGame } from '../store/game';

const TOUR = [
  { who: 'ustaad' as const, mood: 'happy' as const, text: 'The **PYQ Arsenal**. Every previous-year question, loaded and ready. Pick a subject to drill.', target: '[data-tour="subjects"]' },
  { who: 'chhotu' as const, mood: 'think' as const, text: 'Or switch to **By year** and attack one paper at a time. That is how toppers do it!', target: '[data-tour="tabs"]' },
  { who: 'ustaad' as const, mood: 'shout' as const, text: 'Answer three in a row for a **combo**: 1.5x XP. Five in a row: **double XP**!' },
];

export default function Pyq() {
  const [tab, setTab] = React.useState<'subject' | 'year'>('subject');
  const solved = useGame((s) => s.solved);
  const viewAs = useGame((s) => s.viewAs);
  const total = QUESTIONS.length;
  const done = QUESTIONS.filter((q) => solved[q.id]).length;

  return (
    <div className="wrap page">
      <PageHead eyebrow="PYQ Arsenal" title="Previous Year Questions" who="ustaad" mood="happy"
        sub={<>Every question as an MCQ with an explanation. <b style={{ color: 'var(--sand)' }}>{done}/{total}</b> cleared.</>}
        right={<div className="row" style={{ gap: 10 }}><ReplayGuide tourKey="pyq" /><Link to="/pyq/practice?mix=1" className="btn">Mixed drill</Link></div>} />

      <div className="row" data-tour="tabs" style={{ gap: 4, padding: 4, background: 'var(--bg2)', borderRadius: 12, width: 'fit-content', marginBottom: 20 }}>
        {(['subject', 'year'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} style={{ position: 'relative', padding: '8px 18px', border: 0, background: 'transparent', cursor: 'pointer', fontFamily: 'var(--cond)', fontWeight: 600, fontSize: 15, color: tab === t ? 'var(--ink)' : 'var(--muted)' }}>
            {tab === t && <motion.span layoutId="pyqtab" style={{ position: 'absolute', inset: 0, background: '#fff', borderRadius: 9, zIndex: 0, boxShadow: '0 1px 3px rgba(30,36,22,.12)' }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span style={{ position: 'relative' }}>By {t}</span>
          </button>
        ))}
      </div>

      {tab === 'subject' ? (
        <div className="grid g3" data-tour="subjects">
          {SUBJECTS.map((s, i) => {
            const qs = QUESTIONS.filter((q) => q.subject === s.id);
            const cleared = qs.filter((q) => solved[q.id]).length;
            const free = qs.filter((q) => q.access === 'free').length;
            const open = qs.filter((q) => canAccess(q.access, viewAs)).length;
            return (
              <Reveal key={s.id} delay={i * 0.05}>
                <Link to={`/pyq/practice?subject=${s.id}`}>
                  <div className="panel hover" style={{ height: '100%' }}>
                    <div className="row" style={{ gap: 12 }}>
                      <span style={{ fontSize: 24, width: 44, height: 44, borderRadius: 12, display: 'grid', placeItems: 'center', background: 'var(--olive-l)', flex: 'none' }}>{s.icon}</span>
                      <h3 style={{ fontSize: 18 }}>{s.name}</h3>
                    </div>
                    <div className="muted" style={{ fontSize: 14, margin: '12px 0 10px' }}>
                      {qs.length} questions · {free} free{viewAs === 'visitor' && open < qs.length ? ` · ${qs.length - open} locked 🔒` : ''}
                    </div>
                    <XpBar pct={cleared / qs.length} height={8} />
                    <div className="row cond" style={{ justifyContent: 'space-between', marginTop: 10, fontWeight: 600, fontSize: 14 }}>
                      <span className="muted">{cleared}/{qs.length} done</span>
                      <span style={{ color: 'var(--olive)', fontWeight: 700 }}>Practise →</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      ) : (
        <div className="grid g4">
          {PYQ_YEARS.map((y, i) => {
            const qs = QUESTIONS.filter((q) => q.year === y);
            const cleared = qs.filter((q) => solved[q.id]).length;
            const locked = viewAs === 'visitor' && qs.every((q) => q.access === 'enrolled');
            return (
              <Reveal key={y} delay={i * 0.03}>
                <Link to={locked ? '#' : `/pyq/practice?year=${y}`} onClick={(e) => locked && e.preventDefault()}>
                  <motion.div className="panel center hover" style={{ overflow: 'hidden' }}>
                    {locked && <Locked small />}
                    <div className="eyebrow" style={{ fontSize: 12 }}>CAPF AC</div>
                    <div className="big-num" style={{ fontSize: 48, color: cleared === qs.length ? 'var(--green)' : 'var(--sand)' }}>{y}</div>
                    <div className="muted" style={{ fontSize: 14, marginTop: 6 }}>{qs.length} questions · {cleared} done</div>
                  </motion.div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      )}

      <p className="muted" style={{ marginTop: 22, fontSize: 14 }}>Design preview: questions are samples and the year tags are placeholders until the real PYQs are loaded.</p>
      <GuideTour tourKey="pyq" steps={TOUR} />
    </div>
  );
}
