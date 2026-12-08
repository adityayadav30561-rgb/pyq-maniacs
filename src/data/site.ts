/**
 * Content for the Ace Defence home page.
 *
 * Everything here comes from Ace Defence's public pages: the Classplus course store
 * (fvbkdj.courses.store), the @acedefence Telegram channel and the Incredible Abhishek
 * YouTube channel, as read in December 2026. Update it here when a batch changes.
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

export const STATS = [
  { value: '5000+', label: 'Students enrolled', note: 'on the Ace Defence app' },
  { value: '47.1K', label: 'YouTube subscribers', note: '1,100+ free videos' },
  { value: '22.9K', label: 'On Telegram', note: 'daily updates at @acedefence' },
  { value: '10/10', label: 'Paper 2 questions', note: 'covered by Articul8 in CAPF AC 2026' },
];

export type Course = {
  id: string;
  name: string;
  kicker: string;
  paper: string;
  blurb: string;
  facts: string[];
  includes: string[];
  price?: number;
  mrp?: number;
  url?: string;
  soon?: boolean;
  featured?: boolean;
  /** Cover image under public/img/. */
  img: string;
};

export const COURSES: Course[] = [
  {
    id: 'articulate', name: 'Paper 2 Articul8', kicker: '10/10 questions in CAPF AC 2026', paper: 'Paper 2', featured: true,
    blurb: 'The Paper 2 batch with 4 years of accuracy: essays, reports, arguments, précis and comprehension, taught theme by theme.',
    facts: ['60+ live lectures', 'Recorded + live', '1-year validity'],
    includes: ['Paper 2 Guidebook and theme-wise workbook classes', "Ranker's Script notes and weekly current issues", 'P2 Compass magazine and Answer Writing Kit', 'Live answer writing with model answers', 'Grammar, précis and revision masterclasses'],
    price: 3980, mrp: 4980, url: 'https://fvbkdj.courses.store/909556', img: 'batch/articul8.jpg',
  },
  {
    id: 'genesis', name: 'GS Genesis 2027', kicker: 'Foundation for Paper 1', paper: 'Paper 1',
    blurb: 'General Studies from scratch for CAPF AC 2027, also useful for CDS. Comes with the Current Affairs Navigator course.',
    facts: ['95 videos · 27 files', 'Live active-recall sessions', '1-year validity'],
    includes: ['Foundation notes and quick revision sheets', 'PYQMania, MCQMania and Hidden Marks booklets', 'Current Affairs Navigator with PIB coverage', 'MCQ aptitude building course', 'Performance sheets and one-to-one mentorship'],
    price: 3990, mrp: 7990, url: 'https://fvbkdj.courses.store/887516', img: 'batch/genesis.jpg',
  },
  {
    id: 'navigator', name: 'Current Affairs Navigator', kicker: 'Included with Genesis', paper: 'Current affairs',
    blurb: 'Monthly current affairs for CAPF and CDS, with the Navigator magazine and PIB coverage. Comes free with GS Genesis 2027.',
    facts: ['Monthly magazine', 'PIB Hunt coverage', 'Exam-focused'],
    includes: ['Monthly Navigator magazine', 'PIB Hunt round-ups', 'Topic-wise MCQs'],
    url: 'https://fvbkdj.courses.store/887516', img: 'yt/R1Qj5_WCUwc.jpg',
  },
  {
    id: 'arjuna', name: 'Arjuna', kicker: 'Launching soon', paper: 'NCERT base', soon: true,
    blurb: 'An NCERT-first batch for aspirants starting from zero. The first NCERT notes are already up on the app.',
    facts: ['NCERT foundation', 'Starts soon'],
    includes: ['NCERT-based notes', 'Topic-wise practice'],
    url: 'https://fvbkdj.courses.store/', img: 'photo/crpf-band.jpg',
  },
];

export const FREE_TESTS = [
  { name: 'Sunday GS Quiz 01', meta: 'CAPF AC 2024 pattern' },
  { name: 'Sunday GS Quiz 02', meta: 'CAPF AC 2024 pattern' },
  { name: 'Sunday GS Quiz 03', meta: 'CAPF AC 2024 pattern' },
  { name: 'Preparation Analyzer', meta: 'Find out where you stand' },
];

export const VIDEOS = [
  { id: 'PeTceLFvRfU', title: 'Stop Memorising Indian Polity: Understand the Historical Background with Logic', tag: 'Polity' },
  { id: 'pH7nWQqmh9o', title: 'CDS 1 2027 English Strategy: How to Score 80+ Marks?', tag: 'Strategy' },
  { id: 'DHh51sgDod8', title: 'CDS 2 2026 Polity PYQs Solution with Sources', tag: 'PYQs' },
  { id: 'R1Qj5_WCUwc', title: 'Asian Games 2026 Japan | Current Affairs Navigator October 2026', tag: 'Current affairs' },
  { id: 'cofTYFXqDjM', title: 'Historical Background of Indian Constitution', tag: 'Polity' },
  { id: '1WWiAi1C3bE', title: 'PIBHunt Magazine October 2026', tag: 'Current affairs' },
];

export const TEAM = [
  { name: 'Abhishek Kumar', role: 'Founder · GS & Paper 2', initials: 'AK', lines: ['Cleared CAPF AC three times', '150+ in CDS, 200+ in AFCAT'] },
  { name: 'Pearl Khare', role: 'Mentor · Articul8', initials: 'PK', lines: ['IIT Gandhinagar', '162 marks in CAPF AC 2026 Paper 1', 'Cleared CDS multiple times (172 marks)'] },
  { name: 'Mohit', role: 'Mentor · Articul8', initials: 'M', lines: ['IIT Kharagpur', 'UPSC CSE Mains 2026', 'Reached the CAPF AC interview'] },
  { name: 'Kuldeep Bishnoi', role: 'Interview mentor', initials: 'KB', lines: ['AIR 13, UPSC CAPF (AC) 2024'] },
];

/** Real reviews left on the Ace Defence course store. */
export const TESTIMONIALS = [
  { quote: 'This platform is excellent, genuinely think about students. Notes are comprehensive, classes are good. Overall, best platform for UPSC exams.', name: 'Rishi Kumar', meta: 'GS Genesis' },
  { quote: "I watched many videos in this channel. The way sir connects the PYQs and further MCQs is very helpful to our preparation.", name: 'Chandu', meta: 'CDS and CAPF AC' },
  { quote: "I'm following this channel on YouTube and it provides great content.", name: 'Muskan Bhamboo', meta: 'CAPF AC 2025' },
  { quote: 'This platform is very good for new aspirants. Teaching ideas and logic are very good.', name: 'Abhishek Kumar Srivastav', meta: 'CAPF and CDS' },
];

export const PROOF = [
  { big: '10/10', text: 'Paper 2 questions in CAPF AC 2026 were covered in the Articul8 batch.' },
  { big: 'AIR 13', text: 'Kuldeep Bishnoi, CAPF (AC) 2024, now mentors our interview programme.' },
  { big: '162', text: 'Marks in CAPF AC 2026 Paper 1 by Articul8 mentor Pearl Khare.' },
  { big: '2025', text: 'Ace Defence students in the CAPF AC 2025 final selection list.' },
];

export const FAQ = [
  { q: 'Where are the classes held?', a: 'Batches run on the Ace Defence app (Classplus). Enrol from the course store and log in on the app with the same phone number.' },
  { q: 'Which batch should I start with?', a: 'For Paper 1, start with GS Genesis 2027; it includes the Current Affairs Navigator. For Paper 2, take Articul8. Most serious aspirants take both.' },
  { q: 'Is Maths covered in Genesis?', a: 'No. Genesis covers General Studies. Maths is not part of the batch.' },
  { q: 'Is anything free?', a: 'Yes: every PYQ and the mock tests on this site, the Sunday GS quizzes and Preparation Analyzer on the app, and 1,100+ videos on YouTube.' },
  { q: 'How long do I keep access?', a: 'Genesis 2027 and Articul8 come with one year of access from enrolment.' },
  { q: 'How do I contact the team?', a: 'Message @AceDefenceHelp on Telegram.' },
];

export const PHOTO_CREDITS = [
  { what: 'CRPF contingent, Republic Day 2012', who: 'Ministry of Defence, Government of India', license: 'GODL-India', url: 'https://commons.wikimedia.org/wiki/File:CRPF_marching_contingent_passes_through_the_Rajpath_during_the_63rd_Republic_Day_Parade-2012,_in_New_Delhi_on_January_26,_2012.jpg' },
  { what: 'BSF camel contingent, Republic Day 2015', who: 'Ministry of Defence, Government of India', license: 'GODL-India', url: 'https://commons.wikimedia.org/wiki/File:The_BSF_Camel_contingent_passes_through_the_Rajpath_during_the_66th_Republic_Day_Parade_2015,_in_New_Delhi_on_January_26,_2015.jpg' },
  { what: 'CRPF band', who: 'Ramesh Lalwani', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:CRPF_Parade.jpg' },
];
