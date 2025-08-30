
# Weather Now Pro

A small, production-quality React app for quickly checking current weather and the next 24 hours for any city — built for the Aganitha internship challenge.

**Tech**: React + Vite, Tailwind CSS, Open‑Meteo (Forecast + Geocoding), React‑Leaflet + OpenStreetMap.

## Features
- City search with suggestions (Open‑Meteo Geocoding API)
- Current conditions (temperature, feels‑like, humidity, wind)
- Next‑24‑hours mini chart + precipitation bars
- Map preview centered on the selected city (OSM tiles)
- Error states, loading states, responsive layout, accessible buttons/labels

## Getting Started (Local)
```bash
npm install
npm run dev
```
Then open the printed local URL.

## Deploy / Share
- **CodeSandbox**: Create a new sandbox → "Upload" → drag‑drop this folder (or the zip). It should auto‑detect Vite + React and run.
- **StackBlitz**: "Create New" → "Upload Project" → select this folder/zip.

## API
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search?name=<q>&count=5`
- Forecast: `https://api.open-meteo.com/v1/forecast?latitude=<lat>&longitude=<lon>&current=...&hourly=...&timezone=auto`

No API key is required.

## Project Structure
```
src/
  components/
    HourlyChart.jsx      # tiny SVG chart for temps + precip bars
    MapView.jsx          # map view with React‑Leaflet
    SearchBar.jsx        # city search with suggestions
    WeatherCard.jsx      # current conditions summary
  lib/
    api.js               # API calls + weather code mapping
  App.jsx                # layout + app state
  main.jsx               # app bootstrap
  index.css              # Tailwind
```

## Notes & Tradeoffs
- The sparkline is a quick inline SVG implementation (no chart lib) to keep the bundle small.
- Map marker uses a CircleMarker to avoid Leaflet image asset quirks in bundlers.
- For a larger app, lift state into Context and add a Favorites store (localStorage).

## Accessibility
- Form inputs have labels.
- Buttons are keyboard‑reachable; list items are buttons.
- Color contrast is tuned for the dark theme.

## License
MIT
