import { QUESTIONS, type Access, type Question } from './questions';
import { SUBJECTS, type SubjectId } from './subjects';

/** CAPF AC Paper 1 marking. */
export const MARKING = { correct: 2, wrong: -0.66 };

export type Test = {
  id: string;
  kind: 'sectional' | 'full' | 'mini';
  title: string;
  codename: string;
  subject?: SubjectId;
  mins: number;
  questions: string[];
  access: Access;
  blurb: string;
};

export const TESTS: Test[] = [
  {
    id: 'flt-1', kind: 'full', title: 'Full Length Mock 1', codename: 'Operation Thunderbolt', mins: 72,
    questions: QUESTIONS.map((q) => q.id), access: 'enrolled',
    blurb: 'Every subject, exam marking, against the clock. The real thing has 125 questions in 2 hours.',
  },
  {
    id: 'mini-1', kind: 'mini', title: 'Mini Mock', codename: 'Operation Blitz', mins: 24,
    questions: SUBJECTS.flatMap((s) => QUESTIONS.filter((q) => q.subject === s.id).slice(0, 4).map((q) => q.id)), access: 'free',
    blurb: '24 questions, 4 from each subject. A quick recce before the big one.',
  },
  ...SUBJECTS.map<Test>((s, i) => ({
    id: `sec-${s.id}`, kind: 'sectional', title: `${s.name} Sectional`, codename: s.op, subject: s.id, mins: 12,
    questions: QUESTIONS.filter((q) => q.subject === s.id).map((q) => q.id), access: i < 2 ? 'free' : 'enrolled',
    blurb: `12 questions on ${s.name}.`,
  })),
];

export const testById = (id: string) => TESTS.find((t) => t.id === id);
export const testQuestions = (t: Test): Question[] => t.questions.map((id) => QUESTIONS.find((q) => q.id === id)!).filter(Boolean);

export type Attempt = { at: number; answers: (number | null)[]; secs: number; correct: number; wrong: number; skipped: number; score: number; max: number };

export function scoreAttempt(t: Test, answers: (number | null)[], secs: number): Attempt {
  const qs = testQuestions(t);
  let correct = 0, wrong = 0, skipped = 0;
  qs.forEach((q, i) => {
    const a = answers[i];
    if (a == null) skipped++;
    else if (a === q.a) correct++;
    else wrong++;
  });
  const score = Math.round((correct * MARKING.correct + wrong * MARKING.wrong) * 100) / 100;
  return { at: Date.now(), answers, secs, correct, wrong, skipped, score, max: qs.length * MARKING.correct };
}

export const fmtClock = (secs: number) => `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, '0')}`;

/** Intel Library. Files arrive in phase 4; for now each entry is a placeholder. */
export type Doc = { id: string; subject: SubjectId; title: string; kind: 'Notes' | 'Revision' | 'PYQ Compilation' | 'Mind Map'; pages: number; access: Access };

export const DOCS: Doc[] = SUBJECTS.flatMap((s, i) => [
  { id: `${s.id}-notes`, subject: s.id, title: `${s.name}: Core Notes`, kind: 'Notes', pages: 40 + i * 6, access: 'enrolled' },
  { id: `${s.id}-rev`, subject: s.id, title: `${s.name}: One-Page Revision`, kind: 'Revision', pages: 1 + (i % 3), access: 'free' },
  { id: `${s.id}-pyq`, subject: s.id, title: `${s.name}: PYQ Compilation`, kind: 'PYQ Compilation', pages: 18 + i * 3, access: 'enrolled' },
  { id: `${s.id}-map`, subject: s.id, title: `${s.name}: Mind Map`, kind: 'Mind Map', pages: 2, access: i % 2 ? 'enrolled' : 'free' },
] as Doc[]);
