var map = L.map('map');
map.setView([15.1444, 120.5889], 13); // Angeles City, Philippines

/* Default OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);
*/

// Minimalistic
L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
  {
    attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
    maxZoom: 16
  }
).addTo(map);

// Get route color from CSS custom property (falls back to hardcoded if missing)
function getRouteColor(routeId) {
  const cssVar = `--route-${routeId}`;
  const val = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
  return val || '#333'; // fallback
}

// Load the GeoJSON data for the route (YELLOW JEEP - PAMPANG)
fetch('data/yellow-pampang.geojson')
  .then(r => r.json())
  .then(data => L.geoJSON(data, {
    style: f => ({
      color: getRouteColor(f.properties.routeId),
      weight: 4,
      opacity: 1
    })
  }).addTo(map));

// Theme toggle example - call this to switch themes
function setTheme(theme) { // 'light' | 'dark' | 'auto'
  document.documentElement.dataset.theme = theme;
  // Refresh route colors on map
  map.eachLayer(layer => {
    if (layer.feature?.properties?.routeId) {
      layer.setStyle({ color: getRouteColor(layer.feature.properties.routeId) });
    }
  });
}