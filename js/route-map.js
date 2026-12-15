// Leaflet map
function initLeafletMap() {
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

// "You Are Here" and "Drop-Off" map labels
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
                dashArray: r.transportType === "Tricycle" ? "8, 8" : null
            }).addTo(mapLayerGroup);

            // Inner jeepney color line
            L.polyline(latLngs, {
                color: r.colorHex,
                weight: 5,
                opacity: 1,
                dashArray: r.transportType === "Tricycle" ? "8, 8" : null
            })
            .bindPopup(`<strong>${r.colorName} ${r.transportType}</strong><br>${r.signboardLabel}`)
            .addTo(mapLayerGroup);

            latLngs.forEach(pt => boundsPoints.push(pt));
        }

        // Pin A: Origin
        if (idx === 0 && boardLm) {
            L.marker(boardLm.coords, { icon: makeLabelMarker("You Are Here", "person", "here") })
                .bindPopup(`<strong>YOU ARE HERE: ${boardLm.name}</strong><br>Ride ${r.colorName} ${r.transportType}`)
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
            L.marker(alightLm.coords, { icon: makeLabelMarker("Drop-Off", "pin", "drop") })
                .bindPopup(`<strong>DROP-OFF: ${alightLm.name}</strong>`)
                .addTo(mapLayerGroup);
        }
    });

    if (boundsPoints.length > 0) {
        currentBounds = L.latLngBounds(boundsPoints);
        mapInstance.fitBounds(currentBounds, { padding: [34, 34] });
    }
}