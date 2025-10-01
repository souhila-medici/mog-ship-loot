import {
  allPartNames,
  bowWithName,
  bridgeWithName,
  hullWithName,
  type PartName,
  sternWithName,
} from './parts';
import { MaxRank, rankStats } from './ranks';

export type SubId = string;

export interface Submarine {
  subId: SubId;
  name: string;
  parts: SubmarinePartDescriptor;
  rank: number;
}

export const isValidSubmarineObject = (o: Object) => {
  if (
    !o.hasOwnProperty('subId') ||
    !o.hasOwnProperty('name') ||
    !o.hasOwnProperty('parts') ||
    !o.hasOwnProperty('rank')
  ) {
    console.log('Invalid submarine object: missing fields');
    return undefined;
  }
  const sub = o as Submarine;
  if (!isValidPartDescriptor(sub.parts)) {
    console.log('Invalid submarine object: parts not valid');
    return undefined;
  }
  if (sub.rank < 1 || MaxRank < sub.rank) {
    console.log('Invalid submarine object: rank not valid');
    return undefined;
  }
  return sub;
};

export const submarinesAreEqual = (a: Submarine, b: Submarine) =>
  a.name === b.name && a.parts === b.parts && a.rank === b.rank;

export interface SubmarineParts {
  hullName: PartName;
  sternName: PartName;
  bowName: PartName;
  bridgeName: PartName;
}

export type SubmarinePartDescriptor = string;

/// `shortenPartDescriptor` will change 'S+S+S+S+' to 'SSSS++'
export const shortenPartDescriptor = (
  desc: SubmarinePartDescriptor,
): SubmarinePartDescriptor => {
  if (
    desc.length === 8 &&
    desc[1] === '+' &&
    desc[3] === '+' &&
    desc[5] === '+' &&
    desc[7] === '+'
  ) {
    return `${desc[0]}${desc[2]}${desc[4]}${desc[6]}++`;
  }
  return desc;
};

export const denormalizePartDescriptor = (
  desc: SubmarinePartDescriptor,
): SubmarinePartDescriptor => {
  if (desc.length === 6 && desc.substring(4, 6) === '++') {
    return `${desc[0]}+${desc[1]}+${desc[2]}+${desc[3]}+`;
  }
  return desc;
};

export const splitPartDescriptor = (desc: SubmarinePartDescriptor) => {
  let partNames: PartName[] = [];
  let x = 0;
  while (x < desc.length) {
    let nextPart = desc.substring(x, x + 2);
    if (nextPart.length === 2 && nextPart[1] !== '+') {
      nextPart = nextPart.substring(0, 1);
    }
    partNames = partNames.concat(nextPart as PartName);
    x += nextPart.length;
  }
  return partNames;
};

export const decodeParts = (desc: SubmarinePartDescriptor): SubmarineParts => {
  const parts = splitPartDescriptor(denormalizePartDescriptor(desc));
  return {
    hullName: parts[0] || 'S',
    sternName: parts[1] || 'S',
    bowName: parts[2] || 'S',
    bridgeName: parts[3] || 'S',
  };
};

export const isValidPartDescriptor = (
  desc: SubmarinePartDescriptor,
): boolean => {
  // shortest is 'SSSS', longest (unnormalized) is 'S+S+S+S+'
  if (desc.length < 4 || 8 < desc.length) {
    return false;
  }
  // convert a suffix of `++` to individual `+` after each part
  const denormalized = denormalizePartDescriptor(desc);
  const partNames = splitPartDescriptor(denormalized);

  // all PartNames are valid?
  return partNames.reduce(
    (valid, partName) => valid && allPartNames.includes(partName),
    true,
  );
};

export const makeSubmarineParts = (
  hullName: PartName,
  sternName: PartName,
  bowName: PartName,
  bridgeName: PartName,
): SubmarinePartDescriptor => {
  return shortenPartDescriptor(
    `${hullName}${sternName}${bowName}${bridgeName}`,
  );
};

export const makeSubmarine = (
  subId: SubId,
  name: string,
  parts: SubmarinePartDescriptor,
  rank: number,
): Submarine => {
  return {
    subId: subId,
    name: name,
    parts: parts,
    rank: rank,
  };
};

export interface SubStats {
  surveillance: number;
  retrieval: number;
  speed: number;
  range: number;
  favor: number;
}

export const subStats = (submarine: Submarine): SubStats => {
  const sub = decodeParts(submarine.parts);
  const hull = hullWithName(sub.hullName);
  const stern = sternWithName(sub.sternName);
  const bow = bowWithName(sub.bowName);
  const bridge = bridgeWithName(sub.bridgeName);
  const bonus = rankStats(submarine.rank);
  return {
    surveillance:
      hull.surveillance +
      stern.surveillance +
      bow.surveillance +
      bridge.surveillance +
      bonus.surveillance,
    retrieval:
      hull.retrieval +
      stern.retrieval +
      bow.retrieval +
      bridge.retrieval +
      bonus.retrieval,
    speed: hull.speed + stern.speed + bow.speed + bridge.speed + bonus.speed,
    range: hull.range + stern.range + bow.range + bridge.range + bonus.range,
    favor: hull.favor + stern.favor + bow.favor + bridge.favor + bonus.favor,
  };
};
