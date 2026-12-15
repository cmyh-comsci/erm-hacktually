// English / Taglish text
// idk if include, pero sinuggest ko kase kay  gemini na gawing accessible for the general public
const UI_STRINGS = {
    en: {
        subtitle: "ANGELES CITY TRANSIT GUIDE",
        originLabel: "ORIGIN / STARTING POINT",
        destLabel: "DESTINATION / WHERE TO",
        swapBtn: "SWAP",
        presetsHeading: "POPULAR ANGELES ROUTES & RECENT",
        mapHeader: "ROUTE MAP PREVIEW",
        centerMap: "CENTER ROUTE",
        expandMap: "EXPAND",
        collapseMap: "COMPACT",
        navFinder: "Route Finder",
        navDir: "Jeepney Colors (11)",
        dirTitle: "Angeles City Jeepney Color Guide",
        dirDesc: "Match the body color and windshield signboard before boarding. Tap a route to load its stops. Route details are pending local verification.",
        useRoute: "Use This Route in Finder",
        directRide: "DIRECT RIDE (1 VEHICLE)",
        oneTransfer: "1 TRANSFER REQUIRED",
        verified: "VERIFIED ROUTE",
        needsReview: "NEEDS REVIEW",
        stepBoard: "STEP 1: BOARD HERE",
        stepRide: "STEP 2: RIDE & PASS-BY STOPS",
        stepTransfer: "STEP 3: TRANSFER HUB",
        stepBoardNext: "STEP 4: BOARD NEXT RIDE",
        stepGetOff: "FINAL STEP: GET OFF & WALK",
        flagBtn: "Flag outdated info",
        flagPrompt: "What needs to be updated on this route?",
        flagPlaceholder: "Optional note (e.g., terminal moved to next corner)...",
        flagSubmit: "SUBMIT ROUTE REPORT",
        sameTitle: "You are already at this location.",
        sameDesc: "Pick a different starting point or destination above to view jeepney directions.",
        noRouteTitle: "No jeepney connection found in the current route data.",
        noRouteDesc: "Try another listed landmark. Route coverage is limited to the jeepney routes currently included in this guide.",
        originLabel: "You are here",
        destLabel: "Drop-off"
    },
    tl: {
        subtitle: "GABAY SA COMMUTE SA ANGELES CITY",
        originLabel: "SAAN KA GALING / ORIGIN",
        destLabel: "SAAN KA PUPUNTA / DESTINATION",
        swapBtn: "PALITAN",
        presetsHeading: "MADALAS NA BINABYAHE & RECENT",
        mapHeader: "MAPA NG BIYAHE",
        centerMap: "IGITNA",
        expandMap: "PALAKIHIN",
        collapseMap: "PALIITIN",
        navFinder: "Humanap ng Ruta",
        navDir: "Kulay ng Jeep (11)",
        dirTitle: "Gabay sa Kulay ng Jeep sa Angeles",
        dirDesc: "Tingnan ang kulay ng jeep at signboard bago sumakay. Pindutin ang ruta para makita ang mga hintuan. Kailangan pang beripikahin ang mga detalye ng ruta sa lokal na sources.",
        useRoute: "Gamitin ang Rutang Ito",
        directRide: "ISANG SAKAY LANG (DIRECT)",
        oneTransfer: "MAY ISANG LIPAT (1 TRANSFER)",
        verified: "VERIFIED ROUTE",
        needsReview: "FOR REVIEW",
        stepBoard: "STEP 1: SUMAKAY DITO",
        stepRide: "STEP 2: SAKYAN AT MADADAANAN",
        stepTransfer: "STEP 3: BUMABA AT LUMIPAT",
        stepBoardNext: "STEP 4: SUMAKAY ULIT",
        stepGetOff: "HULING STEP: BUMABA DITO",
        flagBtn: "I-report kung mali",
        flagPrompt: "Ano ang kailangang i-update sa rutang ito?",
        flagPlaceholder: "Dagdag na detalye (hal. lumipat ang sakayan)...",
        flagSubmit: "IPADALA ANG REPORT",
        sameTitle: "Nandito ka na sa destinasyon mo.",
        sameDesc: "Pumili ng ibang panggagalingan o pupuntahan sa itaas para makita ang sakay.",
        noRouteTitle: "Walang jeepney connection sa kasalukuyang route data.",
        noRouteDesc: "Subukan ang ibang landmark. Limitado ang sakop sa mga jeepney route na nakalista sa gabay na ito.",
        originLabel: "Narito ka",
        destLabel: "Babaan"
    }
};

function toggleLanguage() {
    currentLang = currentLang === "en" ? "tl" : "en";
    try {
        localStorage.setItem("sakaykuliat_lang", currentLang);
    } catch (e) {}
    applyLanguageLabels();
    renderDirectoryView();
    runRouteSearch();
}

function applyLanguageLabels() {
    const t = UI_STRINGS[currentLang];
    document.getElementById("lang-badge").textContent = currentLang === "en" ? "EN" : "TAGLISH";
    document.getElementById("header-subtitle").textContent = t.subtitle;
    document.getElementById("label-origin").textContent = t.originLabel;
    document.getElementById("label-dest").textContent = t.destLabel;
    document.getElementById("btn-swap-text").textContent = t.swapBtn;
    document.getElementById("presets-heading").textContent = t.presetsHeading;
    document.getElementById("map-header-text").textContent = t.mapHeader;
    document.getElementById("btn-center-map").textContent = t.centerMap;
    const isExpanded = document.getElementById("kuliat-map").classList.contains("expanded");
    document.getElementById("btn-expand-map").textContent = isExpanded ? t.collapseMap : t.expandMap;
    document.getElementById("nav-finder-text").textContent = t.navFinder;
    document.getElementById("nav-dir-text").textContent = t.navDir;
    document.getElementById("dir-title").textContent = t.dirTitle;
    document.getElementById("dir-desc").textContent = t.dirDesc;
    
}
