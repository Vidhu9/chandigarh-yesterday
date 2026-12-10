# Status — updated 2026-12-10

## Done
- App: eras appear only once their tiles exist; dev banner only with `?dev`;
  public site shows only verified villages (none yet); per-era credits;
  panel starts collapsed on phones
- Pipeline: warp clipped to the city, WebP tiles, meta.json per era;
  verified end to end on a synthetic scan (`tools/selftest.sh`)
- Frontend checks: 22 headless checks, including the real built tiles, pass (`npm test`)
- Code rebuilt from the September bundle; fetch/merge scripts and GCP
  templates rewritten (the zip itself couldn't be recovered)
- 1915 layer built: SoI 53 B/9, 10, 13, 14 georeferenced on 16 graticule
  crossings each, cut to the neatline, tiled z10–14 (231 WebP tiles, 3 MB).
  Sheet seams meet within about 100–150 m; Kalka station lands within about
  100 m of its modern position, so no datum shift is applied

- 1955 layer built: AMS NH 43-8 (Edition 1-AMS) corners confirmed on the
  printed graticule; 35 GCPs from a Transverse Mercator fit of the neatline
  (checked against an interior 15' cross to 1 px); tiled z9–12 (20 tiles).
  The scan is ~57 m/px, so this layer is soft when zoomed in

## Next
1. Optional: swap in the full-size Zenodo 8395738 originals (the uploads
   were compressed to ~1.4 MB); same GCPs work only if the pixel size matches,
   otherwise re-run the line fit
2. Real-browser check of alignment (railway, Ghaggar, Sukhna Choe)
3. ?dev on the 1915 era: place the 9 un-located villages; gazetteer-check
   stories and set verified: true one by one
4. Make the repo public and turn on Pages

## Dead ends (don't re-suggest)
- David Rumsey: nothing useful for this area
- Ambala gazetteer scans: fold-out maps missing
- Corona KH-4A: unscanned frames cost $30 — hunt free scans first
