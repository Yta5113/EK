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

export const getCurrentBooking = async () => {
  return apiClient("/bookings/current");
};

export const cancelCurrentBooking = async () => {
  return apiClient("/bookings/current", {
    method: "DELETE",
  });
};
