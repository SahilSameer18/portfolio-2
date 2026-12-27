/** Native destinations shared by both docks and scroll-derived location. */
export const chapters = [
  ['home', 'Home'],
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['skills', 'Expertise'],
  ['about', 'About'],
  ['education', 'Education'],
  ['contact', 'Contact'],
] as const;

export type ChapterId = typeof chapters[number][0];
