export const isFlightAvailable = (flight) => flight.availableSeats > 0;

export const formatSeatSummary = (flight) =>
  isFlightAvailable(flight)
    ? `${flight.availableSeats} seats available`
    : "No seats available";
