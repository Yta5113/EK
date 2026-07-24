import re
from datetime import datetime, timezone
from typing import Any, Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from backend.mock_data import mock_flights
from backend.services.booking_service import normalize_flight_legs
from backend.services.flight_service import (
    get_availability_calendar,
    get_flights_for_date,
    search_airports,
)
from backend.services.staff_travel_service import (
    build_staff_travel_reply,
    search_staff_travel_chunks,
)

ALLOWED_ORIGINS = ["http://localhost:5173"]
DEFAULT_REPLY = "I could not find this information in the available TREKS data."
FLIGHT_NUMBER_PATTERN = re.compile(r"\bEK\d+\b", re.IGNORECASE)

FLIGHTS_BY_NUMBER = {
    flight["flight_number"].upper(): flight
    for flight in mock_flights
}

FLIGHT_REPLY_RULES = [
    {
        "keywords": ["gate"],
        "reply": lambda flight: f"Flight {flight['flight_number']} is assigned to Gate {flight['gate']}.",
    },
    {
        "keywords": ["status"],
        "reply": lambda flight: f"Flight {flight['flight_number']} is currently {flight['status']}.",
    },
    {
        "keywords": ["aircraft", "plane"],
        "reply": lambda flight: f"Flight {flight['flight_number']} is operated by an {flight['aircraft']}.",
    },
    {
        "keywords": ["crew"],
        "reply": lambda flight: f"The crew status for Flight {flight['flight_number']} is {flight['crew']}.",
    },
    {
        "keywords": ["departure", "depart"],
        "reply": lambda flight: f"Flight {flight['flight_number']} departs at {flight['departure_time']}.",
    },
    {
        "keywords": ["arrival", "arrive"],
        "reply": lambda flight: f"Flight {flight['flight_number']} arrives at {flight['arrival_time']}.",
    },
    {
        "keywords": ["origin"],
        "reply": lambda flight: f"Flight {flight['flight_number']} departs from {flight['origin']}.",
    },
    {
        "keywords": ["destination"],
        "reply": lambda flight: f"Flight {flight['flight_number']} is going to {flight['destination']}.",
    },
]

FLIGHT_FOLLOW_UP_KEYWORDS = {
    keyword
    for rule in FLIGHT_REPLY_RULES
    for keyword in rule["keywords"]
}

app = FastAPI(title="TrekBot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["Content-Type"],
)


class ChatMessage(BaseModel):
    id: int | str
    sender: str
    text: str


class ChatRequest(BaseModel):
    message: str
    history: list[ChatMessage] = Field(default_factory=list)


class ChatResponse(BaseModel):
    reply: str


class FlightOption(BaseModel):
    flightNumber: str
    departure: str
    destination: str
    departingDate: str
    departTime: str
    arriveTime: str
    duration: str
    aircraft: str
    terminal: str
    availableSeats: int
    availabilityStatus: str
    probabilityLabel: str
    actionLabel: str


class AvailabilityDay(BaseModel):
    date: str
    departure: str
    destination: str
    status: str
    availableSeats: int
    probabilityLabel: str
    flightNumbers: list[str]


class AirportOption(BaseModel):
    code: str
    name: str
    city: str
    country: str
    icao: str
    latitude: float | None = None
    longitude: float | None = None
    timezone: str


class BookingRequest(BaseModel):
    searchDetails: dict[str, Any]
    checkoutDetails: dict[str, Any]
    flightLegs: list[dict[str, Any]] | None = None
    # Legacy field, kept for backward compatibility with older clients.
    selectedFlight: dict[str, Any] | None = None


class BookingResponse(BaseModel):
    id: str
    searchDetails: dict[str, Any]
    flightLegs: list[dict[str, Any]]
    checkoutDetails: dict[str, Any]
    confirmedAt: str


class CancelBookingResponse(BaseModel):
    success: bool
    booking: Optional[BookingResponse] = None


class CancelBookingByIdResponse(BaseModel):
    success: bool
    bookingId: str


BOOKINGS: list[dict[str, Any]] = []
_booking_counter = 0


@app.get("/")
def home() -> dict[str, str]:
    return {"message": "TrekBot backend is running"}


@app.get("/flights", response_model=list[FlightOption])
def get_flights(
    departure: str | None = None,
    destination: str | None = None,
    date: str | None = None,
) -> list[dict[str, Any]]:
    if not departure or not destination or not date:
        return []

    return get_flights_for_date(departure, destination, date)


@app.get("/availability-calendar", response_model=list[AvailabilityDay])
def get_availability_calendar_endpoint(
    departure: str | None = None,
    destination: str | None = None,
    month: str | None = None,
) -> list[dict[str, Any]]:
    if not departure or not destination:
        return []

    return get_availability_calendar(departure, destination, month)


@app.get("/airports/search", response_model=list[AirportOption])
def search_airports_endpoint(
    query: str | None = None, limit: int = 8
) -> list[dict[str, Any]]:
    return search_airports(query or "", limit=limit)


@app.post("/bookings", response_model=BookingResponse)
def create_booking(request: BookingRequest) -> dict[str, Any]:
    global _booking_counter

    flight_legs = normalize_flight_legs(request.flightLegs, request.selectedFlight)

    _booking_counter += 1
    booking = {
        "id": f"BK-{_booking_counter:04d}",
        "searchDetails": request.searchDetails,
        "flightLegs": flight_legs,
        "checkoutDetails": request.checkoutDetails,
        "confirmedAt": datetime.now(timezone.utc).isoformat(),
    }
    BOOKINGS.append(booking)

    return booking


@app.get("/bookings", response_model=list[BookingResponse])
def get_bookings() -> list[dict[str, Any]]:
    return BOOKINGS


# Legacy single-booking endpoint, kept for backward compatibility.
# New frontend code uses GET /bookings instead.
@app.get("/bookings/current", response_model=Optional[BookingResponse])
def get_current_booking() -> dict[str, Any] | None:
    return BOOKINGS[-1] if BOOKINGS else None


# Legacy single-booking endpoint, kept for backward compatibility.
# New frontend code uses DELETE /bookings/{booking_id} instead.
# Must be declared before the /bookings/{booking_id} route below, or
# FastAPI would match "current" as a booking_id path parameter.
@app.delete("/bookings/current", response_model=CancelBookingResponse)
def cancel_current_booking() -> dict[str, Any]:
    if BOOKINGS:
        BOOKINGS.pop()

    return {"success": True, "booking": None}


@app.delete("/bookings/{booking_id}", response_model=CancelBookingByIdResponse)
def cancel_booking(booking_id: str) -> dict[str, Any]:
    global BOOKINGS

    BOOKINGS = [booking for booking in BOOKINGS if booking["id"] != booking_id]

    return {"success": True, "bookingId": booking_id}


def normalize_text(text: str) -> str:
    return text.strip().lower()


def contains_any(text: str, keywords: list[str] | set[str]) -> bool:
    return any(keyword in text for keyword in keywords)


def extract_flight_number(message: str) -> str | None:
    match = FLIGHT_NUMBER_PATTERN.search(message)
    return match.group().upper() if match else None


def find_flight_by_number(flight_number: str | None) -> dict[str, Any] | None:
    if not flight_number:
        return None

    return FLIGHTS_BY_NUMBER.get(flight_number.upper())


def find_flight_in_message(message: str) -> dict[str, Any] | None:
    flight_number = extract_flight_number(message)
    return find_flight_by_number(flight_number)


def find_flight_in_history(history: list[ChatMessage]) -> dict[str, Any] | None:
    for message in reversed(history):
        flight = find_flight_in_message(message.text)

        if flight:
            return flight

    return None


def build_flight_reply(flight: dict[str, Any]) -> str:
    return (
        f"Flight {flight['flight_number']} from {flight['origin']} to "
        f"{flight['destination']} is currently {flight['status']}. "
        f"Gate: {flight['gate']}. Aircraft: {flight['aircraft']}. "
    
    )


def build_specific_flight_reply(flight: dict[str, Any], message: str) -> str:
    message_lower = normalize_text(message)

    for rule in FLIGHT_REPLY_RULES:
        if contains_any(message_lower, rule["keywords"]):
            return rule["reply"](flight)

    return build_flight_reply(flight)


def is_flight_follow_up(message: str) -> bool:
    message_lower = normalize_text(message)
    return contains_any(message_lower, FLIGHT_FOLLOW_UP_KEYWORDS)


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest) -> ChatResponse:
    user_message = request.message.strip()

    if not user_message:
        return ChatResponse(reply=DEFAULT_REPLY)

    mentioned_flight_number = extract_flight_number(user_message)
    flight = find_flight_by_number(mentioned_flight_number)

    if mentioned_flight_number and not flight:
        return ChatResponse(
            reply=f"I could not find flight {mentioned_flight_number} in the available TREKS data."
        )

    if flight:
        return ChatResponse(reply=build_specific_flight_reply(flight, user_message))

    staff_travel_matches = search_staff_travel_chunks(user_message)

    if staff_travel_matches:
        return ChatResponse(reply=build_staff_travel_reply(staff_travel_matches) or DEFAULT_REPLY)

    if is_flight_follow_up(user_message):
        previous_flight = find_flight_in_history(request.history)

        if previous_flight:
            return ChatResponse(reply=build_specific_flight_reply(previous_flight, user_message))

    return ChatResponse(reply=DEFAULT_REPLY)
