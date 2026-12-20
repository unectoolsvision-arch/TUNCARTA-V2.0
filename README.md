# TuniHeat

A local-first, full-stack geospatial analysis dashboard for importing spreadsheets and exploring mapped incident data. Workbook contents and map layers are stored in a local SQLite database. The only network request made by the dashboard is to OpenStreetMap for its background tiles (plus the Leaflet library CDN).

## Requirements

- Python 3.10+
- Internet access for the current OpenStreetMap basemap and Leaflet CDN

## Run locally

On Windows, double-click `start-server.bat`. It creates the virtual environment and installs requirements if needed, then starts the server.

Or run manually in PowerShell:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn server:app --host 127.0.0.1 --port 8000
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). The server binds to loopback only. Uploaded workbook data and layer definitions are saved under `data\tuniheat.sqlite3`; uploaded source files are not retained.

## Features

- Import multiple `.xlsx`, `.xlsm`, or `.csv` workbooks; inspect and preview every sheet.
- Choose the row containing column titles and map latitude, longitude, optional intensity, category, and date columns.
- Add, show/hide, reorder, remove, and fuse map layers on one shared map viewport.
- Customize each layer's opacity, red/blue/green/black colour ramp, heat radius, and blur; styling is persisted locally.
- Filter the map, metrics, and charts by type/category, date, intensity, or source layer. Add multiple filters, turn each on or off, and combine active filters.
- Identify and focus the densest filtered area; the hotspot is an estimate based on point density and average intensity at a fixed map resolution, not an official risk assessment.
- Keep the map large beside a scrollable panel dock (right in English/French, left in Arabic); resize the dock and individual panels, and manage visibility from the Windows menu.
- Explore incident totals, category breakdowns, and a time-series chart.
- Switch the interface between English, French, and Arabic (RTL).
- Data is processed and stored locally. OSM tiles and Leaflet are currently fetched from the internet; replace the tile URL and vendor Leaflet locally when offline map support is added.

## Notes

Excel `.xls` files are not supported; save them as `.xlsx` first. For a useful heat map, source sheets need latitude and longitude columns. OSM is a public tile service and should be used in accordance with its [tile usage policy](https://operations.osmfoundation.org/policies/tiles/).
