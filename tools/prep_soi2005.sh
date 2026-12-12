#!/usr/bin/env bash
# prep_soi2005.sh — cut each Survey of India Open Series 1:50,000 GeoTIFF
# (already georeferenced, Web Mercator) to its 15' sheet plus a thin overlap.
# Each sheet's map face is first grown a few pixels into its masked collar,
# so neighbouring sheets meet without a hairline gap at the joins.
# Sheets: 53B/9, 53B/10, 53B/13, 53B/14 (OSM H43K9/K10/K13/K14).
# Then: merge_and_tile.sh soi-2005 10-15 <cut tif> - ...
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
OUT="${PREP_DIR:-scans/soi2005-cut}"; mkdir -p "$OUT"
PAD=0.0003  # degrees (~30 m) of overlap kept beyond each sheet's 15' edge
GROW=8      # pixels the face is grown into the collar (~38 m)
GDAL_PY=""
for py in python3 python3.12 python3.11 python3.10; do
  command -v "$py" >/dev/null && "$py" -c "from osgeo import gdal" 2>/dev/null && { GDAL_PY="$py"; break; }
done
[[ -n "$GDAL_PY" ]] || { echo "needs Python with GDAL bindings" >&2; exit 1; }
cut() { # sheet w s e n
  local w s e n
  w=$(echo "$2 - $PAD" | bc -l); s=$(echo "$3 - $PAD" | bc -l)
  e=$(echo "$4 + $PAD" | bc -l); n=$(echo "$5 + $PAD" | bc -l)
  "$GDAL_PY" -I tools/soi2005_fill.py "scans/soi2005-$1.tif" "$OUT/$1-grown.tif" "$GROW"
  gdalwarp -q -overwrite -te "$w" "$s" "$e" "$n" -te_srs EPSG:4326 -t_srs EPSG:3857 \
    -tr 4.777314267823516 4.777314267823516 -r cubic -srcalpha -dstalpha \
    -co COMPRESS=DEFLATE -co TILED=YES "$OUT/$1-grown.tif" "$OUT/$1.tif"
  rm -f "$OUT/$1-grown.tif"
}
cut 53B_9  76.50 30.75 76.75 31.00
cut 53B_10 76.50 30.50 76.75 30.75
cut 53B_13 76.75 30.75 77.00 31.00
cut 53B_14 76.75 30.50 77.00 30.75
ls -la "$OUT"
