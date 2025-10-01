import type { Fleet } from './fleet';
import type { ItemId } from './items';
import {
  allSectors,
  requiredSurveillanceForItem,
  type Sector,
  sectorIncludesLoot,
} from './sectors';
import { type Submarine, subStats } from './submarine';

export interface ItemQuery {
  fleet: Fleet;
  itemIds: ItemId[];
}

export interface OutcomeBase {
  canCollect: boolean;
  requiredSurveillance: number;
}

export interface SuccessOutcome extends OutcomeBase {
  canCollect: true;
  yield: 'reduced' | 'normal' | 'high';
  doubleDown: boolean;
}

export interface FailureOutcome extends OutcomeBase {
  canCollect: false;
  reason: string;
}

export type Outcome = SuccessOutcome | FailureOutcome;

export type Verdict = {
  id: number;
  sector: Sector;
  submarine: Submarine;
  itemId: ItemId;
  outcome: Outcome;
};

type QueryContext = {
  sector: Sector;
  submarine: Submarine;
  itemId: ItemId;
};

const outcomeForContext = (ctx: QueryContext) => {
  const stats = subStats(ctx.submarine);
  const actualSurveillance = stats.surveillance;
  const requiredSurveillance = requiredSurveillanceForItem(
    ctx.sector,
    ctx.itemId,
  );
  if (actualSurveillance < requiredSurveillance) {
    return {
      stats,
      canCollect: false,
      requiredSurveillance,
      breakpoints: ctx.sector.breakpoints,
      reason: 'not enough surveillance',
    } as FailureOutcome;
  }
  const retrieval = stats.retrieval;
  const breaks = ctx.sector.breakpoints.retrieval;
  return {
    stats,
    canCollect: true,
    requiredSurveillance,
    breakpoints: ctx.sector.breakpoints,
    yield:
      breaks.optim <= retrieval
        ? 'high'
        : breaks.norm <= retrieval
          ? 'normal'
          : 'reduced',
    doubleDown: ctx.sector.breakpoints.favor <= stats.favor,
  } as SuccessOutcome;
};

export const doQuery = (query: ItemQuery) => {
  let idCounter = 0;
  return allSectors.reduce(
    (allVerdicts, sector) => [
      ...allVerdicts,
      ...query.fleet.submarines.reduce(
        (sectorVerdicts, submarine) => [
          ...sectorVerdicts,
          ...query.itemIds.reduce((soFar, itemId) => {
            if (sectorIncludesLoot(sector, itemId)) {
              return [
                ...soFar,
                {
                  id: idCounter++,
                  sector,
                  submarine,
                  itemId,
                  outcome: outcomeForContext({
                    itemId,
                    sector,
                    submarine,
                  }),
                },
              ];
            }
            return soFar;
          }, [] as Verdict[]),
        ],
        [] as Verdict[],
      ),
    ],
    [] as Verdict[],
  );
};
