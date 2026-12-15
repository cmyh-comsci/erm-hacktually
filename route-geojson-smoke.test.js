const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = __dirname;
const context = { console };
vm.createContext(context);

["transit-data.js", "route-map-geojson.js", "route-engine.js"].forEach(file => {
    vm.runInContext(
        fs.readFileSync(path.join(root, "sakay_kuliat_js", file), "utf8"),
        context,
        { filename: file }
    );
});

const routeFiles = [
    "friendship", "balibago", "hensonville", "checkpoint-hau", "marisol",
    "sapangbato", "pandan", "carmenville", "yellow-pampang", "capaya"
];
routeFiles.forEach(id => {
    const data = JSON.parse(fs.readFileSync(path.join(root, "data", `${id}.geojson`), "utf8"));
    vm.runInContext(`geojsonData[${JSON.stringify(id)}] = ${JSON.stringify(data)}`, context);
});

assert.strictEqual(
    vm.runInContext("ROUTE_GEOJSON_MAP['JEEP-YELLOW-10']", context),
    "yellow-pampang",
    "Yellow route should use its dedicated GeoJSON file"
);

const projection = vm.runInContext(
    "projectPointToLine([15.16662, 120.583175], [[120.583175, 15.16662], [120.583204, 15.16647]])",
    context
);
assert(projection && projection.distance < 1, "point-to-line projection should find a nearby line point");

const direct = vm.runInContext("computeConnections('sm-clark', 'friendship')", context);
assert.strictEqual(direct.status, "found");
assert.strictEqual(direct.options[0].legs.length, 1, "nearby endpoints should produce a direct ride");
assert.strictEqual(direct.options[0].legs[0].route.routeId, "JEEP-BEIGE-01");
assert(vm.runInContext("sliceGeoJSONLine(computeConnections('sm-clark', 'friendship').options[0].legs[0].boardProjection, computeConnections('sm-clark', 'friendship').options[0].legs[0].alightProjection).length", context) >= 2);

const transfer = vm.runInContext("computeConnections('friendship', 'nepo-mart')", context);
assert.strictEqual(transfer.status, "found");
assert.strictEqual(transfer.options[0].legs.length, 2, "distant endpoints should use at most one transfer");
assert(transfer.options[0].transferDistance <= 350, "transfer should be within the walking threshold");

const none = vm.runInContext("computeConnections('dau-terminal', 'sm-telabastagan')", context);
assert.strictEqual(none.status, "none", "points outside the supplied route coverage should have no route");

console.log("GeoJSON routing smoke checks passed");
