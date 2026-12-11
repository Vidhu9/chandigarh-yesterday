#!/usr/bin/env bash
# merge_and_tile.sh — warp one or more scans (each with its own GCP file),
# mosaic them, clip to the city, and cut XYZ tiles for one era.
#
#   ./tools/merge_and_tile.sh <layer-id> <zoom> <scan1> <gcp1> [<scan2> <gcp2> ...]
#   ./tools/merge_and_tile.sh soi-1915 10-16 scans/soi-53b13-1915.jpg tools/gcps/soi-53b13-1915.txt \
#                                            scans/soi-53b14-1914.jpg tools/gcps/soi-53b14-1914.txt
#
# A GCP file of "-" means the scan is already a georeferenced GeoTIFF (e.g. from QGIS).
# GCP file format, one point per line:  pixel_x  pixel_y  lon  lat   (# = comment)
#
# Output: tiles/<layer-id>/{z}/{x}/{y}.<ext> + tiles/<layer-id>/meta.json
# meta.json is what index.html reads to decide whether to show the era.
#
# Env overrides:
#   CLIP_TE="76.65 30.62 76.95 30.82"  clip box in lon/lat (keeps tiles small)
#   TILE_FORMAT=webp|png               default webp (~4x smaller than png)
#   TILES_DIR=tiles                    output root (the self-test points this elsewhere)
#   PROCESSES=4
# Credit line for the panel: tools/credits/<layer-id>.txt (optional, one line of HTML).
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

LAYER_ID="${1:?usage: $0 <layer-id> <zoom e.g. 10-16> <scan> <gcp|-> [<scan> <gcp|-> ...]}"
ZOOM="${2:?zoom range, e.g. 10-16}"
shift 2
(( $# >= 2 && $# % 2 == 0 )) || { echo "need <scan> <gcp> pairs" >&2; exit 2; }

CLIP_TE="${CLIP_TE:-76.5 30.5 77 31}"
ENHANCE="${ENHANCE:-1}"          # 1 = even out paper colour and contrast per sheet
WEBP_QUALITY="${WEBP_QUALITY:-88}"
TILE_FORMAT="${TILE_FORMAT:-webp}"
TILES_DIR="${TILES_DIR:-tiles}"
PROCESSES="${PROCESSES:-4}"
OUT_DIR="${TILES_DIR}/${LAYER_ID}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
read -r -a TE <<<"$CLIP_TE"

# A Python that has the GDAL bindings (the default python3 can be a newer
# version than the one GDAL was built for).
GDAL_PY=""
for py in python3 python3.12 python3.11 python3.10; do
  command -v "$py" >/dev/null && "$py" -c "from osgeo import gdal" 2>/dev/null && { GDAL_PY="$py"; break; }
done

echo "==> Era ${LAYER_ID}, zoom ${ZOOM}, clip ${CLIP_TE}"
WARPED=()
i=0
while (( $# )); do
  SCAN="$1"; GCP="$2"; shift 2; i=$((i+1))
  [[ -f "$SCAN" ]] || { echo "missing scan: $SCAN" >&2; exit 1; }
  if [[ "$GCP" == "-" ]]; then
    SRC="$SCAN"; TPS=(); CUT=(); FOOT_TE=()
  else
    GCP_ARGS=()
    while read -r px py lon lat _; do
      [[ -z "${px:-}" || "$px" == \#* ]] && continue
      GCP_ARGS+=(-gcp "$px" "$py" "$lon" "$lat")
    done < "$GCP"
    n=$(( ${#GCP_ARGS[@]} / 5 ))
    (( n >= 4 )) || { echo "$GCP has $n points; need at least 4" >&2; exit 1; }
    echo "  [$i] $SCAN with $n GCPs"
    IN="$SCAN"
    if [[ "$ENHANCE" == 1 && -n "$GDAL_PY" ]]; then
      # Map each band's ink level and paper colour to one common ink and one
      # warm paper, so faded, yellowed and grey prints sit together.
      IFS=';' read -r B1 B2 B3 < <("$GDAL_PY" -I "$(dirname "$0")/levels.py" "$SCAN")
      INK=(30 28 24); PAPER=(244 238 224); SC=(); k=0
      for b in "$B1" "$B2" "$B3"; do
        read -r lo hi <<<"$b"; SC+=("-scale_$((k+1))" "$lo" "$hi" "${INK[$k]}" "${PAPER[$k]}"); k=$((k+1))
      done
      gdal_translate -q -ot Byte -b 1 -b 2 -b 3 "${SC[@]}" -of GTiff "$SCAN" "$WORK/lev$i.tif"
      IN="$WORK/lev$i.tif"
    fi
    gdal_translate -q -of GTiff -a_srs EPSG:4326 "${GCP_ARGS[@]}" "$IN" "$WORK/gcp$i.tif"
    SRC="$WORK/gcp$i.tif"
    # Thin plate spline needs well-spread points; with only the 4 corners a
    # first-order polynomial is steadier.
    if (( n >= 6 )); then TPS=(-tps); else TPS=(-order 1); fi
    # The GCPs sit on the sheet's neatline and graticule, so their lon/lat box
    # is the map face. Cut to it so the margins (title, legend, stamps) of one
    # sheet never cover the map face of the next.
    read -r W S E N < <(grep -Ev '^\s*(#|$)' "$GCP" | awk 'NR==1{w=e=$3;s=n=$4}
      {if($3<w)w=$3; if($3>e)e=$3; if($4<s)s=$4; if($4>n)n=$4} END{print w,s,e,n}')
    printf '{"type":"FeatureCollection","features":[{"type":"Feature","properties":{},"geometry":{"type":"Polygon","coordinates":[[[%s,%s],[%s,%s],[%s,%s],[%s,%s],[%s,%s]]]}}]}' \
      "$W" "$S" "$E" "$S" "$E" "$N" "$W" "$N" "$W" "$S" > "$WORK/cut$i.geojson"
    CUT=(-cutline "$WORK/cut$i.geojson"); FOOT_TE=(-te "$W" "$S" "$E" "$N")
  fi
  # Scans are RGB or paletted; -dstalpha makes the collar transparent so
  # adjoining sheets mosaic cleanly.
  gdalwarp -q -overwrite -t_srs EPSG:3857 "${TPS[@]}" -r cubic \
           -te "${TE[@]}" -te_srs EPSG:4326 \
           "${CUT[@]}" -dstalpha -co COMPRESS=DEFLATE -co TILED=YES \
           "$SRC" "$WORK/warped$i.tif"
  WARPED+=("$WORK/warped$i.tif")
  # Footprint of the whole scan (no clip), for meta.json bounds.
  gdalwarp -q -overwrite -of VRT -t_srs EPSG:4326 "${TPS[@]}" "${FOOT_TE[@]}" "$SRC" "$WORK/foot$i.vrt"
  gdalinfo -json "$WORK/foot$i.vrt" > "$WORK/foot$i.json"
done

gdalbuildvrt -q "$WORK/mosaic.vrt" "${WARPED[@]}"

echo "==> Tiling into ${OUT_DIR} (${TILE_FORMAT})"
rm -rf "$OUT_DIR"; mkdir -p "$OUT_DIR"
TILE_ARGS=(--xyz --webviewer=none --exclude --processes="$PROCESSES" -z "$ZOOM" -r lanczos)
if [[ "$TILE_FORMAT" == webp ]]; then
  TILE_ARGS+=(--tiledriver=WEBP --webp-quality="$WEBP_QUALITY"); EXT=webp
else
  EXT=png
fi
G2T="$(command -v gdal2tiles.py || command -v gdal2tiles)"
if [[ -n "$GDAL_PY" ]]; then "$GDAL_PY" "$G2T" "${TILE_ARGS[@]}" "$WORK/mosaic.vrt" "$OUT_DIR" >/dev/null
else "$G2T" "${TILE_ARGS[@]}" "$WORK/mosaic.vrt" "$OUT_DIR" >/dev/null; fi
rm -f "$OUT_DIR/tilemapresource.xml"

# meta.json: real data bounds (lon/lat), zooms, format, credit.
CREDIT_FILE="tools/credits/${LAYER_ID}.txt"
CREDIT=""; [[ -f "$CREDIT_FILE" ]] && CREDIT="$(grep -v '^\s*#' "$CREDIT_FILE" | tr '\n' ' ' | sed 's/ *$//')"
python3 -I - "$ZOOM" "$EXT" "$CREDIT" "$LAYER_ID" "$CLIP_TE" "$WORK"/foot*.json > "$OUT_DIR/meta.json" <<'PY'
import json, sys
zoom, ext, credit, lid, clip, *feet = sys.argv[1:]
cw, cs, ce, cn = map(float, clip.split())
xs, ys = [], []
for f in feet:
    ring = json.load(open(f))["wgs84Extent"]["coordinates"][0]
    xs += [p[0] for p in ring]; ys += [p[1] for p in ring]
# data bounds = union of scan footprints, intersected with the clip box
w, s, e, n = max(min(xs), cw), max(min(ys), cs), min(max(xs), ce), min(max(ys), cn)
if w >= e or s >= n:
    sys.exit("scans do not overlap the clip box — check the GCP lon/lat values")
lo, hi = (int(z) for z in zoom.split("-"))
print(json.dumps({"id": lid, "minzoom": lo, "maxzoom": hi, "format": ext,
                  "bounds": [round(w, 5), round(s, 5), round(e, 5), round(n, 5)],
                  "credit": credit}, indent=2))
PY
echo "==> $(find "$OUT_DIR" -type f -name "*.$EXT" | wc -l) tiles, $(du -sh "$OUT_DIR" | cut -f1)"
cat "$OUT_DIR/meta.json"
