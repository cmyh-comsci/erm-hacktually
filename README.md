# THIS BRANCH MIGHT BE DISPOSED (TOO COMPLEX WITH CURRENT MAIN AND ATTEMPT TO BACKEND IMPLEMENTATION.)
will save/keep here for reference

# SakayKuliat

A commuter-focused web app for navigating jeepney routes in Angeles City ("Kuliat"). Find routes, locate nearby terminals, check fares, and access maps offline.

> Built by **Team Hacktually** for the Hacktually hackathon.

---

## What It Does

- **Route Directory** — Browse 12 color-coded jeepney routes with key stops and fare estimates
- **Nearest Terminal Finder** — Detect or pick your location to find the closest loading zones and matching routes
- **Offline Maps** — Cache route maps for use without mobile data

---

## Tech Stack (High-Level)

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Mapping | Leaflet + OpenStreetMap |
| Data  | Local JSON + localStorage |
| Offline | Tile caching |

> Full technical specs, route data schema, design tokens, and color system documented in [`app_func_notes.md`](app_func_notes.md)

---

## Project Structure

```
SakayKuliat/
├── index.html           # Main entry point (no build step)
├── app_func_notes.md    # Technical specs: routes, data schema, design tokens, CSS variables
├── speaker_notes.md     # Hackathon presentation notes & design rationale
└── README.md            # This file
```

---

## Quick Start

```bash
git clone https://github.com/cmyh-comsci/erm-hacktually
cd SakayKuliat

# Serve locally (no build required)
npx serve .     # or: python -m http.server 8000
# Open http://localhost:3000 (or 8000)
```

---

## Team Hacktually

- **UI/UX & Design** — Human-centered, accessibility-first (4.5:1 contrast, 24px tap targets, keyboard-navigable)
- **Frontend** — Vanilla JS, Leaflet maps, offline-first architecture
- **Product** — Validated problem: commuters in Angeles City lack reliable jeepney route info

---

## License

MIT