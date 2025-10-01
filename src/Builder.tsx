import {
  bowWithName,
  bridgeWithName,
  hullWithName,
  type PartName,
  type PartType,
  sternWithName,
} from './model/parts';
import { MaxRank, rankCapacity, rankStats } from './model/ranks';
import { PartNameSelector } from './PartNameSelector';
import {
  decodeParts,
  isValidPartDescriptor,
  makeSubmarineParts,
  type Submarine,
  submarinesAreEqual,
  type SubStats,
  subStats,
} from './model/submarine';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { useState } from 'react';
import { Badge } from 'primereact/badge';
import { Button } from 'primereact/button';

type BuilderProps = {
  submarine: Submarine;
  saveSubmarine: (submarine: Submarine) => void;
};

export const Builder = (props: BuilderProps) => {
  const [submarine, setSubmarine] = useState(props.submarine);
  const bonus = rankStats(submarine.rank);
  const total = subStats(submarine);
  const sub = decodeParts(submarine.parts);
  const hull = hullWithName(sub.hullName);
  const stern = sternWithName(sub.sternName);
  const bow = bowWithName(sub.bowName);
  const bridge = bridgeWithName(sub.bridgeName);
  const base: SubStats = {
    surveillance:
      hull.surveillance +
      stern.surveillance +
      bow.surveillance +
      bridge.surveillance,
    retrieval:
      hull.retrieval + stern.retrieval + bow.retrieval + bridge.retrieval,
    speed: hull.speed + stern.speed + bow.speed + bridge.speed,
    range: hull.range + stern.range + bow.range + bridge.range,
    favor: hull.favor + stern.favor + bow.favor + bridge.favor,
  };
  const capacityFromRank = rankCapacity(submarine.rank);
  const capacityFromParts =
    hull.buildCost + stern.buildCost + bow.buildCost + bridge.buildCost;
  const [parts, setParts] = useState(submarine.parts);

  const updateName = (subName: string) => {
    setSubmarine({ ...submarine, name: subName });
  };

  const updateParts = (parts: string) => {
    setParts(parts);
    if (isValidPartDescriptor(parts)) {
      setSubmarine({ ...submarine, parts: parts });
    }
  };

  const updatePart = (partType: PartType, partName: PartName) => {
    switch (partType) {
      case 'hull':
        setSubmarine({
          ...submarine,
          parts: makeSubmarineParts(
            partName,
            sub.sternName,
            sub.bowName,
            sub.bridgeName,
          ),
        });
        break;
      case 'stern':
        setSubmarine({
          ...submarine,
          parts: makeSubmarineParts(
            sub.hullName,
            partName,
            sub.bowName,
            sub.bridgeName,
          ),
        });
        break;
      case 'bow':
        setSubmarine({
          ...submarine,
          parts: makeSubmarineParts(
            sub.hullName,
            sub.sternName,
            partName,
            sub.bridgeName,
          ),
        });
        break;
      case 'bridge':
        setSubmarine({
          ...submarine,
          parts: makeSubmarineParts(
            sub.hullName,
            sub.sternName,
            sub.bowName,
            partName,
          ),
        });
        break;
    }
    setParts(submarine.parts);
  };

  const updateRank = (rank: number) => {
    setSubmarine({ ...submarine, rank });
  };

  return (
    <div className={'grid grid-cols-8 place-items-center-safe'}>
      <div className={'col-span-full flex gap-4'}>
        <div className="p-inputgroup grow-4">
          <span className="p-inputgroup-addon">Name</span>
          <InputText
            placeholder="Red October"
            value={submarine.name}
            onChange={(e) => updateName(e.target.value)}
          />
        </div>
        <div className={'p-inputgroup grow-1'}>
          <span className="p-inputgroup-addon">Parts</span>
          <InputText
            placeholder="Abbreviated parts (like CYCC++)"
            value={parts}
            onChange={(e) => updateParts(e.target.value)}
            invalid={!isValidPartDescriptor(parts)}
          />
        </div>
        <div className={'p-inputgroup grow-1'}>
          <span className="p-inputgroup-addon">Rank</span>
          <InputNumber
            id={'rank'}
            value={submarine.rank}
            onValueChange={(e) => {
              if (e.value) {
                updateRank(e.value);
              }
            }}
            showButtons={true}
            buttonLayout="horizontal"
            step={1}
            min={1}
            max={MaxRank}
            decrementButtonClassName="p-button-secondary"
            incrementButtonClassName="p-button-secondary"
            incrementButtonIcon="pi pi-plus"
            decrementButtonIcon="pi pi-minus"
          />
        </div>
      </div>
      <div className={'col-span-full my-3'}>Components</div>
      <div className={'col-start-2'}>
        <PartNameSelector
          partType={'hull'}
          partName={sub.hullName}
          setPart={updatePart}
        />
      </div>
      <div>
        <PartNameSelector
          partType={'stern'}
          partName={sub.sternName}
          setPart={updatePart}
        />
      </div>
      <div>
        <PartNameSelector
          partType={'bow'}
          partName={sub.bowName}
          setPart={updatePart}
        />
      </div>
      <div>
        <PartNameSelector
          partType={'bridge'}
          partName={sub.bridgeName}
          setPart={updatePart}
        />
      </div>
      <div className={'col-span-2'}>
        {capacityFromParts > capacityFromRank ? (
          <Badge value="!" size="large" severity="danger" />
        ) : null}{' '}
        Capacity: {capacityFromParts} / {capacityFromRank}
      </div>
      <div className={'col-span-full my-3'}>Performance</div>
      <div className={'col-start-2'}>Hull</div>
      <div>Stern</div>
      <div>Bow</div>
      <div>Bridge</div>
      <div>Base</div>
      <div>Bonus</div>
      <div>Total</div>
      <div className={'col-start-1'}>Surveillance</div>
      <div>{hull.surveillance}</div>
      <div>{stern.surveillance}</div>
      <div>{bow.surveillance}</div>
      <div>{bridge.surveillance}</div>
      <div>{base.surveillance}</div>
      <div>{bonus.surveillance}</div>
      <div>{total.surveillance}</div>
      <div className={'col-start-1'}>Retrieval</div>
      <div>{hull.retrieval}</div>
      <div>{stern.retrieval}</div>
      <div>{bow.retrieval}</div>
      <div>{bridge.retrieval}</div>
      <div>{base.retrieval}</div>
      <div>{bonus.retrieval}</div>
      <div>{total.retrieval}</div>
      <div className={'col-start-1'}>Speed</div>
      <div>{hull.speed}</div>
      <div>{stern.speed}</div>
      <div>{bow.speed}</div>
      <div>{bridge.speed}</div>
      <div>{base.speed}</div>
      <div>{bonus.speed}</div>
      <div>{total.speed}</div>
      <div className={'col-start-1'}>Range</div>
      <div>{hull.range}</div>
      <div>{stern.range}</div>
      <div>{bow.range}</div>
      <div>{bridge.range}</div>
      <div>{base.range}</div>
      <div>{bonus.range}</div>
      <div>{total.range}</div>
      <div className={'col-start-1'}>Favor</div>
      <div>{hull.favor}</div>
      <div>{stern.favor}</div>
      <div>{bow.favor}</div>
      <div>{bridge.favor}</div>
      <div>{base.favor}</div>
      <div>{bonus.favor}</div>
      <div>{total.favor}</div>
      <div className={'col-span-full my-3'}>
        <Button
          disabled={submarinesAreEqual(submarine, props.submarine)}
          onClick={() => props.saveSubmarine(submarine)}
          icon={'pi pi-save'}
          label={'Apply Modifications'}
        />
      </div>
    </div>
  );
};
