import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GuideTour, ReplayGuide } from '../components/guide/Guide';
import { Insignia } from '../components/insignia/Insignia';
import { PageHead } from '../components/ui';
import { ASPIRANTS, BOT_REPLIES, CHANNELS, type ChatMsg } from '../data/people';
import { rankForXp } from '../data/ranks';
import { useGame } from '../store/game';

const TOUR = [
  { who: 'chhotu' as const, mood: 'wave' as const, text: '**Squad Comms**! Chat with your batch. Each channel has a purpose: doubts, current affairs, essays and morale.', target: '[data-tour="channels"]' },
  { who: 'ustaad' as const, mood: 'happy' as const, text: 'Keep it clean and keep it useful. Help one squad-mate a day.' },
];
const REACTIONS = ['👍', '🔥', '😂', '🫡', '💯'];

const time = (at: number) => new Date(at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export default function Squad() {
  const chat = useGame((s) => s.chat);
  const post = useGame((s) => s.postChat);
  const callsign = useGame((s) => s.callsign) || 'Recruit';
  const avatar = useGame((s) => s.avatar);
  const [ch, setCh] = React.useState(CHANNELS[0].id);
  const [text, setText] = React.useState('');
  const [typing, setTyping] = React.useState<string | null>(null);
  const [reacts, setReacts] = React.useState<Record<string, string[]>>({});
  const listRef = React.useRef<HTMLDivElement>(null);
  const channel = CHANNELS.find((c) => c.id === ch)!;
  const msgs = chat.filter((m) => m.channel === ch);

  React.useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' }); }, [msgs.length, ch, typing]);

  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    const t = text.trim();
    if (!t) return;
    post({ id: `m${Date.now()}`, channel: ch, from: callsign, avatar, text: t, at: Date.now(), me: true });
    setText('');
    // A simulated squad-mate replies. Real squad-mates arrive with live multiplayer.
    const mate = ASPIRANTS[Math.floor(Math.random() * ASPIRANTS.length)];
    const lines = BOT_REPLIES[ch] ?? BOT_REPLIES.general;
    setTimeout(() => setTyping(mate.name), 700);
    setTimeout(() => {
      setTyping(null);
      post({ id: `b${Date.now()}`, channel: ch, from: mate.name, avatar: mate.avatar, text: lines[Math.floor(Math.random() * lines.length)], at: Date.now() });
    }, 2200 + Math.random() * 1200);
  };

  const react = (id: string, r: string) => setReacts((x) => ({ ...x, [id]: x[id]?.includes(r) ? x[id].filter((y) => y !== r) : [...(x[id] ?? []), r] }));

  return (
    <div className="wrap page">
      <PageHead eyebrow="Squad Comms" title="Group Chat" who="chhotu" mood="wave" sub="Your batch, one channel per mission." right={<ReplayGuide tourKey="squad" />} />

      <div className="grid" style={{ gridTemplateColumns: '260px minmax(0, 1fr) 240px', gap: 16 }} data-grid="chat">
        {/* Channels */}
        <div className="panel" data-tour="channels" style={{ padding: 12, alignSelf: 'start' }}>
          <div className="eyebrow" style={{ padding: '4px 8px 10px' }}>Channels</div>
          <div className="col" style={{ gap: 4 }}>
            {CHANNELS.map((c) => {
              const n = chat.filter((m) => m.channel === c.id).length;
              return (
                <motion.button key={c.id} onClick={() => setCh(c.id)} whileHover={{ x: 4 }} whileTap={{ scale: 0.97 }}
                  className="row" style={{ gap: 10, padding: '10px 12px', borderRadius: 12, border: 0, cursor: 'pointer', textAlign: 'left', background: c.id === ch ? 'var(--hl)' : 'transparent', color: c.id === ch ? 'var(--gold)' : 'var(--sand)' }}>
                  <span style={{ fontSize: 20 }}>{c.emoji}</span>
                  <span className="grow cond" style={{ fontWeight: 700, fontSize: 17 }}># {c.name}</span>
                  <span className="muted cond" style={{ fontSize: 13 }}>{n}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Messages */}
        <div className="panel" style={{ padding: 0, display: 'flex', flexDirection: 'column', height: 'min(640px, 70vh)', overflow: 'hidden' }}>
          <div className="row" style={{ padding: '14px 18px', borderBottom: '2px solid var(--line)' }}>
            <span style={{ fontSize: 24 }}>{channel.emoji}</span>
            <div className="grow"><b className="cond" style={{ fontSize: 20 }}># {channel.name}</b><div className="muted" style={{ fontSize: 14 }}>{channel.topic}</div></div>
          </div>
          <div ref={listRef} style={{ flex: 1, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatePresence initial={false}>
              {msgs.map((m: ChatMsg) => (
                <motion.div key={m.id} layout initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 26 }}
                  className="row" style={{ alignItems: 'flex-start', gap: 10, flexDirection: m.me ? 'row-reverse' : 'row' }}>
                  <div style={{ fontSize: 26, width: 42, height: 42, flex: 'none', display: 'grid', placeItems: 'center', borderRadius: 12, background: m.system ? 'var(--hl)' : 'var(--panel)', border: `2px solid ${m.system ? 'var(--gold)' : 'var(--line2)'}` }}>{m.avatar}</div>
                  <div style={{ maxWidth: '78%' }}>
                    <div className="row cond" style={{ gap: 8, fontWeight: 700, fontSize: 14, justifyContent: m.me ? 'flex-end' : 'flex-start' }}>
                      <span style={{ color: m.system ? 'var(--gold)' : m.me ? 'var(--gold)' : 'var(--khaki)' }}>{m.from}</span>
                      {m.system && <span className="tag" style={{ fontSize: 10, padding: '1px 6px' }}>Instructor</span>}
                      <span className="muted">{time(m.at)}</span>
                    </div>
                    <motion.div whileHover={{ scale: 1.01 }} onDoubleClick={() => react(m.id, '🔥')}
                      style={{ marginTop: 4, padding: '10px 14px', borderRadius: 16, borderTopLeftRadius: m.me ? 16 : 4, borderTopRightRadius: m.me ? 4 : 16, background: m.me ? 'linear-gradient(180deg, #f3cd66, var(--gold))' : 'var(--well)', color: m.me ? '#1d1405' : 'var(--sand)', border: m.me ? 0 : '2px solid var(--line)', lineHeight: 1.45, fontWeight: m.me ? 600 : 400 }}>
                      {m.text}
                    </motion.div>
                    <div className="row" style={{ gap: 4, marginTop: 4, justifyContent: m.me ? 'flex-end' : 'flex-start', flexWrap: 'wrap' }}>
                      {(reacts[m.id] ?? []).map((r) => (
                        <motion.button key={r} initial={{ scale: 0 }} animate={{ scale: 1 }} onClick={() => react(m.id, r)} className="chip" style={{ fontSize: 13, padding: '1px 8px', cursor: 'pointer' }}>{r} 1</motion.button>
                      ))}
                      <div className="react-bar row" style={{ gap: 2 }}>
                        {REACTIONS.map((r) => <motion.button key={r} whileHover={{ scale: 1.4, y: -4 }} onClick={() => react(m.id, r)} style={{ border: 0, background: 'transparent', cursor: 'pointer', fontSize: 14, opacity: 0.5, padding: 2 }}>{r}</motion.button>)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <AnimatePresence>
              {typing && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="row muted cond" style={{ fontWeight: 700, gap: 8 }}>
                  <span className="row" style={{ gap: 3 }}>
                    {[0, 1, 2].map((k) => <motion.span key={k} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: k * 0.12 }} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--khaki)', display: 'inline-block' }} />)}
                  </span>
                  {typing} is typing…
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <form onSubmit={send} className="row" style={{ padding: 12, borderTop: '2px solid var(--line)', gap: 10 }}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={`Message #${channel.name}`} maxLength={500}
              style={{ flex: 1, padding: '13px 16px', borderRadius: 14, border: '2px solid var(--line2)', background: 'var(--well)', color: 'var(--sand)', fontSize: 16, outline: 'none' }} />
            <motion.button type="submit" className="btn" whileTap={{ scale: 0.9, rotate: -10 }} disabled={!text.trim()}>Send</motion.button>
          </form>
        </div>

        {/* Online squad */}
        <div className="panel hide-md" style={{ padding: 14, alignSelf: 'start' }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>On duty · {ASPIRANTS.length - 3}</div>
          <div className="col" style={{ gap: 8 }}>
            {ASPIRANTS.map((a, k) => (
              <div key={a.id} className="row" style={{ gap: 8, opacity: k < ASPIRANTS.length - 3 ? 1 : 0.4 }}>
                <span style={{ position: 'relative', fontSize: 20 }}>{a.avatar}
                  <span style={{ position: 'absolute', right: -2, bottom: 0, width: 9, height: 9, borderRadius: '50%', background: k < ASPIRANTS.length - 3 ? 'var(--green)' : 'var(--muted)', border: '2px solid var(--panel)' }} />
                </span>
                <span className="grow" style={{ fontSize: 15 }}>{a.name}</span>
                <span style={{ display: 'inline-flex', height: 22, overflow: 'hidden' }}><Insignia rank={rankForXp(a.xp).id} size={13} force={a.force} /></span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="muted" style={{ fontSize: 14, marginTop: 14 }}>Design preview: squad-mates are simulated and messages stay in this browser. Real group chat arrives with live multiplayer.</p>
      <GuideTour tourKey="squad" steps={TOUR} />
    </div>
  );
}
