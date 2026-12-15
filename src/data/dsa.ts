export interface DsaSnapshotData {
  platform: 'LeetCode';
  profileUrl: string;
  isHistoricalSnapshot: boolean;
  snapshotNote?: string;
  totalSolved: number;
  breakdown: {
    easy: number;
    medium: number;
    hard: number;
  };
  languages: Array<{
    name: string;
    solved: number;
  }>;
  badges: string[];
}

/**
 * Historical LeetCode snapshot values provided by Himanshu Pandey.
 * Update these manually when taking a newer snapshot.
 */
export const dsaSnapshot: DsaSnapshotData = {
  platform: 'LeetCode',
  profileUrl: 'https://leetcode.com/u/Himanshu__369/',
  isHistoricalSnapshot: true,
  totalSolved: 85,
  breakdown: {
    easy: 35,
    medium: 42,
    hard: 8,
  },
  languages: [
    { name: 'Java', solved: 84 },
    { name: 'C', solved: 1 },
  ],
  badges: ['50 Days Badge 2026'],
};
