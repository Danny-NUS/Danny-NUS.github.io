"""Christmas, done properly: the homepage's faceted tree grown to the double-height room, gold bead swags and
velvet bows, wreaths in the great window, garlands on the mezzanine rail and the stair, coloured cornice lights,
nutcrackers, lanterns, poinsettias, a gingerbread house, and gifts under everything."""
import math, random
import bpy, bmesh
from mathutils import Vector, Matrix, Euler
import matlib_bpy as ML
from common import *
from rooms import emissive
import luxe as LX

R = random.Random(1225)
H, MZ, WX, FZ = 7.2, 3.6, 3.625, -6.8
srgb, plain = ML.srgb, ML.plain
V = Vector
BULB = ['#ffd38a', '#ff6a5a', '#ffe9b8', '#7fd6a0', '#ffb347', '#ffe9b8']

def M():
    g = LX.mats()
    if 'NEEDLE' in g: return g
    g.update(NEEDLE=plain('needle', srgb('#244a35'), 0.85), NEEDLE2=plain('needle_light', srgb('#2f5f43'), 0.85), NEEDLE3=plain('needle_deep', srgb('#1c3b2b'), 0.85),
             XRED=plain('bauble_red', srgb('#a8262b'), 0.22, 0.35), XGOLD=plain('bauble_gold', srgb('#d0a95c'), 0.28, 1.0), XCREAM=plain('bauble_pearl', srgb('#f2ead8'), 0.25, 0.4),
             XBLUE=plain('bauble_blue', srgb('#1f4f6b'), 0.3, 0.4), KNIT=plain('knit_red', srgb('#a8262b'), 0.95), CREAMK=plain('knit_cream2', srgb('#efe6d2'), 0.9),
             SKIN=plain('nut_face', srgb('#e9c9a6'), 0.6), WHITEF=plain('nut_beard', srgb('#f4f1ea'), 0.95), BRACT=plain('poinsettia', srgb('#b3212b'), 0.55),
             GINGER=plain('gingerbread', srgb('#a9692e'), 0.75), ICING=plain('icing', srgb('#fbf8f2'), 0.6), PINECONE=plain('pinecone', srgb('#5a3f2a'), 0.85))
    for i, c in enumerate(BULB): g[f'BULB{i}'] = emissive(f'bulb{i}', tuple(x for x in srgb(c)), 14)
    g['FAIRY'] = emissive('fairy_warm', (1.0, 0.78, 0.45), 16); g['FAIRY2'] = emissive('fairy_white', (1.0, 0.9, 0.72), 16)
    return g

def swag(path, sag, per=12):
    out = []
    for a, b in zip(path, path[1:]):
        for k in range(per):
            t = k / per; out.append(a.lerp(b, t) + V((0, 0, -math.sin(t * math.pi) * sag)))
    out.append(path[-1].copy()); return out

def bulbs(name, pts, r, mats_):
    bm = bmesh.new(); rr = random.Random(len(pts))
    for p in pts:
        res = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=r, matrix=Matrix.Translation(p))
        mi = rr.randrange(len(mats_))
        for f in {f for v in res['verts'] for f in v.link_faces}: f.material_index = mi
    ob = obj_from_bm(name, bm, None, uv=False, smooth=True)
    for m in mats_: ob.data.materials.append(m)
    return ob

def puffs(name, pts, r, mats_, squash=(1.2, 0.8, 1.1)):
    """Faceted needle clusters (low-poly, flat shaded) like the homepage garland."""
    bm = bmesh.new(); rr = random.Random(len(pts) * 7)
    for p in pts:
        q = Euler((rr.uniform(0, 3), rr.uniform(0, 3), rr.uniform(0, 3))).to_matrix().to_4x4()
        res = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=r * rr.uniform(0.8, 1.3), matrix=Matrix.Translation(p) @ q @ Matrix.Diagonal((*squash, 1)))
        mi = rr.randrange(len(mats_))
        for f in {f for v in res['verts'] for f in v.link_faces}: f.material_index = mi
    ob = obj_from_bm(name, bm, None, uv=False, smooth=False)
    for m in mats_: ob.data.materials.append(m)
    return ob

def bow(name, p, size, mat_, facing=V((0, -1, 0)), tails=0.22):
    """A velvet bow: two flattened lobes, a knot and two tails, its face toward `facing` (blender axes)."""
    f = facing.normalized(); side = V((0, 0, 1)).cross(f)
    side = side.normalized() if side.length > 1e-6 else V((1, 0, 0))
    up = side.cross(f).normalized(); B = _basis(side, f)
    bm = bmesh.new()
    for s_ in (-1, 1):
        c = p + side * s_ * size * 0.75 + up * size * 0.1
        rot = Matrix.Rotation(s_ * 0.35, 4, f) if False else Matrix()
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1.0, matrix=Matrix.Translation(c) @ B @ Matrix.Diagonal((size * 1.0, size * 0.4, size * 0.62, 1)))
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=size * 0.36, matrix=Matrix.Translation(p + f * size * 0.12))
    out = [obj_from_bm(name, bm, mat_, uv=False, smooth=True)]
    for s_ in (-1, 1):
        out.append(tube(f'{name}_tail{s_}', [p, p + side * s_ * size * 0.3 - up * tails * 0.5, p + side * s_ * size * 0.55 - up * tails], size * 0.18, mat_, res=4))
    return out

def _basis(x, y):
    z = x.cross(y)
    return Matrix(((x.x, y.x, z.x, 0), (x.y, y.y, z.y, 0), (x.z, y.z, z.z, 0), (0, 0, 0, 1)))

# ================================================================== the tree
TX, TZ = 12.05, -10.25
def tree(G):
    base = T(TX, 0, TZ); rr = random.Random(7)
    # a gilt urn planter on a wine velvet skirt
    bm = bmesh.new(); prof = [(0.0, 0.0), (0.3, 0.0), (0.33, 0.04), (0.3, 0.09), (0.36, 0.2), (0.46, 0.5), (0.52, 0.56), (0.5, 0.6), (0.44, 0.6), (0.0, 0.58)]
    vs = [bm.verts.new((r_, 0, z_)) for r_, z_ in prof]
    for a, b in zip(vs, vs[1:]): bm.edges.new((a, b))
    bmesh.ops.spin(bm, geom=bm.verts[:] + bm.edges[:], cent=(0, 0, 0), axis=(0, 0, 1), angle=2 * math.pi, steps=64, use_duplicate=False)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    urn = obj_from_bm('tree_urn', bm, G['GOLD'], uv=False, smooth=True); urn.location = base
    for k in range(24):
        a = k / 24 * 2 * math.pi
        tube(f'tree_urn_flute{k}', [base + V((math.cos(a) * 0.37, math.sin(a) * 0.37, 0.22)), base + V((math.cos(a) * 0.47, math.sin(a) * 0.47, 0.5))], 0.008, G['GOLD'], res=1)
    nu = 96; bm = bmesh.new(); ring0 = []; ring1 = []
    for i in range(nu):
        a = i / nu * 2 * math.pi; rad = 1.25 + 0.06 * math.sin(a * 9)
        ring0.append(bm.verts.new(base + V((math.cos(a) * 0.4, math.sin(a) * 0.4, 0.012))))
        ring1.append(bm.verts.new(base + V((math.cos(a) * rad, math.sin(a) * rad, 0.004 + 0.02 * (0.5 + 0.5 * math.sin(a * 9))))))
    for i in range(nu): bm.faces.new((ring0[i], ring0[(i + 1) % nu], ring1[(i + 1) % nu], ring1[i]))
    sk = obj_from_bm('tree_skirt', bm, G['VWINE'], uv=False, smooth=True); sk.modifiers.new('t', 'SOLIDIFY').thickness = 0.01
    cylinder('tree_trunk', 0.07, 0.09, 0.5, base + V((0, 0, 0.8)), plain('bark', srgb('#5a4330'), 0.9), 12)
    # faceted, jittered tiers like the homepage tree, taller and fuller
    tiers = [(0.78, 1.25, 1.42), (1.38, 1.15, 1.2), (1.95, 1.05, 1.0), (2.48, 0.98, 0.82), (2.98, 0.9, 0.64), (3.42, 0.82, 0.48), (3.82, 0.74, 0.32), (4.18, 0.6, 0.17)]
    mats3 = [G['NEEDLE'], G['NEEDLE2'], G['NEEDLE3']]
    for i, (y0, h, r) in enumerate(tiers):
        bm = bmesh.new(); seg = 18; rings = 5; rows = []
        for j in range(rings + 1):
            t = j / rings; row = []
            for k in range(seg * (2 if j == 0 else 1)):
                n = seg * (2 if j == 0 else 1); a = k / n * 2 * math.pi + i * 0.4
                rad = r * (1 - t) + 0.01
                if j == 0: rad *= (1.12 if k % 2 == 0 else 0.9)
                rad *= 1 + rr.uniform(-0.08, 0.08); yy = y0 + h * t + (rr.uniform(-0.04, 0.02) if j < rings else 0) - (0.06 if j == 0 and k % 2 == 0 else 0)
                row.append(bm.verts.new(base + V((math.cos(a) * rad, math.sin(a) * rad, yy))))
            rows.append(row)
        # bottom ring has twice the points: stitch it to the next ring with triangles
        b0, b1 = rows[0], rows[1]
        for k in range(seg):
            bm.faces.new((b0[2 * k], b0[2 * k + 1], b1[k])); bm.faces.new((b0[2 * k + 1], b0[(2 * k + 2) % (2 * seg)], b1[(k + 1) % seg], b1[k]))
        for j in range(1, rings):
            a_, b_ = rows[j], rows[j + 1]
            for k in range(seg): bm.faces.new((a_[k], a_[(k + 1) % seg], b_[(k + 1) % seg], b_[k]))
        for f in bm.faces: f.material_index = rr.randrange(3) if rr.random() < 0.35 else i % 2
        ob = obj_from_bm(f'tree_tier{i}', bm, None, uv=False, smooth=False)
        for m in mats3: ob.data.materials.append(m)
    # branch tips poking out from every tier rim
    bm = bmesh.new()
    for i, (y0, h, r) in enumerate(tiers):
        n = int(10 + r * 20)
        for k in range(n):
            a = k / n * 2 * math.pi + rr.uniform(-0.1, 0.1); t = rr.uniform(0.0, 0.45)
            rad = r * (1 - t); p = base + V((math.cos(a) * rad, math.sin(a) * rad, y0 + h * t - 0.02))
            out = V((math.cos(a), math.sin(a), -0.35)).normalized()
            q = out.to_track_quat('Z', 'Y').to_matrix().to_4x4()
            res = bmesh.ops.create_cone(bm, cap_ends=True, segments=5, radius1=0.07 * (0.6 + r * 0.4), radius2=0.0, depth=0.3 * (0.6 + r * 0.4),
                                        matrix=Matrix.Translation(p + out * 0.1) @ q)
            mi = rr.randrange(3)
            for f in {f for v in res['verts'] for f in v.link_faces}: f.material_index = mi
    ob = obj_from_bm('tree_tips', bm, None, uv=False, smooth=False)
    for m in mats3: ob.data.materials.append(m)
    def rad_at(y):
        best = 0.0
        for y0, h, r in tiers:
            if y0 <= y <= y0 + h: best = max(best, r * (1 - (y - y0) / h))
        return best
    # baubles in four colours with gold caps
    bm = bmesh.new(); caps = bmesh.new(); colours = ['XRED', 'XGOLD', 'XCREAM', 'XBLUE', 'XRED', 'XGOLD']
    for i, (y0, h, r) in enumerate(tiers[:-1]):
        n = int(r * 17)
        for k in range(n):
            a = rr.uniform(0, 2 * math.pi); t = rr.uniform(0.12, 0.6); y = y0 + h * t
            rad = rad_at(y) + 0.02; s = rr.uniform(0.055, 0.095) * (0.75 + 0.25 * r)
            c = base + V((math.cos(a) * (rad + s * 0.4), math.sin(a) * (rad + s * 0.4), y - s * 1.2))
            res = bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=10, radius=s, matrix=Matrix.Translation(c))
            mi = rr.randrange(len(colours))
            for f in {f for v in res['verts'] for f in v.link_faces}: f.material_index = mi
            bmesh.ops.create_cone(caps, cap_ends=True, segments=8, radius1=s * 0.25, radius2=s * 0.25, depth=s * 0.3, matrix=Matrix.Translation(c + V((0, 0, s * 1.02))))
    ob = obj_from_bm('baubles_lux', bm, None, uv=False, smooth=True)
    for c in colours: ob.data.materials.append(G[c])
    obj_from_bm('bauble_caps_lux', caps, G['GOLD'], uv=False)
    # gold bead festoons on each tier
    bm = bmesh.new()
    for i, (y0, h, r) in enumerate(tiers[:-2]):
        y = y0 + h * 0.35; n = 7; path = []
        for k in range(n + 1):
            a = k / n * 2 * math.pi + i; rad = rad_at(y) + 0.03
            path.append(base + V((math.cos(a) * rad, math.sin(a) * rad, y)))
        pts = []
        for a_, b_ in zip(path, path[1:]):
            for k in range(14):
                t = k / 14; p = a_.lerp(b_, t)
                rad = rad_at(p.z) + 0.04; ang = math.atan2(p.y - base.y, p.x - base.x)
                pts.append(base + V((math.cos(ang) * (rad + 0.02), math.sin(ang) * (rad + 0.02), p.z - math.sin(t * math.pi) * 0.14)))
        for p in pts: bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.013, matrix=Matrix.Translation(p))
    obj_from_bm('tree_beads', bm, G['GOLD'], uv=False, smooth=True)
    # warm fairy lights: a spiral and a scatter
    pts = []
    for k in range(340):
        t = k / 340; y = 0.95 + t * 3.75; a = t * 2 * math.pi * 8.5; rad = rad_at(y) + 0.035
        pts.append(base + V((math.cos(a) * rad, math.sin(a) * rad, y)))
    for k in range(260):
        y = rr.uniform(0.9, 4.6); a = rr.uniform(0, 2 * math.pi); rad = rad_at(y) * rr.uniform(0.85, 1.0) + 0.02
        pts.append(base + V((math.cos(a) * rad, math.sin(a) * rad, y)))
    bulbs('tree_fairy', pts, 0.016, [G['FAIRY'], G['FAIRY'], G['FAIRY2']])
    for k, y in enumerate((1.3, 2.3, 3.3)):
        light(f'tree_glowx{k}', 'POINT', base + V((0, -0.2, y)), 14 - k * 3, kelvin(2400), size=0.5)
    # velvet bows on the tiers
    for k in range(12):
        i = k % 6; y0, h, r = tiers[i]; y = y0 + h * 0.55; a = k * 2.399 + 0.5; rad = rad_at(y) + 0.06
        p = base + V((math.cos(a) * rad, math.sin(a) * rad, y)); f = V((math.cos(a), math.sin(a), 0))
        bow(f'tree_bow{k}', p, 0.06, G['VWINE'], facing=f, tails=0.16)
    # an extruded gilt star with a glow
    bm = bmesh.new(); outline = []
    for k in range(10):
        a = k / 10 * 2 * math.pi + math.pi / 2; rad = 0.3 if k % 2 == 0 else 0.13
        outline.append((math.cos(a) * rad, math.sin(a) * rad))
    top = [bm.verts.new((x_, 0.03, y_)) for x_, y_ in outline]; bot = [bm.verts.new((x_, -0.03, y_)) for x_, y_ in outline]
    cf = bm.verts.new((0, 0.08, 0)); cb = bm.verts.new((0, -0.08, 0))
    for k in range(10):
        bm.faces.new((top[k], top[(k + 1) % 10], cf)); bm.faces.new((bot[(k + 1) % 10], bot[k], cb))
        bm.faces.new((top[(k + 1) % 10], top[k], bot[k], bot[(k + 1) % 10]))
    st = obj_from_bm('tree_star_lux', bm, emissive('star_gold', (1.0, 0.78, 0.42), 5), uv=False)
    st.location = base + V((0, 0, 4.95)); st.rotation_euler = (0, 0, 0.5)
    light('tree_star_l', 'POINT', base + V((0, -0.35, 4.95)), 12, kelvin(2600), size=0.15)
    gifts(G, base)

def gifts(G, base):
    paper = [('XRED', 'XGOLD'), ('NEEDLE2', 'CREAMK'), ('CREAMK', 'XRED'), ('XGOLD', 'NEEDLE2'), ('XBLUE', 'XGOLD'), ('VWINE', 'CREAMK'), ('CHAMP', 'VWINE'), ('XRED', 'CREAMK')]
    spots = [(-0.95, 0.75, 0.5, 0.36, 0.3), (0.0, 1.05, 0.42, 0.3, -0.2), (0.85, 0.8, 0.56, 0.28, 0.4), (-0.65, 1.15, 0.3, 0.26, 0.9), (1.05, 0.25, 0.36, 0.42, -0.5),
             (-1.1, 0.05, 0.34, 0.3, 0.2), (0.45, 1.25, 0.26, 0.2, 0.7), (-0.35, 0.95, 0.24, 0.34, -0.3)]
    for i, (dx, dz, w, h, turn) in enumerate(spots):
        body, rib = paper[i % len(paper)]; c = base + V((dx, -dz, 0))
        parts = [cuboid(f'gift_lux{i}', (w, w * 0.8, h), V((0, 0, h / 2)), G[body], 0.01)]
        parts.append(cuboid(f'gift_lux{i}_r1', (w + 0.008, 0.045, h + 0.008), V((0, 0, h / 2)), G[rib]))
        parts.append(cuboid(f'gift_lux{i}_r2', (0.045, w * 0.8 + 0.008, h + 0.008), V((0, 0, h / 2)), G[rib]))
        for s in (-1, 1):
            lp = cylinder(f'gift_lux{i}_loop{s}', 0.06, 0.06, 0.03, V((s * 0.05, 0, h + 0.045)), G[rib], 24, cap=False)
            lp.rotation_euler = (math.pi / 2, s * 0.5, 0); lp.modifiers.new('t', 'SOLIDIFY').thickness = 0.015
        parts.append(sphere(f'gift_lux{i}_knot', 0.025, V((0, 0, h + 0.015)), G[rib]))
        bpy.context.view_layer.update()
        Mw = Matrix.Translation(c) @ Matrix.Rotation(turn, 4, 'Z')
        for o in [o for o in bpy.data.objects if o.name.startswith(f'gift_lux{i}_') or o.name == f'gift_lux{i}']: o.matrix_world = Mw @ o.matrix_world
    # a round hatbox
    c = base + V((-0.15, -1.35, 0))
    cylinder('gift_hatbox', 0.22, 0.22, 0.26, c + V((0, 0, 0.13)), G['CREAMK'], 48)
    cylinder('gift_hatbox_lid', 0.235, 0.235, 0.05, c + V((0, 0, 0.275)), G['XRED'], 48, bevel=0.008)
    bow('gift_hatbox_bow', c + V((0, 0, 0.33)), 0.07, G['XGOLD'], facing=V((0, -1, 0.6)), tails=0.08)

# ================================================================== wreaths, garlands, lights
def wreath(name, c, r, G, facing=V((0, 1, 0)), ribbon_to=None):
    """A wreath of faceted needle clusters with berries and cones, a velvet bow, optionally hung on a ribbon."""
    f = facing.normalized(); up = V((0, 0, 1)); side = up.cross(f).normalized()
    pts, berries, cones = [], [], []
    for k in range(90):
        a = k / 90 * 2 * math.pi; rr = r + R.uniform(-0.04, 0.04) * r / 0.3
        pts.append(c + side * math.cos(a) * rr + up * math.sin(a) * rr + f * R.uniform(0.0, 0.05))
        if k % 6 == 0: berries.append(c + side * math.cos(a) * (rr + 0.03) + up * math.sin(a) * (rr + 0.03) + f * 0.06)
        if k % 15 == 7: cones.append(c + side * math.cos(a) * (rr - 0.04) + up * math.sin(a) * (rr - 0.04) + f * 0.06)
    puffs(name + '_green', pts, r * 0.2, [G['NEEDLE'], G['NEEDLE2'], G['NEEDLE3']])
    bulbs(name + '_berries', berries, r * 0.07, [G['XRED']])
    for k, p in enumerate(cones): sphere(f'{name}_cone{k}', r * 0.09, p, G['PINECONE'], scale=(1, 1, 1.5))
    bow(name + '_bow', c - up * r * 1.0 + f * 0.07, r * 0.28, G['VWINE'], facing=f, tails=r * 0.9)
    if ribbon_to is not None:
        tube(name + '_ribbon', [c + up * r * 0.9 + f * 0.01, ribbon_to], 0.018, G['VWINE'], res=1)
        bow(name + '_topbow', ribbon_to - up * 0.05, 0.08, G['VWINE'], facing=f, tails=0.2)

def garland(name, path, G, sag=0.3, per=14, r=0.07, lights=True, bows=True, facing=V((0, -1, 0)), colour_bulbs=False):
    pts = swag(path, sag, per)
    dense = []
    for a, b in zip(pts, pts[1:]):
        for k in range(3): dense.append(a.lerp(b, k / 3) + V((R.uniform(-1, 1) * r * 0.35, R.uniform(-1, 1) * r * 0.35, R.uniform(-1, 1) * r * 0.3)))
    puffs(name, dense, r, [G['NEEDLE'], G['NEEDLE2'], G['NEEDLE3']])
    if lights:
        lp = [p + facing * r * 0.9 + V((0, 0, R.uniform(-1, 1) * r * 0.5)) for p in pts[::2]]
        bulbs(name + '_lights', lp, 0.014 if not colour_bulbs else 0.022, [G[f'BULB{i}'] for i in range(6)] if colour_bulbs else [G['FAIRY'], G['FAIRY2']])
    if bows:
        for k, p in enumerate(path[1:-1]): bow(f'{name}_bow{k}', p + facing * r * 1.2, 0.09, G['VWINE'], facing=facing, tails=0.3)

def cornice_lights(name, path, sag, G):
    pts = swag(path, sag, 14)
    tube(name + '_wire', pts, 0.005, G['MBLACK'], res=1)
    bulbs(name + '_bulbs', [p + V((0, 0, -0.03)) for p in pts[::2]], 0.03, [G[f'BULB{i}'] for i in range(6)])

def nutcracker(name, x, y0, z, yaw, G):
    parts = [cylinder(name + '_base', 0.09, 0.09, 0.04, V((0, 0, 0.02)), G['NEEDLE2'], 32, bevel=0.008)]
    for s in (-1, 1):
        parts.append(cylinder(f'{name}_leg{s}', 0.025, 0.025, 0.16, V((0, s * 0.035, 0.12)), plain('nut_white', srgb('#efe9df'), 0.6), 16))
        parts.append(cylinder(f'{name}_boot{s}', 0.03, 0.03, 0.06, V((0.01, s * 0.035, 0.07)), G['MBLACK'], 16))
        parts.append(cylinder(f'{name}_arm{s}', 0.022, 0.022, 0.16, V((0, s * 0.085, 0.32)), G['XRED'], 16))
    parts.append(cylinder(name + '_coat', 0.07, 0.065, 0.2, V((0, 0, 0.3)), G['XRED'], 32))
    parts.append(cylinder(name + '_belt', 0.072, 0.072, 0.025, V((0, 0, 0.23)), G['MBLACK'], 32))
    for k in range(3): parts.append(sphere(f'{name}_btn{k}', 0.008, V((0.068, 0, 0.27 + k * 0.04)), G['XGOLD']))
    parts.append(sphere(name + '_head', 0.06, V((0, 0, 0.45)), G['SKIN']))
    parts.append(sphere(name + '_beard', 0.05, V((0.02, 0, 0.41)), G['WHITEF'], scale=(0.8, 1.0, 1.0)))
    parts.append(sphere(name + '_nose', 0.012, V((0.06, 0, 0.45)), G['SKIN']))
    parts.append(cylinder(name + '_hat', 0.058, 0.062, 0.13, V((0, 0, 0.56)), G['MBLACK'], 32))
    parts.append(cylinder(name + '_band', 0.064, 0.064, 0.02, V((0, 0, 0.51)), G['XGOLD'], 32))
    parts.append(sphere(name + '_plume', 0.022, V((0, 0, 0.64)), G['XGOLD']))
    bpy.context.view_layer.update()
    Mw = Matrix.Translation(T(x, y0, z)) @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Diagonal((1.15, 1.15, 1.15, 1))
    for p in parts: p.matrix_world = Mw @ p.matrix_world

def lantern(name, x, y0, z, G, h=0.62):
    w = h * 0.42
    cuboid(name + '_base', (w + 0.04, w + 0.04, 0.05), T(x, y0 + 0.025, z), G['BRASS'], 0.008)
    cuboid(name + '_roof', (w + 0.06, w + 0.06, 0.04), T(x, y0 + h - 0.08, z), G['BRASS'], 0.008)
    sphere(name + '_cap', w * 0.35, T(x, y0 + h - 0.04, z), G['BRASS'], scale=(1, 1, 0.6))
    tube(name + '_ring', [T(x - 0.04, y0 + h, z), T(x, y0 + h + 0.06, z), T(x + 0.04, y0 + h, z)], 0.006, G['BRASS'], res=4)
    for sx in (-1, 1):
        for sz in (-1, 1): tube(f'{name}_post{sx}{sz}', [T(x + sx * w / 2, y0 + 0.05, z + sz * w / 2), T(x + sx * w / 2, y0 + h - 0.1, z + sz * w / 2)], 0.008, G['BRASS'], res=1)
    cuboid(name + '_glass', (w, w, h - 0.15), T(x, y0 + 0.05 + (h - 0.15) / 2, z), G['CRYSTAL'])
    for k, (dx, hh) in enumerate(((-0.03, 0.22), (0.035, 0.15))):
        cylinder(f'{name}_candle{k}', 0.03, 0.03, hh, T(x + dx, y0 + 0.05 + hh / 2, z), G['IVORY'], 20)
        sphere(f'{name}_flame{k}', 0.009, T(x + dx, y0 + 0.05 + hh + 0.016, z), emissive('candle_flame2', (1, 0.66, 0.3), 30), scale=(1, 1, 1.9))
    light(name + '_l', 'POINT', T(x, y0 + 0.28, z), 5, (1, 0.6, 0.3), size=0.04)

def poinsettia(name, x, y0, z, G, s=1.0, pot='GOLD'):
    cylinder(name + '_pot', 0.13 * s, 0.1 * s, 0.2 * s, T(x, y0 + 0.1 * s, z), G[pot], 40)
    bm_r, bm_g = bmesh.new(), bmesh.new(); rr = random.Random(hash(name) & 0xfff)
    for k in range(5):
        a0 = rr.uniform(0, 6.28); cx = T(x + math.cos(a0) * 0.06 * s * (k > 0), y0 + 0.3 * s + rr.uniform(0, 0.04) * s, z + math.sin(a0) * 0.06 * s * (k > 0))
        for j in range(7):
            a = j / 7 * 2 * math.pi + k; d = V((math.cos(a), math.sin(a), 0.15))
            q = d.to_track_quat('X', 'Z').to_matrix().to_4x4()
            bmesh.ops.create_icosphere(bm_r, subdivisions=2, radius=1.0, matrix=Matrix.Translation(cx + d * 0.07 * s) @ q @ Matrix.Diagonal((0.08 * s, 0.035 * s, 0.008 * s, 1)))
        bmesh.ops.create_icosphere(bm_g, subdivisions=1, radius=0.012 * s, matrix=Matrix.Translation(cx + V((0, 0, 0.01))))
    for j in range(9):
        a = j / 9 * 2 * math.pi; d = V((math.cos(a), math.sin(a), -0.1))
        q = d.to_track_quat('X', 'Z').to_matrix().to_4x4()
        bmesh.ops.create_icosphere(bm_g, subdivisions=2, radius=1.0, matrix=Matrix.Translation(T(x, y0 + 0.24 * s, z) + d * 0.12 * s) @ q @ Matrix.Diagonal((0.1 * s, 0.04 * s, 0.008 * s, 1)))
    obj_from_bm(name + '_bracts', bm_r, G['BRACT'], uv=False, smooth=True)
    obj_from_bm(name + '_leaves', bm_g, G['LEAF'], uv=False, smooth=True)

def gingerbread(name, x, y0, z, G):
    w, d, hw = 0.2, 0.16, 0.12
    cuboid(name + '_walls', (w, d, hw), T(x, y0 + hw / 2, z), G['GINGER'], 0.004)
    bm = bmesh.new(); ridge = 0.1
    for s in (-1, 1):
        vs = [bm.verts.new(T(x - w / 2 - 0.02, y0 + hw, z + s * (d / 2 + 0.03))), bm.verts.new(T(x + w / 2 + 0.02, y0 + hw, z + s * (d / 2 + 0.03))),
              bm.verts.new(T(x + w / 2 + 0.02, y0 + hw + ridge, z)), bm.verts.new(T(x - w / 2 - 0.02, y0 + hw + ridge, z))]
        bm.faces.new(vs)
    roof = obj_from_bm(name + '_roof', bm, G['ICING'], uv=False); roof.modifiers.new('t', 'SOLIDIFY').thickness = 0.012
    for s in (-1, 1):
        g = bmesh.new(); vs = [g.verts.new(T(x + s * w / 2, y0 + hw, z - d / 2)), g.verts.new(T(x + s * w / 2, y0 + hw, z + d / 2)), g.verts.new(T(x + s * w / 2, y0 + hw + ridge, z))]
        g.faces.new(vs); ob = obj_from_bm(f'{name}_gable{s}', g, G['GINGER'], uv=False); ob.modifiers.new('t', 'SOLIDIFY').thickness = 0.01
    cuboid(name + '_door', (0.004, 0.05, 0.07), T(x, y0 + 0.035, z + d / 2 + 0.002), G['ICING'])
    for k, dx in enumerate((-0.06, 0.06)): cuboid(f'{name}_win{k}', (0.035, 0.004, 0.035), T(x + dx, y0 + 0.07, z + d / 2 + 0.002), emissive('ginger_win', (1, 0.72, 0.35), 4))
    for k in range(9): sphere(f'{name}_candy{k}', 0.008, T(x - w / 2 + k * w / 8, y0 + hw + 0.005, z + d / 2 + 0.03), G[['XRED', 'NEEDLE2', 'XGOLD'][k % 3]])
    for k in range(5): sphere(f'{name}_snowball{k}', 0.012, T(x + R.uniform(-0.15, 0.15), y0 + 0.008, z + R.uniform(0.1, 0.16)), G['ICING'])

def topiary(name, x, y0, z, h, G):
    cylinder(name + '_urn', 0.17, 0.13, 0.32, T(x, y0 + 0.16, z), G['GOLD'], 40, bevel=0.01)
    bm = bmesh.new(); rr = random.Random(hash(name) & 0xfff); pts = []
    for k in range(260):
        t = rr.uniform(0, 1); a = rr.uniform(0, 2 * math.pi); rad = 0.22 * (1 - t) + 0.02
        pts.append(T(x + math.cos(a) * rad, y0 + 0.34 + t * h, z + math.sin(a) * rad))
    puffs(name + '_cone', pts, 0.05, [G['NEEDLE'], G['NEEDLE2']])
    ax = T(x, 0, z)
    bulbs(name + '_lights', [p + (V((p.x - ax.x, p.y - ax.y, 0)).normalized() * 0.045) for p in pts[::4]], 0.012, [G['FAIRY']])

def build(G_):
    G = M()
    kill = LX.kill
    kill('tree_', 'baubles_', 'bauble_', 'gift', 'star_light', 'star_glow')
    tree(G)
    # wreaths on velvet ribbons in the great window, from the drape rod
    for k, x in enumerate((5.35, 7.95, 10.55)):
        wreath(f'win_wreath{k}', T(x, 3.4 + (0.25 if k == 1 else 0), -11.76), 0.34, G, facing=V((0, -1, 0)), ribbon_to=T(x, 6.93, -11.8))
    # garland with lights and bows along the mezzanine rail and down the stair parapet
    path = [T(x, MZ + 1.08, 0.04) for x in (14.75, 15.75, 16.75, 17.75, 18.75, 19.75, 20.75, 21.9)]
    garland('rail_garland', path, G, sag=0.32, r=0.075, facing=V((0, -1, 0)))
    path = [T(14.67, MZ + 1.08, z) for z in (-0.1, -1.3, -2.5, -3.7, -4.9, -6.1)]
    garland('stair_garland', path, G, sag=0.3, r=0.07, facing=V((-1, 0, 0)))
    # coloured lights swagged along the top of the built-ins, homepage style
    cornice_lights('bi_lights_a', [T(WX + 0.4, 3.24, z) for z in (-11.9, -10.8, -9.7, -8.6, -7.7)], 0.16, G)
    cornice_lights('bi_lights_b', [T(WX + 0.4, 3.24, z) for z in (-5.9, -4.9, -3.85, -2.8)], 0.16, G)
    # bows and coloured bulbs on the hearth garland, stockings refreshed, nutcrackers at the fire
    for k, z in enumerate((-10.6, -9.4, -8.2, -5.4, -4.2, -3.2)): bow(f'hearth_bow{k}', T(WX + 0.95, 0.52, z), 0.07, G['VWINE'], facing=V((1, 0, 0)), tails=0.16)
    bulbs('hearth_bulbs', [T(WX + 0.93 + R.uniform(-0.03, 0.03), 0.5 + R.uniform(0, 0.06), R.uniform(-10.9, -3.0)) for _ in range(70)], 0.017, [G[f'BULB{i}'] for i in range(6)])
    for k, z in enumerate((FZ - 1.2, FZ + 1.2)): nutcracker(f'nut{k}', WX + 0.55, 0.42, z, 0.0, G)
    # lanterns and a tall pair of topiaries in the foyer; poinsettias around the house
    for k, z in enumerate((-0.65, -2.55)): lantern(f'fy_lantern{k}', 0.38, 0.0, z, G, h=0.78)
    for k, x in enumerate((0.45, 3.05)): topiary(f'fy_topiary{k}', x, 0.0, -11.62, 1.15, G)
    for k, (x, y, z, s) in enumerate(((10.05, 0.28, -1.05, 1.1), (12.55, 0.28, -1.05, 1.1), (19.78, 0.945, -3.05, 0.8), (16.55, 0.52, -11.4, 0.7),
                                      (16.78, MZ + 0.765, -8.6, 0.75), (21.25, 0.57, -8.0, 0.6), (6.2, 0.42, -11.55, 0.85))):
        poinsettia(f'poin{k}', x, y, z, G, s)
    kill('cr_side_cup', 'lib_mug', 'bo_glass', 'bo_mug')
    # kitchen: a gingerbread house on the island, a wreath on the hood
    kill('fruit_bowl', 'clem')
    gingerbread('ginger', 18.4 - 0.3, 0.945, -3.4 + 0.15, G)
    wreath('hood_wreath', T(21.42, 2.45, -3.6), 0.2, G, facing=V((-1, 0, 0)))
    # library: garland with lights along the book wall, a tabletop tree on the desk
    garland('lib_garland', [T(x, MZ + 3.06, -11.5) for x in (14.9, 15.8, 16.6, 17.5, 18.3)], G, sag=0.22, r=0.06, facing=V((0, -1, 0)))
    # foyer: garland along the string course, wreaths in the upper windows
    garland('fy_garland', [T(0.12, 3.42, z) for z in (-0.3, -2.3, -4.3, -6.3, -8.3, -10.3, -11.8)], G, sag=0.25, r=0.06, facing=V((1, 0, 0)))
    # gifts on the foyer bench
    for k, (z, w, h, body, rib) in enumerate(((-4.0, 0.26, 0.18, 'XRED', 'XGOLD'), (-4.35, 0.2, 0.24, 'CREAMK', 'VWINE'), (-5.15, 0.3, 0.14, 'NEEDLE2', 'CREAMK'))):
        cuboid(f'fyg{k}', (0.3, w, h), T(0.2, 0.49 + h / 2, z), G[body], 0.008)
        cuboid(f'fyg{k}_r', (0.31, 0.04, h + 0.006), T(0.2, 0.49 + h / 2, z), G[rib])
        bow(f'fyg{k}_bow', T(0.2, 0.49 + h + 0.03, z), 0.045, G[rib], facing=V((1, 0, 0.6)), tails=0.05)
    # mistletoe in the opening between foyer and great room
    tube('mistletoe_ribbon', [T(3.5, 3.4, -1.5), T(3.5, 2.95, -1.5)], 0.01, G['VWINE'], res=1)
    puffs('mistletoe', [T(3.5 + R.uniform(-0.08, 0.08), 2.86 + R.uniform(-0.06, 0.06), -1.5 + R.uniform(-0.08, 0.08)) for _ in range(26)], 0.035, [G['OLIVE'], G['NEEDLE2']])
    bulbs('mistletoe_berries', [T(3.5 + R.uniform(-0.07, 0.07), 2.84 + R.uniform(-0.05, 0.05), -1.5 + R.uniform(-0.07, 0.07)) for _ in range(8)], 0.01, [G['IVORY']])
