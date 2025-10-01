import { configureStore } from '@reduxjs/toolkit';
import fleetReducer, { FleetStorageKey } from './fleet';
import uiReducer from './ui';
import { useDispatch, useSelector } from 'react-redux';

export const store = configureStore({
  reducer: {
    fleet: fleetReducer,
    ui: uiReducer,
  },
});

export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

export const useSelectFleet = () => useAppSelector((state: RootState) => state.fleet);

export const saveFleet = (state: RootState) => {
  try {
    const storedFleet = JSON.stringify(state.fleet);
    localStorage.setItem(FleetStorageKey, storedFleet);
  } catch (err) {
    console.log(err);
  }
};
