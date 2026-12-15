// Shared state and startup
let currentLang = "en"; // "en" or "tl"
let mapInstance = null;
let mapLayerGroup = null;
let currentBounds = null;

window.onload = async function () {
    populateLocationDropdowns();
    restoreSavedState();
    await initLeafletMap();
    renderPresetsStrip();
    renderDirectoryView();
    runRouteSearch();
};

function restoreSavedState() {
    try {
        const savedLang = localStorage.getItem("sakaykuliat_lang");
        if (savedLang === "en" || savedLang === "tl") {
            currentLang = savedLang;
        }
        const savedTrip = JSON.parse(localStorage.getItem("sakaykuliat_last_trip") || "null");
        const validIds = new Set(SAKAY_KULIAT_DATA.landmarks.map(lm => lm.id));
        if (savedTrip && validIds.has(savedTrip.origin) && validIds.has(savedTrip.dest)) {
            document.getElementById("origin-select").value = savedTrip.origin;
            document.getElementById("dest-select").value = savedTrip.dest;
        }
    } catch (e) {}
    applyLanguageLabels();
}
