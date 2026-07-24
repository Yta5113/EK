# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Backend data & knowledge base

TrekBot's staff travel answers are backed by two layers, kept intentionally separate:

- `backend/data/source-documents/StaffTravelManual.pdf` — the original source document. It is **not** read at runtime and is git-ignored (see `backend/.gitignore`) because it may contain confidential company content. It exists in the repo structure purely as a reference for whoever curates the knowledge base.
- `backend/data/staff_travel_knowledge.json` — the searchable POC knowledge layer. It contains short, manually distilled text chunks (with section/page references back to the PDF) that `backend/services/staff_travel_service.py` loads and searches at request time. This file **is** committed, since it only contains non-sensitive policy summaries suitable for a POC.

`backend/main.py`'s `/chat` endpoint calls into `staff_travel_service.py` to search the JSON knowledge base; it never parses the PDF. If the PDF is updated, the knowledge base JSON must be updated by hand (or via a future ingestion step) to keep TrekBot's answers in sync.

## Flight network data

The booking/search journey is backed by `backend/data/flight-network/`, composed from a public airline routes dataset plus hand-authored TREKS demo data:

- `source-csv/{airports,routes,airlines}.csv` — the original source data files from the airline routes dataset (all carriers, all airports worldwide). Committed as reference input; never read directly by the running app.
- `airports.json` — generated from `source-csv/airports.csv` by `backend/scripts/convert_airports_csv.py`. Powers airport autocomplete (`GET /airports/search`) across **all** airports in the dataset, not just Emirates-served ones.
- `routes.json` — generated from `source-csv/routes.csv` by `backend/scripts/convert_emirates_routes_csv.py`, **filtered to Emirates ("EK") routes only**. `flight_service.py` uses this file to validate whether Emirates actually operates a given origin/destination pair; searching a route Emirates doesn't fly returns no flights.
- `flight_schedules.json` — hand-authored demo flight timings (EK203/205/207/204/206/208). The routes CSV only says *that* Emirates flies a route, not *when* — so this file supplies the departure/arrival times, aircraft, and terminal for the small set of routes this POC actually demos.
- `flight_availability.json` — hand-authored staff-travel seat availability/status per date, joined against the schedules above to power the availability calendar.

To regenerate `airports.json`/`routes.json` from updated source CSVs:

```bash
cd backend
python3 scripts/convert_airports_csv.py
python3 scripts/convert_emirates_routes_csv.py
```

The frontend never reads these CSV/JSON files directly — it always calls the backend API (`/airports/search`, `/flights`, `/availability-calendar`). Airport search results can include any airport in the dataset (for a realistic autocomplete experience), but flight search and the availability calendar are always constrained to Emirates-operated routes, keeping the booking journey feeling like an Emirates/TREKS staff travel service rather than a generic airline search engine.

Airport search previously queried Neo4j directly from the frontend (`src/services/airportService.js`); this has been replaced with a backend-owned `GET /airports/search` endpoint backed by `airports.json`. The `neo4j-driver` dependency and `VITE_NEO4J_*` env vars have been removed accordingly.
