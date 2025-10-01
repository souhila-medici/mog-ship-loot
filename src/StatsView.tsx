import type { SubStats } from '@/model/submarine.ts';

export type StatsViewProps = {
  stats: SubStats;
};

export const StatsView = (props: StatsViewProps) => {
  const { stats } = props;
  return (
    <div className={'grid grid-cols-2 place-content-center gap-2'}>
      <div>Surveillance</div>
      <div className={'text-right'}>{stats.surveillance}</div>
      <div>Retrieval</div>
      <div className={'text-right'}>{stats.retrieval}</div>
      <div>Speed</div>
      <div className={'text-right'}>{stats.speed}</div>
      <div>Range</div>
      <div className={'text-right'}>{stats.range}</div>
      <div>Favor</div>
      <div className={'text-right'}>{stats.favor}</div>
    </div>
  );
};
