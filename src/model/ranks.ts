import type { SubStats } from './submarine';

export interface Rank {
  rank: number;
  capacity: number;
  expToNext: number;
  surveillance: number;
  retrieval: number;
  speed: number;
  range: number;
  favor: number;
}

// frist retrieved and slightly adjusted from https://api.mogship.com/submarine/ranks
// then extended with data from https://docs.google.com/spreadsheets/d/1-j0a-I7bQdjnXkplP9T4lOLPH2h3U_-gObxAiI4JtpA/htmlview#
// prettier-ignore
export const allRanks: Rank[] = [
  { rank: 1, capacity: 20, expToNext: 6180, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 2, capacity: 21, expToNext: 12504, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 3, capacity: 22, expToNext: 18972, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 4, capacity: 23, expToNext: 25581, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 5, capacity: 24, expToNext: 32331, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 6, capacity: 25, expToNext: 39221, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 7, capacity: 26, expToNext: 46251, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 8, capacity: 27, expToNext: 53418, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 9, capacity: 28, expToNext: 60721, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 10, capacity: 29, expToNext: 68161, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 11, capacity: 30, expToNext: 75735, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 12, capacity: 31, expToNext: 83443, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 13, capacity: 32, expToNext: 91283, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 14, capacity: 33, expToNext: 99256, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 15, capacity: 34, expToNext: 107359, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 16, capacity: 35, expToNext: 115591, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 17, capacity: 36, expToNext: 123953, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 18, capacity: 37, expToNext: 132442, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 19, capacity: 38, expToNext: 141058, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 20, capacity: 39, expToNext: 149799, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 21, capacity: 40, expToNext: 158666, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 22, capacity: 41, expToNext: 167656, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 23, capacity: 42, expToNext: 176770, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 24, capacity: 43, expToNext: 186005, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 25, capacity: 44, expToNext: 195361, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 26, capacity: 45, expToNext: 204838, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 27, capacity: 46, expToNext: 214434, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 28, capacity: 47, expToNext: 224148, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 29, capacity: 48, expToNext: 233979, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 30, capacity: 49, expToNext: 243927, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 31, capacity: 50, expToNext: 253991, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 32, capacity: 51, expToNext: 264169, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 33, capacity: 52, expToNext: 274462, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 34, capacity: 53, expToNext: 284867, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 35, capacity: 54, expToNext: 295384, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 36, capacity: 55, expToNext: 306012, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 37, capacity: 56, expToNext: 316751, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 38, capacity: 57, expToNext: 327599, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 39, capacity: 58, expToNext: 338556, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 40, capacity: 59, expToNext: 349621, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 41, capacity: 60, expToNext: 360793, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 42, capacity: 61, expToNext: 372071, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 43, capacity: 62, expToNext: 383454, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 44, capacity: 63, expToNext: 394941, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 45, capacity: 64, expToNext: 406533, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 46, capacity: 65, expToNext: 418227, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 47, capacity: 66, expToNext: 430023, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 48, capacity: 67, expToNext: 441921, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 49, capacity: 68, expToNext: 453919, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 50, capacity: 80, expToNext: 466016, surveillance: 0, retrieval: 0, speed: 0, range: 0, favor: 0 },
  { rank: 51, capacity: 80, expToNext: 551237, surveillance: 2, retrieval: 1, speed: 0, range: 0, favor: 0 },
  { rank: 52, capacity: 80, expToNext: 566099, surveillance: 2, retrieval: 3, speed: 0, range: 1, favor: 0 },
  { rank: 53, capacity: 80, expToNext: 582554, surveillance: 2, retrieval: 3, speed: 1, range: 2, favor: 1 },
  { rank: 54, capacity: 80, expToNext: 1497759, surveillance: 3, retrieval: 4, speed: 1, range: 3, favor: 1 },
  { rank: 55, capacity: 80, expToNext: 600864, surveillance: 3, retrieval: 7, speed: 3, range: 3, favor: 1 },
  { rank: 56, capacity: 80, expToNext: 621107, surveillance: 4, retrieval: 7, speed: 3, range: 5, favor: 1 },
  { rank: 57, capacity: 80, expToNext: 643477, surveillance: 4, retrieval: 7, speed: 3, range: 7, favor: 2 },
  { rank: 58, capacity: 80, expToNext: 668186, surveillance: 4, retrieval: 8, speed: 3, range: 8, favor: 3 },
  { rank: 59, capacity: 80, expToNext: 2078961, surveillance: 5, retrieval: 8, speed: 4, range: 9, favor: 3 },
  { rank: 60, capacity: 80, expToNext: 695566, surveillance: 5, retrieval: 10, speed: 5, range: 10, favor: 5 },
  { rank: 61, capacity: 80, expToNext: 725781, surveillance: 7, retrieval: 10, speed: 6, range: 10, favor: 6 },
  { rank: 62, capacity: 80, expToNext: 759114, surveillance: 7, retrieval: 10, speed: 8, range: 12, favor: 7 },
  { rank: 63, capacity: 80, expToNext: 795877, surveillance: 8, retrieval: 11, speed: 8, range: 12, favor: 9 },
  { rank: 64, capacity: 80, expToNext: 2509232, surveillance: 8, retrieval: 12, speed: 10, range: 14, favor: 9 },
  { rank: 65, capacity: 80, expToNext: 840559, surveillance: 10, retrieval: 15, speed: 10, range: 15, favor: 10 },
  { rank: 66, capacity: 80, expToNext: 889710, surveillance: 13, retrieval: 17, speed: 11, range: 15, favor: 10 },
  { rank: 67, capacity: 80, expToNext: 943775, surveillance: 13, retrieval: 19, speed: 13, range: 17, favor: 10 },
  { rank: 68, capacity: 80, expToNext: 1003248, surveillance: 16, retrieval: 19, speed: 15, range: 17, favor: 12 },
  { rank: 69, capacity: 80, expToNext: 3009743, surveillance: 16, retrieval: 23, speed: 15, range: 19, favor: 13 },
  { rank: 70, capacity: 80, expToNext: 1075209, surveillance: 20, retrieval: 25, speed: 15, range: 20, favor: 15 },
  { rank: 71, capacity: 80, expToNext: 1154367, surveillance: 23, retrieval: 29, speed: 15, range: 20, favor: 15 },
  { rank: 72, capacity: 80, expToNext: 1241440, surveillance: 26, retrieval: 29, speed: 17, range: 22, favor: 15 },
  { rank: 73, capacity: 80, expToNext: 1337221, surveillance: 26, retrieval: 33, speed: 18, range: 22, favor: 17 },
  { rank: 74, capacity: 80, expToNext: 4011663, surveillance: 26, retrieval: 35, speed: 20, range: 23, favor: 19 },
  { rank: 75, capacity: 80, expToNext: 1453116, surveillance: 30, retrieval: 40, speed: 20, range: 23, favor: 20 },
  { rank: 76, capacity: 80, expToNext: 1580600, surveillance: 30, retrieval: 45, speed: 20, range: 23, favor: 24 },
  { rank: 77, capacity: 80, expToNext: 1720833, surveillance: 34, retrieval: 45, speed: 21, range: 26, favor: 25 },
  { rank: 78, capacity: 80, expToNext: 1875089, surveillance: 36, retrieval: 45, speed: 23, range: 29, favor: 27 },
  { rank: 79, capacity: 80, expToNext: 5625266, surveillance: 38, retrieval: 45, speed: 25, range: 33, favor: 28 },
  { rank: 80, capacity: 80, expToNext: 2061738, surveillance: 40, retrieval: 50, speed: 25, range: 35, favor: 30 },
  { rank: 81, capacity: 80, expToNext: 2267053, surveillance: 40, retrieval: 50, speed: 30, range: 37, favor: 32 },
  { rank: 82, capacity: 80, expToNext: 2492899, surveillance: 42, retrieval: 50, speed: 32, range: 40, favor: 34 },
  { rank: 83, capacity: 80, expToNext: 2741330, surveillance: 43, retrieval: 53, speed: 32, range: 44, favor: 35 },
  { rank: 84, capacity: 80, expToNext: 8223989, surveillance: 44, retrieval: 53, speed: 32, range: 49, favor: 38 },
  { rank: 85, capacity: 80, expToNext: 3041931, surveillance: 48, retrieval: 58, speed: 33, range: 49, favor: 39 },
  { rank: 86, capacity: 80, expToNext: 3372592, surveillance: 50, retrieval: 58, speed: 36, range: 49, favor: 43 },
  { rank: 87, capacity: 80, expToNext: 3736319, surveillance: 50, retrieval: 60, speed: 36, range: 53, favor: 46 },
  { rank: 88, capacity: 80, expToNext: 4136419, surveillance: 50, retrieval: 64, speed: 36, range: 56, favor: 48 },
  { rank: 89, capacity: 80, expToNext: 12409258, surveillance: 50, retrieval: 64, speed: 40, range: 60, favor: 49 },
  { rank: 90, capacity: 80, expToNext: 4620540, surveillance: 55, retrieval: 70, speed: 40, range: 60, favor: 50 },
  { rank: 91, capacity: 80, expToNext: 5153074, surveillance: 57, retrieval: 70, speed: 41, range: 62, favor: 51 },
  { rank: 92, capacity: 80, expToNext: 5738860, surveillance: 57, retrieval: 70, speed: 43, range: 64, favor: 52 },
  { rank: 93, capacity: 80, expToNext: 6383225, surveillance: 58, retrieval: 72, speed: 43, range: 66, favor: 54 },
  { rank: 94, capacity: 80, expToNext: 19149676, surveillance: 58, retrieval: 74, speed: 45, range: 68, favor: 54 },
  { rank: 95, capacity: 80, expToNext: 7162907, surveillance: 60, retrieval: 80, speed: 45, range: 70, favor: 55 },
  { rank: 96, capacity: 80, expToNext: 8020557, surveillance: 61, retrieval: 82, speed: 46, range: 72, favor: 55 },
  { rank: 97, capacity: 80, expToNext: 8963972, surveillance: 61, retrieval: 84, speed: 46, range: 74, favor: 55 },
  { rank: 98, capacity: 80, expToNext: 10001729, surveillance: 63, retrieval: 84, speed: 48, range: 76, favor: 57 },
  { rank: 99, capacity: 80, expToNext: 30005186, surveillance: 63, retrieval: 88, speed: 48, range: 78, favor: 58 },
  { rank: 100, capacity: 80, expToNext: 11257414, surveillance: 65, retrieval: 90, speed: 50, range: 80, favor: 60 },
  { rank: 101, capacity: 80, expToNext: 12638668, surveillance: 66, retrieval: 92, speed: 52, range: 82, favor: 60 },
  { rank: 102, capacity: 80, expToNext: 14158047, surveillance: 67, retrieval: 92, speed: 54, range: 84, favor: 60 },
  { rank: 103, capacity: 80, expToNext: 15829365, surveillance: 68, retrieval: 94, speed: 56, range: 86, favor: 62 },
  { rank: 104, capacity: 80, expToNext: 47488094, surveillance: 68, retrieval: 96, speed: 58, range: 88, favor: 64 },
  { rank: 105, capacity: 80, expToNext: 17851658, surveillance: 70, retrieval: 100, speed: 60, range: 90, favor: 65 },
  { rank: 106, capacity: 80, expToNext: 17649406, surveillance: 72, retrieval: 100, speed: 61, range: 91, favor: 66 },
  { rank: 107, capacity: 80, expToNext: 18090643, surveillance: 72, retrieval: 100, speed: 63, range: 92, favor: 67 },
  { rank: 108, capacity: 80, expToNext: 18542909, surveillance: 73, retrieval: 101, speed: 63, range: 93, favor: 69 },
  { rank: 109, capacity: 80, expToNext: 47516207, surveillance: 73, retrieval: 102, speed: 65, range: 94, favor: 69 },
  { rank: 110, capacity: 80, expToNext: 19481645, surveillance: 75, retrieval: 105, speed: 65, range: 95, favor: 70 },
  { rank: 111, capacity: 80, expToNext: 19968687, surveillance: 76, retrieval: 106, speed: 66, range: 96, favor: 70 },
  { rank: 112, capacity: 80, expToNext: 20467907, surveillance: 76, retrieval: 107, speed: 66, range: 97, favor: 70 },
  { rank: 113, capacity: 80, expToNext: 20979605, surveillance: 78, retrieval: 107, speed: 68, range: 98, favor: 72 },
  { rank: 114, capacity: 80, expToNext: 53760240, surveillance: 78, retrieval: 109, speed: 68, range: 99, favor: 73 },
  { rank: 115, capacity: 80, expToNext: 22041699, surveillance: 80, retrieval: 110, speed: 70, range: 100, favor: 75 },
  { rank: 116, capacity: 80, expToNext: 22592742, surveillance: 81, retrieval: 111, speed: 71, range: 101, favor: 75 },
  { rank: 117, capacity: 80, expToNext: 23157563, surveillance: 82, retrieval: 111, speed: 72, range: 102, favor: 75 },
  { rank: 118, capacity: 80, expToNext: 23736502, surveillance: 83, retrieval: 112, speed: 73, range: 103, favor: 77 },
  { rank: 119, capacity: 80, expToNext: 60824790, surveillance: 83, retrieval: 113, speed: 74, range: 104, favor: 79 },
  { rank: 120, capacity: 80, expToNext: 24938164, surveillance: 85, retrieval: 115, speed: 75, range: 105, favor: 80 },
  { rank: 121, capacity: 80, expToNext: 25561619, surveillance: 87, retrieval: 115, speed: 76, range: 106, favor: 81 },
  { rank: 122, capacity: 80, expToNext: 26200660, surveillance: 87, retrieval: 115, speed: 78, range: 107, favor: 82 },
  { rank: 123, capacity: 80, expToNext: 26855677, surveillance: 88, retrieval: 116, speed: 78, range: 108, favor: 84 },
  { rank: 124, capacity: 80, expToNext: 68817675, surveillance: 88, retrieval: 117, speed: 80, range: 109, favor: 84 },
  { rank: 125, capacity: 80, expToNext: 28215249, surveillance: 90, retrieval: 120, speed: 80, range: 110, favor: 85 },
  { rank: 126, capacity: 80, expToNext: 28920632, surveillance: 91, retrieval: 121, speed: 81, range: 111, favor: 85 },
  { rank: 127, capacity: 80, expToNext: 29643649, surveillance: 91, retrieval: 122, speed: 81, range: 112, favor: 85 },
  { rank: 128, capacity: 80, expToNext: 30384742, surveillance: 93, retrieval: 122, speed: 83, range: 113, favor: 87 },
  { rank: 129, capacity: 80, expToNext: 77860906, surveillance: 93, retrieval: 124, speed: 83, range: 114, favor: 88 },
  { rank: 130, capacity: 80, expToNext: 31922973, surveillance: 95, retrieval: 125, speed: 85, range: 115, favor: 90 },
  { rank: 131, capacity: 80, expToNext: 0, surveillance: 96, retrieval: 126, speed: 86, range: 116, favor: 90 },
  { rank: 132, capacity: 80, expToNext: 0, surveillance: 97, retrieval: 126, speed: 87, range: 117, favor: 90 },
  { rank: 133, capacity: 80, expToNext: 0, surveillance: 98, retrieval: 127, speed: 88, range: 118, favor: 92 },
  { rank: 134, capacity: 80, expToNext: 88092482, surveillance: 98, retrieval: 128, speed: 89, range: 119, favor: 94 },
  { rank: 135, capacity: 80, expToNext: 0, surveillance: 100, retrieval: 130, speed: 90, range: 120, favor: 95 },
];

export const MaxRank = 135;

export const nextRank = (rank: number): number => {
  if (rank < MaxRank) {
    return rank + 1;
  }
  return 1;
};

export const prevRank = (rank: number): number => {
  if (1 < rank) {
    return rank - 1;
  }
  return MaxRank;
};

export const rankCapacity = (rank: number) => {
  const index = allRanks.findIndex((r) => r.rank === rank);
  if (index >= 0 && allRanks[index]) {
    return allRanks[index].capacity;
  }
  return 0;
};

export const rankStats = (rank: number): SubStats => {
  const index = allRanks.findIndex((r) => r.rank === rank);
  if (index >= 0 && allRanks[index]) {
    return {
      surveillance: allRanks[index].surveillance,
      retrieval: allRanks[index].retrieval,
      speed: allRanks[index].speed,
      range: allRanks[index].range,
      favor: allRanks[index].favor,
    };
  }
  return {
    surveillance: 0,
    retrieval: 0,
    speed: 0,
    range: 0,
    favor: 0,
  };
};
