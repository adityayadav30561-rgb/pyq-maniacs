import { Character, type Mood } from '../components/guide/Characters';
import { Insignia } from '../components/insignia/Insignia';
import { RANKS } from '../data/ranks';

const MOODS: Mood[] = ['happy', 'cheer', 'wave', 'salute', 'think', 'sad', 'shout'];

/** Design lab: every character mood and every insignia on one page. */
export default function Lab() {
  return (
    <div className="wrap page">
      <h1>Design Lab</h1>
      <div className="row" style={{ flexWrap: 'wrap', gap: 24, marginTop: 20 }}>
        {MOODS.map((m) => <div key={m} className="center"><Character who="ustaad" mood={m} size={150} /><div className="cond">{m}</div></div>)}
      </div>
      <div className="row" style={{ flexWrap: 'wrap', gap: 24, marginTop: 20 }}>
        {MOODS.map((m) => <div key={m} className="center"><Character who="chhotu" mood={m} size={150} /><div className="cond">{m}</div></div>)}
      </div>
      <div className="row" style={{ flexWrap: 'wrap', gap: 60, marginTop: 20, paddingLeft: 60 }}>
        {(['ustaad', 'chhotu'] as const).map((w) => <div key={w} className="center"><Character who={w} mood="happy" holding size={150} /><div className="cond">holding</div></div>)}
      </div>
      <div className="row" style={{ flexWrap: 'wrap', gap: 16, marginTop: 30 }}>
        {RANKS.map((r) => <div key={r.id} className="center"><Insignia rank={r.id} size={70} /><div className="cond">{r.abbr}</div></div>)}
      </div>
    </div>
  );
}
