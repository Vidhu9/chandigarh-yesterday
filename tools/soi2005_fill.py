"""Trim the pale rim off a sheet's map face, then grow the face a few pixels
into its masked collar, so neighbouring sheets meet without a hairline
gap where their edges fall between pixels. Writes an RGBA GeoTIFF: colour stretched outward from the
face edge, alpha = the face grown by the same number of pixels."""
import sys
import numpy as np
from osgeo import gdal
gdal.UseExceptions()
src, dst, grow = sys.argv[1], sys.argv[2], int(sys.argv[3])
s = gdal.Open(src)
W, H = s.RasterXSize, s.RasterYSize
d = gdal.GetDriverByName("GTiff").Create(dst, W, H, 4, gdal.GDT_Byte,
                                          ["COMPRESS=DEFLATE", "TILED=YES", "ALPHA=YES"])
d.SetGeoTransform(s.GetGeoTransform()); d.SetProjection(s.GetProjection())
mask = s.GetRasterBand(1).GetMaskBand().ReadAsArray() > 0
# The face's outermost pixels are a pale anti-aliased rim; drop them first.
TRIM = 3
for _ in range(TRIM):
    e = mask.copy()
    e[1:, :] &= mask[:-1, :]; e[:-1, :] &= mask[1:, :]
    e[:, 1:] &= mask[:, :-1]; e[:, :-1] &= mask[:, 1:]
    mask = e
mask = mask.astype(np.uint8) * 255
m = gdal.GetDriverByName("MEM").Create("", W, H, 1, gdal.GDT_Byte)
for i in (1, 2, 3):
    b = d.GetRasterBand(i)
    b.WriteArray(s.GetRasterBand(i).ReadAsArray())
    m.GetRasterBand(1).WriteArray(mask)
    gdal.FillNodata(b, m.GetRasterBand(1), grow + TRIM, 0)
alpha = mask > 0
for _ in range(grow + TRIM):   # 4-neighbour dilation, one pixel per pass
    g = alpha.copy()
    g[1:, :] |= alpha[:-1, :]; g[:-1, :] |= alpha[1:, :]
    g[:, 1:] |= alpha[:, :-1]; g[:, :-1] |= alpha[:, 1:]
    alpha = g
d.GetRasterBand(4).WriteArray(alpha.astype(np.uint8) * 255)
d.GetRasterBand(4).SetColorInterpretation(gdal.GCI_AlphaBand)
d = None
print(f"{dst}: face grown by {grow} px")
