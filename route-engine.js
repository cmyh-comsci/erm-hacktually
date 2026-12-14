// Direct and one-transfer route matching
function computeConnections(originId, destId) {
    if (originId === destId) {
        return { status: "same", options: [] };
    }

    const directOptions = [];
    const transferOptions = [];

    // 1. Check Direct Single-Vehicle Routes
    SAKAY_KULIAT_DATA.routes.forEach(route => {
        if (route.stops.includes(originId) && route.stops.includes(destId)) {
            directOptions.push({
                isDirect: true,
                legs: [
                    { route: route, boardId: originId, alightId: destId }
                ]
            });
        }
    });

    // Prefer Jeepney direct options before Tricycle direct options
    directOptions.sort((a, b) => {
        if (a.legs[0].route.transportType === "Jeepney" && b.legs[0].route.transportType !== "Jeepney") return -1;
        if (a.legs[0].route.transportType !== "Jeepney" && b.legs[0].route.transportType === "Jeepney") return 1;
        return 0;
    });

    // 2. If no direct jeepney exists, compute 1-Transfer Connections
    const hasDirectJeep = directOptions.some(o => o.legs[0].route.transportType === "Jeepney");
    if (!hasDirectJeep) {
        const firstLegCandidates = SAKAY_KULIAT_DATA.routes.filter(r => r.stops.includes(originId));
        const secondLegCandidates = SAKAY_KULIAT_DATA.routes.filter(r => r.stops.includes(destId));

        firstLegCandidates.forEach(r1 => {
            secondLegCandidates.forEach(r2 => {
                if (r1.routeId === r2.routeId) return;
                // Find shared transfer hubs (prioritizing major hubs like Jenra, HAU, Astro Park, Pampang)
                const sharedStops = r1.stops.filter(s => r2.stops.includes(s) && s !== originId && s !== destId);
                if (sharedStops.length > 0) {
                    const preferredHubOrder = ["jenra-mall", "hau", "astro-park", "pampang-market", "holy-rosary", "nepo-mart", "city-hall"];
                    sharedStops.sort((a, b) => {
                        const idxA = preferredHubOrder.indexOf(a);
                        const idxB = preferredHubOrder.indexOf(b);
                        return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
                    });

                    const hubId = sharedStops[0];
                    transferOptions.push({
                        isDirect: false,
                        transferHubId: hubId,
                        legs: [
                            { route: r1, boardId: originId, alightId: hubId },
                            { route: r2, boardId: hubId, alightId: destId }
                        ]
                    });
                }
            });
        });
    }

    // Deduplicate transfer options by route pair
    const uniqueTransfers = [];
    const seenPairs = new Set();
    transferOptions.forEach(opt => {
        const pairKey = `${opt.legs[0].route.routeId}->${opt.legs[1].route.routeId}`;
        if (!seenPairs.has(pairKey)) {
            seenPairs.add(pairKey);
            uniqueTransfers.push(opt);
        }
    });

    const combined = [...directOptions, ...uniqueTransfers].slice(0, 2);
    return {
        status: combined.length > 0 ? "found" : "none",
        options: combined
    };
}
