import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchDetails: null,
  selectedFlight: null,
};

const tripSlice = createSlice({
  name: "trip",
  initialState,
  reducers: {
    setSearchDetails: (state, action) => {
      state.searchDetails = action.payload;
    },
    setSelectedFlight: (state, action) => {
      state.selectedFlight = action.payload;
    },
    clearTripSearch: (state) => {
      state.searchDetails = null;
      state.selectedFlight = null;
    },
  },
});

export const { setSearchDetails, setSelectedFlight, clearTripSearch } =
  tripSlice.actions;

export default tripSlice.reducer;