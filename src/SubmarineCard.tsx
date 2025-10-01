import { type SubId, type Submarine, subStats } from '@/model/submarine.ts';
import {
  submarineDeleted,
  submarineIncreaseRank,
  submarineUpdated,
} from '@/model/fleet.ts';
import { useState } from 'react';
import { ButtonGroup } from 'primereact/buttongroup';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { StatsView } from '@/StatsView.tsx';
import { Dialog } from 'primereact/dialog';
import { Builder } from '@/Builder.tsx';
import { useAppDispatch } from '@/model/hooks.ts';
import { confirmDialog } from 'primereact/confirmdialog';

export type SubmarineCardProps = {
  submarine: Submarine;
};

export const SubmarineCard = (props: SubmarineCardProps) => {
  const { submarine } = props;
  const dispatch = useAppDispatch();

  const increaseRank = (subId: SubId) => {
    dispatch(submarineIncreaseRank(subId));
  };

  const setSub = (sub: Submarine) => {
    dispatch(submarineUpdated(sub));
  };

  const [editorVisible, setEditorVisible] = useState(false);

  const stats = subStats(submarine);

  const confirmDeletion = () => {
    confirmDialog({
      message: 'Do you want to delete this submarine?',
      header: 'Delete Confirmation',
      icon: 'pi pi-info-circle',
      defaultFocus: 'reject',
      acceptClassName: 'p-button-danger',
      accept: () => dispatch(submarineDeleted(submarine.subId)),
    });
  };

  const subTitle = (
    <div>
      {submarine.parts}@{submarine.rank}{' '}
      <Button
        size={'small'}
        label={'Rank Up'}
        icon={'pi pi-angle-double-up'}
        onClick={() => increaseRank(submarine.subId)}
      />
    </div>
  );

  const footer = (
    <ButtonGroup>
      <Button
        label={'Modify'}
        icon={'pi pi-wrench'}
        onClick={() => setEditorVisible(true)}
      />
      <Button
        label={'Delete'}
        icon={'pi pi-trash'}
        severity={'danger'}
        onClick={confirmDeletion}
      />
    </ButtonGroup>
  );

  return (
    <Card
      key={submarine.subId}
      title={submarine.name}
      subTitle={subTitle}
      footer={footer}
      className="w-fit border"
    >
      <div>
        <StatsView stats={stats} />
      </div>
      <Dialog
        header="Modify Submarine"
        visible={editorVisible}
        onHide={() => setEditorVisible(false)}
      >
        <Builder submarine={submarine} saveSubmarine={setSub} />
      </Dialog>
    </Card>
  );
};
