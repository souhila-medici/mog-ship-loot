import {
  allParts,
  nextPartName,
  type PartName,
  partNameStr,
  type PartType,
  partTypeStr,
} from './model/parts';
import { imageForPart } from '@/assets/partsImages.tsx';
import { SplitButton } from 'primereact/splitbutton';

type PartNameSelectorProps = {
  partType: PartType;
  partName: PartName;
  setPart: (partType: PartType, partName: PartName) => void;
};

export const PartNameSelector = ({
  partType,
  partName,
  setPart,
}: PartNameSelectorProps) => {
  const items = allParts
    .filter((p) => p.part === partType)
    .map((part) => ({
      label: partNameStr(part.name),
      command: () => setPart(part.part, part.name),
    }));

  return (
    <div className={'flex flex-col'}>
      <SplitButton
        severity={'secondary'}
        text={true}
        label={partTypeStr(partType)}
        onClick={() => setPart(partType, nextPartName(partName) || 'S')}
        model={items}
      />
      <img
        src={imageForPart(partType, partName)}
        className={'w-24'}
        alt={partNameStr(partName)}
      />
      <span>{partNameStr(partName)}</span>
    </div>
  );
};
