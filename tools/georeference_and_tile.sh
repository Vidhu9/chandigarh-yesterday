#!/usr/bin/env bash
# georeference_and_tile.sh — one scan → one era of XYZ tiles.
#
#   ./tools/georeference_and_tile.sh <scan.jpg|tif> <layer-id> [gcp-file] [zoom]
#   ./tools/georeference_and_tile.sh scans/ams-nh43-8.jpg ams-1955 tools/gcps/ams-1955.txt 9-14
#
# Without a GCP file the scan must already be a georeferenced GeoTIFF
# (QGIS: Layer > Georeferencer, Thin Plate Spline, export GeoTIFF).
# The real work happens in merge_and_tile.sh (warp, clip to the city, tile,
# write meta.json); see there for env overrides. Requires GDAL 3.6+.
set -euo pipefail
SCAN="${1:?usage: $0 <scan> <layer-id> [gcp-file] [zoom]}"
LAYER_ID="${2:?usage: $0 <scan> <layer-id> [gcp-file] [zoom]}"
GCP="${3:--}"
ZOOM="${4:-9-14}"
exec "$(dirname "${BASH_SOURCE[0]}")/merge_and_tile.sh" "$LAYER_ID" "$ZOOM" "$SCAN" "$GCP"
