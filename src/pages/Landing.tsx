import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Character, type Mood } from '../components/guide/Characters';
import { GuideTour } from '../components/guide/Guide';
import { Insignia } from '../components/insignia/Insignia';
import { Star } from '../components/insignia/svgParts';
import { Confetti, FloatingStars, Reveal } from '../components/ui';
import { RANKS, fmt } from '../data/ranks';
import { QUESTIONS } from '../data/questions';
import { useGame } from '../store/game';

const FEATURES = [
  { icon: '🎯', title: 'PYQ Arsenal', text: 'Every previous-year question as an MCQ. Filter by subject or year, get instant explanations, build combos.', color: '#E8BD4C', to: '/pyq' },
  { icon: '📋', title: 'Test Range', text: 'Sectional and full-length mocks with real exam marking, a timer and a question palette. Then a full debrief.', color: '#7FA7F0', to: '/tests' },
  { icon: '⚔️', title: 'Duel Arena', text: '1v1 quiz battles. Ten questions, a live score race, and bragging rights in the mess.', color: '#E0463C', to: '/duel' },
  { icon: '💬', title: 'Squad Comms', text: 'Group chat with your batch: doubts, current affairs, essay partners and morale boosts.', color: '#5BC0A8', to: '/squad' },
  { icon: '🎖️', title: 'Promotion Board', text: 'Climb 13 CAPF ranks from Constable to Director General. Each promotion comes with a ceremony.', color: '#D98BD0', to: '/ranks' },
  { icon: '📚', title: 'Intel Library', text: 'Course notes, one-page revision sheets and PYQ compilations, sorted by subject.', color: '#9CCB5A', to: '/library' },
];

const TOUR = [
  { who: 'ustaad' as const, mood: 'wave' as const, text: 'Welcome, recruit! I am **Ustaad**, your drill instructor. This is where CAPF Paper 1 aspirants train like soldiers.' },
  { who: 'chhotu' as const, mood: 'cheer' as const, text: "And I'm **Cadet Chhotu**! Every question you solve earns XP, and XP gets you **promoted**. I'm still a Constable 😅", target: '[data-tour="ladder"]' },
  { who: 'ustaad' as const, mood: 'think' as const, text: 'Test your nerve with a free question right here. No sign-up needed.', target: '[data-tour="try"]' },
  { who: 'ustaad' as const, mood: 'shout' as const, text: 'Ready to serve? Hit **Enlist** and pick your force. Fall in!', target: '[data-tour="cta"]' },
];

/** Headline words that hop in one by one, then keep bouncing gently. */
function JumpingWords({ text, color, delay = 0 }: { text: string; color?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <span style={{ display: 'inline-block' }}>
      {text.split(' ').map((word, w, words) => {
        const offset = words.slice(0, w).join(' ').length + (w ? 1 : 0);
        return (
          <span key={w} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {(word + (w < words.length - 1 ? ' ' : '')).split('').map((ch, i) => (
              <motion.span key={i} style={{ display: 'inline-block', color, whiteSpace: 'pre' }}
                initial={{ y: -80, opacity: 0, rotate: -20 }}
                animate={reduce ? { y: 0, opacity: 1, rotate: 0 } : { y: [-80, 0, -10, 0], opacity: 1, rotate: 0 }}
                transition={{ delay: delay + (offset + i) * 0.04, duration: 0.7, ease: 'easeOut' }}
                whileHover={{ y: -14, rotate: 8, color: '#FCE9A6', transition: { type: 'spring', stiffness: 500 } }}>
                {ch}
              </motion.span>
            ))}
          </span>
        );
      })}
    </span>
  );
}

/** A staircase of insignia, Constable to DG, rising one after another. */
function RankStairs() {
  return (
    <motion.div data-tour="ladder" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.3 }}
      style={{ display: 'flex', alignItems: 'flex-end', gap: 6, justifyContent: 'safe center', padding: '10px 4px 0', overflowX: 'auto' }}>
      {RANKS.map((r, i) => (
        <motion.div key={r.id} className="center"
          variants={{ hide: { y: 120, opacity: 0 }, show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 220, damping: 14, delay: 0.1 + i * 0.07 } } }}
          whileHover={{ y: -12, scale: 1.12 }}
          style={{ marginBottom: i * 9, flex: 'none' }}>
          <Insignia rank={r.id} size={44} />
          <div className="cond" style={{ fontWeight: 800, fontSize: 12, color: r.gazetted ? 'var(--gold)' : 'var(--muted)' }}>{r.abbr}</div>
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
    <div className="panel" data-tour="try" style={{ padding: 24, overflow: 'hidden' }}>
      {pick != null && right && <Confetti count={60} />}
      <div className="row" style={{ alignItems: 'flex-start', gap: 18, flexWrap: 'wrap' }}>
        <div className="grow" style={{ minWidth: 260 }}>
          <div className="row" style={{ gap: 8, marginBottom: 10 }}><span className="tag">Try one · free</span><span className="tag plain">History of India</span></div>
          <h3 style={{ fontFamily: 'var(--body)', fontWeight: 700, fontSize: 22, lineHeight: 1.3 }}>{q.q}</h3>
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
              <p style={{ margin: '0 0 12px' }}><b style={{ color: right ? 'var(--green)' : 'var(--red)' }}>{right ? 'Bullseye! +10 XP' : 'Not this time.'}</b> {q.e}</p>
              <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
                <Link to="/enlist" className="btn sm">Enlist for more</Link>
                <button className="btn sm ghost" onClick={() => setPick(null)}>Reset</button>
              </div>
            </motion.div>
          )}
        </div>
        <div className="hide-sm" style={{ flex: 'none' }}>
          <Character who="chhotu" mood={mood} size={150} />
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  const enlisted = useGame((s) => s.enlisted);
  const start = enlisted ? '/hq' : '/enlist';
  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '56px 0 30px' }}>
        <FloatingStars count={18} />
        <div className="wrap hero-grid">
          <div>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }} className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              <span className="tag">CAPF AC · Paper 1</span><span className="tag red">PYQs · Mocks · Duels</span>
            </motion.div>
            <h1 style={{ fontSize: 'clamp(44px, 7.4vw, 92px)', margin: '18px 0 10px', lineHeight: 0.98 }}>
              <JumpingWords text="Solve PYQs." /><br />
              <JumpingWords text="Win duels." delay={0.5} /><br />
              <JumpingWords text="Get promoted." color="var(--gold)" delay={1} />
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="muted" style={{ fontSize: 20, maxWidth: 540 }}>
              The training ground for CAPF Assistant Commandant aspirants. Every correct answer earns XP. Every promotion earns you a new insignia, from <b style={{ color: 'var(--sand)' }}>Constable</b> to <b style={{ color: 'var(--gold)' }}>Director General</b>.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, type: 'spring' }} className="row" style={{ gap: 14, marginTop: 26, flexWrap: 'wrap' }}>
              <motion.div data-tour="cta" animate={{ rotate: [0, -2, 2, 0] }} transition={{ repeat: Infinity, repeatDelay: 2.5, duration: 0.5 }}>
                <Link to={start} className="btn lg">{enlisted ? 'Report to HQ ›' : 'Enlist now ›'}</Link>
              </motion.div>
              <Link to="/ranks" className="btn lg ghost">See the ranks</Link>
            </motion.div>
          </div>

          {/* The guides on a parade ground. */}
          <div className="hero-art">
            <motion.div aria-hidden style={{ position: 'absolute', left: '50%', top: '46%', width: 380, height: 380, x: '-50%', y: '-50%', borderRadius: '50%', background: 'radial-gradient(circle, rgba(232,189,76,.35), transparent 65%)' }}
              animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 4 }} />
            <motion.div aria-hidden className="spin-slow" style={{ position: 'absolute', left: '50%', top: '46%', width: 420, height: 420, marginLeft: -210, marginTop: -210, borderRadius: '50%', border: '2px dashed rgba(232,189,76,.3)' }} />
            <div style={{ position: 'absolute', bottom: 30, left: 0, right: 0, height: 34, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(79,95,54,.9), transparent 70%)' }} />
            <motion.div style={{ position: 'absolute', left: '6%', bottom: 40 }} initial={{ x: -200, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', delay: 0.4 }}>
              <Character who="ustaad" mood="salute" size={210} />
            </motion.div>
            <motion.div style={{ position: 'absolute', right: '4%', bottom: 40 }} initial={{ x: 200, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', delay: 0.7 }}>
              <Character who="chhotu" mood="cheer" size={170} />
            </motion.div>
            <motion.div style={{ position: 'absolute', top: 10, right: '8%' }} initial={{ scale: 0 }} animate={{ scale: 1, rotate: [0, 10, -10, 0] }} transition={{ delay: 1.2, rotate: { repeat: Infinity, duration: 3 } }}>
              <div className="speech" style={{ padding: '8px 14px', fontFamily: 'var(--display)', fontSize: 18 }}>Fall in, recruit!</div>
            </motion.div>
            <motion.div className="floaty" style={{ position: 'absolute', top: 70, left: '2%' }}><Insignia rank="ac" size={46} /></motion.div>
            <motion.div className="floaty" style={{ position: 'absolute', top: 180, right: '-2%', animationDelay: '1.4s' }}><Insignia rank="dig" size={40} /></motion.div>
          </div>
        </div>
      </section>

      {/* ---------- Ticker ---------- */}
      <div style={{ background: 'var(--gold)', color: '#1d1405', transform: 'rotate(-1.5deg)', margin: '20px -20px', overflow: 'hidden', borderBlock: '4px solid #1d1405' }}>
        <motion.div style={{ display: 'flex', gap: 40, whiteSpace: 'nowrap', padding: '10px 0', fontFamily: 'var(--display)', fontSize: 24 }}
          animate={{ x: ['0%', '-50%'] }} transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}>
          {Array.from({ length: 2 }).flatMap((_, k) => ['PYQ ARSENAL', 'FULL-LENGTH MOCKS', '1V1 DUELS', 'SQUAD CHAT', '13 RANKS', 'DAILY ORDERS', 'STREAKS', 'PROMOTIONS'].map((w) => (
            <span key={`${k}${w}`} className="row" style={{ gap: 40 }}>{w} <Star size={22} metal="silver" /></span>
          )))}
        </motion.div>
      </div>

      {/* ---------- Features ---------- */}
      <section className="wrap" style={{ padding: '60px 0 20px' }}>
        <Reveal className="center" style={{ marginBottom: 30 }}>
          <div className="eyebrow">Your training grounds</div>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', marginTop: 6 }}>Six ways to get battle-ready</h2>
        </Reveal>
        <div className="grid g3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <Link to={enlisted ? f.to : '/enlist'}>
                <motion.div className="panel hover" style={{ height: '100%', borderTop: `6px solid ${f.color}` }} whileHover="hov">
                  <motion.div variants={{ hov: { rotate: [0, -15, 15, 0], scale: 1.2 } }} style={{ fontSize: 42, width: 'fit-content' }}>{f.icon}</motion.div>
                  <h3 style={{ margin: '10px 0 6px', color: f.color }}>{f.title}</h3>
                  <p className="muted" style={{ margin: 0 }}>{f.text}</p>
                </motion.div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Try one ---------- */}
      <section className="wrap" style={{ padding: '50px 0 20px' }}>
        <Reveal><TryOne /></Reveal>
      </section>

      {/* ---------- How promotion works ---------- */}
      <section className="wrap" style={{ padding: '60px 0 10px' }}>
        <Reveal className="center" style={{ marginBottom: 24 }}>
          <div className="eyebrow">The promotion engine</div>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', marginTop: 6 }}>From Constable to DG</h2>
        </Reveal>
        <div className="grid g3" style={{ marginBottom: 30 }}>
          {[
            { n: '01', t: 'Answer', d: 'PYQs, tests and duels. Build combos for bonus XP.', m: 'think' as Mood, w: 'chhotu' as const },
            { n: '02', t: 'Earn XP', d: 'Correct answers, daily orders and duel wins all pay out.', m: 'cheer' as Mood, w: 'chhotu' as const },
            { n: '03', t: 'Get promoted', d: 'Cross a threshold and Ustaad pins your new insignia.', m: 'salute' as Mood, w: 'ustaad' as const },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <div className="panel row" style={{ gap: 6, alignItems: 'center' }}>
                <Character who={s.w} mood={s.m} size={92} />
                <div>
                  <div className="big-num" style={{ color: 'var(--gold)', fontSize: 34 }}>{s.n}</div>
                  <h3>{s.t}</h3>
                  <p className="muted" style={{ margin: '4px 0 0' }}>{s.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="panel" style={{ paddingBottom: 26 }}>
          <RankStairs />
          <div className="strip" style={{ marginTop: 18 }} />
          <div className="row cond" style={{ justifyContent: 'space-between', marginTop: 10, fontWeight: 700, color: 'var(--muted)' }}>
            <span>0 XP · Constable</span><span>{fmt(RANKS[RANKS.length - 1].xp)} XP · Director General</span>
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="wrap" style={{ padding: '70px 0 40px' }}>
        <Reveal>
          <div className="panel" style={{ position: 'relative', overflow: 'hidden', textAlign: 'center', padding: '40px 20px', borderColor: 'var(--gold)' }}>
            <FloatingStars count={10} seed={9} />
            <div className="hazard" style={{ position: 'absolute', top: 0, left: 0, right: 0, borderRadius: 0 }} />
            <motion.div style={{ display: 'inline-block' }} whileInView={{ scale: [0.6, 1.1, 1] }} viewport={{ once: true }}>
              <Character who="ustaad" mood="shout" size={140} />
            </motion.div>
            <h2 style={{ fontSize: 'clamp(30px, 5vw, 50px)', margin: '10px 0' }}>The exam won't wait. Neither should you.</h2>
            <p className="muted" style={{ fontSize: 18 }}>Pick your force, pick a call sign, and start climbing.</p>
            <Link to={start} className="btn lg" style={{ marginTop: 8 }}>{enlisted ? 'Back to HQ ›' : 'Enlist now ›'}</Link>
          </div>
        </Reveal>
      </section>

      <GuideTour tourKey="landing" steps={TOUR} delay={2400} />
    </div>
  );
}
