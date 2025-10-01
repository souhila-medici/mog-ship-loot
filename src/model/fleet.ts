import {
  isValidSubmarineObject,
  makeSubmarine,
  type SubId,
  type Submarine,
} from './submarine';
import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import { MaxRank } from '@/model/ranks.ts';

export type Fleet = {
  submarines: Submarine[];
};

export const FleetStorageKey = 'fleet';

const loadFleet = (): Fleet | undefined => {
  try {
    const storedFleet = localStorage.getItem(FleetStorageKey);
    if (storedFleet === null) {
      return undefined;
    }
    return JSON.parse(storedFleet);
  } catch (err) {
    return undefined;
  }
};

const isValidFleet = (obj: any) => {
  if (
    obj &&
    typeof obj === 'object' &&
    obj.hasOwnProperty('submarines') &&
    Array.isArray(obj.submarines)
  ) {
    return {
      submarines: obj.submarines.filter(isValidSubmarineObject),
    } as Fleet;
  }
  return undefined;
};

const initialFleet: Fleet = {
  submarines: [],
  ...loadFleet(),
};

const fleetSlice = createSlice({
  name: 'fleet',
  initialState: initialFleet,
  reducers: {
    addNewSubmarine: (state) => {
      const newSubmarine = makeSubmarine(nanoid(), 'unnamed', 'SSSS', 1);
      state.submarines = [...state.submarines, newSubmarine];
    },
    submarineUpdated(state, action: PayloadAction<Submarine>) {
      const subIndex = state.submarines.findIndex(
        (sub) => sub.subId === action.payload.subId,
      );
      if (subIndex !== -1) {
        state.submarines[subIndex] = action.payload;
      }
    },
    submarineDeleted(state, action: PayloadAction<SubId>) {
      state.submarines = state.submarines.filter(
        (sub) => sub.subId !== action.payload,
      );
    },
    submarineIncreaseRank(state, action: PayloadAction<SubId>) {
      const sub = state.submarines.find((sub) => sub.subId === action.payload);
      if (sub !== undefined && sub.rank < MaxRank) {
        sub.rank++;
      }
    },
    importFleet(state, action: PayloadAction<string>) {
      const newFleet = isValidFleet(JSON.parse(action.payload));
      if (newFleet) {
        state.submarines.push(...newFleet.submarines);
      }
    },
  },
});

export const makeExportString = (fleet: Fleet) => {
  return JSON.stringify(fleet);
};

export const analyzeImport = (blob: string) => {
  if (blob === '') {
    return 'Nothing to import';
  }
  try {
    const asJson = JSON.parse(blob);
    if (asJson) {
      const f = isValidFleet(asJson);
      if (f) {
        return (
          'Importing: ' +
          f.submarines.map((sub) => (sub ? sub.name : 'invalid')).join(', ')
        );
      }
    }
  } catch (e) {
    console.error(e);
  }
  return 'Invalid data';
};

export const {
  addNewSubmarine,
  submarineUpdated,
  submarineDeleted,
  submarineIncreaseRank,
  importFleet,
} = fleetSlice.actions;

export default fleetSlice.reducer;
