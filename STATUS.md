# Status — updated 2026-12-10

## Done
- App: eras appear only once their tiles exist; dev banner only with `?dev`;
  public site shows only verified villages (none yet); per-era credits;
  panel starts collapsed on phones
- Pipeline: warp clipped to the city, WebP tiles, meta.json per era;
  verified end to end on a synthetic scan (`tools/selftest.sh`)
- Frontend checks: 20 headless checks pass (`npm test`)
- Code rebuilt from the September bundle; fetch/merge scripts and GCP
  templates rewritten (the zip itself couldn't be recovered)
- 1915 layer built: SoI 53 B/9, 10, 13, 14 georeferenced on 16 graticule
  crossings each, cut to the neatline, tiled z10–14 (231 WebP tiles, 3 MB).
  Sheet seams meet within about 100–150 m; Kalka station lands within about
  100 m of its modern position, so no datum shift is applied

## Next
1. AMS NH 43-8 scan into scans/ → confirm corners (76°30'–78°E, 30°–31°N)
   on the printed graticule → fill tools/gcps/ams-1955.txt → build_all
2. Optional: swap in the full-size Zenodo 8395738 originals (the uploads
   were compressed to ~1.4 MB); same GCPs work only if the pixel size matches,
   otherwise re-run the line fit
3. Real-browser check of alignment (railway, Ghaggar, Sukhna Choe)
4. ?dev on the 1915 era: place the 9 un-located villages; gazetteer-check
   stories and set verified: true one by one
5. Make the repo public and turn on Pages

## Dead ends (don't re-suggest)
- David Rumsey: nothing useful for this area
- Ambala gazetteer scans: fold-out maps missing
- Corona KH-4A: unscanned frames cost $30 — hunt free scans first
