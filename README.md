# THIS BRANCH MIGHT BE DISPOSED (TOO COMPLEX WITH CURRENT MAIN AND ATTEMPT TO BACKEND IMPLEMENTATION.)
will save/keep here for reference

# SakayKuliat

**SakayKuliat** is a jeepney route guide for selected landmarks in Angeles City, Pampanga. It helps commuters explore the route records currently included in the project and view step-by-step boarding, riding, transfer, and drop-off guidance.

> **Route-data notice:** This is a prototype with a limited, locally maintained route dataset. Route records in the supplied dataset do not include verifiable source references or verification dates, so they are marked **Needs Review** in the application. Confirm route colors, signboards, terminals, stop order, and current service with local transport authorities or operators before relying on the information for travel. The map visualizes the listed landmarks and stop sequence; it is not an authoritative GPS trace of the road actually travelled.

## Current Features

- **Jeepney Route Directory** — Browse 11 jeepney route records by listed body color and signboard.
- **Journey Finder** — Select an origin and destination and view direct or one-transfer options when the ordered route data supports them.
- **Step-by-Step Guidance** — View boarding points, route signboards, intermediate listed stops, transfer points, and drop-off guidance.
- **Interactive Map** — View route-stop connections with Leaflet and OpenStreetMap. The line connects listed stop coordinates and should be treated as a visual guide, not verified road geometry.
- **English / Filipino Interface** — Switch the interface language.
- **Recent Searches and Route Feedback** — Save recent selections locally and record route feedback in the browser. Feedback is not sent to a server.

## Limitations

- Jeepneys only; tricycle and bus routing are not included.
- Coverage is limited to the landmarks and 11 jeepney route records in the local dataset.
- No live vehicle tracking, live traffic, live service alerts, fare calculation, nearest-terminal GPS detection, or offline map-tile caching.
- A route result means that the local dataset contains a matching ordered stop sequence; it does not guarantee that a jeepney is currently operating that route.
- One-way stop order is assumed by the route-matching engine. Reverse-direction trips are not inferred.
- Leaflet map tiles require an internet connection.

## Technology Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 |
| Application logic | Vanilla JavaScript |
| Map | Leaflet 1.9.4 + OpenStreetMap tiles |
| Local data and preferences | JavaScript route data + browser localStorage |

## Project Structure

```text
erm-hacktually-main/
├── index.html
├── sakay_kuliat_styles.css
├── sakay_kuliat_js/
│   ├── app-init.js
│   ├── color-directory.js
│   ├── journey-view.js
│   ├── localization.js
│   ├── route-engine.js
│   ├── route-feedback.js
│   ├── route-map.js
│   ├── transit-data.js
│   ├── trip-selector.js
│   └── trip-shortcuts.js
├── app_func_notes.md
├── speaker_notes.md
└── README.md
```

## Run Locally

Run from this directory using a local static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. The Leaflet library and OpenStreetMap tiles are loaded from the internet.

## Team

**Team Hacktually** — MINDCRAFT: Human by Design
