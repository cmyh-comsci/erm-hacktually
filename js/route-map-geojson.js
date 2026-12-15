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
    "JEEP-YELLOW-10": "yellow-pampang",
    "JEEP-PINK-11": "capaya"
};

let geojsonData = {}; // Raw GeoJSON data by geojsonId

function initLeafletMap() {
    if (typeof L === "undefined") {
        const mapEl = document.getElementById("kuliat-map");
        if (mapEl) {
            mapEl.textContent = currentLang === "tl"
                ? "Hindi ma-load ang mapa. Maaari mo pa ring gamitin ang mga nakasulat na direksyon."
                : "The map could not load. You can still use the written route instructions.";
            mapEl.setAttribute("role", "status");
        }
        return Promise.resolve();
    }

    mapInstance = L.map("kuliat-map", {
        zoomControl: true,
        attributionControl: true
    }).setView([15.1480, 120.5900], 13);

    // OpenStreetMap basemap
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
    }).addTo(mapInstance);

    mapLayerGroup = L.layerGroup().addTo(mapInstance);

    // Route search waits for this promise before using GeoJSON geometry.
    return loadAllGeoJSONRoutes();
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
        if (result.status === "fulfilled") {
            geojsonData[geojsonIds[i]] = result.value;
        } else {
            console.warn("Failed to load GeoJSON route:", geojsonIds[i], result.reason);
        }
    });
    return geojsonData;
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

// Label markers shared with the legacy route-map presentation.
const PIN_ICONS = {
    person: '<svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://w3.org" aria-label="You are here"> <circle cx="24" cy="24" r="18" fill="#FCD116" fill-opacity="0.50" /><circle cx="24" cy="24" r="10" fill="#FCD116" fill-opacity="0.70" />circle cx="24" cy="24" r="6" fill="#FCD116" stroke="#FCD116" stroke-width="2.5" /></svg>',
    pin: '<svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://w3.org" aria-label="Destination"><path fill-rule="evenodd" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.800 7-13a7 7 0 0 0-7-7zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z" fill="#EF4444" /></svg>',
    transfer: '<svg width="70" height="70" viewBox="0 0 24 24" fill="none" xmlns="http://w3.org" aria-label="Transfer Point"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C8.13401 2 5 5.13401 5 9C5 14.2 12 22 12 22C12 22 19 14.2 19 9C19 5.13401 15.866 2 12 2ZM10.5 6.5L8 9L10.5 11.5V10H14V8H10.5V6.5ZM13.5 13.5L16 11L13.5 8.5V10H10V12H13.5V13.5Z" fill="#EF4444"/></svg>'
};

function makeLabelMarker(text, icon, type) {
    return L.divIcon({
        className: "kuliat-label-pin",
        html: `<div class="map-label map-label-${type}">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${PIN_ICONS[icon]}</svg>
                   <span class="map-label-text map-label-${type}-text">${text}</span>
               </div>`,
        iconSize: [0, 0],
        popupAnchor: [0, -36]
    });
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

function sliceGeoJSONLine(startProjection, endProjection) {
    const coordinates = startProjection?.lineCoordinates;
    if (!coordinates || coordinates !== endProjection?.lineCoordinates) return [];

    const isReverse = startProjection.position > endProjection.position;
    const start = isReverse ? endProjection : startProjection;
    const end = isReverse ? startProjection : endProjection;
    const latLngs = [start.point];

    for (let i = start.segmentIndex + 1; i <= end.segmentIndex; i += 1) {
        const coordinate = coordinates[i];
        if (coordinate) latLngs.push([coordinate[1], coordinate[0]]);
    }
    latLngs.push(end.point);
    return isReverse ? latLngs.reverse() : latLngs;
}

function addGeoJSONRouteToMap(route, leg, mapLayerGroup, boundsPoints) {
    const latLngs = sliceGeoJSONLine(leg.boardProjection, leg.alightProjection);
    if (latLngs.length < 2) return false;

    // Dark outline
    L.polyline(latLngs, { color: "#1A1A1A", weight: 8, opacity: 0.85 }).addTo(mapLayerGroup);

    // Inner colored line with popup
    L.polyline(latLngs, {
        color: route.colorHex,
        weight: 5,
        opacity: 1
    }).bindPopup(`<strong>${route.colorName} ${route.transportType}</strong><br>${route.signboardLabel}`).addTo(mapLayerGroup);

    latLngs.forEach(point => boundsPoints.push(point));
    return true;
}

function updateMapForJourney(originId, destId, primaryOption) {
    if (!mapInstance || !mapLayerGroup) return;
    mapLayerGroup.clearLayers();

    const originLm = getLandmarkById(originId);
    const destLm = getLandmarkById(destId);

    if (!primaryOption) {
        if (originLm) {
            L.marker(originLm.coords, { icon: makeLabelMarker("You Are Here", "person", "here") })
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

        // Route search supplies projected points; retain a landmark fallback for old data.
        const boardPoint = leg.boardPoint || boardLm?.coords;
        const alightPoint = leg.alightPoint || alightLm?.coords;
        const usedGeoJSON = addGeoJSONRouteToMap(r, leg, mapLayerGroup, boundsPoints);

        if (!usedGeoJSON && boardPoint && alightPoint) {
            L.polyline([boardPoint, alightPoint], { color: "#1A1A1A", weight: 8, opacity: 0.85 }).addTo(mapLayerGroup);
            L.polyline([boardPoint, alightPoint], { color: r.colorHex, weight: 5, opacity: 1 })
                .bindPopup(`<strong>${r.colorName} ${r.transportType}</strong><br>${r.signboardLabel}`)
                .addTo(mapLayerGroup);
            boundsPoints.push(boardPoint, alightPoint);
        }

        // Pin A: projected boarding point
        if (idx === 0 && boardPoint) {
            L.marker(boardPoint, { icon: makeLabelMarker("You Are Here", "person", "here") })
                .bindPopup(`<strong>BOARD (A): ${originLm?.name || "Selected origin"}</strong><br>Ride ${r.colorName} ${r.transportType}`)
                .addTo(mapLayerGroup);
        }

        // Pin T: walking transfer between the two projected route points
        if (!primaryOption.isDirect && idx === 0 && primaryOption.transferPoint) {
            L.marker(primaryOption.transferPoint, { icon: makeBlockMarker("T", "#FCD116", "#1A1A1A") })
                .bindPopup(`<strong>TRANSFER (T)</strong><br>Walk to ${primaryOption.legs[1].route.colorName} ${primaryOption.legs[1].route.transportType}`)
                .addTo(mapLayerGroup);
            boundsPoints.push(primaryOption.transferPoint);
        }

        // Pin B: projected final destination point
        if (idx === primaryOption.legs.length - 1 && alightPoint) {
            L.marker(alightPoint, { icon: makeLabelMarker("Drop-Off", "pin", "drop") })
                .bindPopup(`<strong>GET OFF (B): ${destLm?.name || "Selected destination"}</strong>`)
                .addTo(mapLayerGroup);
        }
    });

    if (boundsPoints.length > 0) {
        currentBounds = L.latLngBounds(boundsPoints);
        mapInstance.fitBounds(currentBounds, { padding: [34, 34] });
    }
}
