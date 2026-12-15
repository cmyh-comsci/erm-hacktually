// Geometry-aware Jeepney route matching using the supplied GeoJSON lines.
const ROUTE_BOARDING_THRESHOLD_METERS = 750;
const ROUTE_TRANSFER_THRESHOLD_METERS = 350;
const EARTH_RADIUS_METERS = 6371008.8;

function toRadians(value) {
    return value * Math.PI / 180;
}

function distanceBetweenPoints(a, b) {
    const lat1 = toRadians(a[0]);
    const lat2 = toRadians(b[0]);
    const dLat = lat2 - lat1;
    const dLng = toRadians(b[1] - a[1]);
    const sinLat = Math.sin(dLat / 2);
    const sinLng = Math.sin(dLng / 2);
    const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng;
    return 2 * EARTH_RADIUS_METERS * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function getGeoJSONLineCoordinates(route) {
    const geojsonId = ROUTE_GEOJSON_MAP[route.routeId];
    const geojson = geojsonId && geojsonData[geojsonId];
    if (!geojson || !Array.isArray(geojson.features)) return [];

    const lines = [];
    geojson.features.forEach(feature => {
        const geometry = feature && feature.geometry;
        if (!geometry) return;
        if (geometry.type === "LineString" && Array.isArray(geometry.coordinates)) {
            lines.push(geometry.coordinates);
        } else if (geometry.type === "MultiLineString" && Array.isArray(geometry.coordinates)) {
            geometry.coordinates.forEach(line => lines.push(line));
        }
    });
    return lines.filter(line => line.length >= 2);
}

// Project a [latitude, longitude] point onto one GeoJSON [longitude, latitude] line.
function projectPointToLine(point, coordinates) {
    if (!Array.isArray(point) || point.length < 2 || !Array.isArray(coordinates) || coordinates.length < 2) {
        return null;
    }

    const metersPerDegreeLat = 110574;
    const metersPerDegreeLng = 111320 * Math.cos(toRadians(point[0]));
    let best = null;
    let distanceAlong = 0;

    for (let i = 0; i < coordinates.length - 1; i += 1) {
        const a = coordinates[i];
        const b = coordinates[i + 1];
        if (!Array.isArray(a) || !Array.isArray(b) || a.length < 2 || b.length < 2) continue;

        const ax = (a[0] - point[1]) * metersPerDegreeLng;
        const ay = (a[1] - point[0]) * metersPerDegreeLat;
        const bx = (b[0] - point[1]) * metersPerDegreeLng;
        const by = (b[1] - point[0]) * metersPerDegreeLat;
        const dx = bx - ax;
        const dy = by - ay;
        const segmentLengthSquared = dx * dx + dy * dy;
        const t = segmentLengthSquared === 0
            ? 0
            : Math.max(0, Math.min(1, (-(ax * dx + ay * dy)) / segmentLengthSquared));
        const projectedX = ax + dx * t;
        const projectedY = ay + dy * t;
        const projectedPoint = [
            point[0] + projectedY / metersPerDegreeLat,
            point[1] + projectedX / metersPerDegreeLng
        ];
        const distance = Math.hypot(projectedX, projectedY);
        const segmentLength = distanceBetweenPoints([a[1], a[0]], [b[1], b[0]]);

        if (!best || distance < best.distance) {
            best = {
                point: projectedPoint,
                distance,
                position: distanceAlong + segmentLength * t,
                segmentIndex: i,
                t,
                lineCoordinates: coordinates
            };
        }
        distanceAlong += segmentLength;
    }

    return best;
}

function nearestPointOnRoute(route, point) {
    const lines = getGeoJSONLineCoordinates(route);
    let best = null;
    lines.forEach((line, lineIndex) => {
        const projection = projectPointToLine(point, line);
        if (projection && (!best || projection.distance < best.distance)) {
            best = { ...projection, lineIndex };
        }
    });
    return best;
}

function findClosestRouteLines(routeA, routeB) {
    const linesA = getGeoJSONLineCoordinates(routeA);
    const linesB = getGeoJSONLineCoordinates(routeB);
    let best = null;

    linesA.forEach((lineA, lineIndexA) => {
        linesB.forEach((lineB, lineIndexB) => {
            const consider = (point, projectOnA) => {
                const projection = projectOnA ? projectPointToLine(point, lineA) : projectPointToLine(point, lineB);
                if (!projection) return;
                const candidate = projectOnA
                    ? { projectionA: projection, projectionB: projectPointToLine(point, lineB) }
                    : { projectionA: projectPointToLine(point, lineA), projectionB: projection };
                if (!candidate.projectionA || !candidate.projectionB) return;
                const distance = distanceBetweenPoints(candidate.projectionA.point, candidate.projectionB.point);
                if (!best || distance < best.distance) {
                    best = { ...candidate, distance, lineIndexA, lineIndexB };
                }
            };

            lineA.forEach(coordinate => consider([coordinate[1], coordinate[0]], true));
            lineB.forEach(coordinate => consider([coordinate[1], coordinate[0]], false));
        });
    });

    return best;
}

function makeLeg(route, boardId, alightId, boardProjection, alightProjection) {
    return {
        route,
        boardId,
        alightId,
        boardPoint: boardProjection.point,
        alightPoint: alightProjection.point,
        boardDistance: boardProjection.distance,
        alightDistance: alightProjection.distance,
        boardProjection,
        alightProjection,
        lineCoordinates: boardProjection.lineCoordinates
    };
}

function makeDirectOption(route, originId, destinationId, originProjection, destinationProjection) {
    const endpointDistance = originProjection.distance + destinationProjection.distance;
    const rideDistance = Math.abs(destinationProjection.position - originProjection.position);
    return {
        isDirect: true,
        score: endpointDistance + rideDistance * 0.001,
        legs: [makeLeg(route, originId, destinationId, originProjection, destinationProjection)]
    };
}

function computeConnections(originId, destId) {
    if (originId === destId) return { status: "same", options: [] };

    const origin = getLandmarkById(originId);
    const destination = getLandmarkById(destId);
    if (!origin || !destination) return { status: "none", options: [] };

    const routes = SAKAY_KULIAT_DATA.routes.filter(route => route.transportType === "Jeepney");
    const routeProjections = routes.map(route => ({
        route,
        origin: nearestPointOnRoute(route, origin.coords),
        destination: nearestPointOnRoute(route, destination.coords)
    })).filter(item => item.origin || item.destination);

    const directOptions = routeProjections
        .filter(item => item.origin && item.destination
            && item.origin.lineCoordinates === item.destination.lineCoordinates
            && item.origin.distance <= ROUTE_BOARDING_THRESHOLD_METERS
            && item.destination.distance <= ROUTE_BOARDING_THRESHOLD_METERS)
        .map(item => makeDirectOption(item.route, originId, destId, item.origin, item.destination))
        .sort((a, b) => a.score - b.score);

    if (directOptions.length) {
        return { status: "found", options: directOptions.slice(0, 2) };
    }

    const transferOptions = [];
    routeProjections.forEach(first => {
        if (!first.origin || first.origin.distance > ROUTE_BOARDING_THRESHOLD_METERS) return;
        routeProjections.forEach(second => {
            if (first.route.routeId === second.route.routeId) return;
            if (!second.destination || second.destination.distance > ROUTE_BOARDING_THRESHOLD_METERS) return;

            const routePair = findClosestRouteLines(first.route, second.route);
            if (!routePair || routePair.distance > ROUTE_TRANSFER_THRESHOLD_METERS) return;

            const transferPoint = [
                (routePair.projectionA.point[0] + routePair.projectionB.point[0]) / 2,
                (routePair.projectionA.point[1] + routePair.projectionB.point[1]) / 2
            ];
            const score = first.origin.distance + second.destination.distance
                + routePair.distance + routePair.projectionA.position * 0.001;
            transferOptions.push({
                isDirect: false,
                transferPoint,
                transferDistance: routePair.distance,
                score,
                legs: [
                    makeLeg(first.route, originId, null, first.origin, routePair.projectionA),
                    makeLeg(second.route, null, destId, routePair.projectionB, second.destination)
                ]
            });
        });
    });

    const uniqueTransfers = [];
    const seenPairs = new Set();
    transferOptions.sort((a, b) => a.score - b.score).forEach(option => {
        const key = option.legs.map(leg => leg.route.routeId).join("->");
        if (!seenPairs.has(key)) {
            seenPairs.add(key);
            uniqueTransfers.push(option);
        }
    });

    return {
        status: uniqueTransfers.length ? "found" : "none",
        options: uniqueTransfers.slice(0, 2)
    };
}
