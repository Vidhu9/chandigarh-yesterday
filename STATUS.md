# Status — updated 2026-12-10

## Done
- App: eras appear only once their tiles exist; dev banner only with `?dev`;
  public site shows only verified villages (none yet); per-era credits;
  panel starts collapsed on phones
- Pipeline: warp clipped to the city, WebP tiles, meta.json per era;
  verified end to end on a synthetic scan (`tools/selftest.sh`)
- Frontend checks: 35 headless checks, including the real built tiles, pass (`npm test`)
- Compare: swipe divider by default (picked era left, today or any other era right),
  Fade mode with an opacity slider (80%), era timeline at the bottom
  (oldest first), start view on the Capital Project villages, zoom capped
  two levels past each scan's own detail
- Code rebuilt from the September bundle; fetch/merge scripts and GCP
  templates rewritten (the zip itself couldn't be recovered)
- 1915 layer built: SoI 53 B/9, 10, 13, 14 georeferenced on 16 graticule
  crossings each, cut to the neatline, tiled z10–14 over the full four-sheet extent 76.5–77E, 30.5–31N (932 WebP tiles, 21 MB) with per-sheet contrast levels, cubic warp and lanczos tiling.
  Sheet seams meet within about 100–150 m; Kalka station lands within about
  100 m of its modern position, so no datum shift is applied

- 1955 layer built: AMS NH 43-8 (Edition 1-AMS) corners confirmed on the
  printed graticule; 35 GCPs from a Transverse Mercator fit of the neatline
  (checked against an interior 15' cross to 1 px); tiled z9–12 over the same extent (82 tiles).
  The scan is ~57 m/px, so this layer is soft when zoomed in

- 1960 layer built (Dec 11): SoI 53 B/14 7th ed. 1960 and 53 B/9 5th ed. 1961
  (licensing rule moved to "60+ years old" on Vidhu's say), 16 line-fit GCPs
  each, tiled z10–14. Burail, Mani Majra and Sukhna Choe line up with 1915.
  53 B/10 (1957) and 53 B/13 (1951) exist only inside the big 53 Quad zip
  (Zenodo 18139478), so the 1914-15 sheets of the same series fill those
  two quarters (stated in the note and credit)
- Look (Dec 11, after Vidhu found the patchy 1960 view unpleasant): the old
  side of the divider sits on plain map paper, never today's map; the view is
  held on the eras' area (min zoom, max bounds); levels.py evens each sheet's
  paper colour and ink to one tone, and all three eras were rebuilt
- Compare any two eras: "Against" picker in the panel and on the divider

## Next
1. Optional: swap in the full-size Zenodo 8395738 originals (the uploads
   were compressed to ~1.4 MB); same GCPs work only if the pixel size matches,
   otherwise re-run the line fit
2. Esri Wayback era (2014 onwards, free with a free ArcGIS developer key)
3. Corona / Hexagon / Landsat eras from USGS EarthExplorer (free login)
4. ?dev on the 1915 era: place the 9 un-located villages; gazetteer-check
   stories and set verified: true one by one
5. Spyglass mode (a round lens of the old map under the pointer)

## Dead ends (don't re-suggest)
- David Rumsey: nothing useful for this area
- Ambala gazetteer scans: fold-out maps missing
- Corona KH-4A: unscanned frames cost $30 — hunt free scans first
