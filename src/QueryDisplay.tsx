import { doQuery, type ItemQuery, type Verdict } from './model/query';
import type { ItemId } from './model/items';
import { useSelectFleet } from '@/model/store.ts';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { SectionTitle } from '@/SectionTitle.tsx';
import { VerdictLegend, VerdictView } from '@/VerdictView.tsx';
import { mapNameWithId } from '@/model/sectors.ts';

export type QueryDisplayOptions = {
  items: ItemId[];
};

export const QueryDisplay = ({ items }: QueryDisplayOptions) => {
  const fleet = useSelectFleet();
  const query: ItemQuery = {
    fleet: fleet,
    itemIds: items,
  };
  const verdicts = doQuery(query);

  type BySubmarineVerdict = Verdict & {
    bySub: Verdict[];
  };

  const bySubmarine = verdicts.reduce((result, verdict, _index, all) => {
    if (result.findIndex((v) => v.sector.id === verdict.sector.id) !== -1) {
      return result;
    }
    return [
      ...result,
      {
        ...verdict,
        bySub: all.filter((v) => v.sector.id === verdict.sector.id),
      },
    ];
  }, [] as BySubmarineVerdict[]);

  const mapBodyTemplate = (rowData: BySubmarineVerdict) => {
    return (
      <div className="align-items-center flex">
        <span className="font-bold">{mapNameWithId(rowData.sector.mapId)}</span>
      </div>
    );
  };

  return (
    <div>
      <VerdictLegend />

      <SectionTitle title={'By Submarine'} />
      <DataTable
        value={bySubmarine}
        showGridlines={true}
        stripedRows={true}
        groupRowsBy={'sector.mapId'}
        rowGroupMode={'rowspan'}
      >
        <Column field={'sector.mapId'} header={'Zone'} body={mapBodyTemplate} />
        <Column field={'sector.name'} header={'Sector'} />
        {fleet.submarines.map((s) => (
          <Column
            header={s.name}
            body={(v: BySubmarineVerdict) => {
              return v.bySub
                .filter((sv) => sv.submarine.subId === s.subId)
                .map((sv) => <VerdictView key={sv.id} verdict={sv} />);
            }}
          />
        ))}
      </DataTable>
    </div>
  );
};
