import { createSlice } from "@reduxjs/toolkit";

const getInitialTheme = () => localStorage.getItem("treks-theme") || "dark";

const initialState = {
  activeView: "plan",
  theme: getInitialTheme(),
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setActiveView: (state, action) => {
      state.activeView = action.payload;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },
  },
});

export const { setActiveView, setTheme, toggleTheme } = appSlice.actions;

export const selectActiveView = (state) => state.app.activeView;
export const selectTheme = (state) => state.app.theme;

export default appSlice.reducer;