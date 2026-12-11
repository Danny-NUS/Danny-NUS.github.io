"""Christmas, refined: a lush fir of hand-drawn fronds with a curated palette of ornaments placed evenly, champagne
silk ribbon cascades and real ribbon bows; frond garlands and wreaths; leaf-shaped poinsettias."""
import math, random
import bpy, bmesh
from mathutils import Vector, Matrix, Euler
import matlib_bpy as ML
from common import *
from rooms import emissive
import luxe as LX, xmas2 as X2

R = random.Random(2412)
H, MZ, WX, FZ = 7.2, 3.6, 3.625, -6.8
srgb, plain = ML.srgb, ML.plain
V = Vector

def fir_mat(name, path, tint=(1, 1, 1)):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    ti = nt.nodes.new('ShaderNodeTexImage'); ti.image = bpy.data.images.load(path); ti.image.alpha_mode = 'STRAIGHT'
    mul = nt.nodes.new('ShaderNodeMixRGB'); mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1.0; mul.inputs[2].default_value = (*tint, 1)
    nt.links.new(ti.outputs['Color'], mul.inputs[1]); nt.links.new(mul.outputs[0], b.inputs['Base Color'])
    nt.links.new(ti.outputs['Alpha'], b.inputs['Alpha']); b.inputs['Roughness'].default_value = 0.75
    try: m.blend_method = 'HASHED'
    except Exception: pass
    return m

def M():
    g = X2.M()
    if 'FIRA' in g: return g
    g.update(FIRA=fir_mat('fir_soft_a', '/home/claude/house/tex/fir_soft_a.png'), FIRB=fir_mat('fir_soft_b', '/home/claude/house/tex/fir_soft_b.png'),
             FIRC=fir_mat('fir_soft_c', '/home/claude/house/tex/fir_soft_a.png', (0.82, 0.9, 0.85)),
             CORE=plain('tree_core', srgb('#17301f'), 0.9),
             OGOLD=plain('orn_gold', srgb('#d2b06c'), 0.22, 1.0), OWINE=plain('orn_wine', srgb('#7a1d2a'), 0.12, 0.2),
             OPEARL=plain('orn_pearl', srgb('#f2ebdd'), 0.2, 0.25), OSILVER=plain('orn_mercury', srgb('#d6d2c9'), 0.15, 1.0),
             SILK=plain('silk_champagne', srgb('#d9c397'), 0.32, 0.35), VELV=LX.mats()['VWINE'])
    return g

# ------------------------------------------------------------------ fronds
def add_card(bm, uv, base, d, up, length, width, mi=0):
    """A frond quad from `base` along `d`, its flat face spanned by d and `side` (= up x d)."""
    side = up.cross(d)
    side = side.normalized() if side.length > 1e-6 else V((1, 0, 0))
    a, b = base - side * width / 2, base + side * width / 2
    c, e = b + d * length, a + d * length
    f = bm.faces.new([bm.verts.new(p) for p in (a, b, c, e)])
    for l, (u, v) in zip(f.loops, ((0.5 - 0.5, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0))): l[uv].uv = (u, v)
    f.material_index = mi; f.smooth = True
    return f

def card_obj(name, bm, mats):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); coll('house').objects.link(ob)
    for m in mats: me.materials.append(m)
    return ob

# ------------------------------------------------------------------ ribbon
def ribbon(name, pts, widths, wdir, mat_, thick=0.003):
    """A flat ribbon along pts; wdir(i) gives the across-width direction at point i."""
    bm = bmesh.new(); rows = []
    for i, p in enumerate(pts):
        w = widths[i] if isinstance(widths, (list, tuple)) else widths
        a = wdir(i).normalized() * w / 2
        rows.append((bm.verts.new(p - a), bm.verts.new(p + a)))
    for i in range(len(rows) - 1):
        bm.faces.new((rows[i][0], rows[i + 1][0], rows[i + 1][1], rows[i][1]))
    ob = obj_from_bm(name, bm, mat_, smooth=True, uv=False)
    ob.modifiers.new('t', 'SOLIDIFY').thickness = thick
    return ob

def ribbon_bow(name, c, facing, size, mat_, tails=1.2, width=None):
    """A ribbon bow: two looped bands, a knot band and two tails with angled ends, its face toward `facing`."""
    f = facing.normalized(); up0 = V((0, 0, 1)); side = up0.cross(f)
    side = side.normalized() if side.length > 1e-6 else V((1, 0, 0)); up = f.cross(side).normalized()
    w = width or size * 0.42; out = []
    for s in (-1, 1):
        pts = []
        for k in range(29):
            th = k / 28 * 2 * math.pi
            u = s * size * 0.55 * (1 - math.cos(th)); v = size * 0.36 * math.sin(th) + size * 0.12 * (1 - math.cos(th)) * 0.5
            pts.append(c + side * u + up * v + f * (0.02 * size * math.sin(th)))
        out.append(ribbon(f'{name}_loop{s}', pts, w, lambda i: f, mat_))
    for s in (-1, 1):
        pts = []; ws = []
        for k in range(13):
            t = k / 12
            u = s * size * (0.08 + 0.35 * t); v = -size * tails * t
            pts.append(c + side * u + up * v + f * (0.03 * size * math.sin(t * 5)))
            ws.append(w * (1 - 0.15 * t))
        out.append(ribbon(f'{name}_tail{s}', pts, ws, lambda i: f.lerp(side, 0.25 * (i / 12)).normalized(), mat_))
    pts = [c + side * size * 0.13 * math.cos(k / 16 * 2 * math.pi) + up * size * 0.16 * math.sin(k / 16 * 2 * math.pi) + f * 0.012 for k in range(17)]
    out.append(ribbon(f'{name}_knot', pts, w * 1.05, lambda i: f, mat_))
    return out

# ------------------------------------------------------------------ the tree
TX, TZ = 12.05, -10.25
def tree(G):
    base = T(TX, 0, TZ); rr = random.Random(11)
    h0, h1, rmax = 0.72, 4.75, 1.48
    def rad(y):
        f = (y - h0) / (h1 - h0)
        return 0.0 if f > 1 else rmax * (1 - max(0.0, f)) ** 1.05 + 0.06
    # a dark core cone so no gap shows through
    cylinder('tree_core', rmax * 0.78, 0.02, h1 - h0 - 0.2, base + V((0, 0, (h0 + h1) / 2 - 0.1)), G['CORE'], 32)
    # whorls of branches clad in fronds
    bm = bmesh.new(); uv = bm.loops.layers.uv.verify(); y = h0
    while y < h1 - 0.1:
        f = (y - h0) / (h1 - h0); r = rad(y); n = max(5, int(12 - 7 * f)); a0 = rr.uniform(0, 6.3)
        for k in range(n):
            a = a0 + k * 2 * math.pi / n + rr.uniform(-0.15, 0.15)
            L = r * rr.uniform(0.9, 1.08); droop = -0.32 + 0.45 * f + rr.uniform(-0.06, 0.06)
            d = V((math.cos(a), math.sin(a), droop)).normalized(); start = base + V((0, 0, y))
            up = V((0, 0, 1))
            # the main frond along the branch, two or three side fronds splaying, a lighter tip
            out = V((math.cos(a), math.sin(a), 0))
            add_card(bm, uv, start + d * L * 0.15, d, (up + out * 0.9).normalized(), L * 0.95, L * 0.72, rr.randrange(3))
            add_card(bm, uv, start + d * L * 0.3, d, (up * 0.4 + d.cross(up).normalized()).normalized(), L * 0.75, L * 0.5, rr.randrange(3))
            for j in range(2 + int(L * 2.2)):
                t = rr.uniform(0.25, 0.8); p = start + d * L * t
                sd = (d + V((-math.sin(a), math.cos(a), 0)) * rr.choice((-1, 1)) * rr.uniform(0.5, 0.9) + V((0, 0, rr.uniform(-0.15, 0.2)))).normalized()
                add_card(bm, uv, p, sd, (V((0, 0, 1)) + out * rr.uniform(0.5, 1.1) + V((rr.uniform(-0.3, 0.3), rr.uniform(-0.3, 0.3), 0))).normalized(), L * rr.uniform(0.42, 0.6), L * 0.4, rr.randrange(3))
            dd = (d + V((0, 0, 0.25))).normalized()
            add_card(bm, uv, start + d * L * 0.7, dd, V((math.cos(a + 1.57), math.sin(a + 1.57), 0)), L * 0.42, L * 0.3, 1)
        y += 0.15 + 0.05 * f
    # the leader
    for k in range(5):
        a = k * 1.26; d = V((math.cos(a) * 0.25, math.sin(a) * 0.25, 1)).normalized()
        add_card(bm, uv, base + V((0, 0, h1 - 0.45)), d, V((math.cos(a + 1.57), math.sin(a + 1.57), 0)), 0.5, 0.26, 2)
    card_obj('tree_fronds', bm, [G['FIRA'], G['FIRB'], G['FIRC']])
    # ornaments: even (Poisson-disc) placement on the outer shell, graded sizes, four finishes
    pts = []
    tries = 0
    while len(pts) < 150 and tries < 9000:
        tries += 1
        y = rr.uniform(h0 + 0.15, h1 - 0.45); a = rr.uniform(0, 2 * math.pi); r = rad(y) * 0.86
        p = base + V((math.cos(a) * r, math.sin(a) * r, y))
        sp = 0.2 + 0.06 * (1 - (y - h0) / (h1 - h0))
        if all((p - q).length > sp for q, _ in pts): pts.append((p, a))
    fin = [('OGOLD', 0.34), ('OWINE', 0.3), ('OPEARL', 0.26), ('OSILVER', 0.1)]
    def pick():
        x = rr.random(); acc = 0
        for k, w in fin:
            acc += w
            if x < acc: return k
        return fin[-1][0]
    order = [k for k, _ in fin]
    bm = bmesh.new(); caps = bmesh.new(); hooks = bmesh.new()
    for p, a in pts:
        y = p.z - base.z; g = 1 - (y - h0) / (h1 - h0)
        kind = rr.choices(['ball', 'ball', 'ball', 'drop', 'star'], k=1)[0]
        s = (0.045 + 0.04 * g) * rr.uniform(0.85, 1.15); mi = order.index(pick())
        out = V((math.cos(a), math.sin(a), 0)); c = p + out * s * 0.6 + V((0, 0, -s * 1.3))
        if kind == 'ball':
            res = bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=12, radius=s, matrix=Matrix.Translation(c))
        elif kind == 'drop':
            res = bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=12, radius=s * 0.8, matrix=Matrix.Translation(c))
            for v in res['verts']:
                z = (v.co - c).z
                if z < 0: v.co.z = c.z + z * 2.2; v.co.x = c.x + (v.co.x - c.x) * (1 + z / s * 0.45); v.co.y = c.y + (v.co.y - c.y) * (1 + z / s * 0.45)
        else:
            res = {'verts': []}; outline = []
            for k in range(10):
                aa = k / 10 * 2 * math.pi + math.pi / 2; rr_ = s * (1.2 if k % 2 == 0 else 0.5); outline.append((math.cos(aa) * rr_, math.sin(aa) * rr_))
            q = out.to_track_quat('Y', 'Z').to_matrix()
            front = [bm.verts.new(c + q @ V((x_, 0.012, y_))) for x_, y_ in outline]; back = [bm.verts.new(c + q @ V((x_, -0.012, y_))) for x_, y_ in outline]
            cf, cb = bm.verts.new(c + q @ V((0, s * 0.35, 0))), bm.verts.new(c + q @ V((0, -s * 0.35, 0)))
            for k in range(10):
                for fc in (bm.faces.new((front[k], front[(k + 1) % 10], cf)), bm.faces.new((back[(k + 1) % 10], back[k], cb)),
                           bm.faces.new((front[(k + 1) % 10], front[k], back[k], back[(k + 1) % 10]))): fc.material_index = order.index('OGOLD')
            continue
        for fc in {fc for v in res['verts'] for fc in v.link_faces}: fc.material_index = mi; fc.smooth = True
        top = c + V((0, 0, s * (0.95 if kind == 'ball' else 0.75)))
        bmesh.ops.create_cone(caps, cap_ends=True, segments=10, radius1=s * 0.24, radius2=s * 0.2, depth=s * 0.28, matrix=Matrix.Translation(top + V((0, 0, s * 0.1))))
        bmesh.ops.create_cone(hooks, cap_ends=False, segments=4, radius1=0.0012, radius2=0.0012, depth=(p - top).length + 0.02, matrix=Matrix.Translation((top + p) / 2) @ (p - top).to_track_quat('Z', 'Y').to_matrix().to_4x4())
    ob = obj_from_bm('tree_ornaments', bm, None, uv=False)
    for k in order: ob.data.materials.append(G[k])
    obj_from_bm('tree_orn_caps', caps, G['OGOLD'], uv=False); obj_from_bm('tree_orn_hooks', hooks, G['OGOLD'], uv=False)
    # warm-white lights, evenly spread just inside the tips
    lp = []; tries = 0
    while len(lp) < 620 and tries < 30000:
        tries += 1
        y = rr.uniform(h0 + 0.05, h1 - 0.2); a = rr.uniform(0, 2 * math.pi); r = rad(y) * rr.uniform(0.74, 0.95)
        p = base + V((math.cos(a) * r, math.sin(a) * r, y))
        if all((p - q).length > 0.105 for q in lp[-400:]): lp.append(p)
    X2.bulbs('tree_lights', lp, 0.014, [G['FAIRY'], G['FAIRY'], G['FAIRY2']])
    for k, yy in enumerate((1.2, 2.2, 3.2, 4.1)):
        light(f'tree_glow3_{k}', 'POINT', base + V((0, -0.25, yy)), 16 - k * 3, kelvin(2400), size=0.6)
    # champagne silk ribbon, tucked in and out of the branches as it spirals down (three runs)
    for k in range(3):
        a0 = k * 2 * math.pi / 3 + 0.5; pts = []; n = 220
        for i in range(n + 1):
            t = i / n; y = h1 - 0.4 - t * (h1 - h0 - 0.5)
            a = a0 + 2.6 * t; bump = max(0.0, math.sin(t * math.pi * 13)) ** 0.6
            r = rad(y) * (0.86 + 0.2 * bump) + 0.02
            pts.append(base + V((math.cos(a) * r, math.sin(a) * r, y + 0.03 * bump)))
        def wd(i, pts=pts):
            p = pts[i]; o = V((p.x - base.x, p.y - base.y, 0)).normalized()
            tg = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
            return o.cross(tg).lerp(V((0, 0, 1)), 0.3)
        ribbon(f'tree_silk{k}', pts, 0.1, wd, G['SILK'], thick=0.002)
    # a topper bow under the star and wine velvet bows where the ribbons turn
    ribbon_bow('tree_topbow', base + V((0, -0.1, h1 - 0.25)), V((0, -1, 0.15)), 0.22, G['SILK'], tails=2.2)
    for k in range(8):
        y = h0 + 0.5 + (k % 4) * 0.8 + (0.35 if k >= 4 else 0); a = k * 1.9 + 0.3; r = rad(y) * 0.98 + 0.06
        p = base + V((math.cos(a) * r, math.sin(a) * r, y))
        ribbon_bow(f'tree_vbow{k}', p, V((math.cos(a), math.sin(a), 0.1)), 0.09, G['VELV'], tails=1.4)
    # the star
    bm = bmesh.new(); outline = []
    for k in range(10):
        aa = k / 10 * 2 * math.pi + math.pi / 2; rr_ = 0.3 if k % 2 == 0 else 0.13; outline.append((math.cos(aa) * rr_, math.sin(aa) * rr_))
    fr = [bm.verts.new((x_, 0.03, y_)) for x_, y_ in outline]; bk = [bm.verts.new((x_, -0.03, y_)) for x_, y_ in outline]
    cf = bm.verts.new((0, 0.09, 0)); cb = bm.verts.new((0, -0.09, 0))
    for k in range(10):
        bm.faces.new((fr[k], fr[(k + 1) % 10], cf)); bm.faces.new((bk[(k + 1) % 10], bk[k], cb)); bm.faces.new((fr[(k + 1) % 10], fr[k], bk[k], bk[(k + 1) % 10]))
    st = obj_from_bm('tree_star3', bm, emissive('star_gold', (1.0, 0.78, 0.42), 5), uv=False)
    st.location = base + V((0, 0, h1 + 0.22)); st.rotation_euler = (0, 0, 0.5)
    light('tree_star3_l', 'POINT', base + V((0, -0.4, h1 + 0.2)), 14, kelvin(2600), size=0.15)
    # the urn, skirt and trunk from before
    urn_and_skirt(G, base)
    gifts(G, base)

def urn_and_skirt(G, base):
    bm = bmesh.new(); prof = [(0.0, 0.0), (0.3, 0.0), (0.33, 0.04), (0.3, 0.09), (0.36, 0.2), (0.46, 0.5), (0.52, 0.56), (0.5, 0.6), (0.44, 0.6), (0.0, 0.58)]
    vs = [bm.verts.new((r_, 0, z_)) for r_, z_ in prof]
    for a, b in zip(vs, vs[1:]): bm.edges.new((a, b))
    bmesh.ops.spin(bm, geom=bm.verts[:] + bm.edges[:], cent=(0, 0, 0), axis=(0, 0, 1), angle=2 * math.pi, steps=64, use_duplicate=False)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    urn = obj_from_bm('tree_urn', bm, G['GOLD'], uv=False, smooth=True); urn.location = base
    nu = 120; bm = bmesh.new(); r0, r1 = [], []
    for i in range(nu):
        a = i / nu * 2 * math.pi; rad = 1.3 + 0.07 * math.sin(a * 11)
        r0.append(bm.verts.new(base + V((math.cos(a) * 0.42, math.sin(a) * 0.42, 0.012))))
        r1.append(bm.verts.new(base + V((math.cos(a) * rad, math.sin(a) * rad, 0.004 + 0.025 * (0.5 + 0.5 * math.sin(a * 11))))))
    for i in range(nu): bm.faces.new((r0[i], r0[(i + 1) % nu], r1[(i + 1) % nu], r1[i]))
    sk = obj_from_bm('tree_skirt', bm, G['VWINE'], uv=False, smooth=True); sk.modifiers.new('t', 'SOLIDIFY').thickness = 0.012
    tube('tree_skirt_trim', [base + V((math.cos(i / 120 * 2 * math.pi) * (1.3 + 0.07 * math.sin(i / 120 * 2 * math.pi * 11)), math.sin(i / 120 * 2 * math.pi) * (1.3 + 0.07 * math.sin(i / 120 * 2 * math.pi * 11)), 0.03)) for i in range(121)], 0.012, G['GOLD'], res=1)

def gifts(G, base):
    paper = [('OWINE', 'SILK'), ('OPEARL', 'VELV'), ('OGOLD', 'VELV'), ('NEEDLE2', 'SILK'), ('OPEARL', 'SILK'), ('VELV', 'SILK'), ('CHAMP', 'VELV'), ('OWINE', 'OPEARL')]
    spots = [(-0.95, 0.85, 0.5, 0.36, 0.3), (0.05, 1.1, 0.42, 0.3, -0.2), (0.9, 0.75, 0.56, 0.28, 0.4), (-0.6, 1.25, 0.3, 0.26, 0.9),
             (1.1, 0.2, 0.36, 0.42, -0.5), (-1.15, 0.1, 0.34, 0.3, 0.2), (0.5, 1.3, 0.26, 0.2, 0.7), (-0.3, 0.95, 0.24, 0.34, -0.3)]
    for i, (dx, dz, w, h, turn) in enumerate(spots):
        body, rib = paper[i]; c = base + V((dx, -dz, 0)); Mw = Matrix.Translation(c) @ Matrix.Rotation(turn, 4, 'Z')
        parts = [cuboid(f'gift3_{i}', (w, w * 0.8, h), V((0, 0, h / 2)), G[body], 0.008),
                 cuboid(f'gift3_{i}_r1', (w + 0.006, 0.05, h + 0.006), V((0, 0, h / 2)), G[rib]),
                 cuboid(f'gift3_{i}_r2', (0.05, w * 0.8 + 0.006, h + 0.006), V((0, 0, h / 2)), G[rib])]
        bpy.context.view_layer.update()
        for o in parts: o.matrix_world = Mw @ o.matrix_world
        top = Mw @ V((0, 0, h + 0.01))
        ribbon_bow(f'gift3_{i}_bow', top, (Mw.to_3x3() @ V((0, -0.3, 1))).normalized(), 0.07 + w * 0.08, G[rib], tails=0.5)

# ------------------------------------------------------------------ garlands and wreaths of fronds
def frond_garland(name, path, G, sag=0.3, per=10, size=0.34, lights=True, bows=True, facing=V((0, -1, 0)), baubles=True):
    pts = X2.swag(path, sag, per); bm = bmesh.new(); uv = bm.loops.layers.uv.verify(); rr = random.Random(len(pts))
    for i in range(len(pts) - 1):
        p = pts[i]; tg = (pts[i + 1] - p).normalized()
        for j in range(4):
            q = Matrix.Rotation(rr.uniform(0, 2 * math.pi), 3, tg)
            d = (tg * rr.uniform(0.6, 1.0) + (q @ facing) * rr.uniform(0.3, 0.7)).normalized()
            add_card(bm, uv, p, d, q @ facing, size * rr.uniform(0.8, 1.1), size * 0.62, rr.randrange(3))
    card_obj(name, bm, [G['FIRA'], G['FIRB'], G['FIRC']])
    if lights: X2.bulbs(name + '_lights', [p + facing * 0.06 + V((0, 0, rr.uniform(-0.04, 0.04))) for p in pts[::2]], 0.013, [G['FAIRY'], G['FAIRY2']])
    if baubles:
        bm = bmesh.new()
        for k, p in enumerate(pts[3::5]):
            bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=10, radius=0.035, matrix=Matrix.Translation(p + facing * 0.07 + V((0, 0, -0.04))))
        ob = obj_from_bm(name + '_baubles', bm, G['OGOLD'], uv=False, smooth=True)
    if bows:
        for k, p in enumerate(path[1:-1]): ribbon_bow(f'{name}_bow{k}', p + facing * 0.09, facing, 0.1, G['VELV'], tails=1.8)

def frond_wreath(name, c, r, G, facing=V((0, -1, 0)), ribbon_to=None, bow_size=None):
    f = facing.normalized(); up = V((0, 0, 1)); side = up.cross(f)
    side = side.normalized() if side.length > 1e-6 else V((1, 0, 0)); up = f.cross(side).normalized()
    bm = bmesh.new(); uv = bm.loops.layers.uv.verify(); rr = random.Random(int(r * 1000))
    n = int(36 * r / 0.3)
    for k in range(n):
        a = k / n * 2 * math.pi; p = c + side * math.cos(a) * r + up * math.sin(a) * r
        tg = (-side * math.sin(a) + up * math.cos(a)).normalized(); rad = (side * math.cos(a) + up * math.sin(a))
        for j in range(3):
            d = (tg + rad * rr.uniform(-0.45, 0.45) + f * rr.uniform(-0.1, 0.35)).normalized()
            add_card(bm, uv, p - tg * r * 0.25, d, f, r * rr.uniform(0.85, 1.05), r * 0.55, rr.randrange(3))
    card_obj(name, bm, [G['FIRA'], G['FIRB'], G['FIRC']])
    berries = bmesh.new(); golds = bmesh.new()
    for k in range(8):
        a = k / 8 * 2 * math.pi + 0.2; p = c + side * math.cos(a) * r + up * math.sin(a) * r + f * r * 0.22
        for j in range(3): bmesh.ops.create_uvsphere(berries, u_segments=10, v_segments=6, radius=r * 0.055, matrix=Matrix.Translation(p + V((rr.uniform(-1, 1), rr.uniform(-1, 1), rr.uniform(-1, 1))) * r * 0.06))
        a2 = a + math.pi / 8; p2 = c + side * math.cos(a2) * r + up * math.sin(a2) * r + f * r * 0.2
        bmesh.ops.create_uvsphere(golds, u_segments=14, v_segments=8, radius=r * 0.09, matrix=Matrix.Translation(p2))
    obj_from_bm(name + '_berries', berries, G['OWINE'], uv=False, smooth=True)
    obj_from_bm(name + '_golds', golds, G['OGOLD'], uv=False, smooth=True)
    ribbon_bow(name + '_bow', c - up * r * 0.95 + f * r * 0.25, f, bow_size or r * 0.42, G['VELV'], tails=2.0)
    if ribbon_to is not None:
        top = c + up * r * 0.95 + f * 0.02
        ribbon(name + '_hang', [top.lerp(ribbon_to, t / 10) for t in range(11)], 0.05, lambda i: side, G['VELV'])
        ribbon_bow(name + '_topbow', ribbon_to - up * 0.06 + f * 0.02, f, 0.11, G['VELV'], tails=1.6)

# ------------------------------------------------------------------ poinsettias with real bracts
def leaf_mesh(bm, base, d, normal, length, width, mi, fold=0.18):
    side = normal.cross(d).normalized(); rows = []
    for i in range(9):
        t = i / 8; w = width * math.sin(math.pi * min(1.0, t * 1.05)) ** 0.8 * (1 - 0.15 * t)
        c = base + d * length * t
        rows.append((bm.verts.new(c - side * w + normal * w * fold), bm.verts.new(c), bm.verts.new(c + side * w + normal * w * fold)))
    for i in range(8):
        for j in range(2):
            fc = bm.faces.new((rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1])); fc.material_index = mi; fc.smooth = True

def poinsettia(name, x, y0, z, G, s=1.0, pot='GOLD'):
    cylinder(name + '_pot', 0.13 * s, 0.1 * s, 0.2 * s, T(x, y0 + 0.1 * s, z), G[pot], 40, bevel=0.01)
    bm = bmesh.new(); rr = random.Random(hash(name) & 0xfff); top = T(x, y0 + 0.3 * s, z)
    for ring, (n, ln, wd, tilt, mi) in enumerate(((7, 0.17, 0.05, -0.1, 1), (7, 0.13, 0.045, 0.15, 0), (6, 0.09, 0.035, 0.45, 0))):
        for k in range(n):
            a = k / n * 2 * math.pi + ring * 0.45 + rr.uniform(-0.1, 0.1)
            d = V((math.cos(a), math.sin(a), tilt + rr.uniform(-0.05, 0.05))).normalized()
            nrm = V((0, 0, 1)) - d * d.z; nrm = nrm.normalized()
            leaf_mesh(bm, top + V((0, 0, ring * 0.012 * s)), d, nrm, ln * s, wd * s, mi)
    ob = obj_from_bm(name + '_bracts', bm, None, uv=False, smooth=True)
    for m in (G['LEAF'], G['BRACT']): ob.data.materials.append(m)
    cy = bmesh.new()
    for k in range(7): bmesh.ops.create_uvsphere(cy, u_segments=8, v_segments=6, radius=0.008 * s, matrix=Matrix.Translation(top + V((rr.uniform(-0.02, 0.02) * s, rr.uniform(-0.02, 0.02) * s, 0.04 * s))))
    obj_from_bm(name + '_cyathia', cy, plain('cyathia', srgb('#c9b23c'), 0.5), uv=False, smooth=True)

# ------------------------------------------------------------------ build
def build(G_):
    G = M(); kill = LX.kill
    kill('tree_', 'baubles_', 'bauble_', 'gift', 'win_wreath', 'rail_garland', 'stair_garland', 'lib_garland', 'fy_garland', 'hood_wreath', 'poin', 'hearth_',
         'k_garland2', 'k_gl_light', 'wreath', 'bow-1', 'bow1', 'bow_tail', 'bow_knot', 'fyg')
    LX.kill_exact('garland', 'garland_lights', 'garland_berries', 'garland_cones')
    tree(G)
    for k, x in enumerate((5.35, 7.95, 10.55)):
        frond_wreath(f'win_wreath3_{k}', T(x, 3.4 + (0.25 if k == 1 else 0), -11.74), 0.34, G, facing=V((0, -1, 0)), ribbon_to=T(x, 6.92, -11.79))
    frond_wreath('door_wreath3', T(0.06, 1.75, -1.6), 0.27, G, facing=V((1, 0, 0)))
    frond_wreath('hood_wreath3', T(21.4, 2.45, -3.6), 0.2, G, facing=V((-1, 0, 0)))
    frond_garland('rail_garland3', [T(x, MZ + 1.08, 0.04) for x in (14.75, 15.75, 16.75, 17.75, 18.75, 19.75, 20.75, 21.9)], G, sag=0.32, facing=V((0, -1, 0)))
    frond_garland('stair_garland3', [T(14.67, MZ + 1.08, z) for z in (-0.1, -1.3, -2.5, -3.7, -4.9, -6.1)], G, sag=0.3, facing=V((-1, 0, 0)))
    frond_garland('lib_garland3', [T(x, MZ + 3.06, -11.5) for x in (14.9, 15.8, 16.6, 17.5, 18.3)], G, sag=0.22, size=0.28, facing=V((0, -1, 0)))
    frond_garland('fy_garland3', [T(0.12, 3.42, z) for z in (-0.3, -2.3, -4.3, -6.3, -8.3, -10.3, -11.8)], G, sag=0.25, size=0.3, facing=V((1, 0, 0)))
    frond_garland('hood_garland3', [T(21.4, 2.0, z) for z in (-4.22, -3.6, -2.98)], G, sag=0.1, size=0.22, facing=V((-1, 0, 0)), bows=False)
    # the hearth: a frond garland lying along the bench edge, gold baubles, velvet bows, warm lights
    frond_garland('hearth_garland3', [T(WX + 0.9, 0.5, z) for z in (-11.0, -9.6, -8.2, -5.4, -4.1, -2.9)], G, sag=0.0, size=0.3, facing=V((1, 0, 0.6)))
    for k, (x, y, z, s) in enumerate(((10.05, 0.28, -1.05, 1.1), (12.55, 0.28, -1.05, 1.1), (19.78, 0.945, -3.05, 0.8), (16.55, 0.52, -11.4, 0.7),
                                      (16.78, MZ + 0.765, -8.6, 0.75), (21.25, 0.57, -8.0, 0.6), (6.2, 0.42, -11.55, 0.85))):
        poinsettia(f'poin3_{k}', x, y, z, G, s)
    for k, (z, w, h, body, rib) in enumerate(((-4.0, 0.26, 0.18, 'OWINE', 'SILK'), (-4.35, 0.2, 0.24, 'OPEARL', 'VELV'), (-5.15, 0.3, 0.14, 'NEEDLE2', 'SILK'))):
        cuboid(f'fyg3_{k}', (0.3, w, h), T(0.2, 0.49 + h / 2, z), G[body], 0.008)
        cuboid(f'fyg3_{k}_r', (0.31, 0.05, h + 0.006), T(0.2, 0.49 + h / 2, z), G[rib])
        ribbon_bow(f'fyg3_{k}_bow', T(0.2, 0.49 + h + 0.01, z), V((1, 0, 0.8)), 0.06, G[rib], tails=0.5)
