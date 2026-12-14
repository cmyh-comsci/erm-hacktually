# HTML Structure and Component Reference

This document outlines the different interface areas, their associated CSS classes, HTML IDs, and the files where each component is created.

## 1. Page Structure and Layout

| Area | CSS Classes | HTML IDs | Created In |
|---|---|---|---|
| Page Frame | `app-shell`, `civic-tricolor-bar`, `main-content` | `view-finder`, `view-directory` | `index.html` |
| Header | `app-header`, `brand-lockup`, `brand-emblem`, `brand-title`, `brand-subtitle`, `lang-toggle`, `lang-badge` | `header-subtitle`, `lang-label`, `lang-badge` | `index.html` |
| Bottom Navigation | `bottom-nav`, `nav-tab` | `tab-finder`, `tab-directory`, `nav-finder-text`, `nav-dir-text` | `index.html` |
| Toast Message | `toast-banner` | `toast-banner`, `toast-text` | `index.html` |

## 2. Trip Selection and Shortcuts

| Area | CSS Classes | HTML IDs | Created In |
|---|---|---|---|
| Trip Selector | `selector-panel`, `input-group`, `input-label`, `dot-marker`, `dot-origin`, `dot-dest`, `select-wrapper`, `location-select`, `select-chevron`, `swap-row`, `divider-line`, `swap-btn` | `label-origin`, `label-dest`, `origin-select`, `dest-select`, `btn-swap-text` | `index.html` |
| Trip Shortcuts | `presets-section`, `presets-heading`, `preset-scroll` | `presets-heading`, `preset-strip` | `index.html` |
| Shortcut Buttons | `preset-chip`, `recent-chip` | None | `trip-shortcuts.js` |

## 3. Map Components

| Area | CSS Classes | HTML IDs | Created In |
|---|---|---|---|
| Map | `map-card`, `map-toolbar`, `map-toolbar-title`, `map-actions`, `map-ctrl-btn` | `map-header-text`, `btn-center-map`, `btn-expand-map`, `kuliat-map` | `index.html` |
| Map Pins | `kuliat-block-pin` | None | `route-map.js` |

## 4. Journey and Route Components

| Area | CSS Classes | HTML IDs | Created In |
|---|---|---|---|
| Journey Card | `journey-card`, `journey-card-header`, `journey-type-pill`, `verified-pill`, `journey-body`, `journey-footer`, `route-id-code` | `journey-results-container` (in `index.html`) | `journey-view.js` |
| Signboard | `signboard-plate`, `signboard-rivet`, `signboard-text-wrap`, `signboard-color-tag`, `signboard-route-name` | None | `journey-view.js` |
| Timeline | `timeline-list`, `timeline-step`, `timeline-rail`, `step-node`, `step-line`, `step-content`, `step-kicker`, `step-headline`, `step-detail-box`, `pass-by-stops`, `stop-tag` | None | `journey-view.js` |
| Route Reporting | `flag-btn`, `feedback-drawer`, `feedback-select`, `feedback-input`, `submit-flag-btn` | `drawer-…`, `issue-…`, `note-…` | `journey-view.js` |

## 5. Color Directory Components

| Area | CSS Classes | HTML IDs | Created In |
|---|---|---|---|
| Color Directory Header | `directory-header-box`, `directory-title`, `directory-desc` | `dir-title`, `dir-desc`, `directory-list` | `index.html` |
| Color Directory Cards | `directory-card`, `use-route-btn` (also reuses signboard and stop tags) | None | `color-directory.js` |

---