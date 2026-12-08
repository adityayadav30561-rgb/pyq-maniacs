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
import { Icon, type IconName } from '../components/Icon';

const TOUR = [
  { who: 'ustaad' as const, mood: 'salute' as const, text: 'This is **HQ**, your base. Your rank, your XP and how far you are from the next promotion live up here.', target: '[data-tour="rank"]' },
  { who: 'chhotu' as const, mood: 'happy' as const, text: 'These are **Daily Orders**. Three missions every day. Finish them for bonus XP!', target: '[data-tour="orders"]' },
  { who: 'ustaad' as const, mood: 'shout' as const, text: 'And these launch you straight into action. Start with a **PYQ drill**, recruit!', target: '[data-tour="launch"]' },
];

const LAUNCH: { to: string; icon: IconName; title: string; sub: string }[] = [
  { to: '/pyq', icon: 'target', title: 'Practise PYQs', sub: 'By subject or year' },
  { to: '/tests', icon: 'test', title: 'Take a mock', sub: 'Timed, exam marking' },
  { to: '/duel', icon: 'duel', title: 'Start a duel', sub: '1v1, 10 questions' },
  { to: '/squad', icon: 'chat', title: 'Squad chat', sub: 'Talk to your batch' },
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
          <h1 style={{ fontSize: 'clamp(28px, 4.4vw, 40px)', marginTop: 6 }}>{avatar} {rank.title} {callsign}</h1>
        </div>
        <ReplayGuide tourKey="hq" />
      </div>

      {/* Launch tiles: the next step is always one tap away */}
      <div className="grid g4 keep2" style={{ marginBottom: 18 }} data-tour="launch">
        {LAUNCH.map((l, i) => (
          <Reveal key={l.to} delay={i * 0.04} y={12}>
            <Link to={l.to} style={{ display: 'block', height: '100%' }}>
              <div className="panel hover tile" style={{ padding: 18 }}>
                <div className="ico"><Icon name={l.icon} /></div>
                <div>
                  <h3>{l.title}</h3>
                  <p>{l.sub}</p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)', gap: 18 }} data-grid="hq">
        {/* Rank */}
        <Reveal>
          <div className="panel" data-tour="rank" style={{ overflow: 'hidden', height: '100%' }}>
            <RankCard />
            {nr && (
              <div className="row" style={{ marginTop: 16, padding: '10px 14px', borderRadius: 14, background: 'var(--well)', gap: 12 }}>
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
                <div className="big-num" style={{ marginTop: 6 }}>{streak.count} <span style={{ fontSize: 18, fontWeight: 600 }} className="muted">{streak.count === 1 ? 'day' : 'days'}</span></div>
                <div className="muted" style={{ fontSize: 14, marginTop: 4 }}>Best: {streak.best} days</div>
              </div>
              <Character who="chhotu" mood={streak.count ? 'happy' : 'sad'} size={72} />
            </div>
            <div className="row" style={{ gap: 6, marginTop: 14 }}>
              {days.map((d, i) => {
                const lit = i <= todayIdx && todayIdx - i < streak.count;
                return (
                  <div key={i} className="grow center"
                    style={{ padding: '8px 0', borderRadius: 10, background: lit ? 'var(--olive)' : 'var(--well)', color: lit ? '#fff' : 'var(--muted)', outline: i === todayIdx ? '2px solid var(--olive)' : 'none', outlineOffset: 2, fontFamily: 'var(--cond)', fontWeight: 700, fontSize: 13 }}>
                    {d}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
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
                  <motion.div key={o.id} className="row" layout style={{ padding: 12, borderRadius: 12, background: done ? 'var(--ok-bg)' : 'var(--well)' }}>
                    <div style={{ fontSize: 22, width: 30, textAlign: 'center' }}>{done ? '✓' : o.icon}</div>
                    <div className="grow">
                      <div className="row" style={{ justifyContent: 'space-between' }}><b>{o.title}</b><span className="cond" style={{ fontWeight: 700, fontSize: 14, color: 'var(--gold)' }}>+{o.reward} XP</span></div>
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
                  <motion.div key={a.id} layout className="row" style={{ padding: '8px 12px', borderRadius: 12, background: me ? 'var(--olive-l)' : 'transparent' }}>
                    <span className="cond" style={{ width: 24, fontWeight: 700, fontSize: 15, color: pos <= 3 ? 'var(--olive-d)' : 'var(--muted)' }}>{pos}</span>
                    <span style={{ fontSize: 22 }}>{a.avatar}</span>
                    <span className="grow" style={{ fontWeight: me ? 700 : 500 }}>{a.name}</span>
                    <span style={{ display: 'inline-flex', height: 26, overflow: 'hidden' }}><Insignia rank={rankForXp(a.xp).id} size={15} force={a.force} /></span>
                    <span className="cond" style={{ fontWeight: 700, width: 70, textAlign: 'right', fontSize: 15 }}>{fmt(a.xp)}</span>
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
                      <circle cx={18} cy={18} r={15} fill="none" stroke="var(--well)" strokeWidth={5} />
                      <motion.circle cx={18} cy={18} r={15} fill="none" stroke={s.color} strokeWidth={5} strokeLinecap="round" pathLength={1}
                        initial={{ pathLength: 0 }} whileInView={{ pathLength: acc }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
                    </svg>
                    <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 22 }}>{s.icon}</span>
                  </div>
                  <div>
                    <b>{s.name}</b>
                    <div className="muted" style={{ fontSize: 14 }}>{st.seen ? `${Math.round(acc * 100)}% accuracy · ${st.seen} answered` : 'Not started'}</div>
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
