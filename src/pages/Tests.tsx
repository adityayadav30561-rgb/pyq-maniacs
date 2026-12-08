import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GuideTour, ReplayGuide } from '../components/guide/Guide';
import { Locked, PageHead, Reveal } from '../components/ui';
import { MARKING, TESTS, type Attempt, type Test } from '../data/content';
import { subjectById } from '../data/subjects';
import { canAccess, useGame } from '../store/game';

const NONE: Attempt[] = [];
const TOUR = [
  { who: 'ustaad' as const, mood: 'shout' as const, text: 'Welcome to the **Test Range**. Exam conditions: a timer, +2 for right, **−0.66 for wrong**. Guess carefully!' },
  { who: 'chhotu' as const, mood: 'happy' as const, text: 'Start with the **Mini Mock**. After every test you get a full debrief, subject by subject.', target: '[data-tour="mini"]' },
];

function TestCard({ t, big }: { t: Test; big?: boolean }) {
  const attempts = useGame((s) => s.attempts[t.id]) ?? NONE;
  const viewAs = useGame((s) => s.viewAs);
  const open = canAccess(t.access, viewAs);
  const best = attempts.length ? Math.max(...attempts.map((a) => a.score)) : null;
  const sub = t.subject ? subjectById(t.subject) : null;
  const color = sub?.color ?? (t.kind === 'full' ? '#E0463C' : '#E8BD4C');
  const max = t.questions.length * MARKING.correct;
  return (
    <motion.div className="panel" whileHover={open ? { y: -6 } : undefined} style={{ overflow: 'hidden', height: '100%', borderTop: `6px solid ${color}`, padding: big ? 28 : 20 }}>
      {!open && <Locked />}
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <span className="tag" style={{ color, borderColor: `${color}88`, background: `${color}22` }}>{t.kind === 'full' ? '★ Full length' : t.kind === 'mini' ? 'Mini mock' : `${sub?.icon} Sectional`}</span>
        {t.access === 'free' ? <span className="tag green">Free</span> : <span className="tag plain">Enrolled</span>}
      </div>
      <div className="eyebrow" style={{ marginTop: 14, color }}>{t.codename}</div>
      <h3 style={{ fontSize: big ? 34 : 22, margin: '4px 0 8px' }}>{t.title}</h3>
      <p className="muted" style={{ margin: '0 0 14px' }}>{t.blurb}</p>
      <div className="row cond" style={{ gap: 16, fontWeight: 700, flexWrap: 'wrap', marginBottom: 16 }}>
        <span>📝 {t.questions.length} Qs</span><span>⏱ {t.mins} min</span><span>🎯 {max} marks</span>
        {best != null && <span style={{ color: 'var(--gold)' }}>🏆 Best {best}/{max}</span>}
      </div>
      <div className="row" style={{ gap: 10 }}>
        <Link to={open ? `/test/${t.id}` : '#'} className={`btn ${big ? 'lg red' : 'sm'}`}>{attempts.length ? 'Reattempt' : 'Begin'} ›</Link>
        {attempts.length > 0 && <Link to={`/debrief/${t.id}`} className={`btn ghost ${big ? '' : 'sm'}`}>Last debrief</Link>}
      </div>
    </motion.div>
  );
}

export default function Tests() {
  const full = TESTS.filter((t) => t.kind === 'full');
  const mini = TESTS.find((t) => t.kind === 'mini')!;
  const secs = TESTS.filter((t) => t.kind === 'sectional');
  return (
    <div className="wrap page">
      <PageHead eyebrow="Test Range" title="Mock Tests" who="ustaad" mood="shout"
        sub="Sectional drills and full-length mocks in real exam conditions."
        right={<ReplayGuide tourKey="tests" />} />

      <div className="grid g2" style={{ gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)' }} data-grid="stack">
        {full.map((t) => <Reveal key={t.id}><TestCard t={t} big /></Reveal>)}
        <Reveal delay={0.05}><div data-tour="mini" style={{ height: '100%' }}><TestCard t={mini} /></div></Reveal>
      </div>

      <div className="panel" style={{ marginTop: 18, display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="eyebrow">Real exam pattern</div>
        {['125 questions', '250 marks', '2 hours', '+2 correct', '−0.66 wrong', '0 for skipped'].map((x) => <span key={x} className="tag plain">{x}</span>)}
      </div>

      <h2 style={{ fontSize: 30, margin: '34px 0 14px' }}>Sectional drills</h2>
      <div className="grid g3">
        {secs.map((t, i) => <Reveal key={t.id} delay={i * 0.05}><TestCard t={t} /></Reveal>)}
      </div>
      <GuideTour tourKey="tests" steps={TOUR} />
    </div>
  );
}
