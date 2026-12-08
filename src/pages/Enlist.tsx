import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Character } from '../components/guide/Characters';
import { Insignia } from '../components/insignia/Insignia';
import { Confetti } from '../components/ui';
import { FORCES, type ForceId } from '../data/forces';
import { useGame } from '../store/game';

const AVATARS = ['🪖', '🦁', '🐯', '🦅', '🐺', '🦊', '🐆', '🐻', '🦉', '🐘', '🐼', '🐉'];
const FORCE_ICON: Record<ForceId, string> = { bsf: '🏜️', itbp: '🏔️', crpf: '🛡️', ssb: '🌄', cisf: '✈️' };

/** Three-step enlistment: call sign, force, oath. No login yet: it's saved in the browser. */
export default function Enlist() {
  const nav = useNavigate();
  const enlist = useGame((s) => s.enlist);
  const awardXp = useGame((s) => s.awardXp);
  const [step, setStep] = React.useState(0);
  const [name, setName] = React.useState('');
  const [avatar, setAvatar] = React.useState(AVATARS[0]);
  const [force, setForce] = React.useState<ForceId>('bsf');
  const [sworn, setSworn] = React.useState(false);

  const lines = [
    { who: 'ustaad' as const, mood: 'shout' as const, text: 'Name, recruit! What do we call you on the field?' },
    { who: 'chhotu' as const, mood: 'think' as const, text: 'Which force do you dream of joining? I want ITBP. Mountains! 🏔️' },
    { who: 'ustaad' as const, mood: sworn ? 'salute' as const : 'happy' as const, text: sworn ? `Welcome to the squad, ${name}. Report to HQ!` : 'Raise your right hand and take the oath.' },
  ];
  const line = lines[step];

  const finish = () => {
    setSworn(true);
    enlist(name.trim(), force, avatar);
    setTimeout(() => awardXp(50, 'Enlistment bonus'), 300);
    setTimeout(() => nav('/hq'), 2200);
  };

  return (
    <div className="wrap page" style={{ maxWidth: 820 }}>
      {sworn && <Confetti />}
      {/* Progress */}
      <div className="row" style={{ gap: 8, marginBottom: 24 }}>
        {['Call sign', 'Force', 'Oath'].map((l, i) => (
          <div key={l} className="grow">
            <div style={{ height: 8, borderRadius: 4, background: i <= step ? 'var(--gold)' : 'var(--line)', transition: 'background .3s' }} />
            <div className="cond" style={{ fontWeight: 700, marginTop: 6, color: i <= step ? 'var(--gold)' : 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: 13 }}>{i + 1}. {l}</div>
          </div>
        ))}
      </div>

      <div className="row" style={{ alignItems: 'flex-end', gap: 4, marginBottom: 20 }}>
        <AnimatePresence mode="wait">
          <motion.div key={`${line.who}${step}${sworn}`} initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 14 }}>
            <Character who={line.who} mood={line.mood} size={120} />
          </motion.div>
        </AnimatePresence>
        <motion.div key={line.text} className="speech grow" style={{ marginBottom: 34 }} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="who">{line.who === 'ustaad' ? 'Ustaad' : 'Cadet Chhotu'}</div>
          {line.text}
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="s0" className="panel" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -60, opacity: 0 }}>
            <label className="eyebrow" htmlFor="callsign">Call sign</label>
            <input id="callsign" autoFocus value={name} maxLength={20} onChange={(e) => setName(e.target.value)} placeholder="e.g. Eagle Eye Aditya"
              onKeyDown={(e) => e.key === 'Enter' && name.trim() && setStep(1)}
              style={{ width: '100%', marginTop: 8, padding: '16px 18px', fontSize: 22, fontFamily: 'var(--cond)', fontWeight: 700, borderRadius: 14, border: '2px solid var(--line2)', background: 'var(--well)', color: 'var(--sand)', outline: 'none' }} />
            <div className="eyebrow" style={{ marginTop: 20 }}>Pick your emblem</div>
            <div className="row" style={{ flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
              {AVATARS.map((a) => (
                <motion.button key={a} onClick={() => setAvatar(a)} whileHover={{ scale: 1.15, rotate: 8 }} whileTap={{ scale: 0.9 }}
                  style={{ width: 56, height: 56, fontSize: 30, borderRadius: 14, cursor: 'pointer', background: a === avatar ? 'var(--hl)' : 'var(--panel)', border: `2px solid ${a === avatar ? 'var(--gold)' : 'var(--line2)'}` }}>
                  {a}
                </motion.button>
              ))}
            </div>
            <div className="row" style={{ justifyContent: 'flex-end', marginTop: 24 }}>
              <button className="btn" disabled={!name.trim()} onClick={() => setStep(1)}>Next ›</button>
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="s1" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -60, opacity: 0 }}>
            <div className="grid g2">
              {FORCES.map((f, i) => (
                <motion.button key={f.id} onClick={() => setForce(f.id)} className="panel" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}
                  style={{ textAlign: 'left', cursor: 'pointer', display: 'flex', gap: 14, alignItems: 'center', borderColor: force === f.id ? 'var(--gold)' : 'var(--line)', background: force === f.id ? `linear-gradient(135deg, ${f.accent}55, var(--panel))` : undefined }}>
                  <Insignia rank="ac" size={40} force={f.id} />
                  <div className="grow">
                    <div className="row" style={{ gap: 8 }}><span style={{ fontSize: 22 }}>{FORCE_ICON[f.id]}</span><h3 style={{ fontSize: 24 }}>{f.abbr}</h3>{force === f.id && <span className="tag green">Selected</span>}</div>
                    <div style={{ fontWeight: 700, marginTop: 2 }}>{f.name}</div>
                    <div className="muted" style={{ fontSize: 15 }}>{f.role}</div>
                  </div>
                </motion.button>
              ))}
            </div>
            <div className="row" style={{ justifyContent: 'space-between', marginTop: 24 }}>
              <button className="btn ghost" onClick={() => setStep(0)}>‹ Back</button>
              <button className="btn" onClick={() => setStep(2)}>Next ›</button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="s2" className="panel center" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -60, opacity: 0 }} style={{ padding: 30 }}>
            <div style={{ fontSize: 56 }}>{avatar}</div>
            <h2 style={{ fontSize: 34, margin: '6px 0' }}>{name}</h2>
            <div className="tag" style={{ marginBottom: 18 }}>{FORCES.find((f) => f.id === force)!.name}</div>
            <p style={{ fontSize: 19, fontStyle: 'italic', maxWidth: 560, margin: '0 auto 22px' }}>
              “I will practise every day, learn from every wrong answer, and never quit before the exam. I will help my squad and duel with honour.”
            </p>
            <motion.button className={`btn lg ${sworn ? 'green' : ''}`} onClick={finish} disabled={sworn}
              animate={sworn ? { scale: [1, 1.2, 1] } : { scale: [1, 1.04, 1] }} transition={{ repeat: sworn ? 0 : Infinity, duration: 1.3 }}>
              {sworn ? 'Sworn in! ✓' : 'I swear it ✋'}
            </motion.button>
            {!sworn && <div style={{ marginTop: 14 }}><button className="btn sm ghost" onClick={() => setStep(1)}>‹ Back</button></div>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
