"""Where a pet can walk on the ground floor: a 10 cm grid, free where a ray dropped from knee height meets the floor
(or a rug) and nothing above it. Written into pets.json as base64, rows along the page's z."""
import bpy, json, base64, sys, numpy as np
from mathutils import Vector
bpy.ops.wm.open_mainfile(filepath='/home/claude/house/web/build/web_prep.blend')
for o in bpy.data.objects:
    if o.get('cls') == 'outside': o.hide_viewport = True; o.hide_set(True)
dg = bpy.context.evaluated_depsgraph_get(); sc = bpy.context.scene
X0, X1, Y0, Y1, S = 0.0, 22.0, 0.0, 12.0, 0.1
nx, ny = int((X1 - X0) / S), int((Y1 - Y0) / S)
g = np.zeros((ny, nx), np.uint8)
down = Vector((0, 0, -1))
for j in range(ny):
    for i in range(nx):
        x, y = X0 + (i + 0.5) * S, Y0 + (j + 0.5) * S
        hit, loc, n, idx, ob, mw = sc.ray_cast(dg, Vector((x, y, 0.95)), down, distance=1.2)
        if hit and loc.z < 0.045:
            # a second look a little higher: thin rails and legs the first ray slipped past
            ok = True
            for dx, dy in ((0.04, 0), (-0.04, 0), (0, 0.04), (0, -0.04)):
                h2, l2, *_ = sc.ray_cast(dg, Vector((x + dx, y + dy, 0.95)), down, distance=1.2)
                if not h2 or l2.z > 0.045: ok = False; break
            g[j, i] = 1 if ok else 0
# thin upright things (glass partitions, door frames) are missed by rays from above: look sideways between cells too
for j in range(ny):
    for i in range(nx):
        x, y = X0 + (i + 0.5) * S, Y0 + (j + 0.5) * S
        for z in (0.12, 0.45):
            for dvec, (di, dj) in ((Vector((1, 0, 0)), (1, 0)), (Vector((0, 1, 0)), (0, 1))):
                if i + di >= nx or j + dj >= ny: continue
                hit, *_ = sc.ray_cast(dg, Vector((x, y, z)), dvec, distance=S)
                if hit: g[j, i] = 0; g[j + dj, i + di] = 0
p = '/home/claude/house/web/build/pets/pets.json'
d = json.load(open(p))
# page coordinates: x the same, z = -blender y; row r is blender y index r, i.e. page z = -(r + 0.5) * S
d['floor'] = dict(x0=X0, z0=0.0, cell=S, nx=nx, nz=ny, data=base64.b64encode(g.tobytes()).decode())
json.dump(d, open(p, 'w'))
print('free cells', int(g.sum()), 'of', g.size)
from PIL import Image
Image.fromarray((g[::-1] * 255).astype(np.uint8)).resize((nx * 4, ny * 4), Image.NEAREST).save('/tmp/floorgrid.png')
