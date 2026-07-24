import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchDetails: null,
  selectedFlightLegs: [],
  currentSelectionLeg: "outbound",
  flightOptions: [],
  isLoading: false,
  error: null,
};

const tripSlice = createSlice({
  name: "trip",
  initialState,
  reducers: {
    setSearchDetails: (state, action) => {
      state.searchDetails = action.payload;
    },
    addFlightLeg: (state, action) => {
      const leg = action.payload;
      const existingIndex = state.selectedFlightLegs.findIndex(
        (existingLeg) => existingLeg.legType === leg.legType
      );

      if (existingIndex >= 0) {
        state.selectedFlightLegs[existingIndex] = leg;
      } else {
        state.selectedFlightLegs.push(leg);
      }
    },
    setCurrentSelectionLeg: (state, action) => {
      state.currentSelectionLeg = action.payload;
    },
    resetFlightSelection: (state) => {
      state.selectedFlightLegs = [];
      state.currentSelectionLeg = "outbound";
    },
    clearTripSearch: (state) => {
      state.searchDetails = null;
      state.selectedFlightLegs = [];
      state.currentSelectionLeg = "outbound";
    },
    setFlightOptions: (state, action) => {
      state.flightOptions = action.payload;
    },
    setTripLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setTripError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setSearchDetails,
  addFlightLeg,
  setCurrentSelectionLeg,
  resetFlightSelection,
  clearTripSearch,
  setFlightOptions,
  setTripLoading,
  setTripError,
} = tripSlice.actions;

export const selectSearchDetails = (state) => state.trip.searchDetails;
export const selectSelectedFlightLegs = (state) => state.trip.selectedFlightLegs;
export const selectCurrentSelectionLeg = (state) => state.trip.currentSelectionLeg;
export const selectFlightOptions = (state) => state.trip.flightOptions;
export const selectTripLoading = (state) => state.trip.isLoading;
export const selectTripError = (state) => state.trip.error;

export default tripSlice.reducer;