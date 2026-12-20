# SDSU Parking Dashboard

A React dashboard for checking parking availability across San Diego State University's parking structures, with a card grid, an interactive campus map, and one-tap directions.
> **Live Demo:** https://sdsu-parking-dashboard.vercel.app/ 

> **Prototype:** occupancy data is simulated in the browser. There is no live data source yet (see the roadmap below). Map markers drawn with a dashed border are placed at approximate, unverified coordinates.

| Grid view | Map view |
|---|---|
| ![Grid view](docs/grid.png) | ![Map view](docs/map.png) |

## Features

- **Campus summary bar:** spots available now, total spots, open structures, and last update time.
- **Grid view:** one card per structure with available spots, capacity, occupancy, permit type, and distance.
- **Interactive map:** Leaflet with OpenStreetMap tiles. Each marker shows the live count; click one for details and directions.
- **Color-coded status:** Available (over 20% open), Limited (5–20%), Full (5% or less).
- **Sorting:** by most available, distance, or occupancy.
- **Simulated live updates:** availability changes every 5 seconds.
- **Directions:** opens Apple Maps on iPhone and iPad, and Google Maps everywhere else.

## Tech stack

React 19 · JavaScript · Vite · Leaflet · OpenStreetMap · ESLint

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## How it works

- `src/App.jsx` holds the parking data in state and simulates updates with a `setInterval` that changes each structure's open spots by -3 to +3, kept between 0 and its capacity.
- `src/components/ParkingCard.jsx` renders the grid cards; `src/components/CampusMap.jsx` renders the Leaflet map and popups.
- `src/utils/directions.js` detects the platform and builds the maps link.

## Roadmap

- [ ] Backend API (Express or FastAPI) serving occupancy from a simulated sensor feed
- [ ] Verify every structure's coordinates
- [ ] Convert to TypeScript
- [ ] Unit tests (Vitest) for sorting and status logic
- [ ] Deploy to Vercel

Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
