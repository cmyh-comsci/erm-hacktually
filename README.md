# SakayKuliat

**SakayKuliat** is a jeepney route guide for selected landmarks in Angeles City, Pampanga. It helps commuters identify jeepney colors and signboards, find direct or one-transfer routes, and follow step-by-step boarding, riding, transfer, and drop-off guidance.

> **Route-data notice:** This is a prototype with a limited, locally maintained route dataset. The GeoJSON files and route records are not authoritative live transit data. Route colors, signboards, service coverage, stop locations, and road geometry should be confirmed with local transport authorities or operators before relying on the information for travel.

## Current Features

- **GeoJSON route matching** — Matches the selected landmark coordinates to the nearest points on the supplied Jeepney route geometries.
- **Direct route search** — Finds routes where both the origin and destination are within the route proximity threshold.
- **One-transfer routing** — Finds a first route near the origin and a second route near the destination when the two route geometries are close enough for a walking transfer.
- **Projected map guidance** — Draws the matched portion of the GeoJSON route and places markers at the projected boarding, transfer, and drop-off points.
- **Jeepney Route Directory** — Browse 11 Jeepney route records by body color and listed signboard.
- **Step-by-Step Guidance** — View boarding instructions, route signboards, intermediate listed stops, transfer guidance, and drop-off instructions.
- **Interactive Map** — View route geometry with Leaflet and OpenStreetMap tiles.
- **English / Filipino Interface** — Switch the interface language.
- **Recent Searches and Route Feedback** — Save recent selections locally and record route feedback in the browser. Feedback is not sent to a server.

## Routing Behavior

The route engine uses the selected landmarks as coordinate inputs and does not require the user to select a stop directly.

1. Load the mapped GeoJSON route files before the initial search.
2. Project the origin and destination coordinates onto each route line.
3. Keep the nearest projection for each route and measure its distance from the landmark.
4. Return the best direct routes when both projections are within 750 meters of the same route line.
5. If no direct route exists, compare route pairs and accept a transfer when the two route geometries are within 350 meters.
6. Return at most two route options and no more than one transfer.

The route engine is implemented in `js/route-engine.js`. GeoJSON files are mapped to route IDs in `js/route-map-geojson.js`.

## Limitations

- Jeepney routing is based on the supplied local GeoJSON and landmark data; it is not a live road-network or public-transit service.
- Only direct trips and trips with one transfer are supported.
- Origin and destination matching uses a 750-meter proximity threshold.
- Transfer matching uses a 350-meter walking-distance threshold.
- A route without a mapped GeoJSON file cannot be selected by the geometry-based matcher. Steel Jeepney currently has no mapped GeoJSON geometry.
- Coverage is limited to the landmarks and 11 Jeepney route records in the local dataset.
- No live vehicle tracking, live traffic, live service alerts, fare calculation, nearest-terminal GPS detection, or offline map-tile caching is included.
- GeoJSON lines may contain sparse points or straight segments because the map renders the supplied geometry as-is.
- Leaflet map tiles require an internet connection.
- Route records and verification labels do not guarantee that a Jeepney is currently operating a route.

## Technology Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 |
| Application logic | Vanilla JavaScript |
| Map | Leaflet 1.9.4 + OpenStreetMap tiles |
| Route geometry | Local GeoJSON `LineString` and `MultiLineString` files |
| Local data and preferences | JavaScript route data + browser `localStorage` |
| Validation | Node.js syntax checks + assert-based GeoJSON smoke test |

## Project Structure

```text
hackathon/
├── index.html
├── base.html
├── css/
│   └── sakay_kuliat_style.css
├── js/
│   ├── app-init.js              # Shared state and startup sequence
│   ├── color-directory.js       # Jeepney color directory
│   ├── journey-view.js          # Journey cards and step-by-step instructions
│   ├── localization.js          # English/Filipino interface strings
│   ├── map.js                   # Active Leaflet map and GeoJSON rendering
│   ├── route-engine.js          # GeoJSON projection and route matching
│   ├── route-feedback.js        # Local route feedback form
│   ├── transit-data.js          # Landmarks and route metadata
│   ├── trip-selector.js         # Location dropdown behavior
│   └── trip-shortcuts.js        # Popular and recent trip shortcuts
├── data/
│   ├── balibago.geojson
│   ├── capaya.geojson
│   ├── carmenville.geojson
│   ├── checkpoint-hau.geojson
│   ├── friendship.geojson
│   ├── hensonville.geojson
│   ├── marisol.geojson
│   ├── pampang.geojson
│   ├── pandan.geojson
│   ├── sapangbato.geojson
│   ├── yellow-pampang.geojson
│   └── latit_long_of_landscapes.md
├── icons/
│   ├── sk_logo.png
│   ├── destination.png
│   └── you_are_here.png
├── tests/
│   └── route-geojson-smoke.test.js
├── miscellaneous/
│   ├── app_func_notes.md
│   ├── index_classes_id.md
│   ├── js_explainer.md
│   └── speaker_notes.md
└── README.md
```

`map.js` is the active map implementation referenced by `index.html`.

## Run Locally

Run the application from the project directory using a local static server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/index.html
```

## Access Online (GitHub Pages)
'''bash
https://cmyh-comsci.github.io/erm-hacktually/
'''

The Leaflet library and OpenStreetMap tiles are loaded from the internet. A local static server is required because the browser must fetch the GeoJSON files over HTTP.

## Validation

Run the routing smoke test from the project directory:

```bash
node route-geojson-smoke.test.js
```

The test checks point-to-line projection, direct route selection, one-transfer selection, no-route handling, and the Yellow Pampang GeoJSON mapping.

## Team

**Team Hacktually** — MINDCRAFT: Human by Design
