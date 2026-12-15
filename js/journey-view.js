// Step-by-step journey cards
function runRouteSearch() {
    const originId = document.getElementById("origin-select").value;
    const destId = document.getElementById("dest-select").value;
    const container = document.getElementById("journey-results-container");
    const t = UI_STRINGS[currentLang];

    const result = computeConnections(originId, destId);

    if (result.status === "same") {
        updateMapForJourney(originId, destId, null);
        container.innerHTML = `
            <div class="journey-card">
                <div class="journey-body">
                    <h2 class="step-headline">${t.sameTitle}</h2>
                    <p style="font-size:14px;color:#374151;">${t.sameDesc}</p>
                </div>
            </div>
        `;
        return;
    }

    if (result.status === "none") {
        updateMapForJourney(originId, destId, null);
        container.innerHTML = `
            <div class="journey-card">
                <div class="journey-body">
                    <h2 class="step-headline">${t.noRouteTitle}</h2>
                    <p style="font-size:14px;color:#374151;">${t.noRouteDesc}</p>
                </div>
            </div>
        `;
        return;
    }

    updateMapForJourney(originId, destId, result.options[0]);

    let html = "";
    result.options.forEach((opt, optionIndex) => {
        const primaryRoute = opt.legs[0].route;
        const isVerified = opt.legs.every(l => l.route.verificationStatus === "Verified");
        const cardUid = `card-${optionIndex}-${Date.now()}`;

        html += `
            <article class="journey-card">
                <div class="journey-card-header">
                    <span class="journey-type-pill">
                        ${opt.isDirect ? t.directRide : t.oneTransfer}
                    </span>
                    <span class="verified-pill ${isVerified ? "is-verified" : "needs-review"}">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square">
                            ${isVerified
                                ? '<polyline points="20 6 9 17 4 12"></polyline>'
                                : '<line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'
                            }
                        </svg>
                        <span>${isVerified ? t.verified : t.needsReview}</span>
                    </span>
                </div>

                <div class="journey-body">
                    ${renderSignboardPlate(primaryRoute)}
                    <div class="timeline-list">
                        ${renderTimelineSteps(opt)}
                    </div>
                </div>

                <div class="journey-footer">
                    <span class="route-id-code">${opt.legs.map(l => l.route.routeId).join(" + ")}</span>
                    <button type="button" class="flag-btn" onclick="toggleFeedbackDrawer('${cardUid}')">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
                            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
                            <line x1="4" y1="22" x2="4" y2="15"></line>
                        </svg>
                        <span>${t.flagBtn}</span>
                    </button>
                </div>

                <div id="drawer-${cardUid}" class="feedback-drawer">
                    <label style="font-size:13px;font-weight:700;">${t.flagPrompt}</label>
                    <select id="issue-${cardUid}" class="feedback-select">
                        <option value="Terminal or loading bay moved">Terminal or loading bay moved</option>
                        <option value="Signboard label changed">Signboard label or route changed</option>
                        <option value="Road rerouting">Temporary road rerouting</option>
                        <option value="Drop-off landmark inaccurate">Drop-off landmark inaccurate</option>
                    </select>
                    <input type="text" id="note-${cardUid}" class="feedback-input" placeholder="${t.flagPlaceholder}">
                    <button type="button" class="submit-flag-btn" onclick="submitFeedback('${cardUid}', '${opt.legs.map(l => l.route.routeId).join("+")}')">
                        ${t.flagSubmit}
                    </button>
                </div>
            </article>
        `;
    });

    container.innerHTML = html;
}

function renderSignboardPlate(route) {
    const modePrefix = `${route.colorName.toUpperCase()} JEEPNEY`;

    return `
        <div class="signboard-plate" style="background-color:${route.colorHex};color:${route.textInk};">
            <span class="signboard-rivet"></span>
            <div class="signboard-text-wrap">
                <span class="signboard-color-tag">${modePrefix}</span>
                <div class="signboard-route-name">${route.signboardLabel}</div>
            </div>
            <span class="signboard-rivet"></span>
        </div>
    `;
}

function formatWalkingDistance(meters) {
    if (!Number.isFinite(meters) || meters < 25) return "";
    return meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(1)} km`;
}

function getBoardInstruction(route, leg, landmark) {
    const knownInstruction = landmark && route.boardingPoints?.[landmark.id]?.[currentLang];
    const distance = formatWalkingDistance(leg.boardDistance);
    if (knownInstruction) {
        return distance
            ? `${knownInstruction} ${currentLang === "en" ? `Walk about ${distance} to the nearest route point.` : `Maglakad ng mga ${distance} papunta sa pinakamalapit na sakayan.`}`
            : knownInstruction;
    }
    if (leg.boardId) {
        return currentLang === "en"
            ? `Walk about ${distance || "a short distance"} from ${landmark?.name || "your selected landmark"} to board this route.`
            : `Maglakad ng mga ${distance || "kaunting distansya"} mula sa ${landmark?.name || "piniling landmark"} papunta sa rutang ito.`;
    }
    return currentLang === "en"
        ? `Board the next ride at the nearest route point after the transfer (about ${distance || "a short walk"}).`
        : `Sumakay sa susunod na jeep sa pinakamalapit na route point pagkatapos ng lipat (mga ${distance || "kaunting lakad"}).`;
}

function getAlightInstruction(route, leg, landmark, option, isLastLeg) {
    const knownInstruction = landmark && route.dropOffPoints?.[landmark.id]?.[currentLang];
    if (knownInstruction) return knownInstruction;
    if (!isLastLeg) {
        const transferDistance = formatWalkingDistance(option.transferDistance);
        return currentLang === "en"
            ? `Get off at the nearest transfer point, then walk about ${transferDistance || "a short distance"} to the next route.`
            : `Bumaba sa pinakamalapit na transfer point, saka maglakad ng mga ${transferDistance || "kaunting distansya"} papunta sa susunod na ruta.`;
    }
    return currentLang === "en"
        ? `Get off at the nearest route point, then walk to ${landmark?.name || "your destination"}.`
        : `Bumaba sa pinakamalapit na route point, saka maglakad papunta sa ${landmark?.name || "destinasyon"}.`;
}

function renderTimelineSteps(option) {
    const t = UI_STRINGS[currentLang];
    let stepsHtml = "";

    option.legs.forEach((leg, legIdx) => {
        const r = leg.route;
        const boardLm = getLandmarkById(leg.boardId);
        const alightLm = getLandmarkById(leg.alightId);
        const isLastLeg = legIdx === option.legs.length - 1;
        const boardLabel = boardLm?.name || (legIdx === 0 ? "Nearest route boarding point" : "Transfer boarding point");
        const alightLabel = alightLm?.name || (isLastLeg ? "Nearest route drop-off point" : "Transfer point");
        const boardInstruction = getBoardInstruction(r, leg, boardLm);
        const alightInstruction = getAlightInstruction(r, leg, alightLm, option, isLastLeg);

        // Intermediate pass-by stops remain useful when a route record has them.
        const i1 = r.stops.indexOf(leg.boardId);
        const i2 = r.stops.indexOf(leg.alightId);
        let intermediateIds = [];
        if (i1 !== -1 && i2 !== -1) {
            const slice = i1 < i2 ? r.stops.slice(i1 + 1, i2) : r.stops.slice(i2 + 1, i1).reverse();
            intermediateIds = slice;
        }

        // Step: board
        stepsHtml += `
            <div class="timeline-step">
                <div class="timeline-rail">
                    <div class="step-node" style="background-color:#008542;color:#FFFFFF;">${legIdx === 0 ? "A" : "T"}</div>
                    <div class="step-line"></div>
                </div>
                <div class="step-content">
                    <div class="step-kicker">${legIdx === 0 ? t.stepBoard : t.stepBoardNext}</div>
                    <div class="step-headline">${boardLabel}</div>
                    <div class="step-detail-box">${boardInstruction}</div>
                </div>
            </div>
        `;

        // Step: ride and pass-by landmarks
        const rideHeadline = currentLang === "en"
            ? `Ride ${r.colorName} ${r.transportType} ("${r.signboardLabel}")`
            : `Sakyan ang ${r.colorName} ${r.transportType} ("${r.signboardLabel}")`;

        const passByHtml = intermediateIds.length > 0
            ? `<div class="pass-by-stops">${intermediateIds.map(id => `<span class="stop-tag">Via ${getLandmarkById(id)?.shortName || id}</span>`).join("")}</div>`
            : "";

        stepsHtml += `
            <div class="timeline-step">
                <div class="timeline-rail">
                    <div class="step-node" style="background-color:${r.colorHex};color:${r.textInk};">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </div>
                    <div class="step-line" style="background-color:${r.colorHex};"></div>
                </div>
                <div class="step-content">
                    <div class="step-kicker">${t.stepRide}</div>
                    <div class="step-headline">${rideHeadline}</div>
                    ${passByHtml}
                </div>
            </div>
        `;

        // Step: transfer or final drop-off
        stepsHtml += `
            <div class="timeline-step">
                <div class="timeline-rail">
                    <div class="step-node" style="background-color:${isLastLeg ? "#CE1126" : "#FCD116"};color:${isLastLeg ? "#FFFFFF" : "#1A1A1A"};">
                        ${isLastLeg ? "B" : "T"}
                    </div>
                    <div class="step-line"></div>
                </div>
                <div class="step-content">
                    <div class="step-kicker">${isLastLeg ? t.stepGetOff : t.stepTransfer}</div>
                    <div class="step-headline">${alightLabel}</div>
                    <div class="step-detail-box">${alightInstruction}</div>
                </div>
            </div>
        `;
    });

    return stepsHtml;
}
