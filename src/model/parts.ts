export type PartType = 'hull' | 'stern' | 'bow' | 'bridge';

export function partTypeStr(part: PartType): string {
  switch (part) {
    case 'hull':
      return 'Hull';
    case 'stern':
      return 'Stern';
    case 'bow':
      return 'Bow';
    case 'bridge':
      return 'Bridge';
  }
}

export type PartName =
  | 'S'
  | 'U'
  | 'W'
  | 'C'
  | 'Y'
  | 'S+'
  | 'U+'
  | 'W+'
  | 'C+'
  | 'Y+';

export const allPartNames: PartName[] = [
  'S',
  'U',
  'W',
  'C',
  'Y',
  'S+',
  'U+',
  'W+',
  'C+',
  'Y+',
];

export const nextPartName = (currentName: PartName) => {
  const index = allPartNames.indexOf(currentName);
  if (index === allPartNames.length - 1) {
    return allPartNames[0];
  }
  return allPartNames[index + 1];
};

export const prevPartName = (currentName: PartName) => {
  const index = allPartNames.indexOf(currentName);
  if (index === 0) {
    return allPartNames[allPartNames.length - 1];
  }
  return allPartNames[index - 1];
};

export function partNameStr(name: PartName): string {
  switch (name) {
    case 'S':
      return 'Shark';
    case 'U':
      return 'Unkiu';
    case 'W':
      return 'Whale';
    case 'C':
      return 'Coela.';
    case 'Y':
      return 'Syldra';
    case 'S+':
      return 'Mod. Shark';
    case 'U+':
      return 'Mod. Unkiu';
    case 'W+':
      return 'Mod. Whale';
    case 'C+':
      return 'Mod. Coela.';
    case 'Y+':
      return 'Mod. Syldra';
  }
}

export type Part = {
  part: PartType;
  name: PartName;
  minRank: number;
  surveillance: number;
  retrieval: number;
  speed: number;
  range: number;
  favor: number;
  buildCost: number;
  repairMaterials: number;
};

export const hulls: Part[] = [
  {
    part: 'hull',
    name: 'S',
    minRank: 1,
    surveillance: -10,
    retrieval: 30,
    speed: 20,
    range: 40,
    favor: 20,
    buildCost: 5,
    repairMaterials: 1,
  },
  {
    part: 'hull',
    name: 'U',
    minRank: 15,
    surveillance: 15,
    retrieval: 10,
    speed: 0,
    range: 60,
    favor: 15,
    buildCost: 9,
    repairMaterials: 2,
  },
  {
    part: 'hull',
    name: 'W',
    minRank: 25,
    surveillance: -15,
    retrieval: 55,
    speed: 35,
    range: 15,
    favor: 20,
    buildCost: 12,
    repairMaterials: 3,
  },
  {
    part: 'hull',
    name: 'C',
    minRank: 35,
    surveillance: 40,
    retrieval: -10,
    speed: 25,
    range: 40,
    favor: 25,
    buildCost: 14,
    repairMaterials: 4,
  },
  {
    part: 'hull',
    name: 'Y',
    minRank: 45,
    surveillance: 10,
    retrieval: 75,
    speed: 30,
    range: -15,
    favor: 5,
    buildCost: 17,
    repairMaterials: 5,
  },
  {
    part: 'hull',
    name: 'S+',
    minRank: 50,
    surveillance: -5,
    retrieval: 40,
    speed: 25,
    range: 45,
    favor: 35,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'hull',
    name: 'U+',
    minRank: 50,
    surveillance: 20,
    retrieval: 15,
    speed: 5,
    range: 65,
    favor: 25,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'hull',
    name: 'W+',
    minRank: 50,
    surveillance: -10,
    retrieval: 55,
    speed: 40,
    range: 20,
    favor: 30,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'hull',
    name: 'C+',
    minRank: 50,
    surveillance: 40,
    retrieval: -5,
    speed: 30,
    range: 40,
    favor: 30,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'hull',
    name: 'Y+',
    minRank: 50,
    surveillance: 10,
    retrieval: 80,
    speed: 30,
    range: -15,
    favor: 10,
    buildCost: 20,
    repairMaterials: 6,
  },
];

export const sterns: Part[] = [
  {
    part: 'stern',
    name: 'S',
    minRank: 1,
    surveillance: -30,
    retrieval: 20,
    speed: 60,
    range: 30,
    favor: 15,
    buildCost: 5,
    repairMaterials: 1,
  },
  {
    part: 'stern',
    name: 'U',
    minRank: 15,
    surveillance: 15,
    retrieval: 0,
    speed: 30,
    range: 40,
    favor: 25,
    buildCost: 9,
    repairMaterials: 2,
  },
  {
    part: 'stern',
    name: 'W',
    minRank: 25,
    surveillance: 15,
    retrieval: 20,
    speed: 0,
    range: 55,
    favor: 15,
    buildCost: 12,
    repairMaterials: 3,
  },
  {
    part: 'stern',
    name: 'C',
    minRank: 35,
    surveillance: 10,
    retrieval: 25,
    speed: 35,
    range: 25,
    favor: 25,
    buildCost: 14,
    repairMaterials: 4,
  },
  {
    part: 'stern',
    name: 'Y',
    minRank: 45,
    surveillance: 20,
    retrieval: 60,
    speed: 35,
    range: -15,
    favor: 5,
    buildCost: 17,
    repairMaterials: 5,
  },
  {
    part: 'stern',
    name: 'S+',
    minRank: 50,
    surveillance: -25,
    retrieval: 25,
    speed: 70,
    range: 35,
    favor: 25,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'stern',
    name: 'U+',
    minRank: 50,
    surveillance: 20,
    retrieval: 5,
    speed: 35,
    range: 45,
    favor: 35,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'stern',
    name: 'W+',
    minRank: 50,
    surveillance: 20,
    retrieval: 20,
    speed: 5,
    range: 60,
    favor: 20,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'stern',
    name: 'C+',
    minRank: 50,
    surveillance: 10,
    retrieval: 25,
    speed: 40,
    range: 30,
    favor: 30,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'stern',
    name: 'Y+',
    minRank: 50,
    surveillance: 20,
    retrieval: 60,
    speed: 35,
    range: -10,
    favor: 10,
    buildCost: 20,
    repairMaterials: 6,
  },
];

export const bows: Part[] = [
  {
    part: 'bow',
    name: 'S',
    minRank: 1,
    surveillance: 50,
    retrieval: 40,
    speed: 10,
    range: -20,
    favor: 15,
    buildCost: 5,
    repairMaterials: 1,
  },
  {
    part: 'bow',
    name: 'U',
    minRank: 15,
    surveillance: 60,
    retrieval: 20,
    speed: 20,
    range: -15,
    favor: 10,
    buildCost: 9,
    repairMaterials: 2,
  },
  {
    part: 'bow',
    name: 'W',
    minRank: 25,
    surveillance: 25,
    retrieval: 60,
    speed: -15,
    range: 20,
    favor: 15,
    buildCost: 12,
    repairMaterials: 3,
  },
  {
    part: 'bow',
    name: 'C',
    minRank: 35,
    surveillance: 65,
    retrieval: 10,
    speed: -10,
    range: 30,
    favor: 0,
    buildCost: 14,
    repairMaterials: 4,
  },
  {
    part: 'bow',
    name: 'Y',
    minRank: 45,
    surveillance: 45,
    retrieval: 30,
    speed: -15,
    range: 40,
    favor: 40,
    buildCost: 17,
    repairMaterials: 5,
  },
  {
    part: 'bow',
    name: 'S+',
    minRank: 50,
    surveillance: 55,
    retrieval: 50,
    speed: 15,
    range: -15,
    favor: 25,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'bow',
    name: 'U+',
    minRank: 50,
    surveillance: 65,
    retrieval: 25,
    speed: 25,
    range: -10,
    favor: 20,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'bow',
    name: 'W+',
    minRank: 50,
    surveillance: 25,
    retrieval: 65,
    speed: -10,
    range: 25,
    favor: 25,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'bow',
    name: 'C+',
    minRank: 50,
    surveillance: 70,
    retrieval: 15,
    speed: -10,
    range: 30,
    favor: 5,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'bow',
    name: 'Y+',
    minRank: 50,
    surveillance: 45,
    retrieval: 30,
    speed: -10,
    range: 40,
    favor: 40,
    buildCost: 20,
    repairMaterials: 6,
  },
];

export const bridges: Part[] = [
  {
    part: 'bridge',
    name: 'S',
    minRank: 1,
    surveillance: 20,
    retrieval: 20,
    speed: 20,
    range: 20,
    favor: 20,
    buildCost: 5,
    repairMaterials: 1,
  },
  {
    part: 'bridge',
    name: 'U',
    minRank: 15,
    surveillance: 25,
    retrieval: 5,
    speed: 25,
    range: 30,
    favor: 30,
    buildCost: 9,
    repairMaterials: 2,
  },
  {
    part: 'bridge',
    name: 'W',
    minRank: 25,
    surveillance: 0,
    retrieval: 25,
    speed: 20,
    range: 45,
    favor: 40,
    buildCost: 12,
    repairMaterials: 3,
  },
  {
    part: 'bridge',
    name: 'C',
    minRank: 35,
    surveillance: 55,
    retrieval: 20,
    speed: 35,
    range: -15,
    favor: 50,
    buildCost: 14,
    repairMaterials: 4,
  },
  {
    part: 'bridge',
    name: 'Y',
    minRank: 45,
    surveillance: 55,
    retrieval: 20,
    speed: -5,
    range: 30,
    favor: 60,
    buildCost: 17,
    repairMaterials: 5,
  },
  {
    part: 'bridge',
    name: 'S+',
    minRank: 50,
    surveillance: 25,
    retrieval: 20,
    speed: -5,
    range: 30,
    favor: 60,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'bridge',
    name: 'U+',
    minRank: 50,
    surveillance: 30,
    retrieval: 10,
    speed: 30,
    range: 35,
    favor: 40,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'bridge',
    name: 'W+',
    minRank: 50,
    surveillance: 0,
    retrieval: 30,
    speed: 25,
    range: 50,
    favor: 45,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'bridge',
    name: 'C+',
    minRank: 50,
    surveillance: 60,
    retrieval: 20,
    speed: 35,
    range: -10,
    favor: 55,
    buildCost: 20,
    repairMaterials: 6,
  },
  {
    part: 'bridge',
    name: 'Y+',
    minRank: 50,
    surveillance: 60,
    retrieval: 20,
    speed: -5,
    range: 30,
    favor: 60,
    buildCost: 20,
    repairMaterials: 6,
  },
];

export const allParts = [...hulls, ...sterns, ...bows, ...bridges];

export function partWithName(partType: PartType, name: PartName) {
  for (const p of allParts) {
    if (p.part === partType && name === p.name) {
      return p;
    }
  }
  return partWithName(partType, 'S');
}

export function hullWithName(name: PartName) {
  return partWithName('hull', name);
}

export function sternWithName(name: PartName) {
  return partWithName('stern', name);
}

export function bowWithName(name: PartName) {
  return partWithName('bow', name);
}

export function bridgeWithName(name: PartName) {
  return partWithName('bridge', name);
}
