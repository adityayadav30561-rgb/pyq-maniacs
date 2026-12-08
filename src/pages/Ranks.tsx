import React from 'react';
import { motion } from 'framer-motion';
import { GuideTour, ReplayGuide } from '../components/guide/Guide';
import { Insignia } from '../components/insignia/Insignia';
import { PageHead, RankCard, Reveal } from '../components/ui';
import { RANKS, fmt, rankForXp } from '../data/ranks';
import { ASPIRANTS } from '../data/people';
import { FORCES, type ForceId } from '../data/forces';
import { useGame } from '../store/game';

const TOUR = [
  { who: 'ustaad' as const, mood: 'salute' as const, text: 'The **Promotion Board**. Thirteen ranks, Constable to Director General, in the CAPF pattern.' },
  { who: 'chhotu' as const, mood: 'cheer' as const, text: 'From **Assistant Commandant** up you are a gazetted officer. That is the rank we are all chasing!', target: '[data-tour="ac"]' },
];

export default function Ranks() {
  const xp = useGame((s) => s.xp);
  const myForce = useGame((s) => s.force);
  const callsign = useGame((s) => s.callsign);
  const avatar = useGame((s) => s.avatar);
  const [force, setForce] = React.useState<ForceId>(myForce);
  const cur = rankForXp(xp);
  const board = [...ASPIRANTS, { id: 'me', name: `${callsign || 'You'} (you)`, force: myForce, xp, avatar, city: 'Here' }].sort((a, b) => b.xp - a.xp);

  return (
    <div className="wrap page">
      <PageHead eyebrow="Promotion Board" title="The Rank Ladder" who="ustaad" mood="salute" sub="Earn XP to climb. Every rank is a new insignia and a new perk." right={<ReplayGuide tourKey="ranks" />} />
      <div className="panel" style={{ marginBottom: 18 }}><RankCard /></div>

      <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <span className="eyebrow" style={{ marginRight: 6 }}>Shoulder title</span>
        {FORCES.map((f) => <button key={f.id} className={`btn sm ${force === f.id ? '' : 'ghost'}`} onClick={() => setForce(f.id)}>{f.abbr}</button>)}
      </div>

      {/* Ladder, top rank first */}
      <div className="col" style={{ gap: 10 }}>
        {[...RANKS].reverse().map((r, k) => {
          const got = xp >= r.xp;
          const here = r.id === cur.id;
          return (
            <Reveal key={r.id} delay={k * 0.02} y={16}>
              <motion.div className="panel row" data-tour={r.id === 'ac' ? 'ac' : undefined} whileHover={{ x: 6 }}
                style={{ gap: 16, padding: '12px 18px', borderColor: here ? 'var(--gold)' : r.id === 'ac' ? '#6d8248' : 'var(--line)', background: here ? 'linear-gradient(90deg, #3a3214, var(--panel))' : undefined, opacity: got ? 1 : 0.8 }}>
                <span className="big-num" style={{ width: 44, fontSize: 30, color: got ? 'var(--gold)' : 'var(--muted)' }}>{r.n}</span>
                <motion.div animate={here ? { rotate: [0, -6, 6, 0], scale: [1, 1.1, 1] } : undefined} transition={{ repeat: Infinity, duration: 2 }}>
                  <Insignia rank={r.id} size={here ? 48 : 40} dim={!got} force={force} />
                </motion.div>
                <div className="grow">
                  <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: 22 }}>{r.name}</h3>
                    {r.gazetted && <span className="tag">Gazetted</span>}
                    {here && <motion.span className="tag green" animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>You are here</motion.span>}
                  </div>
                  <div className="muted" style={{ fontSize: 15, marginTop: 2 }}>{r.perk}</div>
                </div>
                <div className="center" style={{ minWidth: 90 }}>
                  <div className="cond" style={{ fontWeight: 800, fontSize: 20 }}>{fmt(r.xp)}</div>
                  <div className="muted cond" style={{ fontWeight: 700, fontSize: 12 }}>{got ? '✓ EARNED' : 'XP NEEDED'}</div>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>

      <h2 style={{ fontSize: 30, margin: '36px 0 14px' }}>All-time leaderboard</h2>
      <div className="grid g3" style={{ marginBottom: 16, alignItems: 'end' }}>
        {[1, 0, 2].map((p) => {
          const a = board[p];
          const h = [170, 130, 110][p];
          return (
            <Reveal key={a.id} delay={p * 0.15}>
              <div className="center">
                <motion.div style={{ fontSize: 44 }} animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.6, delay: p * 0.2 }}>{a.avatar}</motion.div>
                <b>{a.name}</b>
                <div className="muted cond" style={{ fontWeight: 700 }}>{fmt(a.xp)} XP</div>
                <motion.div initial={{ height: 0 }} whileInView={{ height: h }} viewport={{ once: true }} transition={{ type: 'spring', delay: 0.2 + p * 0.1 }}
                  style={{ marginTop: 8, borderRadius: '14px 14px 0 0', background: ['linear-gradient(180deg,#fce9a6,#a27821)', 'linear-gradient(180deg,#fafbfc,#858e97)', 'linear-gradient(180deg,#edc092,#82502a)'][p], display: 'grid', placeItems: 'start center', paddingTop: 10, fontFamily: 'var(--display)', fontSize: 40, color: '#1d1405' }}>
                  {p + 1}
                </motion.div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <div className="panel" style={{ padding: 10 }}>
        {board.slice(3).map((a, k) => (
          <div key={a.id} className="row" style={{ padding: '10px 12px', borderRadius: 12, background: a.id === 'me' ? '#2b2a14' : 'transparent', gap: 12 }}>
            <span className="cond muted" style={{ width: 26, fontWeight: 800, fontSize: 18 }}>{k + 4}</span>
            <span style={{ fontSize: 22 }}>{a.avatar}</span>
            <span className="grow" style={{ fontWeight: a.id === 'me' ? 700 : 500 }}>{a.name}</span>
            <span className="tag plain hide-sm">{rankForXp(a.xp).abbr}</span>
            <span className="cond" style={{ fontWeight: 800, width: 80, textAlign: 'right' }}>{fmt(a.xp)}</span>
          </div>
        ))}
      </div>
      <GuideTour tourKey="ranks" steps={TOUR} />
    </div>
  );
}
