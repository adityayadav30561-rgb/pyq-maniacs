import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Character } from '../components/guide/Characters';
import { Locked, PageHead, Reveal } from '../components/ui';
import { DOCS, type Doc } from '../data/content';
import { SUBJECTS, type SubjectId } from '../data/subjects';
import { canAccess, useGame } from '../store/game';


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
            const ok = canAccess(d.access, viewAs);
            return (
              <motion.div key={d.id} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ delay: Math.min(k, 12) * 0.02 }}>
                <motion.button className={`panel ${ok ? 'hover' : ''}`} onClick={() => ok && setOpen(d)} whileTap={ok ? { scale: 0.98 } : undefined}
                  style={{ width: '100%', textAlign: 'left', cursor: ok ? 'pointer' : 'default', overflow: 'hidden', height: '100%' }}>
                  {!ok && <Locked small />}
                  <div style={{ width: 40, height: 48, borderRadius: 6, background: 'var(--olive-l)', color: 'var(--olive-d)', display: 'grid', placeItems: 'end center', paddingBottom: 6, marginBottom: 14, fontFamily: 'var(--cond)', fontWeight: 700, fontSize: 10, clipPath: 'polygon(0 0, 70% 0, 100% 25%, 100% 100%, 0 100%)' }}>PDF</div>
                  <div className="row" style={{ gap: 6, marginBottom: 6 }}>
                    <span className="tag plain" style={{ fontSize: 11 }}>{d.kind}</span>
                    {d.access === 'free' && <span className="tag green" style={{ fontSize: 11 }}>Free</span>}
                  </div>
                  <b style={{ display: 'block', lineHeight: 1.3 }}>{d.title}</b>
                  <div className="muted" style={{ fontSize: 14, marginTop: 4 }}>{d.pages} page{d.pages > 1 ? 's' : ''}</div>
                </motion.button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
            style={{ position: 'fixed', inset: 0, zIndex: 95, background: 'rgba(30,36,22,.45)', display: 'grid', placeItems: 'center', padding: 16 }}>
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
