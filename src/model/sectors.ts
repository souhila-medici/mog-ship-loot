import type { ItemId } from './items';

export type BreakPoints = {
  favor: number;
  retrieval: {
    norm: number;
    optim: number;
  };
  surveillance: {
    high: number;
    mid: number;
  };
};

export interface Unlocks {
  sectors?: SectorId[];
  slot?: SubmarineSlot;
  map?: MapId;
}

export type SubmarineSlot = number;
export type SectorId = number;
export type MapId = 1 | 2 | 3 | 4 | 5 | 6;

export interface LootTable {
  t1: ItemId[];
  t2: ItemId[];
  t3: ItemId[];
}

export interface Sector {
  id: SectorId;
  mapId: MapId;
  name: string;
  requiredRank: number;
  unlocks: Unlocks;
  breakpoints: BreakPoints;
  loot: LootTable;
}

export type Map = {
  mapId: MapId;
  name: string;
};

export const allMaps: Map[] = [
  { mapId: 1, name: 'Deep-Sea Site' },
  { mapId: 2, name: 'Sea of Ash' },
  { mapId: 3, name: 'Sea of Jade' },
  { mapId: 4, name: 'Sirensong Sea' },
  { mapId: 5, name: 'The Lilac Sea' },
  { mapId: 6, name: 'South Indigo Deep' },
];

export const mapNameWithId = (mapId: MapId) => {
  let name = 'undefined';
  allMaps.forEach((map) => {
    if (map.mapId === mapId) {
      name = map.name;
    }
  });
  return name;
};

export const sectorsInMap = (mapId: MapId) =>
  allSectors.filter((sector) => sector.mapId === mapId);

export const sectorWithId = (sectorId: number) =>
  allSectors.find((sector) => sector.id === sectorId);

export const sectorIncludesLoot = (sector: Sector, item: ItemId) => {
  return (
    sector.loot.t1.includes(item) ||
    sector.loot.t2.includes(item) ||
    sector.loot.t3.includes(item)
  );
};

export const sectorsWithLoot = (item: ItemId) => {
  return allSectors.filter((sector) => sectorIncludesLoot(sector, item));
};

export const requiredSurveillanceForItem = (sector: Sector, item: ItemId) => {
  if (sector.loot.t3.includes(item)) {
    return sector.breakpoints.surveillance.high;
  }
  if (sector.loot.t2.includes(item)) {
    return sector.breakpoints.surveillance.mid;
  }
  return 0;
};

export const sectorLootForSectorId = (sectorId: SectorId) => {
  const sector = sectorWithId(sectorId);
  if (sector) {
    return [sector.loot.t1, sector.loot.t2, sector.loot.t3];
  }
  return [];
};

export const allItems = () => {
  return allSectors
    .reduce((prev, sector) => {
      const loot = sector.loot;
      return [...prev, ...loot.t1, ...loot.t2, ...loot.t3];
    }, [] as ItemId[])
    .toSorted((a, b) => a.localeCompare(b))
    .reduce((all, item) => {
      if (all.length === 0 || all[all.length - 1] !== item) {
        all.push(item);
      }
      return all;
    }, [] as ItemId[]);
};

// typed up diligently from https://docs.google.com/spreadsheets/d/1-j0a-I7bQdjnXkplP9T4lOLPH2h3U_-gObxAiI4JtpA/htmlview#
export const allSectors: Sector[] = [
  {
    id: 1,
    breakpoints: {
      favor: 70,
      retrieval: { norm: 50, optim: 80 },
      surveillance: { high: 80, mid: 20 },
    },
    mapId: 1,
    name: 'The Ivory Shoals',
    requiredRank: 1,
    unlocks: { sectors: [3] },
    loot: {
      t1: [
        'Direct Hit Rate II',
        'Red Moko Grass',
        'Scarlet Sap',
        'Skill Speed II',
        'Water Crystal',
        'Wind Crystal',
      ],
      t2: [
        'Bamboo Weave',
        'Birch Branch',
        'Direct Hit Rate III',
        'Empty Crystal',
        'Skill Speed III',
      ],
      t3: ['Unaspected Crystal'],
    },
  },
  {
    id: 2,
    breakpoints: {
      favor: 70,
      retrieval: { norm: 50, optim: 80 },
      surveillance: { high: 80, mid: 20 },
    },
    mapId: 1,
    name: 'Deep-sea site 1',
    requiredRank: 1,
    unlocks: { sectors: [4, 5] },
    loot: {
      t1: [
        'Earth Crystal',
        'Ferberite',
        'Ice Crystal',
        'Spell Speed II',
        'Tenacity II',
        'Vivianite',
      ],
      t2: [
        'Bamboo Weave',
        'Empty Crystal',
        'Gold Ore',
        'Spell Speed III',
        'Tenacity III',
      ],
      t3: ['Unaspected Crystal'],
    },
  },
  {
    id: 3,
    breakpoints: {
      favor: 70,
      retrieval: { norm: 55, optim: 85 },
      surveillance: { high: 85, mid: 20 },
    },
    mapId: 1,
    name: 'Deep-sea Site 2',
    requiredRank: 4,
    unlocks: { sectors: [6] },
    loot: {
      t1: [
        'Control II',
        'Craftsmanship II',
        'Red Moko Grass',
        'Scarlet Sap',
        'Water Crystal',
        'Wind Crystal',
      ],
      t2: [
        'Bamboo Weave',
        'Birch Branch',
        'Control III',
        'Craftsmanship III',
        'Empty Crystal',
      ],
      t3: ['Unaspected Crystal'],
    },
  },
  {
    id: 4,
    breakpoints: {
      favor: 70,
      retrieval: { norm: 55, optim: 85 },
      surveillance: { high: 85, mid: 20 },
    },
    mapId: 1,
    name: 'The Lightless Basin',
    requiredRank: 4,
    unlocks: { sectors: [7] },
    loot: {
      t1: [
        'Earth Crystal',
        'Ferberite',
        'GP II',
        'Ice Crystal',
        'Perception II',
        'Vivianite',
      ],
      t2: [
        'Bamboo Weave',
        'Empty Crystal',
        'Gold Ore',
        'GP III',
        'Perception III',
      ],
      t3: ['Crimson Coral', 'Unaspected Crystal'],
    },
  },
  {
    id: 5,
    breakpoints: {
      favor: 80,
      retrieval: { norm: 60, optim: 90 },
      surveillance: { high: 90, mid: 25 },
    },
    mapId: 1,
    name: 'Deep-sea site 3',
    requiredRank: 7,
    unlocks: { sectors: [9, 10] },
    loot: {
      t1: [
        'Birch Branch',
        'Determination II',
        'Red Moko Grass',
        'Skill Speed II',
        'Water Crystal',
        'Wind Crystal',
      ],
      t2: [
        'Bamboo Weave',
        'Dark Chestnut Branch',
        'Deep-red Crystal',
        'Determination III',
        'Empty Crystal',
        'Skill Speed III',
      ],
      t3: ['Aurelia Polyp', 'Unaspected Crystal'],
    },
  },
  {
    id: 6,
    breakpoints: {
      favor: 80,
      retrieval: { norm: 60, optim: 90 },
      surveillance: { high: 90, mid: 25 },
    },
    mapId: 1,
    name: 'The Southern Rimilala Trench',
    requiredRank: 7,
    unlocks: {},
    loot: {
      t1: [
        'Earth Crystal',
        'Gold Ore',
        'Ice Crystal',
        'Piety II',
        'Spell Speed II',
        'Vivianite',
      ],
      t2: [
        'Bamboo Weave',
        'Deep-green Crystal',
        'Empty Crystal',
        'Piety III',
        'Platinum Ore',
        'Spell Speed III',
      ],
      t3: ['Crimson Coral', 'Unaspected Crystal'],
    },
  },
  {
    id: 7,
    breakpoints: {
      favor: 90,
      retrieval: { norm: 65, optim: 95 },
      surveillance: { high: 95, mid: 30 },
    },
    mapId: 1,
    name: 'The Umbrella Narrow',
    requiredRank: 10,
    unlocks: { sectors: [8] },
    loot: {
      t1: [
        'Bamboo Weave',
        'Birch Branch',
        'Control II',
        'CP II',
        'Deep-blue Crystal',
        'Red Moko Grass',
        'Water Crystal',
        'Wind Crystal',
      ],
      t2: [
        'Balsa Wood Scrap',
        'Control III',
        'CP III',
        'Dark Chestnut Branch',
        'Empty Crystal',
      ],
      t3: ['Aurelia Polyp', 'Unaspected Crystal'],
    },
  },
  {
    id: 8,
    breakpoints: {
      favor: 90,
      retrieval: { norm: 70, optim: 100 },
      surveillance: { high: 100, mid: 30 },
    },
    mapId: 1,
    name: "Offender's Rot",
    requiredRank: 14,
    unlocks: { sectors: [12, 13] },
    loot: {
      t1: [
        'Bamboo Weave',
        'Critical Hit III',
        'Deep-red Crystal',
        'Determination III',
        'Lightning Crystal',
        'Water Crystal',
      ],
      t2: [
        'Balsa Wood Scrap',
        'Birch Branch',
        'Dark Chestnut Branch',
        'Empty Crystal',
        'Scarlet Sap',
      ],
      t3: ['Red Clay', 'Unaspected Crystal'],
    },
  },
  {
    id: 9,
    breakpoints: {
      favor: 90,
      retrieval: { norm: 75, optim: 105 },
      surveillance: { high: 110, mid: 35 },
    },
    mapId: 1,
    name: 'Neolith Island',
    requiredRank: 17,
    unlocks: { sectors: [11] },
    loot: {
      t1: [
        'Bamboo Weave',
        'Critical Hit III',
        'Deep-red Crystal',
        'Fire Crystal',
        'Ice Crystal',
        'Skill Speed III',
      ],
      t2: [
        'Balsa Wood Scrap',
        'Empty Crystal',
        'Ferberite',
        'Gold Ore',
        'Platinum Ore',
      ],
      t3: ['Colossus Slab', 'Red Clay', 'Unaspected Crystal'],
    },
  },
  {
    id: 10,
    breakpoints: {
      favor: 90,
      retrieval: { norm: 80, optim: 110 },
      surveillance: { high: 115, mid: 50 },
    },
    mapId: 1,
    name: 'Unidentified Derelict',
    requiredRank: 20,
    unlocks: { sectors: [14], slot: 2 },
    loot: {
      t1: [
        'Diamond',
        'Emerald',
        'Ruby',
        'Sapphire',
        'Star Ruby',
        'Star Sapphire',
      ],
      t2: [
        'Gold Ingot',
        'Platinum Ingot',
        'Salvaged Bracelet',
        'Salvaged Earring',
        'Salvaged Necklace',
        'Salvaged Ring',
      ],
      t3: [
        'Extravagant Salvaged Bracelet',
        'Extravagant Salvaged Earring',
        'Extravagant Salvaged Necklace',
        'Extravagant Salvaged Ring',
      ],
    },
  },
  {
    id: 11,
    breakpoints: {
      favor: 70,
      retrieval: { norm: 80, optim: 110 },
      surveillance: { high: 90, mid: 50 },
    },
    mapId: 1,
    name: 'The Cobalt Shoals',
    requiredRank: 20,
    unlocks: { sectors: [16] },
    loot: {
      t1: [
        'Bamboo Weave',
        'Birch Branch',
        'Control III',
        'CP III',
        'Deep-blue Crystal',
        'Raw Celestine',
        'Water Cluster',
        'Water Shard',
      ],
      t2: [
        'Balsa Wood Scrap',
        'Dark Chestnut Branch',
        'Empty Crystal',
        'Control IV',
        'CP IV',
      ],
      t3: ['Aurelia Polyp', 'Unaspected Crystal'],
    },
  },
  {
    id: 12,
    breakpoints: {
      favor: 80,
      retrieval: { norm: 90, optim: 120 },
      surveillance: { high: 95, mid: 55 },
    },
    mapId: 1,
    name: 'The Mystic Basin',
    requiredRank: 24,
    unlocks: { sectors: [18] },
    loot: {
      t1: [
        'Balsa Wood Scrap',
        'Critical Hit III',
        'Deep-red Cluster',
        'Determination III',
        'Earth Cluster',
        'Earth Shard',
        'Ferberite',
        'Raw Celestine',
      ],
      t2: [
        'Balsa Wood Lumber',
        'Critical Hit IV',
        'Determination IV',
        'Empty Crystal',
        'Platinum Ore',
      ],
      t3: ['Black Clay', 'Faded Copy of Ambient Abyss'],
    },
  },
  {
    id: 13,
    breakpoints: {
      favor: 75,
      retrieval: { norm: 100, optim: 130 },
      surveillance: { high: 100, mid: 60 },
    },
    mapId: 1,
    name: 'Deep-sea site 4',
    requiredRank: 27,
    unlocks: {},
    loot: {
      t1: [
        'Balsa Wood Scrap',
        'Birch Branch',
        'Deep-green Cluster',
        'Ice Cluster',
        'Ice Shard',
        'Piety III',
        'Raw Celestine',
        'Spell Speed III',
        'Vivianite',
      ],
      t2: [
        'Balsa Wood Lumber',
        'Dark Chestnut Branch',
        'Empty Crystal',
        'Piety IV',
        'Spell Speed IV',
      ],
      t3: ['Extravagant Salvaged Earring', 'Unaspected Crystal'],
    },
  },
  {
    id: 14,
    breakpoints: {
      favor: 85,
      retrieval: { norm: 100, optim: 130 },
      surveillance: { high: 100, mid: 60 },
    },
    mapId: 1,
    name: 'The Central Rimilala Trench',
    requiredRank: 27,
    unlocks: { sectors: [15, 23] },
    loot: {
      t1: [
        'Balsa Wood Scrap',
        'Deep-blue Crystal',
        'Determination III',
        'Earth Cluster',
        'Earth Shard',
        'Ferberite',
        'Raw Celestine',
        'Skill Speed III',
      ],
      t2: [
        'Balsa Wood Lumber',
        'Determination IV',
        'Gold Ore',
        'Platinum Ore',
        'Skill Speed IV',
      ],
      t3: ['Crimson Coral', 'Magnanimous Mogcrown'],
    },
  },
  {
    id: 15,
    breakpoints: {
      favor: 90,
      retrieval: { norm: 120, optim: 160 },
      surveillance: { high: 115, mid: 80 },
    },
    mapId: 1,
    name: 'The Wreckage of Discovery I',
    requiredRank: 30,
    unlocks: { sectors: [19], slot: 3 },
    loot: {
      t1: [
        'Diamond',
        'Emerald',
        'Ruby',
        'Sapphire',
        'Star Ruby',
        'Star Sapphire',
      ],
      t2: [
        'Marine Wax Ester',
        'Platinum Ingot',
        'Salvaged Bracelet',
        'Salvaged Earring',
        'Salvaged Necklace',
        'Salvaged Ring',
      ],
      t3: [
        'Extravagant Salvaged Bracelet',
        'Extravagant Salvaged Earring',
        'Extravagant Salvaged Necklace',
        'Extravagant Salvaged Ring',
      ],
    },
  },
  {
    id: 16,
    breakpoints: {
      favor: 85,
      retrieval: { norm: 100, optim: 130 },
      surveillance: { high: 100, mid: 60 },
    },
    mapId: 1,
    name: 'Komura',
    requiredRank: 30,
    unlocks: { sectors: [17] },
    loot: {
      t1: [
        'Balsa Wood Lumber',
        'Birch Log',
        'Deep-green Cluster',
        'Direct Hit Rate IV',
        'Red Moko Grass',
        'Tenacity IV',
      ],
      t2: [
        'Cassia Log',
        'Chemically Treated Chimera Hide',
        'Dark Chestnut Log',
        'Empty Crystal',
        'Synthetic Fiber',
      ],
      t3: ['Magnanimous Mogcrown', 'Synthetic Resin'],
    },
  },
  {
    id: 17,
    breakpoints: {
      favor: 90,
      retrieval: { norm: 110, optim: 140 },
      surveillance: { high: 105, mid: 65 },
    },
    mapId: 1,
    name: 'Kanayama',
    requiredRank: 34,
    unlocks: {},
    loot: {
      t1: [
        'Balsa Wood Lumber',
        'Deep-red Cluster',
        'Determination IV',
        'Raw Celestine',
        'Skill Speed IV',
        'Vivianite',
      ],
      t2: [
        'Aurum Regis Sand',
        'Cloud Mica',
        'Empty Crystal',
        'Hardsilver Sand',
        'Raw Larimar',
        'Synthetic Fiber',
        'Titanium Ore',
      ],
      t3: ['Crystal Boule', 'Synthetic Resin'],
    },
  },
  {
    id: 18,
    breakpoints: {
      favor: 95,
      retrieval: { norm: 135, optim: 175 },
      surveillance: { high: 120, mid: 85 },
    },
    mapId: 1,
    name: 'Concealed bay',
    requiredRank: 37,
    unlocks: {},
    loot: {
      t1: ['Gold Ingot', 'Platinum Ingot'],
      t2: [
        'Combed Wool Rug',
        "Dead Man's Chest",
        'Marine Wax Ester',
        'Plundered Treasure',
        'Salvaged Bracelet',
        'Salvaged Earring',
        'Salvaged Necklace',
        'Salvaged Ring',
      ],
      t3: [
        'Crystal Boule',
        'Extravagant Salvaged Bracelet',
        'Extravagant Salvaged Earring',
        'Extravagant Salvaged Necklace',
        'Extravagant Salvaged Ring',
      ],
    },
  },
  {
    id: 19,
    breakpoints: {
      favor: 95,
      retrieval: { norm: 120, optim: 155 },
      surveillance: { high: 110, mid: 75 },
    },
    mapId: 1,
    name: 'Deep-sea site 5',
    requiredRank: 37,
    unlocks: { sectors: [20, 21] },
    loot: {
      t1: [
        'Balsa Wood Lumber',
        'Critical Hit IV',
        'Deep-blue Cluster',
        'Spell Speed IV',
      ],
      t2: [
        'Critical Hit V',
        'Determination V',
        'Direct Hit Rate V',
        'Empty Cluster',
        'Skill Speed V',
        'Spell Speed V',
        'Synthetic Fiber',
        'Tenacity V',
      ],
      t3: [
        'Aurelia Polyp',
        'Crimson Coral',
        'Faded Copy of Ambient Abyss',
        'Synthetic Resin',
      ],
    },
  },
  {
    id: 20,
    breakpoints: {
      favor: 100,
      retrieval: { norm: 140, optim: 180 },
      surveillance: { high: 125, mid: 90 },
    },
    mapId: 1,
    name: 'Purgatory',
    requiredRank: 40,
    unlocks: { sectors: [25], slot: 4 },
    loot: {
      t1: ['Dinosaur Fossil', 'Raw Celestine', 'Vivianite'],
      t2: [
        'Critical Hit V',
        'Determination V',
        'Direct Hit Rate V',
        'Piety V',
        'Skill Speed V',
        'Spell Speed V',
      ],
      t3: [
        'Control V',
        'CP V',
        'Craftsmanship V',
        'Gathering V',
        'GP V',
        'Perception V',
      ],
    },
  },
  {
    id: 21,
    breakpoints: {
      favor: 95,
      retrieval: { norm: 135, optim: 175 },
      surveillance: { high: 120, mid: 90 },
    },
    mapId: 1,
    name: 'Deep-sea Site 6',
    requiredRank: 40,
    unlocks: { sectors: [22] },
    loot: {
      t1: [
        'Birch Log',
        'Cassia Log',
        'Dark Chestnut Log',
        'Deep-blue Cluster',
        'Spruce Log',
      ],
      t2: [
        'Aetherochemical Fiber',
        'Bamboo Stick',
        'Beech Log',
        'Empty Crystal',
        'Persimmon Log',
        'Zelkova Log',
      ],
      t3: ['Aurelia Polyp', 'Old-growth Camphorwood Log', 'Synthetic Resin'],
    },
  },
  {
    id: 22,
    breakpoints: {
      favor: 100,
      retrieval: { norm: 140, optim: 180 },
      surveillance: { high: 130, mid: 105 },
    },
    mapId: 1,
    name: 'The Rimilala Shelf',
    requiredRank: 44,
    unlocks: {},
    loot: {
      t1: ['Cobalt Ore', 'Deep-green Cluster', 'Mythrite Ore', 'Water Cluster'],
      t2: [
        'Determination V',
        'Darksteel Ore',
        'Empty Cluster',
        'Luminium Ore',
        'Molybdenum Ore',
        'Piety V',
        'Tenacity V',
        'Titanium Ore',
      ],
      t3: ['Faded Copy of Ambient Abyss', 'Kamacite Ore'],
    },
  },
  {
    id: 23,
    breakpoints: {
      favor: 105,
      retrieval: { norm: 140, optim: 180 },
      surveillance: { high: 140, mid: 110 },
    },
    mapId: 1,
    name: 'Deep-sea Site 7',
    requiredRank: 44,
    unlocks: { sectors: [24] },
    loot: {
      t1: [
        'Cassia Log',
        'Clear Glass Lens',
        'Deep-red Cluster',
        'Fire Cluster',
        'Ice Cluster',
      ],
      t2: [
        'Aetherochemical Fiber',
        'Balsa Wood Lumber',
        'Critical Hit V',
        'Crystal Glass',
        'Direct Hit Rate V',
        'Tempered Glass',
      ],
      t3: [
        'Abroader Otter',
        "Belah'dian Glass",
        'Frosted Glass Lens',
        'Polarized Glass',
      ],
    },
  },
  {
    id: 24,
    breakpoints: {
      favor: 105,
      retrieval: { norm: 145, optim: 190 },
      surveillance: { high: 130, mid: 120 },
    },
    mapId: 1,
    name: 'Glittersand Basin',
    requiredRank: 47,
    unlocks: {},
    loot: {
      t1: [
        'Aurum Regis Sand',
        'Hardsilver Sand',
        'Lumythrite Sand',
        'Mythrite Sand',
      ],
      t2: [
        'Critical Hit VI',
        'Determination VI',
        'Direct Hit Rate VI',
        'Durium Sand',
        'Palladium Sand',
        'Skill Speed VI',
        'Spell Speed VI',
        'Tenacity VI',
      ],
      t3: ['Astral Moraine', 'Dawnlight Aethersand', 'Dusklight Aethersand'],
    },
  },
  {
    id: 25,
    breakpoints: {
      favor: 105,
      retrieval: { norm: 145, optim: 190 },
      surveillance: { high: 135, mid: 120 },
    },
    mapId: 1,
    name: 'Flickering Dip',
    requiredRank: 47,
    unlocks: { sectors: [26] },
    loot: {
      t1: [
        'Adamantite Ore',
        'Cloud Mica',
        'Granite',
        'Limestone',
        'Marble',
        'Siltstone',
      ],
      t2: [
        'Aetherochemical Fiber',
        'Kamacite Ore',
        'Marine Wax Ester',
        'Piety V',
        'Skill Speed V',
        'Spell Speed V',
        'Tenacity V',
      ],
      t3: ['Crimson Coral', 'Faded Copy of Ambient Abyss', 'Synthetic Resin'],
    },
  },
  {
    id: 26,
    breakpoints: {
      favor: 110,
      retrieval: { norm: 150, optim: 195 },
      surveillance: { high: 140, mid: 135 },
    },
    mapId: 1,
    name: 'The Wreckage of the Headway',
    requiredRank: 50,
    unlocks: { sectors: [27] },
    loot: {
      t1: ['Gold Ingot', 'Gold Ore', 'Rose Gold Ingot', 'Wind Cluster'],
      t2: [
        "Dead Man's Chest",
        'Plundered Treasure',
        'Salvaged Bracelet',
        'Salvaged Earring',
        'Salvaged Necklace',
        'Salvaged Ring',
      ],
      t3: [
        'Extravagant Salvaged Bracelet',
        'Extravagant Salvaged Earring',
        'Extravagant Salvaged Necklace',
        'Extravagant Salvaged Ring',
        'Salvaged Coinage',
      ],
    },
  },
  {
    id: 27,
    breakpoints: {
      favor: 110,
      retrieval: { norm: 150, optim: 195 },
      surveillance: { high: 145, mid: 130 },
    },
    mapId: 1,
    name: 'The Upwell',
    requiredRank: 50,
    unlocks: { sectors: [28, 29] },
    loot: {
      t1: ['Clear Prism', 'Glamour Dispeller', 'Grade 6 Dark Matter'],
      t2: [
        'Critical Hit V',
        'Dark Matter Cluster',
        'Determination V',
        'Direct Hit Rate V',
        'Glamour Dispeller',
        'Glamour Prism',
        'Grade 7 Dark Matter',
        'Wool Top',
      ],
      t3: ['Aurelia Polyp', 'Glamour Prism', 'Grade 7 Dark Matter'],
    },
  },
  {
    id: 28,
    breakpoints: {
      favor: 120,
      retrieval: { norm: 155, optim: 200 },
      surveillance: { high: 150, mid: 130 },
    },
    mapId: 1,
    name: 'The Rimilala Trench Bottom',
    requiredRank: 50,
    unlocks: { sectors: [30] },
    loot: {
      t1: ['Balsa Wood Lumber', 'Earth Cluster', 'Lightning Cluster'],
      t2: [
        'Critical Hit VI',
        'Determination VI',
        'Direct Hit Rate VI',
        'Piety VI',
        'Skill Speed VI',
        'Spell Speed VI',
      ],
      t3: [
        'Control VI',
        'CP VI',
        'Craftsmanship VI',
        'Gathering VI',
        'GP VI',
        'Perception VI',
      ],
    },
  },
  {
    id: 29,
    breakpoints: {
      favor: 130,
      retrieval: { norm: 160, optim: 200 },
      surveillance: { high: 150, mid: 135 },
    },
    mapId: 1,
    name: 'Stone temple',
    requiredRank: 50,
    unlocks: {},
    loot: {
      t1: [
        'Cut Stone',
        'Gold Ingot',
        'Gold Ore',
        'Native Gold',
        'Platinum Ingot',
      ],
      t2: [
        'Darksteel Ore',
        "Dead Man's Chest",
        'Doman Iron Ore',
        'Magnanimous Mogcrown',
        'Plundered Treasure',
        'Scintillant Ingot',
      ],
      t3: ['Crystal Boule', 'Undersea Spoils'],
    },
  },
  {
    id: 30,
    breakpoints: {
      favor: 135,
      retrieval: { norm: 170, optim: 215 },
      surveillance: { high: 155, mid: 140 },
    },
    mapId: 1,
    name: 'Sunken Vault',
    requiredRank: 50,
    unlocks: { map: 2, sectors: [31] },
    loot: {
      t1: [
        'Deep-blue Cluster',
        'Deep-green Cluster',
        'Deep-red Cluster',
        'Earth Crystal',
        'Fire Crystal',
        'Ice Crystal',
        'Lightning Crystal',
        'Water Crystal',
        'Wind Cluster',
      ],
      t2: ['Rhodonite', 'Star Spinel', 'Triphane', 'Unaspected Crystal'],
      t3: ['Cerulean Crystal Boule', 'Crystal Boule', 'Emerald Crystal Boule'],
    },
  },
  {
    id: 31,
    breakpoints: {
      favor: 140,
      retrieval: { norm: 165, optim: 205 },
      surveillance: { high: 150, mid: 135 },
    },
    mapId: 2,
    name: 'South Isle of Zozonan',
    requiredRank: 50,
    unlocks: { sectors: [32] },
    loot: {
      t1: [
        'Earth Crystal',
        'Earth Shard',
        'Hardsilver Sand',
        'Stiperstone',
        'Synthetic Fiber',
      ],
      t2: [
        'Cloudsbreath',
        'Direct Hit Rate VI',
        'Hard Mudstone',
        'Skill Speed VI',
        'Tenacity VI',
        'Truegold Sand',
      ],
      t3: ['Cocobolo Lumber', 'Pure Titanium Ore'],
    },
  },
  {
    id: 32,
    breakpoints: {
      favor: 140,
      retrieval: { norm: 170, optim: 205 },
      surveillance: { high: 155, mid: 140 },
    },
    mapId: 2,
    name: 'Wreckage of the Windwalker',
    requiredRank: 50,
    unlocks: { sectors: [33] },
    loot: {
      t1: ['Balsa Wood Scrap', 'Persimmon Log', 'Wind Crystal', 'Wind Shard'],
      t2: [
        'Crystal Boule',
        'Deep-blue Cluster',
        'Deep-red Cluster',
        'Spruce Log',
        'Teak Log',
        'White Oak Log',
      ],
      t3: ['Cocobolo Lumber', 'Cryptomeria Log'],
    },
  },
  {
    id: 33,
    breakpoints: {
      favor: 145,
      retrieval: { norm: 175, optim: 210 },
      surveillance: { high: 160, mid: 140 },
    },
    mapId: 2,
    name: 'North Isle of Zozonan',
    requiredRank: 54,
    unlocks: { sectors: [34, 36] },
    loot: {
      t1: ['Bamboo Weave', 'Truegold Sand', 'Water Crystal', 'Water Shard'],
      t2: [
        'Adamantite Ore',
        'Critical Hit VI',
        'Determination VI',
        'Platinum Ore',
        'Pure Titanium Ore',
        'Truegold Ore',
        'Spell Speed VI',
      ],
      t3: [
        'Black Clay',
        'Determination VII',
        'Direct Hit Rate VII',
        'Red Clay',
      ],
    },
  },
  {
    id: 34,
    breakpoints: {
      favor: 145,
      retrieval: { norm: 180, optim: 220 },
      surveillance: { high: 165, mid: 145 },
    },
    mapId: 2,
    name: 'Sea of Ash 1',
    requiredRank: 54,
    unlocks: { sectors: [35] },
    loot: {
      t1: ['Fire Crystal', 'Fire Shard', 'Mahogany Log', 'White Oak Log'],
      t2: [
        'Cocobolo Lumber',
        'Cryptomeria Log',
        'Miracle Apple Log',
        'Old-growth Camphorwood Log',
        'Teak Log',
        'Truegold Ore',
        'White Ash Log',
      ],
      t3: ['Black Clay', 'Critical Hit VII', 'Piety VII', 'Red Clay'],
    },
  },
  {
    id: 35,
    breakpoints: {
      favor: 150,
      retrieval: { norm: 185, optim: 220 },
      surveillance: { high: 160, mid: 145 },
    },
    mapId: 2,
    name: 'The Southern Charnel Trench',
    requiredRank: 57,
    unlocks: { sectors: [47] },
    loot: {
      t1: [
        'Cobalt Ore',
        'Lightning Crystal',
        'Lightning Shard',
        'Mythrite Sand',
        'Vivianite',
      ],
      t2: [
        'Bluespirit Ore',
        'Manasilver Sand',
        'Marine Wax Ester',
        'Smithsonite Ore',
      ],
      t3: [
        'Crimson Coral',
        'Sharksucker-class Insubmersible',
        'Spell Speed VII',
      ],
    },
  },
  {
    id: 36,
    breakpoints: {
      favor: 145,
      retrieval: { norm: 180, optim: 220 },
      surveillance: { high: 165, mid: 145 },
    },
    mapId: 2,
    name: 'Sea of Ash 2',
    requiredRank: 57,
    unlocks: { sectors: [37] },
    loot: {
      t1: ['Cassia Log', 'Cedar Log', 'Dark Chestnut Log', 'Zelkova Log'],
      t2: [
        'Astral Moraine',
        'Cocobolo Lumber',
        'Miracle Apple Log',
        'Sandteak Log',
        'White Ash Log',
      ],
      t3: ['Abroader Otter', 'Tenacity VII', 'Torreya Log'],
    },
  },
  {
    id: 37,
    breakpoints: {
      favor: 140,
      retrieval: { norm: 180, optim: 220 },
      surveillance: { high: 170, mid: 150 },
    },
    mapId: 2,
    name: 'Sea of Ash 3',
    requiredRank: 60,
    unlocks: { sectors: [38, 39] },
    loot: {
      t1: [
        'Aetherochemical Fiber',
        'Clear Glass Lens',
        'Raw Celestine',
        'Red Moko Grass',
      ],
      t2: [
        'Crystal Glass',
        'Emerald Crystal Boule',
        'Kudzu Cloth',
        'Tempered Glass',
        'Unaspected Crystal',
      ],
      t3: ['Abroader Otter', 'Polarized Glass', 'Synthetic Resin'],
    },
  },
  {
    id: 38,
    breakpoints: {
      favor: 150,
      retrieval: { norm: 190, optim: 225 },
      surveillance: { high: 175, mid: 160 },
    },
    mapId: 2,
    name: "Ascetic's Demise",
    requiredRank: 60,
    unlocks: { sectors: [41] },
    loot: {
      t1: ['Electrum Ingot', 'Gold Ore', 'Platinum Ingot'],
      t2: [
        'Extravagant Salvaged Bracelet',
        'Extravagant Salvaged Earring',
        'Extravagant Salvaged Necklace',
        'Extravagant Salvaged Ring',
        'Rhodonite',
        'Salvaged Bracelet',
        'Salvaged Earring',
        'Salvaged Necklace',
        'Salvaged Ring',
      ],
      t3: ['Salvaged Coinage', 'Undersea Spoils'],
    },
  },
  {
    id: 39,
    breakpoints: {
      favor: 140,
      retrieval: { norm: 190, optim: 220 },
      surveillance: { high: 170, mid: 155 },
    },
    mapId: 2,
    name: 'The Central Charnel Trench',
    requiredRank: 60,
    unlocks: { sectors: [40, 43] },
    loot: {
      t1: ['Ferberite', 'Hardsilver Nugget', 'Silver Ore', 'Vivianite'],
      t2: [
        'Bluespirit Ore',
        'Cryptomeria Log',
        'Kamacite Ore',
        'Koppranickel Nugget',
        'Manasilver Sand',
        'Pure Titanium Ore',
        'Titancopper Sand',
      ],
      t3: [
        'Cerulean Crystal Boule',
        'Sharksucker-class Insubmersible',
        'Skill Speed VII',
      ],
    },
  },
  {
    id: 40,
    breakpoints: {
      favor: 150,
      retrieval: { norm: 190, optim: 225 },
      surveillance: { high: 175, mid: 160 },
    },
    mapId: 2,
    name: 'The Catacombs of the Father',
    requiredRank: 60,
    unlocks: { sectors: [44] },
    loot: {
      t1: ['Hard Mudstone', 'Synthetic Fiber', 'Titanium Ore'],
      t2: [
        'Fire Cluster',
        'Ice Cluster',
        'Lightning Cluster',
        'Star Ruby',
        'Titancopper Ore',
        'Volcanic Tuff',
        'Water Cluster',
        'Wind Cluster',
      ],
      t3: ['Antique Vessels', 'Rhodonite', 'Ruby Crystal Boule'],
    },
  },
  {
    id: 41,
    breakpoints: {
      favor: 160,
      retrieval: { norm: 185, optim: 230 },
      surveillance: { high: 170, mid: 155 },
    },
    mapId: 2,
    name: 'Sea of Ash 4',
    requiredRank: 60,
    unlocks: { sectors: [42, 50] },
    loot: {
      t1: ['Beech Log', 'Cassia Log', 'Wind Crystal'],
      t2: [
        'Astral Oil',
        'Cryptomeria Log',
        'Miracle Apple Log',
        'Nagxian Silk',
        'White Oak Log',
        'Zelkova Log',
      ],
      t3: [
        'Critical Hit VII',
        'Sharksucker-class Insubmersible',
        'Skill Speed VII',
      ],
    },
  },
  {
    id: 42,
    breakpoints: {
      favor: 165,
      retrieval: { norm: 185, optim: 235 },
      surveillance: { high: 175, mid: 160 },
    },
    mapId: 2,
    name: 'The Midden Pit',
    requiredRank: 63,
    unlocks: { sectors: [46] },
    loot: {
      t1: ['Hard Mudstone', 'Truegold Ore', 'Water Crystal'],
      t2: [
        'Deep-blue Cluster',
        'Deep-green Cluster',
        'Pure Titanium Ore',
        'Rhodonite',
        'Titancopper Ore',
        'Unaspected Crystal',
      ],
      t3: ['Direct Hit Rate VII', 'Ruby Crystal Boule', 'Spell Speed VII'],
    },
  },
  {
    id: 43,
    breakpoints: {
      favor: 175,
      retrieval: { norm: 190, optim: 240 },
      surveillance: { high: 170, mid: 160 },
    },
    mapId: 2,
    name: 'The Lone Glove',
    requiredRank: 63,
    unlocks: {},
    loot: {
      t1: ['Truegold Sand', 'Ice Crystal', 'White Scorpion'],
      t2: [
        'Astral Moraine',
        'Cocobolo Lumber',
        'Dimythrite Sand',
        'Grade 7 Dark Matter',
        'Manasilver Sand',
        'Titancopper Sand',
      ],
      t3: ['Meerkat', 'Pure Titanium Ore', 'Tenacity VII'],
    },
  },
  {
    id: 44,
    breakpoints: {
      favor: 170,
      retrieval: { norm: 195, optim: 245 },
      surveillance: { high: 190, mid: 165 },
    },
    mapId: 2,
    name: 'Coldtoe Isle',
    requiredRank: 65,
    unlocks: { sectors: [45, 49] },
    loot: {
      t1: ['Black Scorpion', 'Earth Crystal', 'White Oak Log'],
      t2: [
        'Cocobolo Lumber',
        'Grade 7 Dark Matter',
        'Lignum Vitae Log',
        'Old-growth Camphorwood Log',
        'Sandteak Log',
        'White Ash Log',
      ],
      t3: ['Cryptomeria Log', 'Meerkat', 'Piety VII'],
    },
  },
  {
    id: 45,
    breakpoints: {
      favor: 175,
      retrieval: { norm: 205, optim: 250 },
      surveillance: { high: 185, mid: 170 },
    },
    mapId: 2,
    name: "Smuggler's Knot",
    requiredRank: 65,
    unlocks: {},
    loot: {
      t1: ['Gold Ingot', 'Gold Ore', 'Lightning Crystal', 'Rose Gold Ingot'],
      t2: [
        'Deepgold Ingot',
        'Grade 2 Tincture of Dexterity',
        'Grade 2 Tincture of Intelligence',
        'Grade 2 Tincture of Strength',
        'Salvaged Coinage',
        'Stonegold Ingot',
        'Undersea Spoils',
      ],
      t3: ['Antique Vessels', 'Determination VII', 'Golden Ewer'],
    },
  },
  {
    id: 46,
    breakpoints: {
      favor: 165,
      retrieval: { norm: 185, optim: 235 },
      surveillance: { high: 180, mid: 165 },
    },
    mapId: 2,
    name: 'The Open Robe',
    requiredRank: 65,
    unlocks: { sectors: [48] },
    loot: {
      t1: ['Earth Crystal', 'Torreya Log', 'White Oak Log'],
      t2: [
        'Cocobolo Lumber',
        'Cryptomeria Log',
        'Lignum Vitae Log',
        'Sandteak Log',
        'White Ash Log',
      ],
      t3: ['Emerald Crystal Boule', 'Meerkat', 'Silver Dasher'],
    },
  },
  {
    id: 47,
    breakpoints: {
      favor: 165,
      retrieval: { norm: 185, optim: 235 },
      surveillance: { high: 180, mid: 165 },
    },
    mapId: 2,
    name: "Nald'thal's Pipe",
    requiredRank: 66,
    unlocks: {},
    loot: {
      t1: ['Fire Crystal', 'Stiperstone', 'Titancopper Ore', 'Titanium Ore'],
      t2: ['Abroader Otter', 'Pelagic Clay', 'Ruby Crystal Boule'],
      t3: ['Pelagic Clay'],
    },
  },
  {
    id: 48,
    breakpoints: {
      favor: 165,
      retrieval: { norm: 190, optim: 240 },
      surveillance: { high: 185, mid: 170 },
    },
    mapId: 2,
    name: 'The Slipped Anchor',
    requiredRank: 67,
    unlocks: { map: 3, sectors: [51] },
    loot: {
      t1: ['Pixie Floss Boll', 'Wind Crystal', 'Yellow Alumen'],
      t2: [
        'Crimson Coral',
        'Dwarven Cotton Boll',
        'Sea Swallow Skin',
        'Vampire Cup Vine',
        'Vampire Vine Sap',
      ],
      t3: [
        'Antique Vessels',
        'Golden Crystal Boule',
        'Sharksucker-class Insubmersible',
        'Skill Speed VII',
        'Spell Speed VII',
      ],
    },
  },
  {
    id: 49,
    breakpoints: {
      favor: 175,
      retrieval: { norm: 200, optim: 250 },
      surveillance: { high: 190, mid: 175 },
    },
    mapId: 2,
    name: "Glutton's Belly",
    requiredRank: 69,
    unlocks: {},
    loot: {
      t1: ['Dimythrite Sand', 'Mythrite Sand', 'Water Crystal'],
      t2: [
        'Dimythrite Ore',
        'Mythrite Ore',
        'Salvaged Coinage',
        'Undersea Spoils',
      ],
      t3: ['Aurelia Polyp', 'Piety VII', 'Sintered Whetstone', 'Tenacity VII'],
    },
  },
  {
    id: 50,
    breakpoints: {
      favor: 175,
      retrieval: { norm: 200, optim: 250 },
      surveillance: { high: 190, mid: 180 },
    },
    mapId: 2,
    name: 'The Blue Hole',
    requiredRank: 70,
    unlocks: {},
    loot: {
      t1: ['Balsa Wood Scrap', 'Lightning Crystal', 'Synthetic Fiber'],
      t2: [
        'Cocobolo Lumber',
        'Critical Hit VII',
        'Deep-blue Cluster',
        'Determination VII',
        'Direct Hit Rate VII',
        'Synthetic Resin',
      ],
      t3: ['Cerulean Crystal Boule', 'Colossus Slab', 'Golden Ewer'],
    },
  },
  {
    id: 51,
    breakpoints: {
      favor: 175,
      retrieval: { norm: 200, optim: 250 },
      surveillance: { high: 190, mid: 180 },
    },
    mapId: 3,
    name: 'The Isle of Sacrament',
    requiredRank: 70,
    unlocks: { sectors: [52, 53] },
    loot: {
      t1: ['Miracle Apple Log', 'White Oak Log'],
      t2: ['Bamboo Weave', 'Cloudsbreath', 'Cryptomeria Log'],
      t3: ['Abroader Otter'],
    },
  },
  {
    id: 52,
    breakpoints: {
      favor: 175,
      retrieval: { norm: 200, optim: 250 },
      surveillance: { high: 190, mid: 180 },
    },
    mapId: 3,
    name: "The Kraken's Tomb",
    requiredRank: 70,
    unlocks: {},
    loot: {
      t1: ['Manasilver Sand', 'Truegold Sand'],
      t2: ['Deep-blue Cluster', 'Pelagic Clay', 'Sintered Whetstone'],
      t3: ['Colossus Slab'],
    },
  },
  {
    id: 53,
    breakpoints: {
      favor: 175,
      retrieval: { norm: 200, optim: 250 },
      surveillance: { high: 190, mid: 180 },
    },
    mapId: 3,
    name: 'Sea of Jade 1',
    requiredRank: 70,
    unlocks: { sectors: [54, 55] },
    loot: {
      t1: ['Dimythrite Sand', 'Titancopper Sand'],
      t2: ['Antique Vessels', 'Balsa Wood Scrap', 'Black Clay'],
      t3: ['Aurelia Polyp'],
    },
  },
  {
    id: 54,
    breakpoints: {
      favor: 178,
      retrieval: { norm: 205, optim: 260 },
      surveillance: { high: 195, mid: 180 },
    },
    mapId: 3,
    name: "Rogo-Tumu-Here's Haunt",
    requiredRank: 72,
    unlocks: { sectors: [56] },
    loot: {
      t1: [
        'Bluespirit Ore',
        'Deep-green Cluster',
        'Deep-red Cluster',
        'Truegold Ore',
      ],
      t2: ['Balsa Wood Lumber', 'Pure Titanium Ore', 'Synthetic Resin'],
      t3: ['Silver Dasher'],
    },
  },
  {
    id: 55,
    breakpoints: {
      favor: 185,
      retrieval: { norm: 210, optim: 260 },
      surveillance: { high: 195, mid: 180 },
    },
    mapId: 3,
    name: 'The Stone Barbs',
    requiredRank: 72,
    unlocks: { sectors: [57, 58] },
    loot: {
      t1: ['Sandteak Log', 'White Ash Log'],
      t2: ['Golden Ewer', 'Red Clay', 'Synthetic Fiber'],
      t3: ['Meerkat'],
    },
  },
  {
    id: 56,
    breakpoints: {
      favor: 185,
      retrieval: { norm: 210, optim: 265 },
      surveillance: { high: 195, mid: 180 },
    },
    mapId: 3,
    name: "Rogo-Tumu-Here's Repose",
    requiredRank: 73,
    unlocks: {},
    loot: {
      t1: ['Deep-blue Cluster', 'Dimythrite Ore', 'Titancopper Ore'],
      t2: ['Aetherochemical Fiber', 'Pelagic Clay', 'Plundered Treasure'],
      t3: ['Plum Paper Parasol'],
    },
  },
  {
    id: 57,
    breakpoints: {
      favor: 185,
      retrieval: { norm: 215, optim: 270 },
      surveillance: { high: 195, mid: 180 },
    },
    mapId: 3,
    name: "Tangaroa's Prow",
    requiredRank: 74,
    unlocks: { sectors: [59, 60] },
    loot: {
      t1: ['Manasilver Sand', 'Truegold Sand'],
      t2: ['Cocobolo Lumber', 'Marine Wax Ester', 'Pelagic Clay'],
      t3: ['Hard to Miss Orchestrion Roll'],
    },
  },
  {
    id: 58,
    breakpoints: {
      favor: 185,
      retrieval: { norm: 220, optim: 270 },
      surveillance: { high: 195, mid: 180 },
    },
    mapId: 3,
    name: 'Sea of Jade 2',
    requiredRank: 75,
    unlocks: {},
    loot: {
      t1: ['Lignum Vitae Log', 'Sandteak Log'],
      t2: ['Empty Cluster', 'Pelagic Clay', 'Undersea Spoils'],
      t3: ["Gemseeker's Pack"],
    },
  },
  {
    id: 59,
    breakpoints: {
      favor: 185,
      retrieval: { norm: 220, optim: 270 },
      surveillance: { high: 195, mid: 180 },
    },
    mapId: 3,
    name: 'The Blind Sound',
    requiredRank: 75,
    unlocks: { sectors: [61, 62] },
    loot: {
      t1: ['Dimythrite Ore', 'Dimythrite Sand', 'Manasilver Sand'],
      t2: ['Deep-blue Cluster', 'Synthetic Resin'],
      t3: ['Tankard'],
    },
  },
  {
    id: 60,
    breakpoints: {
      favor: 185,
      retrieval: { norm: 220, optim: 270 },
      surveillance: { high: 195, mid: 180 },
    },
    mapId: 3,
    name: 'Sea of Jade 3',
    requiredRank: 75,
    unlocks: { sectors: [63] },
    loot: {
      t1: ['Bluespirit Ore', 'Titancopper Ore', 'Titancopper Sand'],
      t2: ['Deep-red Cluster', 'Marine Wax Ester'],
      t3: ['Antique Sink'],
    },
  },
  {
    id: 61,
    breakpoints: {
      favor: 190,
      retrieval: { norm: 225, optim: 275 },
      surveillance: { high: 200, mid: 185 },
    },
    mapId: 3,
    name: "Moergynn's Forge",
    requiredRank: 76,
    unlocks: {},
    loot: {
      t1: ['Gold Ore', 'Truegold Ore', 'Truegold Sand'],
      t2: ['Cocobolo Lumber', 'Pure Titanium Ore'],
      t3: ['Nemesis Orchestrion Roll'],
    },
  },
  {
    id: 62,
    breakpoints: {
      favor: 190,
      retrieval: { norm: 230, optim: 280 },
      surveillance: { high: 200, mid: 185 },
    },
    mapId: 3,
    name: "Tangaroa's Beacon",
    requiredRank: 78,
    unlocks: { sectors: [65, 67] },
    loot: {
      t1: ['Sandteak Log', 'Torreya Log', 'White Ash Log'],
      t2: ['Cloudsbreath', 'Cryptomeria Log'],
      t3: ['Parkside Tree', 'Royal Lion'],
    },
  },
  {
    id: 63,
    breakpoints: {
      favor: 190,
      retrieval: { norm: 230, optim: 280 },
      surveillance: { high: 200, mid: 185 },
    },
    mapId: 3,
    name: 'Sea of Jade 4',
    requiredRank: 80,
    unlocks: { sectors: [64, 68] },
    loot: {
      t1: ['Lignum Vitae Log', 'Miracle Apple Log', 'White Oak Log'],
      t2: ['Pelagic Clay', 'Sintered Whetstone'],
      t3: ['Syldrion-class Insubmersible'],
    },
  },
  {
    id: 64,
    breakpoints: {
      favor: 195,
      retrieval: { norm: 235, optim: 285 },
      surveillance: { high: 205, mid: 190 },
    },
    mapId: 3,
    name: 'The Forest of Kelp',
    requiredRank: 81,
    unlocks: { sectors: [66] },
    loot: {
      t1: ['Lignum Vitae Log', 'Miracle Apple Log', 'White Oak Log'],
      t2: ['Pelagic Clay', 'Pure Titanium Ore'],
      t3: ['Rusted Suit of Armor'],
    },
  },
  {
    id: 65,
    breakpoints: {
      favor: 200,
      retrieval: { norm: 240, optim: 290 },
      surveillance: { high: 210, mid: 195 },
    },
    mapId: 3,
    name: 'Sea of Jade 5',
    requiredRank: 83,
    unlocks: {},
    loot: {
      t1: ['Bluespirit Ore', 'Titancopper Ore', 'Titancopper Sand'],
      t2: ['Golden Crystal Boule', 'Royal Lion'],
      t3: ['By Design Orchestrion Roll'],
    },
  },
  {
    id: 66,
    breakpoints: {
      favor: 200,
      retrieval: { norm: 245, optim: 295 },
      surveillance: { high: 210, mid: 195 },
    },
    mapId: 3,
    name: 'Bladefall Chasm',
    requiredRank: 85,
    unlocks: {},
    loot: {
      t1: ['Lignum Vitae Log', 'Miracle Apple Log', 'White Oak Log'],
      t2: ['Meerkat', 'Plum Paper Parasol'],
      t3: ['Parkside Tree'],
    },
  },
  {
    id: 67,
    breakpoints: {
      favor: 205,
      retrieval: { norm: 255, optim: 300 },
      surveillance: { high: 215, mid: 200 },
    },
    mapId: 3,
    name: 'Stormport',
    requiredRank: 87,
    unlocks: { sectors: [69] },
    loot: {
      t1: ['Dimythrite Ore', 'Dimythrite Sand', 'Manasilver Sand'],
      t2: ['Cryptomeria Log', 'Pelagic Clay'],
      t3: ['Ancient Bone'],
    },
  },
  {
    id: 68,
    breakpoints: {
      favor: 210,
      retrieval: { norm: 255, optim: 300 },
      surveillance: { high: 220, mid: 205 },
    },
    mapId: 3,
    name: "Wyrm's Rest",
    requiredRank: 88,
    unlocks: { sectors: [70] },
    loot: {
      t1: ['Sandteak Log', 'Torreya Log', 'White Ash Log'],
      t2: ['Antique Sink', 'Syldrion-class Insubmersible'],
      t3: ['Damaged Icebox'],
    },
  },
  {
    id: 69,
    breakpoints: {
      favor: 210,
      retrieval: { norm: 260, optim: 305 },
      surveillance: { high: 220, mid: 205 },
    },
    mapId: 3,
    name: 'Sea of Jade 6',
    requiredRank: 89,
    unlocks: {},
    loot: {
      t1: ['Dimythrite Ore', 'Dimythrite Sand', 'Manasilver Sand'],
      t2: ['Hard to Miss Orchestrion Roll', 'Nemesis Orchestrion Roll'],
      t3: ['Portrait of Gestahl'],
    },
  },
  {
    id: 70,
    breakpoints: {
      favor: 210,
      retrieval: { norm: 260, optim: 305 },
      surveillance: { high: 220, mid: 205 },
    },
    mapId: 3,
    name: "The Devil's Crypt",
    requiredRank: 90,
    unlocks: { map: 4, sectors: [71] },
    loot: {
      t1: ['Gold Ore', 'Truegold Ore', 'Truegold Sand'],
      t2: ['Silver Dasher', 'Tankard'],
      t3: ['Benben Stone'],
    },
  },
  {
    id: 71,
    breakpoints: {
      favor: 210,
      retrieval: { norm: 260, optim: 305 },
      surveillance: { high: 220, mid: 205 },
    },
    mapId: 4,
    name: "Mastbound's Bounty",
    requiredRank: 90,
    unlocks: { sectors: [72, 73] },
    loot: {
      t1: ['Coconut', 'Palm Syrup', 'Sideritis Leaves'],
      t2: ['Pelagic Clay', 'Sintered Whetstone'],
      t3: ['By Design Orchestrion Roll'],
    },
  },
  {
    id: 72,
    breakpoints: {
      favor: 210,
      retrieval: { norm: 260, optim: 305 },
      surveillance: { high: 220, mid: 205 },
    },
    mapId: 4,
    name: 'Sirensong Sea 1',
    requiredRank: 90,
    unlocks: { sectors: [75, 76] },
    loot: {
      t1: ['Alien Onion', 'Giant Popoto', 'Sykon'],
      t2: ['Meerkat', 'Pelagic Clay'],
      t3: ['Damaged Icebox'],
    },
  },
  {
    id: 73,
    breakpoints: {
      favor: 210,
      retrieval: { norm: 260, optim: 305 },
      surveillance: { high: 220, mid: 205 },
    },
    mapId: 4,
    name: 'Sirensong Sea 2',
    requiredRank: 90,
    unlocks: { sectors: [74, 77] },
    loot: {
      t1: ['Annite', 'Chloroschist', 'Pewter Ore'],
      t2: ['Cocobolo Lumber', 'Silver Dasher'],
      t3: ['Driftseeds'],
    },
  },
  {
    id: 74,
    breakpoints: {
      favor: 215,
      retrieval: { norm: 265, optim: 310 },
      surveillance: { high: 225, mid: 210 },
    },
    mapId: 4,
    name: 'Anthemoessa',
    requiredRank: 91,
    unlocks: { sectors: [78] },
    loot: {
      t1: ['Horse Chestnut Log', 'Integral Log', 'Ironwood Log'],
      t2: ['Cocobolo Lumber', "Gemseeker's Pack"],
      t3: ['The Faces We Wear - Classic Spectacles'],
    },
  },
  {
    id: 75,
    breakpoints: {
      favor: 215,
      retrieval: { norm: 265, optim: 310 },
      surveillance: { high: 225, mid: 210 },
    },
    mapId: 4,
    name: 'Magos Trench',
    requiredRank: 92,
    unlocks: {},
    loot: {
      t1: ['Raw Ametrine', 'Raw Blue Zircon', 'Raw Star Quartz'],
      t2: ['Benben Stone', 'Parkside Tree'],
      t3: ['Deep-sea Marble'],
    },
  },
  {
    id: 76,
    breakpoints: {
      favor: 215,
      retrieval: { norm: 265, optim: 310 },
      surveillance: { high: 225, mid: 210 },
    },
    mapId: 4,
    name: "Thrall's Unrest",
    requiredRank: 93,
    unlocks: { sectors: [80] },
    loot: {
      t1: ['AR-Caean Cotton Boll', 'Dark Rye', 'Scarlet Moko Grass'],
      t2: ['Cerulean Crystal Boule', 'Plum Paper Parasol'],
      t3: ['Blue Blossom Parasol'],
    },
  },
  {
    id: 77,
    breakpoints: {
      favor: 215,
      retrieval: { norm: 265, optim: 310 },
      surveillance: { high: 225, mid: 210 },
    },
    mapId: 4,
    name: "Crow's Drop",
    requiredRank: 95,
    unlocks: {},
    loot: {
      t1: ['Bismuth Ore', 'Manganese Ore', 'Phrygian Gold Ore'],
      t2: ['Basaltic Clay'],
      t3: ['Basaltic Clay'],
    },
  },
  {
    id: 78,
    breakpoints: {
      favor: 220,
      retrieval: { norm: 270, optim: 315 },
      surveillance: { high: 230, mid: 215 },
    },
    mapId: 4,
    name: 'Sirensong Sea 3',
    requiredRank: 96,
    unlocks: { sectors: [79, 83] },
    loot: {
      t1: ['Coconut', 'Palm Syrup', 'Sideritis Leaves'],
      t2: ['By Design Orchestrion Roll', 'Sharksucker-class Insubmersible'],
      t3: ['Weatherproof Cloth'],
    },
  },
  {
    id: 79,
    breakpoints: {
      favor: 220,
      retrieval: { norm: 270, optim: 315 },
      surveillance: { high: 230, mid: 215 },
    },
    mapId: 4,
    name: 'The Anthemoessa Undertow',
    requiredRank: 96,
    unlocks: { sectors: [84] },
    loot: {
      t1: ['Bismuth Ore', 'Manganese Ore', 'Phrygian Gold Ore'],
      t2: ['Aurelia Polyp', 'Blue Blossom Parasol'],
      t3: ['Wall-Climbing Ivy'],
    },
  },
  {
    id: 80,
    breakpoints: {
      favor: 220,
      retrieval: { norm: 270, optim: 315 },
      surveillance: { high: 230, mid: 215 },
    },
    mapId: 4,
    name: 'Sirensong Sea 4',
    requiredRank: 97,
    unlocks: { sectors: [81, 82] },
    loot: {
      t1: ['Raw Ametrine', 'Raw Blue Zircon', 'Raw Star Quartz'],
      t2: ['Deep-sea Marble', 'Golden Crystal Boule'],
      t3: ['Weathered Pipe'],
    },
  },
  {
    id: 81,
    breakpoints: {
      favor: 220,
      retrieval: { norm: 270, optim: 315 },
      surveillance: { high: 230, mid: 215 },
    },
    mapId: 4,
    name: 'Seafoam Tide',
    requiredRank: 98,
    unlocks: { sectors: [85] },
    loot: {
      t1: ['Alien Onion', 'Giant Popoto', 'Sykon'],
      t2: ['Damaged Icebox', 'Syldrion-class Insubmersible'],
      t3: ['Flagstone Steps'],
    },
  },
  {
    id: 82,
    breakpoints: {
      favor: 220,
      retrieval: { norm: 270, optim: 315 },
      surveillance: { high: 230, mid: 215 },
    },
    mapId: 4,
    name: 'The Beak',
    requiredRank: 99,
    unlocks: { sectors: [86] },
    loot: {
      t1: ['Horse Chestnut Log', 'Integral Log', 'Ironwood Log'],
      t2: ['Basaltic Clay', 'Driftseeds'],
      t3: ['Flagstone Loft'],
    },
  },
  {
    id: 83,
    breakpoints: {
      favor: 220,
      retrieval: { norm: 270, optim: 315 },
      surveillance: { high: 230, mid: 215 },
    },
    mapId: 4,
    name: "Seafarer's End",
    requiredRank: 100,
    unlocks: {},
    loot: {
      t1: ['Annite', 'Chloroschist', 'Pewter Ore'],
      t2: ['The Faces We Wear - Classic Spectacles', 'Undersea Spoils'],
      t3: ['Damaged Highland Turret'],
    },
  },
  {
    id: 84,
    breakpoints: {
      favor: 225,
      retrieval: { norm: 275, optim: 320 },
      surveillance: { high: 235, mid: 220 },
    },
    mapId: 4,
    name: "Drifter's Decay",
    requiredRank: 101,
    unlocks: { sectors: [87] },
    loot: {
      t1: ['Horse Chestnut Log', 'Integral Log', 'Ironwood Log'],
      t2: ['Blue Blossom Parasol', 'The Faces We Wear - Classic Spectacles'],
      t3: ['Charcoal Iron', 'White Granite'],
    },
  },
  {
    id: 85,
    breakpoints: {
      favor: 225,
      retrieval: { norm: 275, optim: 320 },
      surveillance: { high: 235, mid: 220 },
    },
    mapId: 4,
    name: "Lugat's Landing",
    requiredRank: 101,
    unlocks: { sectors: [88, 89] },
    loot: {
      t1: ['Coconut', 'Palm Syrup', 'Sideritis Leaves'],
      t2: ['Weathered Pipe', 'Weatherproof Cloth'],
      t3: ['Classical Water Jug'],
    },
  },
  {
    id: 86,
    breakpoints: {
      favor: 225,
      retrieval: { norm: 275, optim: 320 },
      surveillance: { high: 235, mid: 220 },
    },
    mapId: 4,
    name: 'The Frozen Spring',
    requiredRank: 102,
    unlocks: { sectors: [90] },
    loot: {
      t1: ['Raw Ametrine', 'Raw Blue Zircon', 'Raw Star Quartz'],
      t2: ['Flagstone Steps', 'Wall-Climbing Ivy'],
      t3: ['Timeworn Thaumaturgic Instruments'],
    },
  },
  {
    id: 87,
    breakpoints: {
      favor: 225,
      retrieval: { norm: 275, optim: 320 },
      surveillance: { high: 235, mid: 220 },
    },
    mapId: 4,
    name: 'Sirensong Sea 5',
    requiredRank: 103,
    unlocks: {},
    loot: {
      t1: ['Bismuth Ore', 'Manganese Ore', 'Phrygian Gold Ore'],
      t2: ['Damaged Highland Turret', 'Flagstone Loft'],
      t3: ['Ominous Plating'],
    },
  },
  {
    id: 88,
    breakpoints: {
      favor: 225,
      retrieval: { norm: 275, optim: 320 },
      surveillance: { high: 235, mid: 220 },
    },
    mapId: 4,
    name: 'Tidewind Isle',
    requiredRank: 104,
    unlocks: {},
    loot: {
      t1: ['AR-Caean Cotton Boll', 'Dark Rye', 'Scarlet Moko Grass'],
      t2: ['Damaged Icebox', 'Deep-sea Marble'],
      t3: ['Enigmatic Gear'],
    },
  },
  {
    id: 89,
    breakpoints: {
      favor: 225,
      retrieval: { norm: 275, optim: 320 },
      surveillance: { high: 235, mid: 220 },
    },
    mapId: 4,
    name: 'Bloodbreak',
    requiredRank: 105,
    unlocks: {},
    loot: {
      t1: ['Annite', 'Chloroschist', 'Pewter Ore'],
      t2: ['By Design Orchestrion Roll', 'Portrait of Gestahl'],
      t3: ['Suzusaurus'],
    },
  },
  {
    id: 90,
    breakpoints: {
      favor: 225,
      retrieval: { norm: 275, optim: 320 },
      surveillance: { high: 235, mid: 220 },
    },
    mapId: 4,
    name: 'The Crystal Font',
    requiredRank: 105,
    unlocks: { map: 5, sectors: [91] },
    loot: {
      t1: ['Alien Onion', 'Giant Popoto', 'Sykon'],
      t2: ['Ancient Bone', 'Basaltic Clay'],
      t3: ['Dreams Aloft Orchestrion Roll'],
    },
  },
  {
    id: 91,
    breakpoints: {
      favor: 225,
      retrieval: { norm: 275, optim: 320 },
      surveillance: { high: 235, mid: 220 },
    },
    mapId: 5,
    name: 'Weeping Trellis',
    requiredRank: 105,
    unlocks: { sectors: [92, 93] },
    loot: {
      t1: ['Annite', 'Chloroschist', 'Pewter Ore'],
      t2: ['Deep-sea Marble', 'Flagstone Steps'],
      t3: ['Classic Tableware'],
    },
  },
  {
    id: 92,
    breakpoints: {
      favor: 225,
      retrieval: { norm: 275, optim: 320 },
      surveillance: { high: 235, mid: 220 },
    },
    mapId: 5,
    name: 'The Forsaken Isle',
    requiredRank: 105,
    unlocks: {
      sectors: [94, 96],
    },
    loot: {
      t1: ['Coconut', 'Palm Syrup', 'Sideritis Leaves'],
      t2: ['Blue Blossom Parasol', 'Driftseeds'],
      t3: ['Damaged Side Table'],
    },
  },
  {
    id: 94,
    breakpoints: {
      favor: 230,
      retrieval: { norm: 280, optim: 325 },
      surveillance: { high: 240, mid: 225 },
    },
    mapId: 5,
    name: 'The Lilac Sea 1',
    requiredRank: 106,
    unlocks: { sectors: [99] },
    loot: {
      t1: ['Alien Onion', 'Giant Popoto', 'Sykon'],
      t2: ['Timeworn Thaumaturgic Instruments', 'Wall-Climbing Ivy'],
      t3: ['Raw Log Half Partition'],
    },
  },
  {
    id: 95,
    breakpoints: {
      favor: 230,
      retrieval: { norm: 280, optim: 325 },
      surveillance: { high: 240, mid: 225 },
    },
    mapId: 5,
    name: "Runner's Reach",
    requiredRank: 107,
    unlocks: {},
    loot: {
      t1: ['AR-Caean Cotton Boll', 'Dark Rye', 'Scarlet Moko Grass'],
      t2: ['Weathered Pipe', 'Weatherproof Cloth'],
      t3: ['Iroko Lumber'],
    },
  },
  {
    id: 96,
    breakpoints: {
      favor: 230,
      retrieval: { norm: 280, optim: 325 },
      surveillance: { high: 240, mid: 225 },
    },
    mapId: 5,
    name: 'Bellflower Flood',
    requiredRank: 108,
    unlocks: { sectors: [100] },
    loot: {
      t1: ['Bismuth Ore', 'Manganese Ore', 'Phrygian Gold Ore'],
      t2: ['Enigmatic Gear', 'Ominous Plating'],
      t3: ['Weathered Fitting'],
    },
  },
  {
    id: 97,
    breakpoints: {
      favor: 230,
      retrieval: { norm: 280, optim: 325 },
      surveillance: { high: 240, mid: 225 },
    },
    mapId: 5,
    name: 'The Lilac Sea 2',
    requiredRank: 110,
    unlocks: { sectors: [98, 101] },
    loot: {
      t1: ['Raw Ametrine', 'Raw Blue Zircon', 'Raw Star Quartz'],
      t2: ['Basaltic Clay', 'Suzusaurus'],
      t3: ['Goggle-eyed Dogu'],
    },
  },
  {
    id: 98,
    breakpoints: {
      favor: 235,
      retrieval: { norm: 285, optim: 330 },
      surveillance: { high: 245, mid: 230 },
    },
    mapId: 5,
    name: 'The Lilac Sea 3',
    requiredRank: 111,
    unlocks: {},
    loot: {
      t1: ['Raw Ametrine', 'Raw Blue Zircon', 'Raw Star Quartz'],
      t2: ['Basaltic Clay', 'The Faces We Wear - Classic Spectacles'],
      t3: ['Deep-sea Umbrite'],
    },
  },
  {
    id: 99,
    breakpoints: {
      favor: 235,
      retrieval: { norm: 285, optim: 330 },
      surveillance: { high: 245, mid: 230 },
    },
    mapId: 5,
    name: 'Northwest Bellflower',
    requiredRank: 112,
    unlocks: { sectors: [106] },
    loot: {
      t1: ['Bismuth Ore', 'Manganese Ore', 'Phrygian Gold Ore'],
      t2: ['Damaged Side Table', 'Flagstone Steps'],
      t3: ['Minute Mindflayer Sprinkler'],
    },
  },
  {
    id: 100,
    breakpoints: {
      favor: 235,
      retrieval: { norm: 285, optim: 330 },
      surveillance: { high: 245, mid: 230 },
    },
    mapId: 5,
    name: 'Corolla Isle',
    requiredRank: 113,
    unlocks: { sectors: [102] },
    loot: {
      t1: ['Coconut', 'Palm Syrup', 'Sideritis Leaves'],
      t2: ['Mossy Log', 'Raw Log Half Partition'],
      t3: ['Wood Slice Loft'],
    },
  },
  {
    id: 101,
    breakpoints: {
      favor: 235,
      retrieval: { norm: 285, optim: 330 },
      surveillance: { high: 245, mid: 230 },
    },
    mapId: 5,
    name: 'Southeast Bellflower',
    requiredRank: 114,
    unlocks: { sectors: [103] },
    loot: {
      t1: ['Bismuth Ore', 'Manganese Ore', 'Phrygian Gold Ore'],
      t2: ['Classic Tableware', 'Wall-Climbing Ivy'],
      t3: ["Alzadaal's Treasure Rug"],
    },
  },
  {
    id: 102,
    breakpoints: {
      favor: 235,
      retrieval: { norm: 285, optim: 330 },
      surveillance: { high: 245, mid: 230 },
    },
    mapId: 5,
    name: 'The Floral Reef',
    requiredRank: 115,
    unlocks: { sectors: [104, 107] },
    loot: {
      t1: ['Horse Chestnut Log', 'Integral Log', 'Ironwood Log'],
      t2: ['Flagstone Loft', 'Iroko Lumber'],
      t3: ['Pennons Aloft Orchestrion Roll'],
    },
  },
  {
    id: 103,
    breakpoints: {
      favor: 235,
      retrieval: { norm: 285, optim: 330 },
      surveillance: { high: 245, mid: 230 },
    },
    mapId: 5,
    name: 'Wingsreach',
    requiredRank: 115,
    unlocks: { sectors: [105] },
    loot: {
      t1: ['AR-Caean Cotton Boll', 'Dark Rye', 'Scarlet Moko Grass'],
      t2: ['Goggle-eyed Dogu', 'White Granite'],
      t3: ['From Fear to Fortitude Orchestrion Roll'],
    },
  },
  {
    id: 104,
    breakpoints: {
      favor: 240,
      retrieval: { norm: 290, optim: 335 },
      surveillance: { high: 250, mid: 235 },
    },
    mapId: 5,
    name: 'The Floating Standard',
    requiredRank: 116,
    unlocks: { sectors: [109] },
    loot: {
      t1: ['Turali Corn', 'Turali Pineapple', "Ut'ohmu Tomato"],
      t2: ['Basaltic Clay', 'Minute Mindflayer Sprinkler'],
      t3: ['Bluecap Mushroom Lamp'],
    },
  },
  {
    id: 105,
    breakpoints: {
      favor: 240,
      retrieval: { norm: 290, optim: 335 },
      surveillance: { high: 250, mid: 235 },
    },
    mapId: 5,
    name: 'The Fluttering Bay',
    requiredRank: 117,
    unlocks: { sectors: [108] },
    loot: {
      t1: ['Lar Ore', 'Mountain Chromite Ore', 'Ruthenium Ore'],
      t2: ['Suzusaurus', 'Weathered Fitting'],
      t3: ['Stuffed Punutiy'],
    },
  },
  {
    id: 106,
    breakpoints: {
      favor: 240,
      retrieval: { norm: 290, optim: 235 },
      surveillance: { high: 250, mid: 235 },
    },
    mapId: 5,
    name: 'Lilac Sea 4',
    requiredRank: 118,
    unlocks: {},
    loot: {
      t1: ['Ceiba Log', 'Dark Mahogany Log', 'Ginseng Log'],
      t2: ['Damaged Icebox', 'Flagstone Steps'],
      t3: ['Stuffed Axolotl Eft'],
    },
  },
  {
    id: 107,
    breakpoints: {
      favor: 240,
      retrieval: { norm: 290, optim: 335 },
      surveillance: { high: 250, mid: 235 },
    },
    mapId: 5,
    name: 'Proudkeel',
    requiredRank: 119,
    unlocks: { sectors: [110] },
    loot: {
      t1: ['Mesquite Bean', 'White Pepper', 'Yyasulani Garlic'],
      t2: ['Damaged Side Table', 'Flagstone Loft'],
      t3: ['High-Density Fiberboard'],
    },
  },
  {
    id: 108,
    breakpoints: {
      favor: 240,
      retrieval: { norm: 290, optim: 335 },
      surveillance: { high: 250, mid: 235 },
    },
    mapId: 5,
    name: "East Dodie's Abyss",
    requiredRank: 119,
    unlocks: {},
    loot: {
      t1: ['Raw Black Star', 'Raw Ihuykanite', 'Raw Pink Beryl'],
      t2: ["Alzadaal's Treasure Rug", 'Pennons Aloft Orchestrion Roll'],
      t3: ['Subterranean Drop Orchestrion Roll'],
    },
  },
  {
    id: 109,
    breakpoints: {
      favor: 240,
      retrieval: { norm: 290, optim: 335 },
      surveillance: { high: 250, mid: 235 },
    },
    mapId: 5,
    name: 'Lilac Sea 5',
    requiredRank: 120,
    unlocks: {},
    loot: {
      t1: ['Mountain Flax', 'Sarcenet', 'Snow Cotton'],
      t2: ['Mossy Log', 'Wood Slice Loft'],
      t3: ['Fluffy-wuffy Stuffed Drippy'],
    },
  },
  {
    id: 110,
    breakpoints: {
      favor: 240,
      retrieval: { norm: 290, optim: 335 },
      surveillance: { high: 250, mid: 235 },
    },
    mapId: 5,
    name: "West Dodie's Abyss",
    requiredRank: 120,
    unlocks: { map: 6, sectors: [111] },
    loot: {
      t1: ['Cobalt Tungsten Ore', 'Magnesia Powder', 'Titanium Gold Ore'],
      t2: ['Deep-sea Umbrite', 'From Fear to Fortitude Orchestrion Roll'],
      t3: ["Tinkerer's Treasure Trove Orchestrion Roll"],
    },
  },
  {
    id: 111,
    breakpoints: {
      favor: 240,
      retrieval: { norm: 290, optim: 335 },
      surveillance: { high: 250, mid: 235 },
    },
    mapId: 6,
    name: 'The Indigo Shallows',
    requiredRank: 120,
    unlocks: { sectors: [112, 113] },
    loot: {
      t1: ['Mountain Rock Salt', 'Royal Maple Sap', 'Turali Corn'],
      t2: [
        'Fluffy-wuffy Stuffed Drippy',
        'Mountain Salt',
        'Royal Maple Syrup',
        'The Faces We Wear - Classic Spectacles',
        'Turali Corn Oil',
      ],
      t3: ["Nature's Bounty Orchestrion Roll"],
    },
  },
  {
    id: 112,
    breakpoints: {
      favor: 240,
      retrieval: { norm: 290, optim: 335 },
      surveillance: { high: 250, mid: 235 },
    },
    mapId: 6,
    name: "Voyagers' Reprieve",
    requiredRank: 120,
    unlocks: { sectors: [114, 116] },
    loot: {
      t1: ['Cobalt Tungsten Ore', 'Mountain Chromite Ore', 'Ruthenium Ore'],
      t2: [
        'Blue Blossom Parasol',
        'Bluecap Mushroom Lamp',
        'Cobalt Tungsten Ingot',
        'Mountain Chromite Ingot',
        'Ruthenium Ingot',
      ],
      t3: ['Aromatic Wood Strips'],
    },
  },
  {
    id: 113,
    breakpoints: {
      favor: 240,
      retrieval: { norm: 290, optim: 335 },
      surveillance: { high: 250, mid: 235 },
    },
    mapId: 6,
    name: 'North Delphinium Seashelf',
    requiredRank: 120,
    unlocks: { sectors: [115, 117] },
    loot: {
      t1: ['Mountain Flax', 'Sarcenet', 'Snow Cotton'],
      t2: [
        'Mountain Linen',
        'Sarcenet Cloth',
        'Snow Cotton Cloth',
        'Stuffed Punutiy',
        'Wall-Climbing Ivy',
      ],
      t3: ['Toco Toquito'],
    },
  },
  {
    id: 114,
    breakpoints: {
      favor: 245,
      retrieval: { norm: 295, optim: 340 },
      surveillance: { high: 255, mid: 240 },
    },
    mapId: 6,
    name: 'Rainbringer Rift',
    requiredRank: 121,
    unlocks: {},
    loot: {
      t1: ['Raw Black Star', 'Raw Ihuykanite', 'Raw Pink Beryl'],
      t2: [
        'Black Star',
        'Damaged Icebox',
        'Ihuykanite',
        'Pink Beryl',
        'Subterranean Drop Orchestrion Roll',
      ],
      t3: ['Laboratory Counter'],
    },
  },
  {
    id: 115,
    breakpoints: {
      favor: 245,
      retrieval: { norm: 295, optim: 340 },
      surveillance: { high: 255, mid: 240 },
    },
    mapId: 6,
    name: 'South Indigo Deep 1',
    requiredRank: 122,
    unlocks: {},
    loot: {
      t1: ["Br'aax Hide", 'Hammerhead Crocodile Skin', 'Silver Lobo Hide'],
      t2: [
        "Br'aax Leather",
        'Hammerhead Crocodile Leather',
        'Silver Lobo Leather',
        'Tankard',
        "Tinkerer's Treasure Trove Orchestrion Roll",
      ],
      t3: ['Weathered Porthole'],
    },
  },
  {
    id: 116,
    breakpoints: {
      favor: 245,
      retrieval: { norm: 295, optim: 340 },
      surveillance: { high: 255, mid: 240 },
    },
    mapId: 6,
    name: 'The Central Blue',
    requiredRank: 123,
    unlocks: { sectors: [119] },
    loot: {
      t1: ['Acacia Log', 'Claro Walnut Log', 'Dark Mahogany Log'],
      t2: [
        'Acacia Lumber',
        'Claro Walnut Lumber',
        'Dark Mahogany Lumber',
        'Flagstone Loft',
        'Stuffed Axolotl Eft',
      ],
      t3: ['Spinettesaurus'],
    },
  },
  {
    id: 117,
    breakpoints: {
      favor: 245,
      retrieval: { norm: 295, optim: 340 },
      surveillance: { high: 255, mid: 240 },
    },
    mapId: 6,
    name: 'South Indigo Deep 2',
    requiredRank: 125,
    unlocks: { sectors: [118, 120] },
    loot: {
      t1: ["Ra'Kaznar Ore", 'Titanium Gold Ore', 'White Gold Ore'],
      t2: [
        'High-density Fiberboard',
        'Plum Paper Parasol',
        "Ra'Kaznar Ingot",
        'Titanium Gold Nugget',
        'White Gold Ingot',
      ],
      t3: ['Climbing Wall Partition'],
    },
  },
  {
    id: 118,
    breakpoints: {
      favor: 250,
      retrieval: { norm: 300, optim: 345 },
      surveillance: { high: 260, mid: 245 },
    },
    mapId: 6,
    name: 'The Talon',
    requiredRank: 126,
    unlocks: { sectors: [121] },
    loot: {
      t1: ["Br'aax Hide", 'Hammerhead Crocodile Skin', 'Silver Lobo Hide'],
      t2: [
        'Aromatic Wood Strips',
        "Br'aax Leather",
        'Hammerhead Crocodile Leather',
        'Silver Lobo Leather',
        'Undersea Spoils',
      ],
      t3: ['Hewn Stone Circle'],
    },
  },
  {
    id: 119,
    breakpoints: {
      favor: 250,
      retrieval: { norm: 300, optim: 345 },
      surveillance: { high: 260, mid: 245 },
    },
    mapId: 6,
    name: 'Southern Central Blue',
    requiredRank: 127,
    unlocks: { sectors: [122, 123] },
    loot: {
      t1: ['Mountain Rock Salt', 'Royal Maple Sap', 'Turali Corn'],
      t2: [
        'High-density Fiberboard',
        'Mountain Salt',
        'Royal Maple Syrup',
        'Spinettesaurus',
        'Turali Corn Oil',
      ],
      t3: ['Fluorescent Tube Chandelier'],
    },
  },
  {
    id: 120,
    breakpoints: {
      favor: 250,
      retrieval: { norm: 300, optim: 345 },
      surveillance: { high: 260, mid: 245 },
    },
    mapId: 6,
    name: 'South Indigo Deep 3',
    requiredRank: 128,
    unlocks: {},
    loot: {
      t1: ['Raw Black Star', 'Raw Ihuykanite', 'Raw Pink Beryl'],
      t2: ['Black Star', 'Ihuykanite', 'Pink Beryl', 'Silver Dasher'],
      t3: ['Round Stepping Star'],
    },
  },
  {
    id: 121,
    breakpoints: {
      favor: 250,
      retrieval: { norm: 300, optim: 345 },
      surveillance: { high: 260, mid: 245 },
    },
    mapId: 6,
    name: 'The Talonspoint Depths',
    requiredRank: 129,
    unlocks: {},
    loot: {
      t1: ['Cobalt Tungsten Ore', 'Mountain Chromite Ore', 'Ruthenium Ore'],
      t2: [
        'Cobalt Tungsten Ingot',
        'Flagstone Loft',
        'Mountain Chromite Loft',
        'Ruthenium Ingot',
        'Toco Toquito',
      ],
      t3: ['Outsized Crystal Glass'],
    },
  },
  {
    id: 122,
    breakpoints: {
      favor: 250,
      retrieval: { norm: 300, optim: 345 },
      surveillance: { high: 260, mid: 245 },
    },
    mapId: 6,
    name: "Saltfarer's Eye",
    requiredRank: 130,
    unlocks: { sectors: [125, 127] },
    loot: {
      t1: ['Mountain Flax', 'Sarcenet', 'Snow Cotton'],
      t2: [
        'Mountain Linen',
        'Sarcenet Cloth',
        'Snow Cotton Cloth',
        'Subterranean Drop Orchestrion Roll',
        'The Faces We Wear - Classic Spectacles',
      ],
      t3: ['The Faces We Wear - Tinted Goggles'],
    },
  },
  {
    id: 123,
    breakpoints: {
      favor: 250,
      retrieval: { norm: 300, optim: 345 },
      surveillance: { high: 260, mid: 245 },
    },
    mapId: 6,
    name: 'Startail Shallows',
    requiredRank: 130,
    unlocks: { sectors: [124] },
    loot: {
      t1: ['Acacia Log', 'Claro Walnut Log', 'Dark Mahogany Log'],
      t2: [
        'Acacia Lumber',
        'Claro Walnut Lumber',
        'Damaged Icebox',
        'Dark Mahogany Lumber',
        "Nature's Bounty Orchestrion Roll",
      ],
      t3: ["In Dawn's Embrace Orchestrion Roll"],
    },
  },
  {
    id: 124,
    breakpoints: {
      favor: 252,
      retrieval: { norm: 301, optim: 346 },
      surveillance: { high: 248, mid: 261 },
    },
    mapId: 6,
    name: 'Moonshadow Isle',
    requiredRank: 131,
    unlocks: { sectors: [126, 128] },
    loot: {
      t1: ['Snow Cotton', 'Sarcenet', 'Mountain Flax'],
      t2: [
        'Snow Cotton Cloth',
        'Sarcenet Cloth',
        'Mountain Linen',
        'Deep-sea Umbrite',
        'Outsized Crystal Glass',
      ],
      t3: ['Pliable Plywood'],
    },
  },
  {
    id: 125,
    breakpoints: {
      favor: 252,
      retrieval: { norm: 302, optim: 347 },
      surveillance: { high: 248, mid: 262 },
    },
    mapId: 6,
    name: 'Emerald Drop',
    requiredRank: 132,
    unlocks: {},
    loot: {
      t1: ['Royal Maple Sap', 'Mountain Rock Salt', 'Turali Corn'],
      t2: [
        'Royal Maple Syrup',
        // TBD: 'Mountain Salt'?
        'Turali Corn Oil',
        "Alzadaal's Treasure Rug",
        'Hewn Stone Circle',
      ],
      t3: ['Scroll Cabinet'],
    },
  },
  {
    id: 126,
    breakpoints: {
      favor: 254,
      retrieval: { norm: 303, optim: 348 },
      surveillance: { high: 248, mid: 263 },
    },
    mapId: 6,
    name: 'South Indigo Deep 4',
    requiredRank: 133,
    unlocks: {},
    loot: {
      t1: ['Mountain Chromite Ore', 'Ruthenium Ore', 'Cobalt Tungsten Ore'],
      t2: [
        'Mountain Chromite Ingot',
        'Ruthenium Ingot',
        'Cobalt Tungsten Ingot',
        'The Faces We Wear - Classic Spectacles',
        'The Faces We Wear - Tinted Goggles',
      ],
      t3: ['The Faces We Wear - Petite Pince-nez'],
    },
  },
  {
    id: 127,
    breakpoints: {
      favor: 254,
      retrieval: { norm: 305, optim: 350 },
      surveillance: { high: 250, mid: 265 },
    },
    mapId: 6,
    name: 'South Delphinium Seashelf',
    requiredRank: 134,
    unlocks: { sectors: [129] },
    loot: {
      t1: ['Silver Lobo Hide', 'Hammerhead Crocodile Skin', "Br'aax Hide"],
      t2: [
        'Silver Lobo Leather',
        'Hammerhead Crocodile Leather',
        "Br'aax Leather",
        'Benben Stone',
        'Spinettesaurus',
      ],
      t3: ['The Faces We Wear - Mythril-edged Eyepatch (Right)'],
    },
  },
  {
    id: 128,
    breakpoints: {
      favor: 254,
      retrieval: { norm: 305, optim: 350 },
      surveillance: { high: 250, mid: 265 },
    },
    mapId: 6,
    name: 'Startail Shelf',
    requiredRank: 134,
    unlocks: { sectors: [130] },
    loot: {
      t1: ['Raw Ihuykanite', 'Raw Pink Beryl', 'Raw Black Star'],
      t2: [
        'Ihuykanite',
        'Pink Beryl',
        'Black Star',
        'Flagstone Steps',
        'Flagstone Loft',
      ],
      t3: ['Overhead Studio Light'],
    },
  },
  {
    id: 129,
    breakpoints: {
      favor: 255,
      retrieval: { norm: 305, optim: 350 },
      surveillance: { high: 250, mid: 265 },
    },
    mapId: 6,
    name: 'Cradle of the Winds',
    requiredRank: 135,
    unlocks: {},
    loot: {
      t1: ['White Gold Ore', 'Titanium Gold Ore', "Ra'Kaznar Ore"],
      t2: [
        'White Gold Ingot',
        'Titanium Gold Nugget',
        "Ra'Kaznar Ingot",
        'Wall-Climbing Ivy',
        'Wood Slice Loft',
      ],
      t3: ['The Faces We Wear - Mythril-edged Eyepatch (Left)'],
    },
  },
  {
    id: 130,
    breakpoints: {
      favor: 254,
      retrieval: { norm: 305, optim: 350 },
      surveillance: { high: 250, mid: 265 },
    },
    mapId: 6,
    name: 'Startrail Trench',
    requiredRank: 135,
    unlocks: {},
    loot: {
      t1: ['Acacia Log', 'Dark Mahogany Log', 'Claro Walnut Log'],
      t2: [
        'Acacia Lumber',
        'Dark Mahogany Lumber',
        'Claro Walnut Lumber',
        "Tinkerer's Treasure Trove Orchestrion Roll",
        "In Dawn's Embrace Orchestrion Roll",
      ],
      t3: ['Coffee Break Orchestrion Roll'],
    },
  },
];
