// Leaflet map with GeoJSON route geometries
// Maps transit-data.js routeIds to GeoJSON file IDs
const ROUTE_GEOJSON_MAP = {
    "JEEP-BEIGE-01": "friendship",
    "JEEP-GREY-02": "balibago",
    "JEEP-WHITE-03": "hensonville",
    "JEEP-LAVENDER-04": "checkpoint-hau",
    "JEEP-STEEL-05": null, // No GeoJSON file
    "JEEP-GREEN-06": "marisol",
    "JEEP-MAROON-07": "sapangbato",
    "JEEP-BLUE-08": "pandan",
    "JEEP-ORANGE-09": "carmenville",
    "JEEP-YELLOW-10": "pampang",
    "JEEP-PINK-11": "capaya"
};

let mapInstance = null;
let mapLayerGroup = null;
let geojsonData = {}; // Raw GeoJSON data by geojsonId
let currentBounds = null;

function initLeafletMap() {
    if (typeof L === "undefined") {
        const mapEl = document.getElementById("kuliat-map");
        if (mapEl) {
            mapEl.textContent = currentLang === "tl"
                ? "Hindi ma-load ang mapa. Maaari mo pa ring gamitin ang mga nakasulat na direksyon."
                : "The map could not load. You can still use the written route instructions.";
            mapEl.setAttribute("role", "status");
        }
        return;
    }

    mapInstance = L.map("kuliat-map", {
        zoomControl: true,
        attributionControl: true
    }).setView([15.1480, 120.5900], 13);

    // Esri World Light Gray basemap
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
        maxZoom: 16
    }).addTo(mapInstance);

    mapLayerGroup = L.layerGroup().addTo(mapInstance);

    // Preload all GeoJSON routes in background
    loadAllGeoJSONRoutes();
}

async function loadAllGeoJSONRoutes() {
    const geojsonIds = [...new Set(Object.values(ROUTE_GEOJSON_MAP).filter(Boolean))];

    const results = await Promise.allSettled(
        geojsonIds.map(id =>
            fetch(`data/${id}.geojson`)
                .then(r => {
                    if (!r.ok) throw new Error(`${id}: ${r.status}`);
                    return r.json();
                })
        )
    );

    results.forEach((result, i) => {
        if (result.status === 'fulfilled') {
            geojsonData[geojsonIds[i]] = result.value;
        } else {
            console.warn('Failed to load GeoJSON route:', geojsonIds[i], result.reason);
        }
    });
}

function centerRouteMap() {
    if (mapInstance && currentBounds) {
        mapInstance.fitBounds(currentBounds, { padding: [32, 32] });
    }
}

function toggleMapSize() {
    const mapEl = document.getElementById("kuliat-map");
    const btn = document.getElementById("btn-expand-map");
    const t = UI_STRINGS[currentLang];
    mapEl.classList.toggle("expanded");
    btn.textContent = mapEl.classList.contains("expanded") ? t.collapseMap : t.expandMap;
    setTimeout(() => {
        if (mapInstance) {
            mapInstance.invalidateSize();
            centerRouteMap();
        }
    }, 220);
}

const makeBlockMarker = (letter, bgColor, textColor = "#FFFFFF") => {
    return L.divIcon({
        className: "kuliat-block-pin",
        html: `<div style="background:${bgColor};color:${textColor};width:28px;height:28px;border:2px solid #1A1A1A;box-shadow:2px 2px 0 #1A1A1A;border-radius:4px;display:flex;align-items:center;justify-content:center;font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:13px;">${letter}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
    });
};

function getRouteColor(route) {
    const geojsonId = ROUTE_GEOJSON_MAP[route.routeId];
    if (geojsonId && geojsonData[geojsonId]) {
        const props = geojsonData[geojsonId].features[0]?.properties;
        if (props?.color) return props.color;
    }
    return route.colorHex;
}

function addGeoJSONRouteToMap(route, leg, mapLayerGroup, boundsPoints) {
    const geojsonId = ROUTE_GEOJSON_MAP[route.routeId];
    if (!geojsonId || !geojsonData[geojsonId]) return false;

    const geojson = geojsonData[geojsonId];
    const routeColor = route.colorHex;

    // Dark outline
    L.geoJSON(geojson, {
        style: () => ({ color: "#1A1A1A", weight: 8, opacity: 0.85 })
    }).addTo(mapLayerGroup);

    // Inner colored line with popup
    L.geoJSON(geojson, {
        style: () => ({ color: routeColor, weight: 5, opacity: 1 }),
        onEachFeature: (feature, layer) => {
            layer.bindPopup(`<strong>${route.colorName} ${route.transportType}</strong><br>${route.signboardLabel}`);
            const bounds = layer.getBounds();
            boundsPoints.push(bounds.getSouthWest());
            boundsPoints.push(bounds.getNorthEast());
        }
    }).addTo(mapLayerGroup);

    return true;
}

function updateMapForJourney(originId, destId, primaryOption) {
    if (!mapInstance || !mapLayerGroup) return;
    mapLayerGroup.clearLayers();

    const originLm = getLandmarkById(originId);
    const destLm = getLandmarkById(destId);

    if (!primaryOption) {
        if (originLm) {
            L.marker(originLm.coords, { icon: makeBlockMarker("A", "#008542") })
                .bindPopup(`<strong>${originLm.name}</strong>`)
                .addTo(mapLayerGroup);
            mapInstance.setView(originLm.coords, 15);
            currentBounds = L.latLngBounds([originLm.coords, originLm.coords]);
        }
        return;
    }

    const boundsPoints = [];

    primaryOption.legs.forEach((leg, idx) => {
        const r = leg.route;
        const boardLm = getLandmarkById(leg.boardId);
        const alightLm = getLandmarkById(leg.alightId);

        // Try GeoJSON route first, fallback to pathCoordinates
        const usedGeoJSON = addGeoJSONRouteToMap(r, leg, mapLayerGroup, boundsPoints);

        if (!usedGeoJSON) {
            // Fallback: pathCoordinates from transit-data.js
            const startStopIdx = r.stops.indexOf(leg.boardId);
            const endStopIdx = r.stops.indexOf(leg.alightId);
            let segmentStopIds = [];
            if (startStopIdx !== -1 && endStopIdx !== -1) {
                segmentStopIds = startStopIdx <= endStopIdx
                    ? r.stops.slice(startStopIdx, endStopIdx + 1)
                    : r.stops.slice(endStopIdx, startStopIdx + 1).reverse();
            } else {
                segmentStopIds = [leg.boardId, leg.alightId];
            }
            const latLngs = segmentStopIds.map(id => getLandmarkById(id)?.coords).filter(Boolean);
            if (latLngs.length >= 2) {
                L.polyline(latLngs, { color: "#1A1A1A", weight: 8, opacity: 0.85 }).addTo(mapLayerGroup);
                L.polyline(latLngs, { color: r.colorHex, weight: 5, opacity: 1 })
                    .bindPopup(`<strong>${r.colorName} ${r.transportType}</strong><br>${r.signboardLabel}`)
                    .addTo(mapLayerGroup);
                latLngs.forEach(pt => boundsPoints.push(pt));
            }
        }

        // Pin A: Origin
        if (idx === 0 && boardLm) {
            L.marker(boardLm.coords, { icon: makeBlockMarker("A", "#008542", "#FFFFFF") })
                .bindPopup(`<strong>BOARD (A): ${boardLm.name}</strong><br>Ride ${r.colorName} ${r.transportType}`)
                .addTo(mapLayerGroup);
        }

        // Pin T: Transfer Hub
        if (!primaryOption.isDirect && idx === 0 && alightLm) {
            L.marker(alightLm.coords, { icon: makeBlockMarker("T", "#FCD116", "#1A1A1A") })
                .bindPopup(`<strong>TRANSFER (T): ${alightLm.name}</strong><br>Switch to ${primaryOption.legs[1].route.colorName} ${primaryOption.legs[1].route.transportType}`)
                .addTo(mapLayerGroup);
        }

        // Pin B: Final Destination
        if (idx === primaryOption.legs.length - 1 && alightLm) {
            L.marker(alightLm.coords, { icon: makeBlockMarker("B", "#CE1126", "#FFFFFF") })
                .bindPopup(`<strong>GET OFF (B): ${alightLm.name}</strong>`)
                .addTo(mapLayerGroup);
        }
    });

    if (boundsPoints.length > 0) {
        currentBounds = L.latLngBounds(boundsPoints);
        mapInstance.fitBounds(currentBounds, { padding: [34, 34] });
    }
}