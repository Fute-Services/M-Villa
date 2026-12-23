# Assets taken from the reference tour

Per the project owner's instruction, media was downloaded from https://danube.discoverin360.com/Greenz_3/ (the owner stated they hold the rights). They are local copies for this learning project; do not redistribute.

| Project file | Source in the reference | Notes |
|---|---|---|
| `public/scenes/home-day.jpg` | `panorama_06000260_…` (flat panorama, level 0 tiles) | Stitched and cropped from 512px tiles, 3890x2190 |
| `public/scenes/home-night.jpg` | `panorama_00ED6507_…` | Night view |
| `public/scenes/amenities-day.jpg` | `panorama_9A71A562_…` | 5763x3220 |
| `public/scenes/inventory-day.jpg` | `panorama_AFC8F454_…` | 5627x3149 |
| `public/fonts/Outfit-Variable.woff2` | Google Fonts (open licence), latin subset | Landing text |
| `public/brochure/slide-00…54.webp` | Hiranandani Sands Brochure Plots Sector Final.pdf (supplied by the owner) | Brochure pages, 1200px high |
| `public/location/map.mp4`, `map-poster.webp` | the owner's Coral Reserve site (project-alibaug.vercel.app) | Location page video |
| `public/fonts/InstrumentSans-Variable.woff2` | Google Fonts (OFL), copied from the Hiranandani Sands site | Side navigation labels |
| `public/brand/hiranandani-logo.webp`, `hiranandani-mark.png` | the owner's Alibaug page (`Hiranandani-communities-logo-*.webp`); the mark is its left 520x464 crop | The mark replaces the Greenz by Danube logo on the (unused) Mapbox marker; the full logo is no longer used in the app. White text: only shows on dark backgrounds |
| `public/icons/*.png` | `skin/*` | Menu, hub, social and control icons |
| `public/fonts/*.woff2` | `fonts/*` | PresicavRg-Bold, Poppins, Montserrat |
| `public/fonts/Marcellus-Regular.woff2` | Google Fonts (OFL), copied from the Hiranandani Sands site | Project name in the top-left corner |

## Not included yet
- **Street View**: removed at the owner's request.
- **Night variants** of Amenities and Inventory (none were found in the tour).
- **Hub-to-slide mapping** (Wellness to slide 14, and so on) is matched by slide title, not taken from the live site.
- **Weather**: the reference shows a weather card on Home; removed here at the owner's request.
- **Location map**: the page shows the map video; the Mapbox map (`MapboxMap.tsx`) is no longer used.
