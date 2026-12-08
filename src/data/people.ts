import type { ForceId } from './forces';

/** Made-up aspirants for the demo leaderboard, duels and squad chat. */
export type Aspirant = { id: string; name: string; force: ForceId; xp: number; avatar: string; city: string };

export const ASPIRANTS: Aspirant[] = [
  { id: 'a1', name: 'Rohit S.', force: 'bsf', xp: 61200, avatar: '🦁', city: 'Jaipur' },
  { id: 'a2', name: 'Ananya K.', force: 'itbp', xp: 44800, avatar: '🦅', city: 'Dehradun' },
  { id: 'a3', name: 'Vikram P.', force: 'crpf', xp: 31950, avatar: '🐯', city: 'Patna' },
  { id: 'a4', name: 'Meera J.', force: 'cisf', xp: 22400, avatar: '🐺', city: 'Pune' },
  { id: 'a5', name: 'Arjun T.', force: 'ssb', xp: 15100, avatar: '🦊', city: 'Lucknow' },
  { id: 'a6', name: 'Simran G.', force: 'bsf', xp: 9800, avatar: '🐆', city: 'Ludhiana' },
  { id: 'a7', name: 'Karan M.', force: 'crpf', xp: 6100, avatar: '🐻', city: 'Bhopal' },
  { id: 'a8', name: 'Priya R.', force: 'itbp', xp: 3300, avatar: '🦉', city: 'Shimla' },
  { id: 'a9', name: 'Faizan A.', force: 'cisf', xp: 1700, avatar: '🐘', city: 'Hyderabad' },
  { id: 'a10', name: 'Neha D.', force: 'ssb', xp: 650, avatar: '🐼', city: 'Guwahati' },
];

export type Channel = { id: string; name: string; topic: string; emoji: string };

export const CHANNELS: Channel[] = [
  { id: 'general', name: 'general', topic: 'Mess hall. Say hi to the squad.', emoji: '🏕️' },
  { id: 'doubts', name: 'pyq-doubts', topic: 'Stuck on a question? Post it here.', emoji: '❓' },
  { id: 'current', name: 'current-affairs', topic: 'Daily news that could turn into a question.', emoji: '📰' },
  { id: 'essay', name: 'paper-2-essay', topic: 'Essay and précis practice partners.', emoji: '✍️' },
  { id: 'motivation', name: 'morale-boost', topic: 'Bad day? The squad has your back.', emoji: '🔥' },
];

export type ChatMsg = { id: string; channel: string; from: string; avatar: string; text: string; at: number; me?: boolean; system?: boolean };

const ago = (m: number) => Date.now() - m * 60_000;

export const SEED_MESSAGES: ChatMsg[] = [
  { id: 's1', channel: 'general', from: 'Ustaad', avatar: '🎖️', text: 'Squad, fall in! New recruits joining this week. Make them feel at home.', at: ago(180), system: true },
  { id: 's2', channel: 'general', from: 'Ananya K.', avatar: '🦅', text: 'Finished the Mini Mock: 38/48. Polity saved me 😅', at: ago(95) },
  { id: 's3', channel: 'general', from: 'Vikram P.', avatar: '🐯', text: 'Anyone up for a duel? Need to get to Commandant before Sunday.', at: ago(60) },
  { id: 's4', channel: 'general', from: 'Meera J.', avatar: '🐺', text: '@Vikram you are on. Geography only though 😂', at: ago(58) },
  { id: 's5', channel: 'doubts', from: 'Arjun T.', avatar: '🦊', text: 'Why does the Tropic of Cancer miss Odisha? I keep getting that one wrong.', at: ago(140) },
  { id: 's6', channel: 'doubts', from: 'Rohit S.', avatar: '🦁', text: 'Trace it on the map: it cuts through Jharkhand and West Bengal, north of Odisha. Remember the 8: GJ, RJ, MP, CG, JH, WB, TR, MZ.', at: ago(132) },
  { id: 's7', channel: 'current', from: 'Priya R.', avatar: '🦉', text: 'Revise the new criminal laws: BNS, BNSS, BSA. In force from 1 July 2024.', at: ago(300) },
  { id: 's8', channel: 'essay', from: 'Simran G.', avatar: '🐆', text: 'Topic for today: "Technology is a double-edged sword for internal security". 300 words, swap by 9 pm?', at: ago(240) },
  { id: 's9', channel: 'motivation', from: 'Karan M.', avatar: '🐻', text: 'Got 3 wrong in a row in GMA and almost quit. Then got a 7 combo. Keep going, people.', at: ago(30) },
];

/** Lines the simulated squad-mates reply with, by channel. */
export const BOT_REPLIES: Record<string, string[]> = {
  general: ['Welcome aboard! 🫡', 'Duel me after lunch?', 'Who else is grinding the full mock today?', 'Jai Hind! 🇮🇳', 'Just got promoted to SI 🎉'],
  doubts: ['Check the explanation tab after answering, it helped me a lot.', 'Good question. I mixed that up too.', 'Try the sectional for that subject, it has a similar one.', 'Ustaad says: read the question twice, answer once.'],
  current: ['Adding that to my notes 📝', 'This could easily come in Paper 1.', 'Thanks for sharing!'],
  essay: ['Sending mine in 10 min ✍️', 'Use one real example per paragraph, works every time.', 'Count me in.'],
  motivation: ['You got this 💪', 'One more question. Then one more.', 'Consistency beats intensity.', 'Remember why you started.'],
};
