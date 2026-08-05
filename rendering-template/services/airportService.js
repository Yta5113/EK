import { apiClient } from "./apiClient";

export const searchAirports = async (query, limit = 8) => {
  const trimmedQuery = (query || "").trim();
  const params = new URLSearchParams({ limit: String(limit) });

  if (trimmedQuery) {
    params.set("query", trimmedQuery);
  }

  return apiClient(`/airports/search?${params.toString()}`);
};
