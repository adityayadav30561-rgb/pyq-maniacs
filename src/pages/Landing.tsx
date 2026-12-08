import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Character, type Mood } from '../components/guide/Characters';
import { GuideTour } from '../components/guide/Guide';
import { Insignia } from '../components/insignia/Insignia';
import { Confetti, Reveal } from '../components/ui';
import { Icon, type IconName } from '../components/Icon';
import { RANKS, fmt } from '../data/ranks';
import { QUESTIONS } from '../data/questions';
import { useGame } from '../store/game';

const FEATURES: { icon: IconName; title: string; text: string; to: string }[] = [
  { icon: 'target', title: 'PYQ practice', text: 'Every previous-year question as an MCQ, by subject or by year.', to: '/pyq' },
  { icon: 'test', title: 'Mock tests', text: 'Sectional and full-length papers with real marking and a timer.', to: '/tests' },
  { icon: 'duel', title: '1v1 duels', text: 'Ten questions against another aspirant. Fastest correct answer wins.', to: '/duel' },
  { icon: 'chat', title: 'Squad chat', text: 'Ask doubts and discuss current affairs with your batch.', to: '/squad' },
  { icon: 'medal', title: 'Ranks', text: 'Earn XP and get promoted from Constable to Director General.', to: '/ranks' },
  { icon: 'book', title: 'Notes library', text: 'Course PDFs and one-page revision sheets, sorted by subject.', to: '/library' },
];

const TOUR = [
  { who: 'ustaad' as const, mood: 'wave' as const, text: 'Welcome, recruit! I am **Ustaad**, your drill instructor. This is where CAPF Paper 1 aspirants train like soldiers.' },
  { who: 'chhotu' as const, mood: 'cheer' as const, text: "And I'm **Cadet Chhotu**! Every question you solve earns XP, and XP gets you **promoted**. I'm still a Constable 😅", target: '[data-tour="ladder"]' },
  { who: 'ustaad' as const, mood: 'think' as const, text: 'Test your nerve with a free question right here. No sign-up needed.', target: '[data-tour="try"]' },
  { who: 'ustaad' as const, mood: 'shout' as const, text: 'Ready to serve? Hit **Enlist** and pick your force. Fall in!', target: '[data-tour="cta"]' },
];

/** A staircase of insignia, Constable to DG, rising one after another. */
function RankStairs() {
  return (
    <motion.div data-tour="ladder" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.3 }}
      style={{ display: 'flex', alignItems: 'flex-end', gap: 6, justifyContent: 'safe center', padding: '10px 4px 0', overflowX: 'auto' }}>
      {RANKS.map((r, i) => (
        <motion.div key={r.id} className="center"
          variants={{ hide: { y: 120, opacity: 0 }, show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 220, damping: 14, delay: 0.1 + i * 0.07 } } }}
          whileHover={{ y: -6 }}
          style={{ marginBottom: i * 7, flex: 'none' }}>
          <Insignia rank={r.id} size={40} />
          <div className="cond" style={{ fontWeight: 700, fontSize: 11, marginTop: 2, color: r.gazetted ? 'var(--olive-d)' : 'var(--muted)' }}>{r.abbr}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}

/** One free question on the landing page: the hook. */
function TryOne() {
  const q = React.useMemo(() => QUESTIONS.find((x) => x.id === 'history-1')!, []);
  const [pick, setPick] = React.useState<number | null>(null);
  const right = pick === q.a;
  const mood: Mood = pick == null ? 'think' : right ? 'cheer' : 'sad';
  return (
    <div className="panel" data-tour="try" style={{ padding: 28, overflow: 'hidden' }}>
      {pick != null && right && <Confetti count={60} />}
      <div className="row" style={{ alignItems: 'flex-start', gap: 18, flexWrap: 'wrap' }}>
        <div className="grow" style={{ minWidth: 260 }}>
          <div className="row" style={{ gap: 8, marginBottom: 12 }}><span className="tag plain">History of India</span></div>
          <h3 style={{ fontFamily: 'var(--body)', fontWeight: 600, fontStretch: '100%', fontSize: 20, lineHeight: 1.4, letterSpacing: 0 }}>{q.q}</h3>
          <div className="grid g2" style={{ marginTop: 16, gap: 12 }}>
            {q.o.map((o, i) => {
              const cls = pick == null ? '' : i === q.a ? 'right' : i === pick ? 'wrong' : '';
              return (
                <motion.button key={i} className={`opt ${cls}`} disabled={pick != null} onClick={() => setPick(i)} whileTap={{ scale: 0.97 }}>
                  <span className="key">{'ABCD'[i]}</span>{o}
                </motion.button>
              );
            })}
          </div>
          {pick != null && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: 16 }}>
              <p style={{ margin: '0 0 12px' }}><b style={{ color: right ? 'var(--green)' : 'var(--red)' }}>{right ? 'Correct.' : 'Not quite.'}</b> {q.e}</p>
              <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
                <Link to="/enlist" className="btn sm">Practise more</Link>
                <button className="btn sm ghost" onClick={() => setPick(null)}>Try again</button>
              </div>
            </motion.div>
          )}
        </div>
        <div className="hide-sm" style={{ flex: 'none' }}>
          <Character who="chhotu" mood={mood} size={130} />
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  const enlisted = useGame((s) => s.enlisted);
  const start = enlisted ? '/hq' : '/enlist';
  const lines = ['Solve PYQs.', 'Win duels.', 'Get promoted.'];
  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="tag">CAPF AC · Paper 1</span>
            <h1 style={{ fontSize: 'clamp(40px, 5.6vw, 68px)', margin: '20px 0 18px', lineHeight: 1.02 }}>
              {lines.map((l, i) => (
                <motion.span key={l} style={{ display: 'block', whiteSpace: 'nowrap', color: i === 2 ? 'var(--olive)' : undefined }}
                  initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.15, type: 'spring', stiffness: 200, damping: 18 }}>
                  {l}
                </motion.span>
              ))}
            </h1>
            <p className="muted" style={{ fontSize: 19, maxWidth: 480, margin: 0 }}>
              Practise previous-year questions, take timed mocks, and climb 13 ranks from Constable to DG.
            </p>
            <div className="row" data-tour="cta" style={{ gap: 12, marginTop: 30, flexWrap: 'wrap' }}>
              <Link to={start} className="btn lg">{enlisted ? 'Go to HQ' : 'Start practising'} <Icon name="arrow" size={20} /></Link>
              <a href="#try" onClick={(e) => { e.preventDefault(); document.getElementById('try')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }} className="btn lg ghost">Try a question</a>
            </div>
          </div>

          <div className="hero-art" aria-hidden>
            <div style={{ position: 'absolute', left: '50%', top: '50%', width: 340, height: 340, transform: 'translate(-50%, -54%)', borderRadius: '50%', background: 'var(--olive-l)' }} />
            <motion.div style={{ position: 'absolute', left: '10%', bottom: 24 }} initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', delay: 0.3 }}>
              <Character who="ustaad" mood="salute" size={200} />
            </motion.div>
            <motion.div style={{ position: 'absolute', right: '8%', bottom: 24 }} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', delay: 0.45 }}>
              <Character who="chhotu" mood="wave" size={158} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------- What's inside ---------- */}
      <section className="band section">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">What's inside</div>
            <h2>Everything for Paper 1, in one place</h2>
          </div>
          <div className="grid g3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.04} y={16}>
                <Link to={enlisted ? f.to : '/enlist'} style={{ display: 'block', height: '100%' }}>
                  <div className="panel hover tile">
                    <div className="ico"><Icon name={f.icon} /></div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                    <span className="go">Open →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Try one ---------- */}
      <section className="section" id="try">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Free sample</div>
            <h2>Try a question</h2>
          </div>
          <TryOne />
        </div>
      </section>

      {/* ---------- Promotion ---------- */}
      <section className="band section">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Promotions</div>
            <h2>From Constable to DG</h2>
            <p className="muted">Correct answers, test scores and duel wins earn XP. Enough XP and Ustaad pins on your next insignia.</p>
          </div>
          <div className="panel" style={{ padding: '24px 20px 20px' }}>
            <RankStairs />
            <div className="row" style={{ justifyContent: 'space-between', marginTop: 14, fontSize: 13, color: 'var(--muted)' }}>
              <span>0 XP</span><span>{fmt(RANKS[RANKS.length - 1].xp)} XP</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="section">
        <div className="wrap center">
          <Character who="ustaad" mood="happy" size={110} />
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', margin: '14px 0 10px' }}>Ready when you are</h2>
          <p className="muted" style={{ fontSize: 17, margin: '0 0 22px' }}>Pick your force and a call sign. It takes ten seconds.</p>
          <Link to={start} className="btn lg">{enlisted ? 'Go to HQ' : 'Start practising'} <Icon name="arrow" size={20} /></Link>
        </div>
      </section>

      <GuideTour tourKey="landing" steps={TOUR} delay={2400} />
    </div>
  );
}
