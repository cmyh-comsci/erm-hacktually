// Origin and destination pickers
function populateLocationDropdowns() {
    const originSel = document.getElementById("origin-select");
    const destSel = document.getElementById("dest-select");

    SAKAY_KULIAT_DATA.landmarks.forEach(lm => {
        const optA = document.createElement("option");
        optA.value = lm.id;
        optA.textContent = lm.name;
        originSel.appendChild(optA);

        const optB = document.createElement("option");
        optB.value = lm.id;
        optB.textContent = lm.name;
        destSel.appendChild(optB);
    });

    originSel.value = "sm-clark";
    destSel.value = "hau";
}

function swapLocations() {
    const originSel = document.getElementById("origin-select");
    const destSel = document.getElementById("dest-select");
    const temp = originSel.value;
    originSel.value = destSel.value;
    destSel.value = temp;
    onLocationChange();
}

function onLocationChange() {
    const originId = document.getElementById("origin-select").value;
    const destId = document.getElementById("dest-select").value;
    saveRecentSearch(originId, destId);
    renderPresetsStrip();
    runRouteSearch();
}
