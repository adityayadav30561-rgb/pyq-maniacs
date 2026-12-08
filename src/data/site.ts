/**
 * Content for the Ace Defence home page.
 *
 * Sourced from Ace Defence's public pages (Classplus course store, Telegram channel bio).
 * Anything marked `placeholder: true` was NOT found publicly and must be replaced with
 * real details before launch; the page shows those items with a visible "Sample" label.
 */

export const BRAND = {
  name: 'Ace Defence',
  by: 'Incredible Abhishek',
  mentor: 'Abhishek Kumar',
  store: 'https://fvbkdj.courses.store/',
  telegram: 'https://t.me/acedefence',
  youtube: 'https://youtube.com/@IncredibleAbhishek10',
  instagram: 'https://www.instagram.com/incredibleabhishek10/',
  help: 'https://t.me/AceDefenceHelp',
};

/** Mentor credentials as stated in the channel bio. */
export const CREDENTIALS = [
  { big: '3×', label: 'Cleared CAPF AC', note: '2021, 2022 and 2023' },
  { big: '150+', label: 'CDS marks', note: 'Written exam' },
  { big: '200+', label: 'AFCAT marks', note: 'Written exam' },
  { big: '22.9K', label: 'Aspirants on Telegram', note: '@acedefence' },
];

export type Course = {
  id: string;
  name: string;
  tag: string;
  covers: string;
  points: string[];
  price?: number;
  mrp?: number;
  free?: boolean;
  placeholder?: boolean;
  featured?: boolean;
};

export const PAID_COURSES: Course[] = [
  {
    id: 'articulate', name: 'Articulate Batch', tag: 'Paper 2', featured: true,
    covers: 'Essay, comprehension and answer writing for Paper 2.',
    points: ['Live theme-wise classes', 'Answer-writing frameworks', 'Current issues for essays'],
    price: 3980, mrp: 4980,
  },
  {
    id: 'genesis', name: 'Genesis 2027', tag: 'GS Foundation',
    covers: 'General Studies from the ground up for the 2027 cycle.',
    points: ['Recorded video lectures', 'Notes and files', 'Built for Paper 1'],
    price: 3990, mrp: 7990,
  },
  {
    id: 'arjuna', name: 'Arjuna Batch', tag: 'Paid batch', placeholder: true,
    covers: 'Batch details will be added here.',
    points: ['What the batch covers', 'Class format and schedule', 'Validity'],
  },
  {
    id: 'navigator', name: 'Current Navigator', tag: 'Paid batch', placeholder: true,
    covers: 'Batch details will be added here.',
    points: ['What the batch covers', 'Class format and schedule', 'Validity'],
  },
];

export const FREE_COURSES: Course[] = [
  { id: 'pyq', name: 'PYQ Practice', tag: 'On this site', covers: 'Every Paper 1 previous-year question as an MCQ, with explanations.', points: ['Practise by subject or year', 'Timed mock tests', 'Track your progress'], free: true },
  { id: 'tests', name: 'Free Tests', tag: 'Course store', covers: 'Free tests on the Ace Defence app.', points: ['Exam-style marking', 'Instant results'], free: true },
  { id: 'youtube', name: 'Strategy Classes', tag: 'YouTube', covers: 'Free strategy and topic videos on the Incredible Abhishek channel.', points: ['Paper 1 approach', 'Paper 2 brainstorming'], free: true },
];

export const WHY = [
  { title: 'Taught by someone who has cleared it', text: 'Abhishek cleared CAPF AC in 2021, 2022 and 2023. The strategy comes from the exam hall, not a textbook.' },
  { title: 'Paper 2 is taught, not left to chance', text: 'Theme-wise classes and answer-writing frameworks for the essay and comprehension paper.' },
  { title: 'PYQs at the centre', text: 'Previous-year questions drive what we teach, and you can practise all of them here for free.' },
  { title: 'A community that keeps you going', text: 'Daily targets, notes and doubt-solving with thousands of aspirants on Telegram.' },
];

/** Placeholders until real selections are supplied. */
export const RESULTS = Array.from({ length: 6 }, (_, i) => ({
  id: `r${i}`, name: 'Student name', exam: 'CAPF AC 20XX', detail: 'Rank or result', placeholder: true,
}));

/** Placeholders until real student feedback is supplied. */
export const TESTIMONIALS = Array.from({ length: 3 }, (_, i) => ({
  id: `t${i}`, quote: 'A short quote from a student about the batch will go here.', name: 'Student name', meta: 'Batch · Year', placeholder: true,
}));

export const FAQ = [
  { q: 'Where are the classes held?', a: 'Batches run on the Ace Defence app on Classplus. Enrol from the course store and log in with the same number.' },
  { q: 'Is anything free?', a: 'Yes. PYQ practice and mock tests on this site are free, along with free tests on the app and strategy videos on YouTube.' },
  { q: 'Which exams do you cover?', a: 'The main focus is CAPF Assistant Commandant (Paper 1 and Paper 2). There is also material for CDS and AFCAT.' },
  { q: 'I bought a batch. How do I get the full PYQ bank here?', a: 'Enrolled students will get full access on this site with the email they used to enrol. That login is coming soon.' },
  { q: 'How do I contact the team?', a: 'Message @AceDefenceHelp on Telegram.' },
];
