import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookings: [],
  checkoutDetails: null,
  confirmedBooking: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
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
  },
});

export const {
  addBooking,
  removeBooking,
  setCheckoutDetails,
  setConfirmedBooking,
  clearConfirmedBooking,
} = bookingSlice.actions;

export const selectBookings = (state) => state.booking.bookings;
export const selectCheckoutDetails = (state) => state.booking.checkoutDetails;
export const selectConfirmedBooking = (state) => state.booking.confirmedBooking;

export default bookingSlice.reducer;
