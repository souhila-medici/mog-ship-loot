import { FleetDisplay } from './FleetDisplay';
import { allMaps } from './model/sectors';
import { TabPanel, TabView } from 'primereact/tabview';
import { useAppDispatch, useAppSelector } from '@/model/hooks.ts';
import { setActiveTab } from '@/model/ui.ts';
import { MapLootDataTable } from '@/MapLootDataTable.tsx';
import { QueryPanel } from '@/QueryPanel.tsx';
import { ConfirmDialog } from 'primereact/confirmdialog';
import { WelcomePanel } from '@/WelcomePanel.tsx';

export const App = () => {
  const activeIndex = useAppSelector((r) => r.ui.activeTab);
  const dispatch = useAppDispatch();
  const onTabChange = (index: number) => dispatch(setActiveTab(index));

  return (
    <>
      <ConfirmDialog />
      <TabView
        activeIndex={activeIndex}
        onTabChange={(e) => onTabChange(e.index)}
      >
        <TabPanel header={'What is this?'}>
          <WelcomePanel />
        </TabPanel>
        <TabPanel header={'My Fleet'}>
          <FleetDisplay />
        </TabPanel>
        <TabPanel header={'My Loot'}>
          <QueryPanel />
        </TabPanel>
        <TabPanel header={'All Loot'}>
          {allMaps.map((m) => (
            <MapLootDataTable key={m.mapId} mapId={m.mapId} />
          ))}
        </TabPanel>
      </TabView>
    </>
  );
};
