from typing import Any

LEG_FIELDS = [
    "flightNumber",
    "departure",
    "destination",
    "departingDate",
    "departTime",
    "arriveTime",
    "duration",
    "aircraft",
    "terminal",
    "availableSeats",
    "availabilityStatus",
    "probabilityLabel",
]


def _leg_from_selected_flight(selected_flight: dict[str, Any]) -> dict[str, Any]:
    leg: dict[str, Any] = {"legType": "outbound"}
    leg.update({field: selected_flight.get(field) for field in LEG_FIELDS})
    return leg


def normalize_flight_legs(
    flight_legs: list[dict[str, Any]] | None,
    selected_flight: dict[str, Any] | None,
) -> list[dict[str, Any]]:
    if flight_legs:
        return flight_legs

    if selected_flight:
        return [_leg_from_selected_flight(selected_flight)]

    return []
