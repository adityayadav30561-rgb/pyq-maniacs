import { Link } from 'react-router-dom';
import { GuideTour, ReplayGuide } from '../components/guide/Guide';
import { Locked, PageHead, Reveal } from '../components/ui';
import { MARKING, TESTS, type Attempt, type Test } from '../data/content';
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
  const max = t.questions.length * MARKING.correct;
  const kind = t.kind === 'full' ? 'Full length' : t.kind === 'mini' ? 'Mini mock' : 'Sectional';
  return (
    <div className={`panel ${open ? 'hover' : ''}`} style={{ overflow: 'hidden', height: '100%', padding: big ? 28 : 20, display: 'flex', flexDirection: 'column' }}>
      {!open && <Locked />}
      <div className="row" style={{ gap: 8 }}>
        <span className="tag plain">{kind}</span>
        {t.access === 'free' && <span className="tag green">Free</span>}
      </div>
      <h3 style={{ fontSize: big ? 28 : 19, margin: '14px 0 6px' }}>{t.title.replace(/ Sectional$/, '')}</h3>
      {big && <p className="muted" style={{ margin: '0 0 6px' }}>{t.blurb}</p>}
      <div className="muted" style={{ fontSize: 14, marginBottom: 18 }}>
        {t.questions.length} questions · {t.mins} min · {max} marks
        {best != null && <> · <b style={{ color: 'var(--olive-d)' }}>Best {best}/{max}</b></>}
      </div>
      <div className="row" style={{ gap: 10, marginTop: 'auto' }}>
        <Link to={open ? `/test/${t.id}` : '#'} className={`btn ${big ? 'lg' : 'sm'}`}>{attempts.length ? 'Retake' : 'Start'}</Link>
        {attempts.length > 0 && <Link to={`/debrief/${t.id}`} className={`btn ghost ${big ? '' : 'sm'}`}>Last result</Link>}
      </div>
    </div>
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

      <p className="muted" style={{ marginTop: 16, fontSize: 14 }}>
        Real paper: 125 questions, 250 marks, 2 hours. +2 for a correct answer, −0.66 for a wrong one.
      </p>

      <h2 style={{ fontSize: 24, margin: '32px 0 14px' }}>By subject</h2>
      <div className="grid g3">
        {secs.map((t, i) => <Reveal key={t.id} delay={i * 0.05}><TestCard t={t} /></Reveal>)}
      </div>
      <GuideTour tourKey="tests" steps={TOUR} />
    </div>
  );
}
