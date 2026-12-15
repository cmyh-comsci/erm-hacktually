## 10 Functional JavaScript Segments of SakayKuliat ##
======================================================

# 1. App Layout and Design System #
`index.html` and `sakay_kuliat_styles.css`
This is the app's visual structure: the header, trip selector, map box, results area, color directory and bottom navigation. The CSS defines the civic color scheme, jeepney colors, fonts and signboard-style cards in a mobile-first layout.

Includes: the <style> block and HTML markup

# 2. Transit Network Data #
`transit-data.js`
This is the app's local database. It holds 15 landmarks with coordinates, and 11 jeepney route records with stops, boarding and drop-off instructions, and verification status.

Includes: `SAKAY_KULIAT_DATA`, `getLandmarkById()`

# 3. App Startup and Saved Preferences #
`app-init.js`
When the page loads, this restores the saved language and last trip, then draws the map, shortcuts, directory and first search result.

Includes: `window.onload`, `restoreSavedState()`, global state variables 

# 4. Bilingual Language Switcher #
`localization.js`
Contains Tagalog (tl) and English (en) interfaces and remembers the choice.

Includes: `UI_STRINGS`, `toggleLanguage()`, `applyLanguageLabels()`

# 5. Trip Selector #
`trip-selector.js`
This fills the origin and destination dropdowns, swaps them, and reruns the search when either changes.

Includes: `populateLocationDropdowns()`, `swapLocations()`, `onLocationChanges()`

# 6. Popular and Recent Trips #
`trip-shortcuts.js`
This shows one-tap buttons for popular trips and up to three recent searches. It also validates stored data before using it.

Includes: `POPULAR_PRESETS, isValidLandmarkId(), getSafeRecentSearches(), saveRecentSearch(), renderPresetsStrip(), applyPreset()`

# 7. Route-Matching Engine #
`route-engine.js`

This serves as the core logic of the application. It matches direct jeepney rides in the listed stop order and searches for one-transfer connections that follow the stop order on both route legs. It returns a maximum of two journey options.

Includes: `computeConnections()`

# 8. Interactive Route Map #
`route-map.js`

This uses Leaflet and OpenStreetMap to display the first available route option, with markers indicating the boarding point (A), transfer point (T), and destination (B). It also allows users to recenter or expand the map.

Includes: `initLeafletMap()`, `updateMapForJourney()`, `centerRouteMap()`, `toggleMapSize()`

# 9. Step-by-Step Journey Guide #
`journey-view.js`

This converts search results into journey cards displaying the jeepney signboard, boarding location, passing stops, and destination. It helps users understand their journey through a step-by-step guide.

Includes: `runRouteSearch()`, `renderSignboardPlate()`, `renderTimelineSteps()`

# 10. Jeepney Color Directory and Navigation #
`color-directory.js`

This displays the available jeepney routes organized by color. Selecting a route automatically loads its first and last stops into the trip finder. It also handles navigation between the two main screens.

Includes: `renderDirectoryView()`, `loadRouteFromDirectory()`, `switchView()`

# 11. Route Issue Reporting #
`route-feedback.js`

This allows users to report outdated route information through a feedback interface and displays a confirmation message after submission. Reports are stored locally in the user's browser and are not transmitted to an external server or received by the developers.

Includes: `toggleFeedbackDrawer()`, `submitFeedback()`, `showToast()`

**Route-data caution:** The supplied route records have no source references or verification dates, so the app marks them as `Needs Review`. Do not change these labels to `Verified` until each route has been checked against a credible local source and the source/date are recorded.
