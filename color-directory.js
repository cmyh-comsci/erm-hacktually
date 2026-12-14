// Jeepney color guide and view tabs
function renderDirectoryView() {
    const listEl = document.getElementById("directory-list");
    const t = UI_STRINGS[currentLang];

    // Jeepney routes only
    const jeepRoutes = SAKAY_KULIAT_DATA.routes.filter(r => r.transportType === "Jeepney");

    let html = "";
    jeepRoutes.forEach(route => {
        const stopNames = route.stops.map(id => getLandmarkById(id)?.shortName || id);
        const firstStop = route.stops[0];
        const lastStop = route.stops[route.stops.length - 1];

        html += `
            <div class="directory-card">
                ${renderSignboardPlate(route)}
                <div style="font-size:14px;color:#374151;font-weight:700;">
                    ${route.destinationLabel}
                </div>
                <div class="pass-by-stops">
                    ${stopNames.map(name => `<span class="stop-tag">${name}</span>`).join("")}
                </div>
                <button type="button" class="use-route-btn" onclick="loadRouteFromDirectory('${firstStop}', '${lastStop}')">
                    <span>${t.useRoute}</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </button>
            </div>
        `;
    });

    listEl.innerHTML = html;
}

function loadRouteFromDirectory(originId, destId) {
    document.getElementById("origin-select").value = originId;
    document.getElementById("dest-select").value = destId;
    onLocationChange();
    switchView("finder");
}

function switchView(viewName) {
    const finderView = document.getElementById("view-finder");
    const dirView = document.getElementById("view-directory");
    const tabFinder = document.getElementById("tab-finder");
    const tabDir = document.getElementById("tab-directory");

    if (viewName === "finder") {
        finderView.classList.remove("hidden");
        dirView.classList.add("hidden");
        tabFinder.classList.add("active");
        tabDir.classList.remove("active");
        setTimeout(() => {
            if (mapInstance) {
                mapInstance.invalidateSize();
                centerRouteMap();
            }
        }, 100);
    } else {
        finderView.classList.add("hidden");
        dirView.classList.remove("hidden");
        tabDir.classList.add("active");
        tabFinder.classList.remove("active");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}
