import {
  type MapId,
  mapNameWithId,
  type Sector,
  sectorsInMap,
} from '@/model/sectors.ts';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import type { ItemId } from '@/model/items.ts';
import { SectionTitle } from '@/SectionTitle.tsx';

export type MapLootDataTableProps = {
  mapId: MapId;
};

export const MapLootDataTable = (props: MapLootDataTableProps) => {
  const { mapId } = props;
  const sectors = sectorsInMap(mapId);

  const sectorTemplate = (s: Sector) => (
    <div>
      <span className={'text-2xl'}>{s.name}</span>
    </div>
  );

  const breakpointTemplate = (s: Sector) => {
    const bp = s.breakpoints;
    return (
      <div className={'grid grid-cols-2 place-content-center gap-2'}>
        <div>Rank</div>
        <div>{s.requiredRank}</div>
        <div>Normal</div>
        <div>{bp.retrieval.norm}</div>
        <div>Optimal</div>
        <div>{bp.retrieval.optim}</div>
        <div>Favor</div>
        <div>{bp.favor}</div>
      </div>
    );
  };

  const tier1Template = (s: Sector) => lootTemplate(s.loot.t1, 0);
  const tier2Template = (s: Sector) =>
    lootTemplate(s.loot.t2, s.breakpoints.surveillance.mid);
  const tier3Template = (s: Sector) =>
    lootTemplate(s.loot.t3, s.breakpoints.surveillance.high);

  const lootTemplate = (items: ItemId[], requiredSurveillance: number) => {
    return (
      <>
        <div className="pb-3 text-gray-600">Surv: {requiredSurveillance}</div>
        {items.map((item) => (
          <div key={item}>{item.toString()}</div>
        ))}
      </>
    );
  };

  return (
    <div key={mapId}>
      <SectionTitle title={mapNameWithId(mapId)} />
      <DataTable value={sectors} showGridlines={true} stripedRows={true}>
        <Column header="Sector" body={sectorTemplate} />
        <Column header="Breakpoints" body={breakpointTemplate} />
        <Column
          header="Tier 1"
          body={tier1Template}
          style={{ verticalAlign: 'top' }}
        />
        <Column
          header="Tier 2"
          body={tier2Template}
          style={{ verticalAlign: 'top' }}
        />
        <Column
          header="Tier 3"
          body={tier3Template}
          style={{ verticalAlign: 'top' }}
        />
      </DataTable>
    </div>
  );
};
