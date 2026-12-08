import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { rankForXp, type RankId } from '../data/ranks';
import type { ForceId } from '../data/forces';
import type { SubjectId } from '../data/subjects';
import type { Attempt } from '../data/content';
import { SEED_MESSAGES, type ChatMsg } from '../data/people';

export type OrderId = 'pyq10' | 'duel1' | 'test1';
export const ORDERS: { id: OrderId; title: string; goal: number; reward: number; icon: string }[] = [
  { id: 'pyq10', title: 'Answer 10 PYQs', goal: 10, reward: 100, icon: '🎯' },
  { id: 'duel1', title: 'Win a duel', goal: 1, reward: 80, icon: '⚔️' },
  { id: 'test1', title: 'Finish any test', goal: 1, reward: 120, icon: '📋' },
];

export type XpEvent = { id: number; amount: number; label: string };
export type DuelResult = 'win' | 'loss' | 'draw';

const today = () => new Date().toISOString().slice(0, 10);
const dayDiff = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);

type State = {
  enlisted: boolean;
  callsign: string;
  force: ForceId;
  avatar: string;
  xp: number;
  streak: { count: number; best: number; last: string | null };
  stats: Partial<Record<SubjectId, { seen: number; correct: number }>>;
  solved: Record<string, boolean>;
  orders: { day: string; progress: Record<OrderId, number>; done: OrderId[] };
  attempts: Record<string, Attempt[]>;
  duels: { win: number; loss: number; draw: number };
  pendingPromotion: RankId | null;
  tours: Record<string, boolean>;
  viewAs: 'enrolled' | 'visitor';
  chat: ChatMsg[];
  /** Transient: XP pop-ups waiting to be shown. Not saved. */
  xpEvents: XpEvent[];

  enlist: (callsign: string, force: ForceId, avatar: string) => void;
  awardXp: (amount: number, label: string) => void;
  recordAnswer: (qid: string, subject: SubjectId, correct: boolean, xp: number) => void;
  recordTest: (testId: string, attempt: Attempt) => number;
  recordDuel: (r: DuelResult) => number;
  clearPromotion: () => void;
  dropXpEvent: (id: number) => void;
  markTour: (key: string, seen?: boolean) => void;
  setViewAs: (v: 'enrolled' | 'visitor') => void;
  postChat: (m: ChatMsg) => void;
  demoBoost: (xp: number) => void;
  reset: () => void;
};

let evId = 1;

const fresh = () => ({
  enlisted: false,
  callsign: '',
  force: 'bsf' as ForceId,
  avatar: '🪖',
  xp: 0,
  streak: { count: 0, best: 0, last: null as string | null },
  stats: {},
  solved: {},
  orders: { day: today(), progress: { pyq10: 0, duel1: 0, test1: 0 }, done: [] as OrderId[] },
  attempts: {},
  duels: { win: 0, loss: 0, draw: 0 },
  pendingPromotion: null as RankId | null,
  tours: {},
  viewAs: 'enrolled' as const,
  chat: SEED_MESSAGES,
  xpEvents: [] as XpEvent[],
});

export const useGame = create<State>()(
  persist(
    (set, get) => {
      /** Adds XP, queues a pop-up, and queues the promotion ceremony when a rank is crossed. */
      const addXp = (amount: number, label: string) => {
        const before = rankForXp(get().xp);
        const xp = Math.max(0, get().xp + amount);
        const after = rankForXp(xp);
        set((s) => ({
          xp,
          xpEvents: [...s.xpEvents, { id: evId++, amount, label }],
          pendingPromotion: after.n > before.n ? after.id : s.pendingPromotion,
        }));
      };

      /** Resets daily orders at midnight, then bumps one and pays out when it completes. */
      const bumpOrder = (id: OrderId, by = 1) => {
        let o = get().orders;
        if (o.day !== today()) o = { day: today(), progress: { pyq10: 0, duel1: 0, test1: 0 }, done: [] };
        const def = ORDERS.find((x) => x.id === id)!;
        const progress = { ...o.progress, [id]: Math.min(def.goal, o.progress[id] + by) };
        const completes = progress[id] >= def.goal && !o.done.includes(id);
        set({ orders: { ...o, progress, done: completes ? [...o.done, id] : o.done } });
        if (completes) addXp(def.reward, `Order complete: ${def.title}`);
      };

      const touchStreak = () => {
        const s = get().streak;
        const t = today();
        if (s.last === t) return;
        const count = s.last && dayDiff(s.last, t) === 1 ? s.count + 1 : 1;
        set({ streak: { count, best: Math.max(s.best, count), last: t } });
      };

      return {
        ...fresh(),
        enlist: (callsign, force, avatar) => set({ enlisted: true, callsign, force, avatar }),
        awardXp: addXp,
        recordAnswer: (qid, subject, correct, xp) => {
          const cur = get().stats[subject] ?? { seen: 0, correct: 0 };
          set((s) => ({
            stats: { ...s.stats, [subject]: { seen: cur.seen + 1, correct: cur.correct + (correct ? 1 : 0) } },
            solved: { ...s.solved, [qid]: correct || !!s.solved[qid] },
          }));
          touchStreak();
          if (xp > 0) addXp(xp, correct ? 'Correct!' : '');
          bumpOrder('pyq10');
        },
        recordTest: (testId, attempt) => {
          set((s) => ({ attempts: { ...s.attempts, [testId]: [...(s.attempts[testId] ?? []), attempt] } }));
          touchStreak();
          const xp = Math.max(10, Math.round(attempt.score * 2)) + 25;
          addXp(xp, 'Test debrief');
          bumpOrder('test1');
          return xp;
        },
        recordDuel: (r) => {
          set((s) => ({ duels: { ...s.duels, [r]: s.duels[r] + 1 } }));
          touchStreak();
          const xp = r === 'win' ? 50 : r === 'draw' ? 20 : 10;
          addXp(xp, r === 'win' ? 'Duel won!' : r === 'draw' ? 'Duel drawn' : 'Duel fought');
          if (r === 'win') bumpOrder('duel1');
          return xp;
        },
        clearPromotion: () => set({ pendingPromotion: null }),
        dropXpEvent: (id) => set((s) => ({ xpEvents: s.xpEvents.filter((e) => e.id !== id) })),
        markTour: (key, seen = true) => set((s) => ({ tours: { ...s.tours, [key]: seen } })),
        setViewAs: (viewAs) => set({ viewAs }),
        postChat: (m) => set((s) => ({ chat: [...s.chat, m].slice(-300) })),
        demoBoost: (xp) => addXp(xp, 'Demo boost'),
        reset: () => set({ ...fresh() }),
      };
    },
    {
      name: 'pyq-maniacs-v1',
      partialize: ({ xpEvents: _x, ...rest }) => rest,
    },
  ),
);

/** Today's orders, reset if the saved ones are from an earlier day. */
export function useOrders() {
  const o = useGame((s) => s.orders);
  return o.day === today() ? o : { day: today(), progress: { pyq10: 0, duel1: 0, test1: 0 }, done: [] as OrderId[] };
}

export const canAccess = (access: 'free' | 'enrolled', viewAs: 'enrolled' | 'visitor') => access === 'free' || viewAs === 'enrolled';
