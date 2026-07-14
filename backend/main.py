import re
from datetime import datetime, timezone
from typing import Any, Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from backend.mock_data import mock_flight_options, mock_flights, staff_travel_chunks

ALLOWED_ORIGINS = ["http://localhost:5173"]
DEFAULT_REPLY = "I could not find this information in the available TREKS data."
FLIGHT_NUMBER_PATTERN = re.compile(r"\bEK\d+\b", re.IGNORECASE)

FLIGHTS_BY_NUMBER = {
    flight["flight_number"].upper(): flight
    for flight in mock_flights
}

DIRECT_STAFF_TRAVEL_RULES = [
    {
        "required_terms": ["cat c"],
        "any_terms": ["valid", "validity", "expiry", "expire"],
        "chunk_id": "cat_c_validity",
    },
    {
        "required_terms": ["cat a"],
        "any_terms": ["valid", "validity", "expiry", "expire"],
        "chunk_id": "cat_a_validity",
    },
    {
        "required_terms": ["alt"],
        "any_terms": ["valid", "validity", "expiry", "expire"],
        "chunk_id": "alt_validity",
        "chunk_id": "friends_ticket_limit"
    },
    {
        "required_terms": ["src"],
        "any_terms": ["valid", "validity", "expiry", "expire"],
        "chunk_id": "src_validity",
        
    },
    {
        "required_terms": ["friends"],
        "any_terms": ["valid", "validity", "expiry", "expire", "how many"],
        "chunk_id": "friends_ticket_validity",
    },
    {
        "required_terms": ["cat c"],
        "any_terms": ["waitlist", "code"],
        "chunk_id": "cat_c_waitlist_codes",
    },
    {
        "required_terms": ["32j21"],
        "any_terms": [],
        "chunk_id": "code_32j21",
    },
    {
        "required_terms": ["32f21"],
        "any_terms": [],
        "chunk_id": "code_32f21",
    },
    {
        "required_terms": ["32y21"],
        "any_terms": [],
        "chunk_id": "code_32y21",
    },
]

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
    departTime: str
    arriveTime: str
    duration: str
    aircraft: str
    availableSeats: int
    capacity: dict[str, int]
    seats: dict[str, Any]


class BookingRequest(BaseModel):
    searchDetails: dict[str, Any]
    selectedFlight: dict[str, Any]
    checkoutDetails: dict[str, Any]


class BookingResponse(BaseModel):
    id: str
    searchDetails: dict[str, Any]
    selectedFlight: dict[str, Any]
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
    return mock_flight_options


@app.post("/bookings", response_model=BookingResponse)
def create_booking(request: BookingRequest) -> dict[str, Any]:
    global _booking_counter

    _booking_counter += 1
    booking = {
        "id": f"BK-{_booking_counter:04d}",
        "searchDetails": request.searchDetails,
        "selectedFlight": request.selectedFlight,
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


def get_staff_travel_chunk_by_id(chunk_id: str) -> dict[str, Any] | None:
    return next(
        (chunk for chunk in staff_travel_chunks if chunk.get("id") == chunk_id),
        None,
    )


def find_direct_staff_travel_match(message: str) -> list[dict[str, Any]]:
    message_lower = normalize_text(message)

    for rule in DIRECT_STAFF_TRAVEL_RULES:
        has_required_terms = all(
            term in message_lower
            for term in rule["required_terms"]
        )
        has_optional_terms = not rule["any_terms"] or contains_any(
            message_lower,
            rule["any_terms"],
        )

        if has_required_terms and has_optional_terms:
            chunk = get_staff_travel_chunk_by_id(rule["chunk_id"])
            return [chunk] if chunk else []

    return []


def search_staff_travel_chunks(message: str) -> list[dict[str, Any]]:
    direct_matches = find_direct_staff_travel_match(message)


    if direct_matches:
        return direct_matches

    message_lower = normalize_text(message)
    scored_chunks = []

    for chunk in staff_travel_chunks:
        score = sum(
            len(keyword)
            for keyword in chunk.get("keywords", [])
            if keyword in message_lower
            
        ) 

        if score > 0:
            scored_chunks.append({"chunk": chunk, "score": score})

    scored_chunks.sort(key=lambda item: item["score"], reverse=True)
    return [item["chunk"] for item in scored_chunks]



def build_staff_travel_reply(chunks: list[dict[str, Any]]) -> str | None:
    if not chunks:
        return None

    first_chunk = chunks[0]

    return (
        
        f"{first_chunk['exact_text']}\n\n"
        "Reference:\n"
        f"{first_chunk['source_reference']}"
    )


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
