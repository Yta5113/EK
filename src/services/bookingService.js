import { apiClient } from "./apiClient";

export const createBooking = async ({
  searchDetails,
  selectedFlight,
  checkoutDetails,
}) => {
  return apiClient("/bookings", {
    method: "POST",
    body: JSON.stringify({ searchDetails, selectedFlight, checkoutDetails }),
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

// Legacy single-booking endpoints, kept for backward compatibility.
// Not used by the current multi-booking UI — prefer getBookings/cancelBooking.
export const getCurrentBooking = async () => {
  return apiClient("/bookings/current");
};

export const cancelCurrentBooking = async () => {
  return apiClient("/bookings/current", {
    method: "DELETE",
  });
};
