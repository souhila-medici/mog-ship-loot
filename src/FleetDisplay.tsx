import { useAppDispatch } from './model/hooks';
import { useSelectFleet } from './model/store';
import { Button } from 'primereact/button';
import {
  addNewSubmarine,
  analyzeImport,
  importFleet,
  // makeExportString,
} from '@/model/fleet.ts';
import { SubmarineCard } from '@/SubmarineCard.tsx';
import { ButtonGroup } from 'primereact/buttongroup';
import { useState } from 'react';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dialog } from 'primereact/dialog';

// const useCopyToClipboard = (): [
//   string | null,
//   (textToCopy: string) => Promise<void>,
// ] => {
//   const [copiedText, setCopiedText] = useState<string | null>(null);
//
//   const copy = async (text: string) => {
//     try {
//       await navigator.clipboard.writeText(text);
//       setCopiedText(text);
//       console.log('Text copied to clipboard');
//     } catch (err) {
//       console.error('Failed to copy text: ', err);
//       setCopiedText(null);
//     }
//   };
//
//   return [copiedText, copy];
// };

export function FleetDisplay() {
  const fleet = useSelectFleet();
  const dispatch = useAppDispatch();
  const [showImport, setShowImport] = useState(false);
  const [importBlob, setImportBlob] = useState('');
  // const [_copiedText, copyText] = useCopyToClipboard();

  const addSubmarine = () => {
    dispatch(addNewSubmarine());
  };

  const performImport = () => {
    dispatch(importFleet(importBlob));
    setShowImport(!showImport);
  };

  // const performExport = () => {
  //   return copyText(makeExportString(fleet));
  // };

  return (
    <div>
      <div className={'m-2'}>
        <ButtonGroup>
          <Button
            label={'Add Submarine'}
            icon={'pi pi-car'}
            onClick={addSubmarine}
          />
          {/* This stuff doesn't work yet as I want... */}
          {/*<Button*/}
          {/*  label={'Import'}*/}
          {/*  severity={'secondary'}*/}
          {/*  icon={'pi pi-file-import'}*/}
          {/*  onClick={() => setShowImport(true)}*/}
          {/*/>*/}
          {/*<Button*/}
          {/*  label={'Export'}*/}
          {/*  severity={'secondary'}*/}
          {/*  icon={'pi pi-file-export'}*/}
          {/*  onClick={performExport}*/}
          {/*/>*/}
        </ButtonGroup>
      </div>
      <Dialog
        header="Import Fleet"
        visible={showImport}
        onHide={() => setShowImport(false)}
        style={{ width: '50vw' }}
      >
        <div>Paste fleet data here:</div>
        <InputTextarea
          className={'w-full'}
          value={importBlob}
          onChange={(e) => setImportBlob(e.target.value)}
        />
        <div>Will import: {analyzeImport(importBlob)}</div>
        <Button
          label={'Import'}
          severity={'success'}
          icon={'pi pi-file-import'}
          onClick={performImport}
        />
      </Dialog>
      <div className={'flex flex-wrap gap-2'}>
        {fleet.submarines.map((sub) => (
          <SubmarineCard key={sub.subId} submarine={sub} />
        ))}
      </div>
    </div>
  );
}
