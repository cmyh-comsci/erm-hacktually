// Jeepney-only, direction-aware direct and one-transfer route matching.
// The stop array order represents the direction encoded in each route record.
function computeConnections(originId, destId) {
    if (originId === destId) return { status: "same", options: [] };

    const routes = SAKAY_KULIAT_DATA.routes.filter(route => route.transportType === "Jeepney");
    const directOptions = [];
    const transferOptions = [];

    // A direct journey is valid only when the destination follows the origin
    // in the route's ordered stop list. Never infer reverse-direction service.
    routes.forEach(route => {
        const fromIndex = route.stops.indexOf(originId);
        const toIndex = route.stops.indexOf(destId);
        if (fromIndex !== -1 && toIndex > fromIndex) {
            directOptions.push({
                isDirect: true,
                legs: [{ route, boardId: originId, alightId: destId }]
            });
        }
    });

    // Build one-transfer options using only valid forward segments on both routes.
    const preferredHubOrder = ["jenra-mall", "hau", "astro-park", "pampang-market", "holy-rosary", "nepo-mart", "city-hall"];
    routes.forEach(firstRoute => {
        const originIndex = firstRoute.stops.indexOf(originId);
        if (originIndex === -1) return;

        routes.forEach(secondRoute => {
            if (firstRoute.routeId === secondRoute.routeId) return;
            const destinationIndex = secondRoute.stops.indexOf(destId);
            if (destinationIndex <= 0) return;

            const possibleHubs = firstRoute.stops
                .slice(originIndex + 1)
                .filter(stopId => stopId !== destId && secondRoute.stops.indexOf(stopId) >= 0 && secondRoute.stops.indexOf(stopId) < destinationIndex);

            possibleHubs.sort((a, b) => {
                const aRank = preferredHubOrder.indexOf(a);
                const bRank = preferredHubOrder.indexOf(b);
                return (aRank < 0 ? 99 : aRank) - (bRank < 0 ? 99 : bRank);
            });

            if (possibleHubs.length) {
                const hubId = possibleHubs[0];
                transferOptions.push({
                    isDirect: false,
                    transferHubId: hubId,
                    legs: [
                        { route: firstRoute, boardId: originId, alightId: hubId },
                        { route: secondRoute, boardId: hubId, alightId: destId }
                    ]
                });
            }
        });
    });

    // Prefer direct rides, then remove duplicate route-pair suggestions.
    const uniqueTransfers = [];
    const seenPairs = new Set();
    transferOptions.forEach(option => {
        const key = `${option.legs[0].route.routeId}->${option.legs[1].route.routeId}@${option.transferHubId}`;
        if (!seenPairs.has(key)) {
            seenPairs.add(key);
            uniqueTransfers.push(option);
        }
    });

    const options = [...directOptions, ...uniqueTransfers].slice(0, 2);
    return { status: options.length ? "found" : "none", options };
}
