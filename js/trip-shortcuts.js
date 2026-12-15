// Popular and recent trips
const POPULAR_PRESETS = [
    { origin: "sm-clark", dest: "hau", label: "SM Clark → HAU" },
    { origin: "marquee-mall", dest: "pampang-market", label: "Marquee → Pampang" },
    { origin: "dau-terminal", dest: "nepo-mart", label: "Dau → Nepo Mart" },
    { origin: "sm-telabastagan", dest: "hau", label: "Telabastagan → HAU" }
];

function isValidLandmarkId(id) {
    return typeof id === "string" && SAKAY_KULIAT_DATA.landmarks.some(lm => lm.id === id);
}

function getSafeRecentSearches() {
    try {
        const stored = JSON.parse(localStorage.getItem("sakaykuliat_recents") || "[]");
        if (!Array.isArray(stored)) return [];

        const seen = new Set();
        return stored.filter(item => {
            if (!item || !isValidLandmarkId(item.origin) || !isValidLandmarkId(item.dest) || item.origin === item.dest) return false;
            const key = `${item.origin}|${item.dest}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        }).slice(0, 3).map(item => {
            const origin = getLandmarkById(item.origin);
            const dest = getLandmarkById(item.dest);
            return {
                origin: item.origin,
                dest: item.dest,
                label: `${origin.shortName} → ${dest.shortName}`
            };
        });
    } catch (e) {
        return [];
    }
}

function saveRecentSearch(originId, destId) {
    if (!isValidLandmarkId(originId) || !isValidLandmarkId(destId) || originId === destId) return;
    try {
        localStorage.setItem("sakaykuliat_last_trip", JSON.stringify({ origin: originId, dest: destId }));
        const key = `${originId}|${destId}`;
        const recents = getSafeRecentSearches().filter(item => `${item.origin}|${item.dest}` !== key);
        recents.unshift({ origin: originId, dest: destId });
        localStorage.setItem("sakaykuliat_recents", JSON.stringify(recents.slice(0, 3)));
    } catch (e) {
        // The app remains usable when browser storage is unavailable.
    }
}

function renderPresetsStrip() {
    const strip = document.getElementById("preset-strip");
    if (!strip) return;
    strip.replaceChildren();

    const recents = getSafeRecentSearches();
    const recentKeys = new Set(recents.map(item => `${item.origin}|${item.dest}`));

    // Build buttons with DOM APIs; never interpolate stored values into HTML.
    recents.forEach(item => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "preset-chip recent-chip";
        button.textContent = item.label;
        button.addEventListener("click", () => applyPreset(item.origin, item.dest));
        strip.appendChild(button);
    });

    POPULAR_PRESETS.forEach(preset => {
        if (recentKeys.has(`${preset.origin}|${preset.dest}`)) return;
        if (!isValidLandmarkId(preset.origin) || !isValidLandmarkId(preset.dest)) return;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "preset-chip";
        button.textContent = preset.label;
        button.addEventListener("click", () => applyPreset(preset.origin, preset.dest));
        strip.appendChild(button);
    });
}

function applyPreset(originId, destId) {
    if (!isValidLandmarkId(originId) || !isValidLandmarkId(destId)) return;
    document.getElementById("origin-select").value = originId;
    document.getElementById("dest-select").value = destId;
    onLocationChange();
}
