#!/usr/bin/env python3
# levels.py <scan> — print per-band 1st/99th percentiles of the map face,
# "lo hi;lo hi;lo hi", used by merge_and_tile.sh to even out paper colour
# and ink contrast between sheets printed decades apart.
import sys, numpy as np
from osgeo import gdal
gdal.UseExceptions()
d = gdal.Open(sys.argv[1]); a = d.ReadAsArray()
# map face only (skip margins roughly) for stats
H, W = a.shape[1:]
core = a[:, int(H*.12):int(H*.85), int(W*.08):int(W*.92)]
out=[]
for b in range(3):
    lo, hi = np.percentile(core[b], [1.0, 99.0])
    out.append(f"{lo:.0f} {hi:.0f}")
print(";".join(out))
