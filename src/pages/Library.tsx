import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Character } from '../components/guide/Characters';
import { Locked, PageHead, Reveal } from '../components/ui';
import { DOCS, type Doc } from '../data/content';
import { SUBJECTS, subjectById, type SubjectId } from '../data/subjects';
import { canAccess, useGame } from '../store/game';

const KIND_ICON: Record<Doc['kind'], string> = { Notes: '📘', Revision: '⚡', 'PYQ Compilation': '🎯', 'Mind Map': '🧭' };

export default function Library() {
  const viewAs = useGame((s) => s.viewAs);
  const [sub, setSub] = React.useState<SubjectId | 'all'>('all');
  const [open, setOpen] = React.useState<Doc | null>(null);
  const docs = DOCS.filter((d) => sub === 'all' || d.subject === sub);

  return (
    <div className="wrap page">
      <PageHead eyebrow="Intel Library" title="Course PDFs" who="chhotu" mood="think" sub="Notes, one-page revision sheets, PYQ compilations and mind maps, by subject." />
      <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
        <button className={`btn sm ${sub === 'all' ? '' : 'ghost'}`} onClick={() => setSub('all')}>All</button>
        {SUBJECTS.map((s) => <button key={s.id} className={`btn sm ${sub === s.id ? '' : 'ghost'}`} onClick={() => setSub(s.id)}>{s.icon} {s.short}</button>)}
      </div>
      <motion.div layout className="grid g4">
        <AnimatePresence mode="popLayout">
          {docs.map((d, k) => {
            const s = subjectById(d.subject);
            const ok = canAccess(d.access, viewAs);
            return (
              <motion.div key={d.id} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ delay: Math.min(k, 12) * 0.02 }}>
                <motion.button className="panel" onClick={() => ok && setOpen(d)} whileHover={ok ? { y: -6, rotate: -1 } : undefined} whileTap={ok ? { scale: 0.96 } : undefined}
                  style={{ width: '100%', textAlign: 'left', cursor: ok ? 'pointer' : 'default', overflow: 'hidden', height: '100%' }}>
                  {!ok && <Locked small />}
                  {/* A little document with a folded corner */}
                  <div style={{ position: 'relative', height: 110, borderRadius: 10, background: `linear-gradient(160deg, ${s.color}40, #0b0f08)`, border: `2px solid ${s.color}66`, display: 'grid', placeItems: 'center', marginBottom: 12, clipPath: 'polygon(0 0, 85% 0, 100% 22%, 100% 100%, 0 100%)' }}>
                    <span style={{ fontSize: 44 }}>{KIND_ICON[d.kind]}</span>
                    <span className="cond" style={{ position: 'absolute', bottom: 6, left: 10, fontWeight: 800, fontSize: 12, letterSpacing: '0.12em', color: s.color }}>{s.short} · PDF</span>
                  </div>
                  <div className="row" style={{ gap: 6, marginBottom: 6 }}>
                    <span className="tag plain" style={{ fontSize: 11 }}>{d.kind}</span>
                    {d.access === 'free' && <span className="tag green" style={{ fontSize: 11 }}>Free</span>}
                  </div>
                  <b style={{ display: 'block', lineHeight: 1.3 }}>{d.title}</b>
                  <div className="muted cond" style={{ fontWeight: 700, marginTop: 4 }}>{d.pages} page{d.pages > 1 ? 's' : ''}</div>
                </motion.button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
            style={{ position: 'fixed', inset: 0, zIndex: 95, background: 'rgba(5,7,4,.8)', display: 'grid', placeItems: 'center', padding: 16 }}>
            <motion.div className="panel center" onClick={(e) => e.stopPropagation()} initial={{ y: 60, scale: 0.8 }} animate={{ y: 0, scale: 1 }} exit={{ y: 60, scale: 0.8 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} style={{ maxWidth: 460, padding: 26 }}>
              <Character who="chhotu" mood="happy" size={110} />
              <div className="eyebrow" style={{ marginTop: 6 }}>{open.kind}</div>
              <h2 style={{ fontSize: 26, margin: '6px 0 10px' }}>{open.title}</h2>
              <p className="muted">The PDF reader opens here. Your course files will be uploaded in the content phase.</p>
              <button className="btn" onClick={() => setOpen(null)}>Got it</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Reveal><p className="muted" style={{ fontSize: 14, marginTop: 22 }}>Design preview: titles and page counts are placeholders.</p></Reveal>
    </div>
  );
}
