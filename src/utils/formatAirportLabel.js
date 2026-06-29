// src/utils/formatAirportLabel.js

export const formatAirportLabel = (airport) => {
  if (!airport) {
    return "";
  }

  const code = airport.iata || "N/A";
  const location = airport.city || airport.name || "Unknown airport";
  const country = airport.country || "";

  return `${code} - ${location}${country ? `, ${country}` : ""}`;
};