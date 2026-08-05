import { apiClient } from "./apiClient";

export const searchFlights = async ({
  departure,
  destination,
  departingDate,
} = {}) => {
  const params = new URLSearchParams();

  if (departure) params.set("departure", departure);
  if (destination) params.set("destination", destination);
  if (departingDate) params.set("date", departingDate);

  const query = params.toString();

  return apiClient(`/flights${query ? `?${query}` : ""}`);
};

export const getAvailabilityCalendar = async ({
  departure,
  destination,
  month,
} = {}) => {
  const params = new URLSearchParams();

  if (departure) params.set("departure", departure);
  if (destination) params.set("destination", destination);
  if (month) params.set("month", month);

  const query = params.toString();

  return apiClient(`/availability-calendar${query ? `?${query}` : ""}`);
};
