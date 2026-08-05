import { apiClient } from "./apiClient";

export const createBooking = async ({
  searchDetails,
  flightLegs,
  checkoutDetails,
}) => {
  return apiClient("/bookings", {
    method: "POST",
    body: JSON.stringify({ searchDetails, flightLegs, checkoutDetails }),
  });
};

export const getBookings = async () => {
  return apiClient("/bookings");
};

export const cancelBooking = async (bookingId) => {
  return apiClient(`/bookings/${encodeURIComponent(bookingId)}`, {
    method: "DELETE",
  });
};
