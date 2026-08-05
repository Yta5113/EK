import json
from datetime import date, datetime, timedelta
from pathlib import Path
from typing import Any

DATA_DIR = Path(__file__).resolve().parent.parent / "data" / "flight-network"

STATUS_PRIORITY = ["confirmed", "waitlist", "lowProbability", "unavailable"]
UNAVAILABLE_LABEL = "Unavailable"


def _load_json(filename: str) -> list[dict[str, Any]]:
    with (DATA_DIR / filename).open("r", encoding="utf-8") as data_file:
        return json.load(data_file)


def load_airports() -> list[dict[str, Any]]:
    return _load_json("airports.json")


def load_routes() -> list[dict[str, Any]]:
    return _load_json("routes.json")


def load_schedules() -> list[dict[str, Any]]:
    return _load_json("flight_schedules.json")


def load_availability() -> list[dict[str, Any]]:
    return _load_json("flight_availability.json")


def _parse_date(date_str: str) -> date | None:
    try:
        return datetime.strptime(date_str, "%Y-%m-%d").date()
    except (TypeError, ValueError):
        return None


def _emirates_served_airport_codes() -> set[str]:
    codes: set[str] = set()

    for route in load_routes():
        codes.add(route["origin"])
        codes.add(route["destination"])

    return codes


def load_emirates_airports() -> list[dict[str, Any]]:
    served_codes = _emirates_served_airport_codes()

    return [airport for airport in load_airports() if airport["code"] in served_codes]


def search_airports(query: str, limit: int = 8) -> list[dict[str, Any]]:
    normalized_query = (query or "").strip().lower()
    emirates_airports = load_emirates_airports()

    if not normalized_query:
        return emirates_airports[:limit]

    exact_code_matches = []
    code_prefix_matches = []
    other_matches = []

    for airport in emirates_airports:
        code = airport["code"].lower()

        if code == normalized_query:
            exact_code_matches.append(airport)
        elif code.startswith(normalized_query):
            code_prefix_matches.append(airport)
        elif (
            normalized_query in airport.get("name", "").lower()
            or normalized_query in airport.get("city", "").lower()
            or normalized_query in airport.get("country", "").lower()
        ):
            other_matches.append(airport)

    ranked_matches = exact_code_matches + code_prefix_matches + other_matches

    return ranked_matches[:limit]


def find_route(origin: str, destination: str) -> dict[str, Any] | None:
    if not origin or not destination:
        return None

    origin_code = origin.upper()
    destination_code = destination.upper()

    return next(
        (
            route
            for route in load_routes()
            if route["origin"] == origin_code and route["destination"] == destination_code
        ),
        None,
    )


def get_scheduled_flights(
    origin: str, destination: str, target_date: date
) -> list[dict[str, Any]]:
    origin_code = origin.upper()
    destination_code = destination.upper()
    weekday_name = target_date.strftime("%A")

    return [
        schedule
        for schedule in load_schedules()
        if schedule["origin"] == origin_code
        and schedule["destination"] == destination_code
        and weekday_name in schedule["daysOfWeek"]
    ]


def _find_availability(
    flight_number: str, date_str: str, availability: list[dict[str, Any]]
) -> dict[str, Any] | None:
    return next(
        (
            entry
            for entry in availability
            if entry["flightNumber"] == flight_number and entry["date"] == date_str
        ),
        None,
    )


def _build_flight_card(
    schedule: dict[str, Any],
    date_str: str,
    availability_entry: dict[str, Any] | None,
) -> dict[str, Any]:
    status = availability_entry["status"] if availability_entry else "unavailable"
    available_seats = availability_entry["availableSeats"] if availability_entry else 0
    probability_label = (
        availability_entry["probabilityLabel"] if availability_entry else UNAVAILABLE_LABEL
    )

    return {
        "flightNumber": schedule["flightNumber"],
        "departure": schedule["origin"],
        "destination": schedule["destination"],
        "departingDate": date_str,
        "departTime": schedule["departTime"],
        "arriveTime": schedule["arriveTime"],
        "duration": schedule["duration"],
        "aircraft": schedule["aircraft"],
        "terminal": schedule["terminal"],
        "availableSeats": available_seats,
        "availabilityStatus": status,
        "probabilityLabel": probability_label,
        "actionLabel": "Select Flight" if available_seats > 0 else "No Seats Available",
    }


def get_flights_for_date(
    origin: str, destination: str, date_str: str
) -> list[dict[str, Any]]:
    if not find_route(origin, destination):
        return []

    target_date = _parse_date(date_str)

    if target_date is None:
        return []

    scheduled_flights = get_scheduled_flights(origin, destination, target_date)

    if not scheduled_flights:
        return []

    availability = load_availability()

    return [
        _build_flight_card(
            schedule, date_str, _find_availability(schedule["flightNumber"], date_str, availability)
        )
        for schedule in scheduled_flights
    ]


def _month_date_range(month: str | None) -> tuple[date, date]:
    today = date.today()

    if not month:
        year, month_number = today.year, today.month
    else:
        try:
            year, month_number = (int(part) for part in month.split("-"))
        except ValueError:
            year, month_number = today.year, today.month

    first_day = date(year, month_number, 1)
    next_month = date(year + 1, 1, 1) if month_number == 12 else date(year, month_number + 1, 1)

    return first_day, next_month


def _best_status(statuses: list[str]) -> str:
    return min(statuses, key=STATUS_PRIORITY.index)


def get_availability_calendar(
    origin: str, destination: str, month: str | None = None
) -> list[dict[str, Any]]:
    route = find_route(origin, destination)

    if not route:
        return []

    origin_code = origin.upper()
    destination_code = destination.upper()

    first_day, next_month_start = _month_date_range(month)
    today = date.today()
    range_start = max(first_day, today)

    if next_month_start <= range_start:
        return []

    availability = load_availability()
    calendar_days = []

    current = range_start
    while current < next_month_start:
        scheduled_flights = get_scheduled_flights(origin_code, destination_code, current)

        if scheduled_flights:
            date_str = current.isoformat()
            day_cards = [
                _build_flight_card(
                    schedule, date_str, _find_availability(schedule["flightNumber"], date_str, availability)
                )
                for schedule in scheduled_flights
            ]

            day_status = _best_status([card["availabilityStatus"] for card in day_cards])
            best_card = next(
                card for card in day_cards if card["availabilityStatus"] == day_status
            )

            calendar_days.append(
                {
                    "date": date_str,
                    "departure": origin_code,
                    "destination": destination_code,
                    "status": day_status,
                    "availableSeats": max(card["availableSeats"] for card in day_cards),
                    "probabilityLabel": best_card["probabilityLabel"],
                    "flightNumbers": [card["flightNumber"] for card in day_cards],
                }
            )

        current += timedelta(days=1)

    return calendar_days
