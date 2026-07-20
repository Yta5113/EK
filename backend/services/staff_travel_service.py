import json
from pathlib import Path
from typing import Any

KNOWLEDGE_BASE_PATH = (
    Path(__file__).resolve().parent.parent / "data" / "staff_travel_knowledge.json"
)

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
    },
    {
        "required_terms": ["friends"],
        "any_terms": ["limit", "how many"],
        "chunk_id": "friends_ticket_limit",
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


def _load_knowledge_base() -> list[dict[str, Any]]:
    with KNOWLEDGE_BASE_PATH.open("r", encoding="utf-8") as knowledge_file:
        knowledge_base = json.load(knowledge_file)

    return knowledge_base["chunks"]


staff_travel_chunks = _load_knowledge_base()


def normalize_text(text: str) -> str:
    return text.strip().lower()


def contains_any(text: str, keywords: list[str] | set[str]) -> bool:
    return any(keyword in text for keyword in keywords)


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
