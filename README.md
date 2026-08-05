# TREKS POC

An Emirates TREKS staff-travel assistant POC: a React + Vite + Redux Toolkit frontend for searching/booking staff-travel flights, paired with a FastAPI backend that serves flight/airport data and powers TrekBot, a rule-based chat assistant over a staff-travel policy knowledge base.

## Getting started

### Frontend

```bash
npm install
cp .env.example .env   # optional — same default is used if .env is missing
npm run dev            # starts Vite on http://localhost:5173
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

**Note:** the backend's CORS policy only allows `http://localhost:5173`. If that port is already in use and Vite falls back to 5174, API calls will fail.

### Backend (business-services)

```bash
cd business-services
python3 -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Run `uvicorn` from **inside `business-services/`** — `main.py` uses plain local imports (`from services... import ...`). To run from the repo root instead, use `uvicorn main:app --app-dir business-services --reload --port 8000`.

## Backend data & knowledge base

TrekBot's staff travel answers are backed by two layers, kept intentionally separate:

- `business-services/data/source-documents/StaffTravelManual.pdf` — the original source document. It is **not** read at runtime and is git-ignored (see `business-services/.gitignore`) because it may contain confidential company content. It exists in the repo structure purely as a reference for whoever curates the knowledge base.
- `business-services/data/staff_travel_knowledge.json` — the searchable POC knowledge layer. It contains short, manually distilled text chunks (with section/page references back to the PDF) that `business-services/services/staff_travel_service.py` loads and searches at request time. This file **is** committed, since it only contains non-sensitive policy summaries suitable for a POC.

`business-services/main.py`'s `/chat` endpoint calls into `staff_travel_service.py` to search the JSON knowledge base; it never parses the PDF. If the PDF is updated, the knowledge base JSON must be updated by hand (or via a future ingestion step) to keep TrekBot's answers in sync.

## Flight network data

The booking/search journey is backed by `business-services/data/flight-network/`, composed from a public airline routes dataset plus hand-authored TREKS demo data:

- `source-csv/{airports,routes,airlines}.csv` — the original source data files from the airline routes dataset (all carriers, all airports worldwide). Committed as reference input; never read directly by the running app.
- `airports.json` — generated from `source-csv/airports.csv` by `business-services/scripts/convert_airports_csv.py`. Powers airport autocomplete (`GET /airports/search`) across **all** airports in the dataset, not just Emirates-served ones.
- `routes.json` — generated from `source-csv/routes.csv` by `business-services/scripts/convert_emirates_routes_csv.py`, **filtered to Emirates ("EK") routes only**. `flight_service.py` uses this file to validate whether Emirates actually operates a given origin/destination pair; searching a route Emirates doesn't fly returns no flights.
- `flight_schedules.json` — hand-authored demo flight timings (EK203/205/207/204/206/208). The routes CSV only says *that* Emirates flies a route, not *when* — so this file supplies the departure/arrival times, aircraft, and terminal for the small set of routes this POC actually demos.
- `flight_availability.json` — hand-authored staff-travel seat availability/status per date, joined against the schedules above to power the availability calendar.

To regenerate `airports.json`/`routes.json` from updated source CSVs:

```bash
cd business-services
python3 scripts/convert_airports_csv.py
python3 scripts/convert_emirates_routes_csv.py
```

The frontend never reads these CSV/JSON files directly — it always calls the backend API (`/airports/search`, `/flights`, `/availability-calendar`). Airport search results can include any airport in the dataset (for a realistic autocomplete experience), but flight search and the availability calendar are always constrained to Emirates-operated routes, keeping the booking journey feeling like an Emirates/TREKS staff travel service rather than a generic airline search engine.

Airport search previously queried Neo4j directly from the frontend (`rendering-template/services/airportService.js`); this has been replaced with a backend-owned `GET /airports/search` endpoint backed by `airports.json`. The `neo4j-driver` dependency and `VITE_NEO4J_*` env vars have been removed accordingly.
