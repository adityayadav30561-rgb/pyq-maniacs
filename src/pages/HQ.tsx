import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Character } from '../components/guide/Characters';
import { GuideTour, ReplayGuide } from '../components/guide/Guide';
import { Insignia } from '../components/insignia/Insignia';
import { RankCard, Reveal, XpBar } from '../components/ui';
import { ORDERS, useGame, useOrders } from '../store/game';
import { SUBJECTS } from '../data/subjects';
import { ASPIRANTS } from '../data/people';
import { fmt, nextRank, rankForXp } from '../data/ranks';
import { forceById } from '../data/forces';

const TOUR = [
  { who: 'ustaad' as const, mood: 'salute' as const, text: 'This is **HQ**, your base. Your rank, your XP and how far you are from the next promotion live up here.', target: '[data-tour="rank"]' },
  { who: 'chhotu' as const, mood: 'happy' as const, text: 'These are **Daily Orders**. Three missions every day. Finish them for bonus XP!', target: '[data-tour="orders"]' },
  { who: 'ustaad' as const, mood: 'shout' as const, text: 'And these launch you straight into action. Start with a **PYQ drill**, recruit!', target: '[data-tour="launch"]' },
];

const LAUNCH = [
  { to: '/pyq', icon: '🎯', title: 'PYQ Drill', sub: 'Practise by subject or year', c: '#E8BD4C' },
  { to: '/tests', icon: '📋', title: 'Mock Test', sub: 'Exam mode, timed', c: '#7FA7F0' },
  { to: '/duel', icon: '⚔️', title: 'Quick Duel', sub: '1v1, 10 questions', c: '#E0463C' },
  { to: '/squad', icon: '💬', title: 'Squad Comms', sub: 'Chat with your batch', c: '#5BC0A8' },
];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

function DemoControls() {
  const boost = useGame((s) => s.demoBoost);
  const viewAs = useGame((s) => s.viewAs);
  const setViewAs = useGame((s) => s.setViewAs);
  const reset = useGame((s) => s.reset);
  const xp = useGame((s) => s.xp);
  const [armed, setArmed] = React.useState(false);
  const nr = nextRank(rankForXp(xp));
  return (
    <div className="panel" style={{ borderStyle: 'dashed' }}>
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div><div className="eyebrow">Demo controls</div><div className="muted" style={{ fontSize: 15 }}>For the design preview only. Not shown to students.</div></div>
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <button className="btn sm olive" onClick={() => boost(500)}>+500 XP</button>
          {nr && <button className="btn sm" onClick={() => boost(nr.xp - xp)}>Promote me</button>}
          <button className="btn sm ghost" onClick={() => setViewAs(viewAs === 'enrolled' ? 'visitor' : 'enrolled')}>
            Viewing as: {viewAs === 'enrolled' ? 'Enrolled student' : 'Visitor'}
          </button>
          <button className="btn sm red" onClick={() => { if (armed) { reset(); setArmed(false); } else { setArmed(true); setTimeout(() => setArmed(false), 3000); } }}>
            {armed ? 'Tap again to reset' : 'Reset'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HQ() {
  const enlisted = useGame((s) => s.enlisted);
  const callsign = useGame((s) => s.callsign);
  const avatar = useGame((s) => s.avatar);
  const force = useGame((s) => s.force);
  const xp = useGame((s) => s.xp);
  const streak = useGame((s) => s.streak);
  const stats = useGame((s) => s.stats);
  const orders = useOrders();
  if (!enlisted) return <Navigate to="/enlist" replace />;

  const rank = rankForXp(xp);
  const nr = nextRank(rank);
  const board = [...ASPIRANTS, { id: 'me', name: `${callsign} (you)`, force, xp, avatar, city: '' }].sort((a, b) => b.xp - a.xp);
  const myPos = board.findIndex((a) => a.id === 'me');
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const todayIdx = (new Date().getDay() + 6) % 7;

  return (
    <div className="wrap page">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div className="eyebrow">{forceById(force).name} · {greeting()}</div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 50px)', marginTop: 4 }}>
            <motion.span style={{ display: 'inline-block' }} animate={{ rotate: [0, 14, -8, 14, 0] }} transition={{ duration: 1.2, delay: 0.5 }}>{avatar}</motion.span> {rank.title} {callsign}
          </h1>
        </div>
        <ReplayGuide tourKey="hq" />
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)', gap: 18 }} data-grid="hq">
        {/* Rank */}
        <Reveal>
          <div className="panel" data-tour="rank" style={{ overflow: 'hidden', height: '100%' }}>
            <div className="hazard" style={{ position: 'absolute', top: 0, left: 0, right: 0, borderRadius: 0, height: 6 }} />
            <RankCard />
            {nr && (
              <div className="row" style={{ marginTop: 16, padding: '10px 14px', borderRadius: 14, background: '#0b0f08', border: '2px dashed var(--line2)', gap: 12 }}>
                <Insignia rank={nr.id} size={26} dim />
                <div className="grow" style={{ fontSize: 15 }}>
                  <span className="muted">Next: </span><b>{nr.name}</b><span className="muted"> unlocks </span><b style={{ color: 'var(--gold)' }}>{nr.perk}</b>
                </div>
                <Link to="/ranks" className="btn sm ghost">Ladder</Link>
              </div>
            )}
          </div>
        </Reveal>

        {/* Streak */}
        <Reveal delay={0.05}>
          <div className="panel" style={{ height: '100%' }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div>
                <div className="eyebrow">Daily streak</div>
                <div className="big-num"><motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} style={{ display: 'inline-block' }}>🔥</motion.span> {streak.count} <span style={{ fontSize: 22 }} className="muted">days</span></div>
                <div className="muted cond" style={{ fontWeight: 700 }}>Best: {streak.best} days</div>
              </div>
              <Character who="chhotu" mood={streak.count ? 'cheer' : 'sad'} size={86} />
            </div>
            <div className="row" style={{ gap: 6, marginTop: 14 }}>
              {days.map((d, i) => {
                const lit = i <= todayIdx && todayIdx - i < streak.count;
                return (
                  <motion.div key={i} className="grow center" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + i * 0.05, type: 'spring' }}
                    style={{ padding: '8px 0', borderRadius: 12, background: lit ? 'linear-gradient(180deg,#ff9a3c,#e0463c)' : '#0b0f08', border: `2px solid ${i === todayIdx ? 'var(--gold)' : 'var(--line)'}`, fontFamily: 'var(--cond)', fontWeight: 800 }}>
                    <div style={{ fontSize: 18 }}>{lit ? '🔥' : '·'}</div>{d}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Launch tiles */}
      <div className="grid g4" style={{ marginTop: 18 }} data-tour="launch">
        {LAUNCH.map((l, i) => (
          <Reveal key={l.to} delay={i * 0.05}>
            <Link to={l.to}>
              <motion.div className="panel" whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }} whileTap={{ scale: 0.96, y: 4 }}
                style={{ background: `linear-gradient(160deg, ${l.c}30, var(--panel) 60%)`, borderColor: `${l.c}88`, boxShadow: `0 6px 0 ${l.c}55` }}>
                <motion.div style={{ fontSize: 40, width: 'fit-content' }} whileHover={{ scale: 1.3, rotate: 15 }}>{l.icon}</motion.div>
                <h3 style={{ marginTop: 8, color: l.c }}>{l.title}</h3>
                <div className="muted" style={{ fontSize: 15 }}>{l.sub}</div>
              </motion.div>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="grid g2" style={{ marginTop: 18 }}>
        {/* Daily orders */}
        <Reveal>
          <div className="panel" data-tour="orders" style={{ height: '100%' }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div><div className="eyebrow">Daily orders</div><h3>Today's missions</h3></div>
              <span className="tag">{orders.done.length}/{ORDERS.length} done</span>
            </div>
            <div className="col" style={{ marginTop: 14 }}>
              {ORDERS.map((o) => {
                const p = orders.progress[o.id];
                const done = orders.done.includes(o.id);
                return (
                  <motion.div key={o.id} className="row" layout style={{ padding: 12, borderRadius: 14, background: done ? '#1d3313' : '#0b0f08', border: `2px solid ${done ? 'var(--green)' : 'var(--line)'}` }}>
                    <motion.div style={{ fontSize: 28 }} animate={done ? { rotate: [0, 360] } : undefined}>{done ? '✅' : o.icon}</motion.div>
                    <div className="grow">
                      <div className="row" style={{ justifyContent: 'space-between' }}><b>{o.title}</b><span className="cond" style={{ fontWeight: 800, color: 'var(--gold)' }}>+{o.reward} XP</span></div>
                      <div style={{ marginTop: 6 }}><XpBar pct={p / o.goal} height={12} /></div>
                      <div className="muted cond" style={{ fontWeight: 700, fontSize: 13, marginTop: 3 }}>{p}/{o.goal}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Leaderboard */}
        <Reveal delay={0.05}>
          <div className="panel" style={{ height: '100%' }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div><div className="eyebrow">Leaderboard</div><h3>Your batch</h3></div>
              <span className="tag">You: #{myPos + 1}</span>
            </div>
            <div className="col" style={{ marginTop: 14, gap: 6 }}>
              {board.slice(0, 6).concat(myPos >= 6 ? [board[myPos]] : []).map((a) => {
                const pos = board.indexOf(a) + 1;
                const me = a.id === 'me';
                return (
                  <motion.div key={a.id} layout className="row" style={{ padding: '8px 12px', borderRadius: 12, background: me ? '#2b2a14' : 'transparent', border: me ? '2px solid var(--gold)' : '2px solid transparent' }}>
                    <span className="cond" style={{ width: 28, fontWeight: 800, fontSize: 20, color: pos <= 3 ? 'var(--gold)' : 'var(--muted)' }}>{pos <= 3 ? ['🥇', '🥈', '🥉'][pos - 1] : pos}</span>
                    <span style={{ fontSize: 22 }}>{a.avatar}</span>
                    <span className="grow" style={{ fontWeight: me ? 700 : 500 }}>{a.name}</span>
                    <span style={{ display: 'inline-flex', height: 26, overflow: 'hidden' }}><Insignia rank={rankForXp(a.xp).id} size={15} force={a.force} /></span>
                    <span className="cond" style={{ fontWeight: 800, width: 70, textAlign: 'right' }}>{fmt(a.xp)}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Subject mastery */}
      <Reveal>
        <div className="panel" style={{ marginTop: 18 }}>
          <div className="eyebrow">Subject mastery</div>
          <h3>Where you stand</h3>
          <div className="grid g3" style={{ marginTop: 14, gap: 14 }}>
            {SUBJECTS.map((s) => {
              const st = stats[s.id] ?? { seen: 0, correct: 0 };
              const acc = st.seen ? st.correct / st.seen : 0;
              return (
                <Link key={s.id} to={`/pyq/practice?subject=${s.id}`} className="row" style={{ gap: 12 }}>
                  <div style={{ position: 'relative', width: 58, height: 58, flex: 'none' }}>
                    <svg viewBox="0 0 36 36" width={58} height={58} style={{ transform: 'rotate(-90deg)' }}>
                      <circle cx={18} cy={18} r={15} fill="none" stroke="#0b0f08" strokeWidth={5} />
                      <motion.circle cx={18} cy={18} r={15} fill="none" stroke={s.color} strokeWidth={5} strokeLinecap="round" pathLength={1}
                        initial={{ pathLength: 0 }} whileInView={{ pathLength: acc }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
                    </svg>
                    <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 22 }}>{s.icon}</span>
                  </div>
                  <div>
                    <b>{s.name}</b>
                    <div className="muted cond" style={{ fontWeight: 700 }}>{st.seen ? `${Math.round(acc * 100)}% accuracy · ${st.seen} answered` : 'Not started'}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div style={{ marginTop: 18 }}><DemoControls /></div>
      <GuideTour tourKey="hq" steps={TOUR} delay={900} />
    </div>
  );
}
