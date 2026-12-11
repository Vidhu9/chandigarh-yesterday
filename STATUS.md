# Status — updated 2026-12-11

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
  (checked against an interior 15' cross to 1 px); tiled over the same extent.
  The scan is ~57 m/px, so this layer is soft when zoomed in
- 1955 sharpened (Dec 11): the city part of the scan is enlarged 4x with
  Lanczos plus a light unsharp mask (tools/upscale_ams.py) and tiled z9–14,
  so close zooms no longer show blocks. Real-ESRGAN (x4plus and animevideov3)
  was tested and rejected: it rewrote village names (Mohali came out
  "Aoholl", Burail as "00I0II"). A sharper scan is the only real fix; the one
  online copy found is Western Michigan's LUNA viewer

- 1960 layer (Dec 11): four SoI one-inch sheets, 53 B/13 1951, 53 B/10 1957,
  53 B/14 1960, 53 B/9 1961 (licensing rule "60+ years old" on Vidhu's say),
  16 line-fit GCPs each, tiled z10-14. Roads, rivers and the printed grid
  carry across the joins. The 1951 and 1957 sheets came from Zenodo 10460334
  (single files); the NE sheet predates the city, which the note says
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
4. Villages (Dec 11): 35 verified and public. Each marker sits on the abadi
   read off the 1915 sheet; stories come from The Tribune ("Chandigarh the
   revenant"), Hill Post (2026, first and second phase lists, cross-checked
   against the 1960 sheet), the district administration's village list and
   the 2001 census handbook. 12 more are in VILLAGES with verified: false
   (?dev only): Bara Raipur, Mauli, Faidan, Karsan, Bair Majra, Kanthala,
   Jaipur, Dalheri Rajputan, Fatehgarh, Bajwari Bakhta, Hamirgarh, Chuharpur.
   The old guessed list (wrong spots by up to 2 km, a made-up "Chandigarh
   village") was replaced.
5. Spyglass mode (a round lens of the old map under the pointer)

## Dead ends (don't re-suggest)
- David Rumsey: nothing useful for this area
- Ambala gazetteer scans: fold-out maps missing
- Corona KH-4A: unscanned frames cost $30 — hunt free scans first
