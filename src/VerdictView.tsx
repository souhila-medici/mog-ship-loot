import type { Outcome, Verdict } from '@/model/query.ts';
import { Tooltip } from 'primereact/tooltip';
import type { BreakPoints } from '@/model/sectors.ts';
import { subStats } from '@/model/submarine.ts';

export type VerdictViewProps = {
  verdict: Verdict;
};

const noCollect = <i className={'pi pi-ban text-gray-400'} />;
const collect = <i className={'pi pi-verified text-green-600'} />;
const lowYield = <i className={'pi pi-sort-down text-cyan-600'} />;
const normalYield = <i className={'pi pi-align-justify text-yellow-600'} />;
const highYield = <i className={'pi pi-sort-up text-yellow-600'} />;
const double = <i className={'pi pi-sync text-red-600'} />;

export const VerdictLegend = () => (
  <div>
    <div>Legend</div>
    <div>{noCollect}: Cannot collect (hover for reason)</div>
    <div>{collect}: Can collect this item</div>
    <div>{lowYield}: Low yield</div>
    <div>{highYield}: High yield</div>
    <div>{double}: Double-Dip</div>
  </div>
);

const surveillanceIcon = (actual: number, required: number) => {
  return actual >= required ? collect : noCollect;
};

const retrievalIcon = (actual: number, bp: BreakPoints) => {
  if (actual < bp.retrieval.norm) {
    return lowYield;
  }
  if (actual < bp.retrieval.optim) {
    return normalYield;
  }
  return highYield;
};

const OutcomeView = (props: { outcome: Outcome }) => {
  const { outcome } = props;
  if (outcome.canCollect) {
    const y =
      outcome.yield === 'high'
        ? highYield
        : outcome.yield === 'reduced'
          ? lowYield
          : null;
    const d = outcome.doubleDown ? double : null;
    return (
      <span>
        {collect} {y} {d}
      </span>
    );
  }
  return <span>{noCollect}</span>;
};

export const VerdictView = (props: VerdictViewProps) => {
  const { verdict } = props;
  const { outcome } = verdict;
  const stats = subStats(verdict.submarine);
  const { breakpoints } = verdict.sector;
  const tooltipId = CSS.escape('verdict-' + verdict.id);

  return (
    <div id={'k' + tooltipId}>
      <Tooltip target={'#' + tooltipId} position="top" event="hover">
        <div>
          <u>{verdict.itemId}</u>
        </div>
        <div>
          <span>
            Surveillance:{stats.surveillance} Need:{outcome.requiredSurveillance}
          </span>
          {surveillanceIcon(stats.surveillance, outcome.requiredSurveillance)}
        </div>
        <div>
          <span>
            Retrieval:{stats.retrieval} BP:(0/{breakpoints.retrieval.norm}/
            {breakpoints.retrieval.optim})
          </span>
          {retrievalIcon(stats.retrieval, breakpoints)}
        </div>
      </Tooltip>
      <div>
        <span id={tooltipId}>{verdict.itemId}: </span>
        <OutcomeView outcome={verdict.outcome} />
      </div>
    </div>
  );
};
