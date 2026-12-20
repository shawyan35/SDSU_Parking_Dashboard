# SDSU Parking Dashboard

A React dashboard for checking parking availability across San Diego State University's parking structures, with a grid view, a campus map, and one-tap directions.

> **Prototype:** occupancy data is simulated in the browser. There is no live data source yet (see the roadmap below).

![Dashboard screenshot](docs/screenshot.png)

## Features

- **Grid and map views:** switch between cards for each structure and an SVG campus map.
- **Color-coded availability:** green above 20% open, orange from 5–20%, red below 5%.
- **Sorting:** by available spots, distance, or occupancy.
- **Simulated live updates:** availability changes every 5 seconds, with a "last updated" timestamp.
- **Directions:** opens Apple Maps on iPhone and iPad, and Google Maps everywhere else.

## Tech stack

React 19 · JavaScript · Vite · ESLint

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## How it works

- `src/App.jsx` holds the parking data in state and simulates updates with a `setInterval` that changes each structure's open spots by -3 to +3, kept between 0 and its capacity.
- `src/components/ParkingCard.jsx` and `src/components/CampusMap.jsx` render the two views.
- `src/utils/directions.js` detects the platform and builds the maps link.

## Roadmap

- [ ] Backend API (Express or FastAPI) serving occupancy from a simulated sensor feed
- [ ] Convert to TypeScript
- [ ] Unit tests (Vitest) for sorting and status logic
- [ ] Deploy to Vercel
