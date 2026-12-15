// Leaflet map
function initLeafletMap() {
    // Keep the rest of the app usable if the external map library cannot load.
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

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
    }).addTo(mapInstance);

    mapLayerGroup = L.layerGroup().addTo(mapInstance);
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

function updateMapForJourney(originId, destId, primaryOption) {
    if (!mapInstance || !mapLayerGroup) return;
    mapLayerGroup.clearLayers();

    const makeBlockMarker = (letter, bgColor, textColor = "#FFFFFF") => {
        return L.divIcon({
            className: "kuliat-block-pin",
            html: `<div style="background:${bgColor};color:${textColor};width:28px;height:28px;border:2px solid #1A1A1A;box-shadow:2px 2px 0 #1A1A1A;border-radius:4px;display:flex;align-items:center;justify-content:center;font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:13px;">${letter}</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14]
        });
    };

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

        // Build polyline points between boardId and alightId using route stops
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

        const latLngs = segmentStopIds
            .map(id => getLandmarkById(id)?.coords)
            .filter(Boolean);

        if (latLngs.length >= 2) {
            // Dark outline for contrast on light jeepney colors
            L.polyline(latLngs, {
                color: "#1A1A1A",
                weight: 8,
                opacity: 0.85,
                dashArray: null
            }).addTo(mapLayerGroup);

            // Inner jeepney color line
            L.polyline(latLngs, {
                color: r.colorHex,
                weight: 5,
                opacity: 1,
                dashArray: null
            })
            .bindPopup(`<strong>${r.colorName} ${r.transportType}</strong><br>${r.signboardLabel}`)
            .addTo(mapLayerGroup);

            latLngs.forEach(pt => boundsPoints.push(pt));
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
