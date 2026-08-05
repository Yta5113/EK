"""Convert the OpenFlights-style source CSV into business-services/data/flight-network/routes.json,
keeping only routes operated by Emirates (airline code "EK").
"""

import csv
import json
from pathlib import Path

FLIGHT_NETWORK_DIR = Path(__file__).resolve().parent.parent / "data" / "flight-network"
SOURCE_CSV = FLIGHT_NETWORK_DIR / "source-csv" / "routes.csv"
OUTPUT_JSON = FLIGHT_NETWORK_DIR / "routes.json"

EMIRATES_AIRLINE_CODE = "EK"
INVALID_VALUES = {"", "-", "\\N", "N/A"}


def clean(value: str) -> str:
    value = (value or "").strip()
    return "" if value in INVALID_VALUES else value


def is_valid_airport_code(code: str) -> bool:
    return len(code) == 3 and code.isalpha()


def parse_stops(value: str) -> int:
    try:
        return int(value)
    except ValueError:
        return 0


def convert() -> list[dict]:
    routes_by_key: dict[tuple, dict] = {}

    with SOURCE_CSV.open("r", encoding="utf-8", newline="") as csv_file:
        reader = csv.DictReader(csv_file)

        for row in reader:
            airline = clean(row["Airline"]).upper()

            if airline != EMIRATES_AIRLINE_CODE:
                continue

            origin = clean(row["Source Airport"]).upper()
            destination = clean(row["Destination Airport"]).upper()

            if not is_valid_airport_code(origin) or not is_valid_airport_code(destination):
                continue

            key = (origin, destination, airline)

            if key in routes_by_key:
                continue

            routes_by_key[key] = {
                "origin": origin,
                "destination": destination,
                "airline": airline,
                "airlineName": "Emirates",
                "stops": parse_stops(row["Stops"]),
                "equipment": clean(row["Equipment"]),
            }

    return sorted(
        routes_by_key.values(), key=lambda route: (route["origin"], route["destination"])
    )


def main() -> None:
    routes = convert()

    with OUTPUT_JSON.open("w", encoding="utf-8") as json_file:
        json.dump(routes, json_file, indent=2, ensure_ascii=False)
        json_file.write("\n")

    print(f"Wrote {len(routes)} Emirates routes to {OUTPUT_JSON}")


if __name__ == "__main__":
    main()
