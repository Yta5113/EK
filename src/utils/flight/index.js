const CABIN_CODE_BY_CLASS = {
  Economy: "Y",
  Business: "J",
  First: "F",
};

export const getCabinCode = (cabinClass) =>
  CABIN_CODE_BY_CLASS[cabinClass] || cabinClass;

export const isFlightAvailable = (flight) => flight.availableSeats > 0;

export const formatSeatSummary = (flight) =>
  isFlightAvailable(flight)
    ? `${flight.availableSeats} seats available`
    : "No seats available";
