#!/usr/bin/env bash
# build_all.sh — the whole pipeline. Run from anywhere.
#   ./tools/build_all.sh            # build every era whose scans + GCP files are ready
#   ./tools/build_all.sh ams-1955   # just one
# Prereqs: GDAL 3.6+, scans/ populated (AMS by hand, SoI via fetch_zenodo_53b.sh),
#          tools/gcps/*.txt filled via tools/gcp_picker.html
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
ONLY="${1:-}"
filled() { [[ -f "$1" ]] && grep -Ev '^\s*(#|$)' "$1" | wc -l | awk '{exit !($1>=4)}'; }
scan()   { ls scans/"$1".* 2>/dev/null | grep -Ev '\.(txt|md|json|aux\.xml)$' | head -1 || true; }

if [[ -z "$ONLY" || "$ONLY" == ams-1955 ]]; then
  A="$(scan ams-nh43-8)"
  # The scan is ~57 m/px, so the city part is first enlarged 4x (Lanczos +
  # unsharp, no AI) and tiled to z14; without OpenCV fall back to z9-12.
  if [[ -n "$A" && ! -f scans/ams-nh43-8-up4.png ]]; then
    python3 -I tools/upscale_ams.py "$A" scans/ams-nh43-8-up4.png 2>/dev/null || true
  fi
  if [[ -f scans/ams-nh43-8-up4.png ]] && filled tools/gcps/ams-1955-up4.txt; then
    ./tools/merge_and_tile.sh ams-1955 9-14 scans/ams-nh43-8-up4.png tools/gcps/ams-1955-up4.txt
  elif [[ -n "$A" ]] && filled tools/gcps/ams-1955.txt; then
    ./tools/merge_and_tile.sh ams-1955 9-12 "$A" tools/gcps/ams-1955.txt
  else echo "-- ams-1955: need scans/ams-nh43-8.(jpg|tif) + filled tools/gcps/ams-1955.txt"; fi
fi

if [[ -z "$ONLY" || "$ONLY" == soi-1915 ]]; then
  ARGS=()
  for s in soi-53b13-1915 soi-53b14-1914 soi-53b09 soi-53b10; do
    f="$(scan "$s")"
    if [[ -n "$f" ]] && filled "tools/gcps/$s.txt"; then ARGS+=("$f" "tools/gcps/$s.txt")
    elif [[ -n "$f" ]]; then echo "-- soi-1915: $f has no filled tools/gcps/$s.txt, skipping it"; fi
  done
  if (( ${#ARGS[@]} )); then
    ./tools/merge_and_tile.sh soi-1915 10-14 "${ARGS[@]}"
  else echo "-- soi-1915: run tools/fetch_zenodo_53b.sh, then fill tools/gcps/soi-53b1*.txt"; fi
fi
if [[ -z "$ONLY" || "$ONLY" == soi-1960 ]]; then
  ARGS=()
  # The four one-inch sheets around the city, 1951-61.
  for s in soi-53b10-1957 soi-53b13-1951 soi-53b14-1960 soi-53b09-1961; do
    f="$(scan "$s")"
    if [[ -n "$f" ]] && filled "tools/gcps/$s.txt"; then ARGS+=("$f" "tools/gcps/$s.txt"); fi
  done
  if (( ${#ARGS[@]} )); then ./tools/merge_and_tile.sh soi-1960 10-14 "${ARGS[@]}"
  else echo "-- soi-1960: need scans/soi-53b{10-1957,13-1951,14-1960,09-1961}.jpg"; fi
fi
echo "==> tiles/:"; du -sh tiles/*/ 2>/dev/null || echo "   (none yet)"
