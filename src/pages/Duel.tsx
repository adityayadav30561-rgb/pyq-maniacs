import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Character } from '../components/guide/Characters';
import { GuideTour, ReplayGuide } from '../components/guide/Guide';
import { Insignia } from '../components/insignia/Insignia';
import { Confetti, PageHead } from '../components/ui';
import { QUESTIONS, shuffle, type Question } from '../data/questions';
import { SUBJECTS, subjectById, type SubjectId } from '../data/subjects';
import { ASPIRANTS, type Aspirant } from '../data/people';
import { rankForXp } from '../data/ranks';
import { canAccess, useGame, type DuelResult } from '../store/game';

const ROUNDS = 10;
const SECS = 15;
type Phase = 'lobby' | 'search' | 'versus' | 'fight' | 'result';
type Round = { me: number | null; meT: number; bot: number | null; botT: number };

const TOUR = [
  { who: 'ustaad' as const, mood: 'shout' as const, text: 'The **Duel Arena**! Ten questions, fifteen seconds each. Faster correct answers score more points.' },
  { who: 'chhotu' as const, mood: 'happy' as const, text: 'Pick a subject or go mixed, then hit **Find opponent**. Winning a duel completes a daily order!', target: '[data-tour="duel-go"]' },
];

const pts = (correct: boolean, t: number) => (correct ? 10 + Math.max(0, Math.round((SECS - t) * (10 / SECS))) : 0);

function Fighter({ name, avatar, xp, force, side, score }: { name: string; avatar: string; xp: number; force?: Aspirant['force']; side: 'l' | 'r'; score?: number }) {
  const rank = rankForXp(xp);
  return (
    <motion.div className="panel center" initial={{ x: side === 'l' ? -300 : 300, rotate: side === 'l' ? -10 : 10 }} animate={{ x: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 13 }}
      style={{ flex: 1, minWidth: 0, borderColor: side === 'l' ? 'var(--gold)' : 'var(--red)' }}>
      <div style={{ fontSize: 56 }}>{avatar}</div>
      <h3 style={{ fontSize: 24, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</h3>
      <div className="row" style={{ justifyContent: 'center', gap: 8, marginTop: 6 }}>
        <span style={{ display: 'inline-flex', height: 34, overflow: 'hidden' }}><Insignia rank={rank.id} size={20} force={force} /></span>
        <span className="cond" style={{ fontWeight: 800 }}>{rank.name}</span>
      </div>
      {score != null && <div className="big-num" style={{ marginTop: 8, color: side === 'l' ? 'var(--gold)' : '#ff8a80' }}>{score}</div>}
    </motion.div>
  );
}

function Radar() {
  const blips = React.useMemo(() => Array.from({ length: 6 }, (_, i) => ({ i, a: Math.random() * 360, r: 30 + Math.random() * 60, d: Math.random() * 2 })), []);
  return (
    <div style={{ position: 'relative', width: 280, height: 280, margin: '0 auto', borderRadius: '50%', background: 'radial-gradient(circle, #1d3313 0%, #0b0f08 70%)', border: '3px solid var(--green)', boxShadow: '0 0 40px rgba(108,194,74,.35), inset 0 0 40px rgba(108,194,74,.2)', overflow: 'hidden' }}>
      {[0.33, 0.66].map((k) => <div key={k} style={{ position: 'absolute', inset: `${k * 50}%`, borderRadius: '50%', border: '1px solid rgba(108,194,74,.4)' }} />)}
      <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'rgba(108,194,74,.3)' }} />
      <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(108,194,74,.3)' }} />
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
        style={{ position: 'absolute', inset: 0, background: 'conic-gradient(from 0deg, rgba(108,194,74,.6), transparent 70deg)', borderRadius: '50%' }} />
      {blips.map((b) => (
        <motion.div key={b.i} animate={{ opacity: [0, 1, 0], scale: [0.5, 1.4, 0.5] }} transition={{ repeat: Infinity, duration: 2, delay: b.d }}
          style={{ position: 'absolute', left: `calc(50% + ${Math.cos((b.a * Math.PI) / 180) * b.r}px)`, top: `calc(50% + ${Math.sin((b.a * Math.PI) / 180) * b.r}px)`, width: 10, height: 10, borderRadius: '50%', background: '#a5e88a', boxShadow: '0 0 10px #a5e88a' }} />
      ))}
    </div>
  );
}

export default function Duel() {
  const callsign = useGame((s) => s.callsign) || 'You';
  const avatar = useGame((s) => s.avatar);
  const xp = useGame((s) => s.xp);
  const force = useGame((s) => s.force);
  const viewAs = useGame((s) => s.viewAs);
  const duels = useGame((s) => s.duels);
  const recordDuel = useGame((s) => s.recordDuel);

  const [phase, setPhase] = React.useState<Phase>('lobby');
  const [subject, setSubject] = React.useState<SubjectId | 'mixed'>('mixed');
  const [opp, setOpp] = React.useState<Aspirant>(ASPIRANTS[0]);
  const [qs, setQs] = React.useState<Question[]>([]);
  const [i, setI] = React.useState(0);
  const [rounds, setRounds] = React.useState<Round[]>([]);
  const [t, setT] = React.useState(0);
  const [reveal, setReveal] = React.useState(false);
  const [result, setResult] = React.useState<{ r: DuelResult; xp: number } | null>(null);
  const [statusLine, setStatusLine] = React.useState('Scanning frequencies…');

  // Opponent skill grows with the player's rank so it stays a fair fight.
  const skill = Math.min(0.82, 0.55 + rankForXp(xp).n * 0.022);

  const findMatch = () => {
    setPhase('search');
    const lines = ['Scanning frequencies…', 'Contact on the radar…', 'Checking their rank…', 'Opponent locked!'];
    lines.forEach((l, k) => setTimeout(() => setStatusLine(l), k * 700));
    setTimeout(() => {
      const near = [...ASPIRANTS].sort((a, b) => Math.abs(a.xp - xp) - Math.abs(b.xp - xp)).slice(0, 4);
      setOpp(near[Math.floor(Math.random() * near.length)]);
      const pool = QUESTIONS.filter((q) => canAccess(q.access, viewAs) && (subject === 'mixed' || q.subject === subject));
      setQs(shuffle(pool).slice(0, ROUNDS));
      setI(0);
      setRounds([]);
      setResult(null);
      setPhase('versus');
    }, 2900);
  };

  React.useEffect(() => {
    if (phase !== 'versus') return;
    const to = setTimeout(() => setPhase('fight'), 2600);
    return () => clearTimeout(to);
  }, [phase]);

  // Each round: plan the bot's answer, tick the clock.
  React.useEffect(() => {
    if (phase !== 'fight' || !qs[i]) return;
    const q = qs[i];
    const botT = 2.5 + Math.random() * 9;
    const right = Math.random() < skill;
    const wrongs = [0, 1, 2, 3].filter((k) => k !== q.a);
    const bot = right ? q.a : wrongs[Math.floor(Math.random() * 3)];
    setRounds((r) => { const n = [...r]; n[i] = { me: null, meT: SECS, bot: null, botT }; return n; });
    setT(0);
    setReveal(false);
    const start = Date.now();
    const tick = setInterval(() => {
      const el = (Date.now() - start) / 1000;
      setT(el);
      setRounds((r) => {
        const cur = r[i];
        if (!cur || cur.bot != null || el < botT) return r;
        const n = [...r]; n[i] = { ...cur, bot }; return n;
      });
      if (el >= SECS) clearInterval(tick);
    }, 100);
    return () => clearInterval(tick);
  }, [phase, i, qs, skill]);

  const cur = rounds[i];
  // Reveal when both have answered or time is up.
  React.useEffect(() => {
    if (phase !== 'fight' || !cur || reveal) return;
    if ((cur.me != null && cur.bot != null) || t >= SECS) {
      setReveal(true);
      setTimeout(() => {
        if (i + 1 < qs.length) setI(i + 1);
        else setPhase('result');
      }, 1700);
    }
  }, [cur, t, phase, reveal, i, qs.length]);

  const score = (who: 'me' | 'bot') => rounds.reduce((s, r, k) => {
    if (!r || !qs[k]) return s;
    if (k === i && !reveal && phase === 'fight') return s;
    const a = who === 'me' ? r.me : r.bot;
    const at = who === 'me' ? r.meT : r.botT;
    return s + pts(a === qs[k].a, at);
  }, 0);
  const myScore = score('me');
  const oppScore = score('bot');

  React.useEffect(() => {
    if (phase !== 'result' || result) return;
    const r: DuelResult = myScore > oppScore ? 'win' : myScore < oppScore ? 'loss' : 'draw';
    setResult({ r, xp: recordDuel(r) });
  }, [phase, result, myScore, oppScore, recordDuel]);

  const answer = (k: number) => {
    if (!cur || cur.me != null || reveal) return;
    setRounds((r) => { const n = [...r]; n[i] = { ...r[i], me: k, meT: t }; return n; });
  };

  /* ---------------- Lobby ---------------- */
  if (phase === 'lobby') {
    return (
      <div className="wrap page">
        <PageHead eyebrow="Duel Arena" title="1v1 Quiz Battles" who="ustaad" mood="shout" sub="Ten questions. Fifteen seconds each. Speed and accuracy both count."
          right={<ReplayGuide tourKey="duel" />} />
        <div className="grid g2">
          <div className="panel" style={{ overflow: 'hidden' }}>
            <div className="row" style={{ alignItems: 'center', gap: 10 }}>
              <Fighter name={callsign} avatar={avatar} xp={xp} force={force} side="l" />
              <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] }} transition={{ repeat: Infinity, duration: 1.4 }} style={{ fontFamily: 'var(--display)', fontSize: 40, color: 'var(--red)' }}>VS</motion.div>
              <motion.div className="panel center" style={{ flex: 1, borderStyle: 'dashed' }} animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1.6 }}>
                <div style={{ fontSize: 56 }}>❓</div><h3>???</h3><div className="muted cond" style={{ fontWeight: 700 }}>Awaiting contact</div>
              </motion.div>
            </div>
            <div className="eyebrow" style={{ marginTop: 20 }}>Battlefield</div>
            <div className="row" style={{ flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
              {[{ id: 'mixed', short: 'Mixed', icon: '🎲' }, ...SUBJECTS].map((s) => (
                <motion.button key={s.id} whileTap={{ scale: 0.9 }} onClick={() => setSubject(s.id as SubjectId | 'mixed')} className={`btn sm ${subject === s.id ? '' : 'ghost'}`}>{s.icon} {s.short}</motion.button>
              ))}
            </div>
            <motion.button data-tour="duel-go" className="btn lg red block" style={{ marginTop: 20 }} onClick={findMatch} whileHover={{ scale: 1.02 }} animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>
              ⚔️ Find opponent
            </motion.button>
          </div>
          <div className="col" style={{ gap: 18 }}>
            <div className="panel">
              <div className="eyebrow">Service record</div>
              <div className="grid g3" style={{ marginTop: 10 }}>
                {[{ l: 'Won', v: duels.win, c: 'var(--green)' }, { l: 'Drawn', v: duels.draw, c: 'var(--gold)' }, { l: 'Lost', v: duels.loss, c: 'var(--red)' }].map((s) => (
                  <div key={s.l} className="center" style={{ background: '#0b0f08', borderRadius: 14, padding: 12, border: '2px solid var(--line)' }}>
                    <div className="big-num" style={{ color: s.c }}>{s.v}</div><div className="muted cond" style={{ fontWeight: 700 }}>{s.l.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="panel">
              <div className="eyebrow">Rules of engagement</div>
              <ul style={{ margin: '10px 0 0', paddingLeft: 20, lineHeight: 1.8 }}>
                <li>Correct answer: <b>10 points</b> + up to <b>10 speed bonus</b>.</li>
                <li>Wrong or no answer: 0. No negative marking in duels.</li>
                <li>Win <b style={{ color: 'var(--gold)' }}>+50 XP</b>, draw +20, loss +10.</li>
              </ul>
            </div>
            <div className="panel row" style={{ gap: 12 }}>
              <span style={{ fontSize: 34 }}>🔑</span>
              <div className="grow"><b>Private rooms</b><div className="muted" style={{ fontSize: 15 }}>Challenge a friend with a room code. Arrives with live multiplayer. Today you face training opponents.</div></div>
              <span className="tag plain">Soon</span>
            </div>
          </div>
        </div>
        <GuideTour tourKey="duel" steps={TOUR} />
      </div>
    );
  }

  /* ---------------- Matchmaking ---------------- */
  if (phase === 'search') {
    return (
      <div className="wrap page center">
        <div className="eyebrow">Matchmaking</div>
        <h1 style={{ fontSize: 40, margin: '8px 0 24px' }}>Finding a worthy opponent</h1>
        <Radar />
        <AnimatePresence mode="wait">
          <motion.p key={statusLine} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="cond" style={{ fontSize: 22, fontWeight: 700, color: '#a5e88a', letterSpacing: '0.08em' }}>
            {statusLine}
          </motion.p>
        </AnimatePresence>
        <button className="btn ghost sm" onClick={() => setPhase('lobby')}>Cancel</button>
      </div>
    );
  }

  /* ---------------- Versus ---------------- */
  if (phase === 'versus') {
    return (
      <div className="wrap page" style={{ maxWidth: 820 }}>
        <div className="row" style={{ gap: 12, alignItems: 'center', marginTop: 40 }}>
          <Fighter name={callsign} avatar={avatar} xp={xp} force={force} side="l" />
          <motion.div initial={{ scale: 6, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ delay: 0.45, type: 'spring', stiffness: 300, damping: 10 }}
            style={{ fontFamily: 'var(--display)', fontSize: 70, color: 'var(--red)', textShadow: '0 6px 0 #4a0d09' }}>VS</motion.div>
          <Fighter name={opp.name} avatar={opp.avatar} xp={opp.xp} force={opp.force} side="r" />
        </div>
        <motion.p className="center muted cond" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{ fontSize: 20, fontWeight: 700, marginTop: 24 }}>
          {subject === 'mixed' ? 'Mixed battlefield' : subjectById(subject).name} · Training match · Get ready…
        </motion.p>
      </div>
    );
  }

  /* ---------------- Result ---------------- */
  if (phase === 'result' && result) {
    const win = result.r === 'win';
    return (
      <div className="wrap page" style={{ maxWidth: 820 }}>
        {win && <Confetti />}
        <motion.div className="panel center" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring' }} style={{ padding: 30 }}>
          <motion.h1 initial={{ scale: 3, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 10 }}
            style={{ fontSize: 'clamp(48px, 9vw, 84px)', color: win ? 'var(--gold)' : result.r === 'draw' ? 'var(--khaki)' : 'var(--red)', textShadow: '0 6px 0 rgba(0,0,0,.5)' }}>
            {win ? 'VICTORY!' : result.r === 'draw' ? 'STALEMATE' : 'DEFEAT'}
          </motion.h1>
          <div className="row" style={{ justifyContent: 'center', alignItems: 'flex-end', gap: 0, margin: '10px 0' }}>
            <Character who="chhotu" mood={win ? 'cheer' : result.r === 'draw' ? 'think' : 'sad'} size={130} />
            <Character who="ustaad" mood={win ? 'salute' : 'happy'} size={130} />
          </div>
          <div className="row" style={{ gap: 12, alignItems: 'center' }}>
            <Fighter name={callsign} avatar={avatar} xp={xp} force={force} side="l" score={myScore} />
            <div style={{ fontFamily: 'var(--display)', fontSize: 30 }}>–</div>
            <Fighter name={opp.name} avatar={opp.avatar} xp={opp.xp} force={opp.force} side="r" score={oppScore} />
          </div>
          <p className="cond" style={{ fontSize: 22, fontWeight: 800, color: 'var(--gold)' }}>+{result.xp} XP</p>
          <div className="row" style={{ justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn red" onClick={findMatch}>Rematch ⚔️</button>
            <button className="btn ghost" onClick={() => setPhase('lobby')}>Arena</button>
            <Link to="/hq" className="btn olive">HQ</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ---------------- Fight ---------------- */
  const q = qs[i];
  if (!q || !cur) return null;
  const total = Math.max(1, myScore + oppScore);
  const left = Math.max(0, SECS - t);
  return (
    <div className="wrap page" style={{ maxWidth: 860, paddingTop: 18 }}>
      {/* Score race */}
      <div className="panel" style={{ padding: 14, marginBottom: 14 }}>
        <div className="row" style={{ justifyContent: 'space-between', fontFamily: 'var(--cond)', fontWeight: 800, fontSize: 20 }}>
          <span>{avatar} {callsign} <span style={{ color: 'var(--gold)' }}>{myScore}</span></span>
          <span className="muted">Round {i + 1}/{qs.length}</span>
          <span><span style={{ color: '#ff8a80' }}>{oppScore}</span> {opp.name} {opp.avatar}</span>
        </div>
        <div style={{ display: 'flex', height: 16, borderRadius: 8, overflow: 'hidden', marginTop: 8, border: '2px solid var(--line2)' }}>
          <motion.div animate={{ width: `${(myScore / total) * 100}%` }} style={{ background: 'linear-gradient(90deg, var(--gold-d), var(--gold))', minWidth: myScore + oppScore ? 0 : '50%' }} />
          <motion.div animate={{ width: `${(oppScore / total) * 100}%` }} style={{ background: 'linear-gradient(90deg, var(--red), var(--red-d))', minWidth: myScore + oppScore ? 0 : '50%' }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={i} className="panel" initial={{ scale: 0.85, opacity: 0, rotate: -2 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: 0.85, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} style={{ padding: 24 }}>
          <div className="row" style={{ marginBottom: 14, gap: 14 }}>
            <div style={{ position: 'relative', width: 64, height: 64, flex: 'none' }}>
              <svg viewBox="0 0 36 36" width={64} height={64} style={{ transform: 'rotate(-90deg)' }}>
                <circle cx={18} cy={18} r={15} fill="#0b0f08" stroke="var(--line)" strokeWidth={4} />
                <circle cx={18} cy={18} r={15} fill="none" stroke={left < 5 ? 'var(--red)' : 'var(--gold)'} strokeWidth={4} pathLength={1} strokeDasharray={`${left / SECS} 1`} strokeLinecap="round" />
              </svg>
              <span className="cond" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 22 }}>{Math.ceil(left)}</span>
            </div>
            <h2 className="grow" style={{ fontFamily: 'var(--body)', fontWeight: 700, fontSize: 22, lineHeight: 1.35 }}>{q.q}</h2>
          </div>
          <div className="grid g2" style={{ gap: 10 }}>
            {q.o.map((o, k) => {
              const cls = reveal ? (k === q.a ? 'right' : k === cur.me ? 'wrong' : '') : k === cur.me ? 'picked' : '';
              return (
                <motion.button key={k} className={`opt ${cls}`} disabled={cur.me != null || reveal} onClick={() => answer(k)} whileTap={{ scale: 0.95 }} style={{ position: 'relative' }}>
                  <span className="key">{'ABCD'[k]}</span><span className="grow">{o}</span>
                  {reveal && cur.bot === k && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} title={`${opp.name}'s answer`} style={{ fontSize: 22 }}>{opp.avatar}</motion.span>}
                </motion.button>
              );
            })}
          </div>
          <div className="row" style={{ marginTop: 14, justifyContent: 'space-between', minHeight: 30 }}>
            <span className="cond" style={{ fontWeight: 700 }}>
              {cur.me != null ? (reveal ? (cur.me === q.a ? <span style={{ color: 'var(--green)' }}>+{pts(true, cur.meT)} pts</span> : <span style={{ color: 'var(--red)' }}>Missed</span>) : 'Locked in ✓') : ''}
            </span>
            <AnimatePresence>
              {cur.bot != null && (
                <motion.span initial={{ scale: 0, x: 20 }} animate={{ scale: 1, x: 0 }} className="tag red">
                  {opp.avatar} {opp.name.split(' ')[0]} {reveal ? (cur.bot === q.a ? `+${pts(true, cur.botT)} pts` : 'missed') : 'has answered!'}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
