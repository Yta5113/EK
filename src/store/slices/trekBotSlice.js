import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOpen: false,
};

const trekBotSlice = createSlice({
  name: "trekBot",
  initialState,
  reducers: {
    openTrekBot: (state) => {
      state.isOpen = true;
    },
    closeTrekBot: (state) => {
      state.isOpen = false;
    },
    toggleTrekBot: (state) => {
      state.isOpen = !state.isOpen;
    },
  },
});

export const { openTrekBot, closeTrekBot, toggleTrekBot } =
  trekBotSlice.actions;

export default trekBotSlice.reducer;