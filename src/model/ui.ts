import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type UiState = {
  activeTab: number;
};

const initialUi: UiState = {
  activeTab: 0,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState: initialUi,
  reducers: {
    setActiveTab: (state, action: PayloadAction<number>) => {
      state.activeTab = action.payload;
    },
  },
});

export const { setActiveTab } = uiSlice.actions;

export default uiSlice.reducer;
