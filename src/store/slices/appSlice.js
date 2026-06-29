import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeView: "plan",
  theme: "dark",
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setActiveView: (state, action) => {
      state.activeView = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },
  },
});

export const { setActiveView, toggleTheme } = appSlice.actions;
export default appSlice.reducer;