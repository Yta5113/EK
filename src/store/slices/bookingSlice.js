import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookings: [],
  checkoutDetails: null,
  confirmedBooking: null,
  isLoading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setBookings: (state, action) => {
      state.bookings = action.payload;
    },
    addBooking: (state, action) => {
      state.bookings.push(action.payload);
    },
    removeBooking: (state, action) => {
      state.bookings = state.bookings.filter(
        (booking) => booking.id !== action.payload
      );
    },
    setCheckoutDetails: (state, action) => {
      state.checkoutDetails = action.payload;
    },
    setConfirmedBooking: (state, action) => {
      state.confirmedBooking = action.payload;
    },
    clearConfirmedBooking: (state) => {
      state.confirmedBooking = null;
    },
    setBookingLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setBookingError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setBookings,
  addBooking,
  removeBooking,
  setCheckoutDetails,
  setConfirmedBooking,
  clearConfirmedBooking,
  setBookingLoading,
  setBookingError,
} = bookingSlice.actions;

export const selectBookings = (state) => state.booking.bookings;
export const selectCheckoutDetails = (state) => state.booking.checkoutDetails;
export const selectConfirmedBooking = (state) => state.booking.confirmedBooking;
export const selectBookingLoading = (state) => state.booking.isLoading;
export const selectBookingError = (state) => state.booking.error;

export default bookingSlice.reducer;
