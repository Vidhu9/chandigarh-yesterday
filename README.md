# Chandigarh Yesterday

Explore Chandigarh's history through old maps — the villages, streams and roads that existed before Le Corbusier's grid, overlaid on today's city. Inspired by [BLR Yesterday](https://blryesterday.com).

The site is static files: no backend, no build step. Host it anywhere (GitHub Pages here, on the custom domain chandigarhyesterday.com set by the `CNAME` file).

```
chandigarh-yesterday/
├── index.html                 # the whole app (Leaflet; config at the top of the <script>)
├── tiles/<era>/               # generated tile pyramids + meta.json, one folder per era
├── scans/                     # source scans (git-ignored; large)
├── tools/
│   ├── build_all.sh           # builds every era that has scans + filled GCPs
│   ├── merge_and_tile.sh      # scans + GCPs → warp → clip to city → tiles + meta.json
│   ├── georeference_and_tile.sh  # one-scan wrapper (also takes a QGIS GeoTIFF)
│   ├── fetch_zenodo_53b.sh    # downloads SoI 53 B/9, 10, 13, 14 from Zenodo 8395738 + CC BY credit
│   ├── gcp_picker.html        # click neatline corners on a scan → GCP file
│   ├── gcps/*.txt             # GCP files, one per scan (templates with sheet corners)
│   ├── credits/<era>.txt      # credit line shown in the panel once that era is live
│   └── selftest.sh            # pipeline check on a synthetic scan
└── tests/frontend.test.mjs    # headless checks of index.html (npm test)
```

## Licensing rule

Survey of India sheets more than 60 years old may be tiled: Indian copyright on government works runs 60 years from the year after publication, so a 1960 sheet has been public domain since 2021. Newer SoI sheets were link-out only until December 2026, when the site owner chose to tile the 2008–10 Open Series 1:50,000 sheets as the 2005 era (`tools/prep_soi2005.sh`, then `merge_and_tile.sh` with `-` for each pre-georeferenced GeoTIFF). Those sheets carry a printed Government of India copyright notice; the credit line says so. AMS sheets are US government work, public domain. The Zenodo scans are CC BY: the credit line is written from the record's own author list by `fetch_zenodo_53b.sh`.

## Build an era

Needs GDAL 3.6+ (`sudo apt install gdal-bin python3-gdal`).

1. Put the scan in `scans/` (`ams-nh43-8.jpg`, or run `./tools/fetch_zenodo_53b.sh` for the SoI sheets).
2. Fill its GCP file: open `tools/gcp_picker.html`, load the scan, pick the preset, click the four neatline corners (NW → NE → SE → SW) and a few graticule crosses, download into `tools/gcps/`. With 6+ points the warp uses thin plate spline, with 4–5 a first-order polynomial. **Check the corner values against the printed graticule first** — the templates are provisional.
3. `./tools/build_all.sh` (or `./tools/build_all.sh ams-1955`).

Each build warps to EPSG:3857, clips to the city (`CLIP_TE`, default `76.65 30.62 76.95 30.82`), cuts XYZ WebP tiles and writes `tiles/<era>/meta.json` (zooms, data bounds, format, credit). `index.html` only shows an era whose `meta.json` exists, so an unbuilt era never shows a broken button.

## The villages

`VILLAGES` in `index.html` lists the ~24 villages acquired for the Capital Project. Visitors only see villages marked `verified: true` (location checked on the 1915 overlay **and** story checked against the gazetteer). Open the site with `?dev` to see every located village, a banner for eras without tiles, and click-to-copy lat/lng for placing the rest.

The 1915 era is four one-inch sheets: 53 B/13–14 (76°45'–77°E) hold the city centre and the east; 53 B/9–10 (76°30'–76°45'E) hold the western villages (Dadu Majra, Maloya, Palsora, Kajheri, Badheri, Buterla). All four have 1914–15 editions in Zenodo record 8395738 (John Brown, CC BY 4.0); editions under 60 years old are link-out only.

## Test

```bash
./tools/selftest.sh          # GDAL pipeline on a synthetic scan
npm install && npm test      # index.html in headless jsdom: eras, opacity, ?dev, villages, phone width
python3 -m http.server 8000  # then open http://localhost:8000 and http://localhost:8000/?dev
```

## Security

GitHub Pages serves the site over HTTPS and can't send custom headers, so the page sets its own rules in `<head>`:

- **Content Security Policy** (meta tag): code, styles, fonts and pictures load only from this site, Leaflet 1.9.4 on unpkg, Google Fonts and the listed tile servers. A new tile server, font host or outside picture must be added to the policy, or browsers block it. Mind redirects: Esri sends today's satellite tiles on from `clarity.maptiles.arcgis.com` to `wayback.maptiles.arcgis.com`, so the policy allows `*.maptiles.arcgis.com`. After changing the policy, check every era and both timelines in a real browser. `npm test` checks that every tile server, script and stylesheet in the code is allowed.
- **Referrer policy** `strict-origin-when-cross-origin`: outside servers see only the site's address. OpenStreetMap needs that to serve tiles, so don't switch to `no-referrer`.
- Leaflet's script and stylesheet carry Subresource Integrity hashes, so a changed copy on unpkg won't run. Google Fonts CSS can't take a hash (it changes per browser).
- Links that open a new tab use `rel="noopener"`. Address options (`?today=`, `?font=` and the rest) only pick from fixed lists; nothing from the address goes into the page as HTML.
- No secrets, keys or private addresses in the repo or its history (checked Dec 13, 2026). Commits use GitHub's no-reply address.

Not possible on GitHub Pages: response headers such as `frame-ancestors`/`X-Frame-Options` (the site can be shown inside another site's frame) and HSTS on the github.io domain beyond what GitHub sets itself. The site has no logins, forms or stored data, so this matters little.

## Deploy

Push to `main`, then repo Settings → Pages → Deploy from a branch → `main` / root. `.nojekyll` is in place. GitHub Pages is free for public repos; tile folders are clipped and WebP so they stay in the tens of MB.

## Roadmap ideas

- **Swipe/spyglass compare** — `leaflet-side-by-side`.
- **Photo pins** — archival photos in the village popups.
- **The erasure layer** — GeoJSON of the original village boundaries from shajra maps over today's sectors.
- Later eras: Corona 1968, Hexagon 1980, Landsat, Esri Wayback (free frames first).
