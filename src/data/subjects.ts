export type SubjectId = 'gma' | 'science' | 'current' | 'polity' | 'history' | 'geography';

export type Subject = {
  id: SubjectId;
  name: string;
  short: string;
  /** Codename used in the game UI. */
  op: string;
  color: string;
  icon: string;
};

/** CAPF AC Paper 1 (General Ability and Intelligence) syllabus areas. */
export const SUBJECTS: Subject[] = [
  { id: 'gma', name: 'General Mental Ability', short: 'GMA', op: 'Op Brainstorm', color: '#E2B94C', icon: '🧠' },
  { id: 'science', name: 'General Science', short: 'SCI', op: 'Op Catalyst', color: '#5BC0A8', icon: '🧪' },
  { id: 'current', name: 'Current Events', short: 'CA', op: 'Op Headline', color: '#F07A4A', icon: '📡' },
  { id: 'polity', name: 'Indian Polity & Economy', short: 'POL', op: 'Op Constitution', color: '#7FA7F0', icon: '⚖️' },
  { id: 'history', name: 'History of India', short: 'HIS', op: 'Op Chronicle', color: '#D98BD0', icon: '🏛️' },
  { id: 'geography', name: 'Indian & World Geography', short: 'GEO', op: 'Op Terrain', color: '#9CCB5A', icon: '🗺️' },
];

export const subjectById = (id: string) => SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
