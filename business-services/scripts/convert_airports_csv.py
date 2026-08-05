"""Convert the OpenFlights-style source CSV into business-services/data/flight-network/airports.json.

The source file has two columns literally both named "Timezone" (a numeric
UTC offset, then an IANA timezone name), so csv.DictReader can't be used
directly -- a duplicate header key would silently overwrite the first
column's values. Row positions are used instead.
"""

import csv
import json
from pathlib import Path

FLIGHT_NETWORK_DIR = Path(__file__).resolve().parent.parent / "data" / "flight-network"
SOURCE_CSV = FLIGHT_NETWORK_DIR / "source-csv" / "airports.csv"
OUTPUT_JSON = FLIGHT_NETWORK_DIR / "airports.json"

NAME = 0
CITY = 1
COUNTRY = 2
IATA = 3
ICAO = 4
LATITUDE = 5
LONGITUDE = 6
TIMEZONE_NAME = 10

INVALID_VALUES = {"", "-", "\\N", "N/A"}


def clean(value: str) -> str:
    value = value.strip()
    return "" if value in INVALID_VALUES else value


def is_valid_iata(code: str) -> bool:
    return len(code) == 3 and code.isalpha()


def parse_float(value: str) -> float | None:
    try:
        return float(value)
    except ValueError:
        return None


def convert() -> list[dict]:
    airports_by_code: dict[str, dict] = {}

    with SOURCE_CSV.open("r", encoding="utf-8", newline="") as csv_file:
        reader = csv.reader(csv_file)
        next(reader)  # header row

        for row in reader:
            if len(row) <= TIMEZONE_NAME:
                continue

            iata = row[IATA].strip().upper()

            if not is_valid_iata(iata) or iata in airports_by_code:
                continue

            airports_by_code[iata] = {
                "code": iata,
                "name": clean(row[NAME]),
                "city": clean(row[CITY]),
                "country": clean(row[COUNTRY]),
                "icao": clean(row[ICAO]),
                "latitude": parse_float(row[LATITUDE]),
                "longitude": parse_float(row[LONGITUDE]),
                "timezone": clean(row[TIMEZONE_NAME]),
            }

    return sorted(airports_by_code.values(), key=lambda airport: airport["code"])


def main() -> None:
    airports = convert()

    with OUTPUT_JSON.open("w", encoding="utf-8") as json_file:
        json.dump(airports, json_file, indent=2, ensure_ascii=False)
        json_file.write("\n")

    print(f"Wrote {len(airports)} airports to {OUTPUT_JSON}")


if __name__ == "__main__":
    main()
