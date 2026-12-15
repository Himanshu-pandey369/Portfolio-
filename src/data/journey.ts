export interface JourneyEntry {
  id: string;
  label: string;
  title: string;
  summary: string;
  tag?: string;
  accent: 'terracotta' | 'teal' | 'ochre';
}

/**
 * Verified developer journey chapters only.
 * Dates are intentionally omitted until confirmed — do not invent timelines.
 */
export const journeyEntries: JourneyEntry[] = [
  {
    id: 'education',
    label: 'Foundation',
    title: 'BCA at BTKIT Dwarahat',
    summary:
      'Studying Bachelor of Computer Applications with a current CGPA of 8.75, building a base in computer science fundamentals and software development.',
    tag: 'CGPA 8.75',
    accent: 'teal',
  },
  {
    id: 'dsa',
    label: 'Problem Solving',
    title: 'Consistent DSA practice on LeetCode',
    summary:
      'Recorded historical snapshot of 85 solved problems across Easy (35), Medium (42), and Hard (8), primarily in Java (84) alongside C (1).',
    tag: '50 Days Badge 2026',
    accent: 'ochre',
  },
  {
    id: 'sih-2026',
    label: 'Solo Build',
    title: 'AI Safe — SIH 2026 prototype',
    summary:
      'Served as the sole developer for an industrial safety training and certification prototype for SIH 2026, developing every part of the project.',
    tag: 'SIH 2026',
    accent: 'terracotta',
  },
  {
    id: 'direction',
    label: 'Current Focus',
    title: 'Full-stack, backend & AI engineering',
    summary:
      'Exploring full-stack applications, backend engineering, and AI-powered systems through personal builds including NexusMind, SpendWise, ChatWave, Jarvis, and a CI/CD practice project.',
    accent: 'teal',
  },
];
