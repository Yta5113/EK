import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchDetails: null,
  selectedFlight: null,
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
    setSelectedFlight: (state, action) => {
      state.selectedFlight = action.payload;
    },
    clearTripSearch: (state) => {
      state.searchDetails = null;
      state.selectedFlight = null;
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
  setSelectedFlight,
  clearTripSearch,
  setFlightOptions,
  setTripLoading,
  setTripError,
} = tripSlice.actions;

export const selectSearchDetails = (state) => state.trip.searchDetails;
export const selectSelectedFlight = (state) => state.trip.selectedFlight;
export const selectFlightOptions = (state) => state.trip.flightOptions;
export const selectTripLoading = (state) => state.trip.isLoading;
export const selectTripError = (state) => state.trip.error;

export default tripSlice.reducer;