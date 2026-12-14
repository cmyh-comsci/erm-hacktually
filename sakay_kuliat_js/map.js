// Route manifest — single source of truth for route IDs, names, and colors
const ROUTE_MANIFEST = [
  { id: 'capaya', name: 'Capaya - Angeles', color: '#D6336C' },
  { id: 'sapangbato', name: 'Sapangbato - Angeles', color: '#80182C' },
  { id: 'carmenville', name: 'Carmenville - Angeles', color: '#D95D1E' },
  { id: 'pampang', name: 'Pampang - SM Telabastagan', color: '#EAB308' },
  { id: 'marisol', name: 'Marisol - Pampang', color: '#1E7E3E' },
  { id: 'pandan', name: 'Pandan - Angeles', color: '#1D5BBF' },
  { id: 'checkpoint-hau', name: 'Checkpoint - Holy Angel Univ', color: '#8E7CC3' },
  { id: 'balibago', name: 'Checkpoint - HAU - Balibago', color: '#6E767D' },
  { id: 'hensonville', name: 'Checkpoint - Hensonville', color: '#F4F4F0' },
  { id: 'friendship', name: 'Friendship Highway', color: '#D8B480' },
  // Add the 2 missing routes from spec when data exists:
  // { id: 'green', name: 'Green Route', color: '#1E7E3E' },
  // { id: 'steel', name: 'Steel Route', color: '#5B7083' },
];

var map = L.map('map');
map.setView([15.1444, 120.5889], 13); // Angeles City, Philippines

// Minimalistic basemap
L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
  {
    attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
    maxZoom: 16     // Limit zoom to avoid showing blank tiles (Esri's basemap only goes up to zoom 16)
  }
).addTo(map);

// Get route color from CSS custom property (falls back to manifest color)
function getRouteColor(routeId) {
  const cssVar = `--route-${routeId}`;
  const val = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
  if (val) return val;
  const route = ROUTE_MANIFEST.find(r => r.id === routeId);
  return route?.color || '#333';
}

// Load all routes in parallel from data/*.geojson
async function loadAllRoutes() {
  const routeLayers = {};

  const results = await Promise.allSettled(
    ROUTE_MANIFEST.map(route =>
      fetch(`data/${route.id}.geojson`)
        .then(r => {
          if (!r.ok) throw new Error(`${route.id}: ${r.status}`);
          return r.json();
        })
        .then(geojson => ({ route, geojson }))
    )
  );

  results.forEach((result, i) => {
    if (result.status === 'fulfilled') {
      const { route, geojson } = result.value;
      const layer = L.geoJSON(geojson, {
        style: () => ({
          color: route.color,
          weight: 4,
          opacity: 0.85
        }),
        onEachFeature: (feature, layer) => {
          layer.bindPopup(`
            <strong>${route.name}</strong><br>
            🚩 ${route.start || '—'}<br>
            📍 ${feature.properties.drops || '—'}
          `);
        }
      }).addTo(map);
      routeLayers[route.id] = layer;
    } else {
      console.warn('Failed to load route:', ROUTE_MANIFEST[i].id, result.reason);
    }
  });

  // Fit map to all loaded routes
  const allLayers = Object.values(routeLayers);
  if (allLayers.length) {
    const bounds = L.featureGroup(allLayers).getBounds();
    map.fitBounds(bounds.pad(0.05));
  }

  return routeLayers;
}

// Initialize
loadAllRoutes();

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