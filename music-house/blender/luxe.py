"""The finishing layer that turns the shell into a home: stone, mouldings, drapery, chandeliers, art, a concert harp,
the listening console from the homepage, and the small surprises in every room."""
import math, random, os
import bpy, bmesh
from mathutils import Vector, Matrix, Euler
import matlib_bpy as ML
from common import *
import rooms as RM
from rooms import emissive, boxes, stool, can, place_, image_mat, face_uv

R = random.Random(97)
H, MZ, SLAB, WX, FZ = 7.2, 3.6, 0.4, 3.625, -6.8
CH = MZ - SLAB
mat, srgb, plain = ML.material, ML.srgb, ML.plain
V = Vector

def kill(*prefixes):
    for o in list(bpy.data.objects):
        if o.name.startswith(prefixes): bpy.data.objects.remove(o, do_unlink=True)

def kill_exact(*names):
    for n in names:
        o = bpy.data.objects.get(n)
        if o: bpy.data.objects.remove(o, do_unlink=True)

_G = None
def mats():
    global _G
    if _G is not None: return _G
    g = RM.M()
    g.update(VIOLA=mat('marble_viola'), CHAMP=mat('velvet_champagne'), ROSE=mat('velvet_rose'), COGNAC=mat('leather_cognac'),
             GOLD=plain('gold_leaf', srgb('#c9a35c'), 0.32, 1.0), MIRROR=plain('mirror', (0.86, 0.86, 0.84), 0.02, 1.0),
             CRYSTAL=plain('crystal', srgb('#f4f6f7'), 0.03, transmission=1.0), WHISKY=plain('whisky', srgb('#b8641c'), 0.08, transmission=0.85),
             CHROME=plain('chrome', srgb('#d8d8d6'), 0.12, 1.0), PETAL=plain('petal', srgb('#f6f1e8'), 0.75),
             BLUSH=plain('petal_blush', srgb('#ecd3cc'), 0.75), LEAF=plain('leaf_dark', srgb('#2f4a33'), 0.7),
             OLIVE=plain('olive_leaf', srgb('#8a9a7b'), 0.75), BOTTLE=plain('bottle_glass', srgb('#1d2a1f'), 0.08, transmission=0.6),
             WINEB=plain('bottle_wine', srgb('#3a1418'), 0.1, transmission=0.5), CREAMENAMEL=plain('enamel_cream', srgb('#efe4cf'), 0.3),
             ENAMEL=plain('enamel_wine', srgb('#6b2430'), 0.25), IVORY=plain('ivory', srgb('#f1ebe0'), 0.5),
             NYLON=plain('harp_string', srgb('#efe6d6'), 0.4), RED=plain('harp_red', srgb('#a3262c'), 0.4), NAVY=plain('harp_navy', srgb('#22304f'), 0.4),
             MAPLE=plain('maple', srgb('#d7b07a'), 0.4), CANE=cane_mat(), BRONZE=plain('bronze', srgb('#6d4c2e'), 0.35, 0.9),
             VINYL=plain('vinyl', srgb('#0b0b0c'), 0.3), LABELRED=plain('label_red', srgb('#b8402f'), 0.5),
             GLOW=emissive('valve_glow', (1.0, 0.55, 0.2), 9), OPALG=opal())
    _G = g
    return g

def opal():
    m = bpy.data.materials.get('opal_lux')
    if m: return m
    m = bpy.data.materials.new('opal_lux'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (1, 0.97, 0.92, 1); b.inputs['Roughness'].default_value = 0.35
    b.inputs['Emission Color'].default_value = (1, 0.8, 0.56, 1); b.inputs['Emission Strength'].default_value = 4.0
    return m

def cane_mat():
    """Woven rattan cane for the console doors: an octagonal open weave over a dark ground."""
    from PIL import Image, ImageDraw
    n = 512; im = Image.new('RGB', (n, n), '#3b2a1e'); d = ImageDraw.Draw(im); step = 64; w = 9; c = '#d8b98a'
    for k in range(-n, 2 * n, step):
        d.line([(k, 0), (k, n)], fill=c, width=w); d.line([(0, k), (n, k)], fill=c, width=w)
        d.line([(k, 0), (k + n, n)], fill='#cfae7c', width=w - 2); d.line([(k, n), (k + n, 0)], fill='#cfae7c', width=w - 2)
    p = '/tmp/cane.png'; im.save(p)
    m = image_mat('cane', p, 0.7)
    nt = m.node_tree; ti = [x for x in nt.nodes if x.type == 'TEX_IMAGE'][0]
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (9, 9, 9)
    nt.links.new(tc.outputs['Object'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], ti.inputs['Vector'])
    return m

def frame_rect(name, x, y0, y1, z0, z1, mat_, t=0.022, d=0.018, axis='x'):
    """A thin raised moulding rectangle on a wall (axis: the wall's normal, three axes; x walls face +x)."""
    out = []
    if axis == 'x':
        out.append(tbox(name + '_t', d, t, abs(z1 - z0), x + d / 2, y1 - t, (z0 + z1) / 2, mat_, bevel=0.004))
        out.append(tbox(name + '_b', d, t, abs(z1 - z0), x + d / 2, y0, (z0 + z1) / 2, mat_, bevel=0.004))
        for zz in (z0, z1): out.append(tbox(f'{name}_s{zz:.2f}', d, y1 - y0, t, x + d / 2, y0, zz + (t / 2 if zz < max(z0, z1) else -t / 2) * (1 if z0 < z1 else 1), mat_, bevel=0.004))
    else:
        out.append(tbox(name + '_t', abs(z1 - z0), t, d, (z0 + z1) / 2, y1 - t, x - d / 2, mat_, bevel=0.004))
        out.append(tbox(name + '_b', abs(z1 - z0), t, d, (z0 + z1) / 2, y0, x - d / 2, mat_, bevel=0.004))
        for zz in (z0, z1): out.append(tbox(f'{name}_s{zz:.2f}', t, y1 - y0, d, zz, y0, x - d / 2, mat_, bevel=0.004))
    return out

def drape(name, x0, x1, y_top, y_bot, z, mat_, folds=9, amp=0.07, flare=0.05):
    """A pleated floor-length drape hanging in the x-y plane (three), folds running vertically."""
    nu, nv = folds * 12, 40; bm = bmesh.new(); rows = []
    for j in range(nv + 1):
        v = j / nv; y = y_top + (y_bot - y_top) * v; row = []
        for i in range(nu + 1):
            u = i / nu; x = x0 + (x1 - x0) * u
            a = amp * (1 + flare / amp * v * v) * (0.85 + 0.15 * math.sin(u * 7.0 + 1.3))
            zz = z + a * math.sin(u * folds * 2 * math.pi) + (0.012 * math.sin(v * 9 + u * 30) if j > nv * 0.85 else 0)
            row.append(bm.verts.new(T(x, y, zz)))
        rows.append(row)
    for j in range(nv):
        for i in range(nu): bm.faces.new((rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]))
    ob = obj_from_bm(name, bm, mat_, smooth=True, uv=False)
    ob.modifiers.new('t', 'SOLIDIFY').thickness = 0.012
    return ob

def bouquet(name, x, y, z, r, G, n=26, colours=('PETAL', 'PETAL', 'BLUSH')):
    """A mounded bunch of blooms with a few leaves."""
    bm = bmesh.new(); rr = random.Random(hash(name) & 0xffff)
    for i in range(n):
        a = rr.uniform(0, 2 * math.pi); e = rr.uniform(0.1, 1.2); rad = r * rr.uniform(0.75, 1.0)
        p = T(x + math.cos(a) * math.cos(e) * rad, y + math.sin(e) * rad * 0.8, z + math.sin(a) * math.cos(e) * rad)
        res = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r * rr.uniform(0.22, 0.32), matrix=Matrix.Translation(p))
        mi = rr.randrange(len(colours))
        for f in {f for v in res['verts'] for f in v.link_faces}: f.material_index = mi
    ob = obj_from_bm(name, bm, None, uv=False, smooth=True)
    for c in colours: ob.data.materials.append(G[c])
    for i in range(9):
        a = rr.uniform(0, 2 * math.pi)
        tube(f'{name}_leaf{i}', [T(x, y - r * 0.4, z), T(x + math.cos(a) * r * 1.0, y - r * 0.1 + rr.uniform(-0.05, 0.1), z + math.sin(a) * r * 1.0), T(x + math.cos(a) * r * 1.4, y - r * 0.4, z + math.sin(a) * r * 1.4)], r * 0.07, G['LEAF'], res=4)
    return ob

def table_lamp(name, x, y0, z, G, h=0.62, base=None):
    base = base or G['CERAMIC']
    sphere(name + '_base', 0.12, T(x, y0 + 0.16, z), base, scale=(1, 1, 1.3), segs=40, rings=20)
    cylinder(name + '_foot', 0.07, 0.08, 0.03, T(x, y0 + 0.015, z), G['BRASS'], 32)
    tube(name + '_stem', [T(x, y0 + 0.3, z), T(x, y0 + h - 0.12, z)], 0.008, G['BRASS'], res=2)
    sh = cylinder(name + '_shade', 0.13, 0.19, 0.22, T(x, y0 + h - 0.05, z), plain('shade_silk', srgb('#f1e6d2'), 1.0, emit=(1, 0.78, 0.5), strength=1.2, transmission=0.3), 48, cap=False)
    sh.modifiers.new('t', 'SOLIDIFY').thickness = 0.004
    light(name + '_bulb', 'POINT', T(x, y0 + h - 0.08, z), 18, kelvin(2700), size=0.04)

def sconce(name, x, y, z, nx, nz, G):
    """A brass wall sconce: backplate, a curved arm and an opal globe."""
    cylinder(name + '_plate', 0.055, 0.055, 0.012, T(x + nx * 0.006, y, z + nz * 0.006), G['BRASS'], 32, axis='X' if nx else 'Y')
    tube(name + '_arm', [T(x, y, z), T(x + nx * 0.12, y + 0.02, z + nz * 0.12), T(x + nx * 0.16, y + 0.1, z + nz * 0.16)], 0.007, G['BRASS'], res=6)
    sphere(name + '_globe', 0.075, T(x + nx * 0.16, y + 0.17, z + nz * 0.16), G['OPALG'], segs=32, rings=16)
    light(name + '_l', 'POINT', T(x + nx * 0.16, y + 0.17, z + nz * 0.16), 14, kelvin(2600), size=0.06)

def chandelier(name, cx, cz, top, drop, G, rings=((0.85, 12, 0.0), (0.5, 8, 0.42)), lights=6, power=30):
    """Tiered brass rings with opal globes on short stems, hung from a ceiling rose."""
    cylinder(name + '_rose', 0.12, 0.12, 0.03, T(cx, top - 0.015, cz), G['BRASS'], 40)
    tube(name + '_rod', [T(cx, top, cz), T(cx, drop, cz)], 0.012, G['BRASS'], res=2)
    sphere(name + '_hub', 0.05, T(cx, drop - 0.03, cz), G['BRASS'])
    for k, (r, n, dy) in enumerate(rings):
        y = drop + dy
        ring = cylinder(f'{name}_ring{k}', r, r, 0.03, T(cx, y, cz), G['BRASS'], 96, cap=False); ring.modifiers.new('t', 'SOLIDIFY').thickness = 0.012
        for s_ in range(4):
            a = s_ * math.pi / 2 + k
            tube(f'{name}_wire{k}{s_}', [T(cx, y + 0.42, cz), T(cx + math.cos(a) * r, y + 0.015, cz + math.sin(a) * r)], 0.004, G['BRASS'], res=1)
        for i in range(n):
            a = i * 2 * math.pi / n + k * 0.3; px, pz = cx + math.cos(a) * r, cz + math.sin(a) * r
            tube(f'{name}_stem{k}_{i}', [T(px, y + 0.015, pz), T(px, y + 0.09, pz)], 0.005, G['BRASS'], res=1)
            cylinder(f'{name}_cup{k}_{i}', 0.022, 0.03, 0.02, T(px, y + 0.095, pz), G['BRASS'], 16)
            sphere(f'{name}_globe{k}_{i}', 0.065, T(px, y + 0.16, pz), G['OPALG'], segs=24, rings=12)
    for i in range(lights):
        a = i * 2 * math.pi / lights
        light(f'{name}_l{i}', 'POINT', T(cx + math.cos(a) * rings[0][0] * 0.8, drop + 0.2, cz + math.sin(a) * rings[0][0] * 0.8), power, kelvin(2600), size=0.15)

def framed_art(name, w, h, x, y, z, normal, G, seed=1, palette=None, frame='GOLD'):
    """A large abstract canvas: soft colour fields and a few gestures, in a slim gilt or walnut frame."""
    from PIL import Image, ImageDraw, ImageFilter
    rr = random.Random(seed); W_, H_ = int(w * 300), int(h * 300)
    pal = palette or ['#e9dfcf', '#c98f5f', '#6b2430', '#2c4d3e', '#d9b77a', '#a8676a', '#3b3532']
    im = Image.new('RGB', (W_, H_), pal[0]); d = ImageDraw.Draw(im)
    for i in range(5):
        c = rr.choice(pal[1:]); x0 = rr.uniform(-0.2, 0.7) * W_; y0 = rr.uniform(-0.2, 0.7) * H_
        d.ellipse([x0, y0, x0 + rr.uniform(0.3, 0.8) * W_, y0 + rr.uniform(0.3, 0.8) * H_], fill=c)
    im = im.filter(ImageFilter.GaussianBlur(W_ * 0.06)); d = ImageDraw.Draw(im)
    for i in range(3):
        pts = [(rr.uniform(0.1, 0.9) * W_, rr.uniform(0.1, 0.9) * H_) for _ in range(4)]
        d.line(pts, fill=rr.choice(['#2a2522', '#f3ece0', '#c9a35c']), width=int(W_ * rr.uniform(0.006, 0.02)), joint='curve')
    im = im.filter(ImageFilter.GaussianBlur(1.0)); p = f'/tmp/art_{name}.png'; im.save(p)
    nx, nz = normal; fw = 0.045
    if nx:
        tbox(name + '_frame', 0.05, h + 2 * fw, w + 2 * fw, x + nx * 0.025, y - h / 2 - fw, z, G[frame], bevel=0.006)
        c = tbox(name, 0.01, h, w, x + nx * 0.052, y - h / 2, z, image_mat('art_' + name, p, 0.85)); face_uv(c, 'x', (w, h))
        if nx < 0:
            me = c.data; lay = me.uv_layers.active.data
            for poly in me.polygons:
                for li in poly.loop_indices: u, v = lay[li].uv; lay[li].uv = (1 - u, v)
    else:
        tbox(name + '_frame', w + 2 * fw, h + 2 * fw, 0.05, x, y - h / 2 - fw, z + nz * 0.025, G[frame], bevel=0.006)
        c = tbox(name, w, h, 0.01, x, y - h / 2, z + nz * 0.052, image_mat('art_' + name, p, 0.85)); face_uv(c, 'z', (w, h))
    return c

# ================================================================== the harp
def harp(name, x, z, yaw, G):
    """A concert pedal harp: gilt base, fluted column and crown, maple soundbox leaning back, a curved neck, 40 strings."""
    parts = []
    GOLD, MAPLE = G['GOLD'], G['MAPLE']
    # base and pedals
    parts.append(cuboid(name + '_base', (0.56, 0.36, 0.11), V((0.0, 0, 0.075)), MAPLE, 0.02))
    parts.append(cuboid(name + '_base_trim', (0.58, 0.38, 0.02), V((0.0, 0, 0.13)), GOLD, 0.006))
    for (dx, dy) in ((-0.22, -0.14), (-0.22, 0.14), (0.22, -0.14), (0.22, 0.14)):
        parts.append(sphere(f'{name}_foot{dx}{dy}', 0.03, V((dx, dy, 0.02)), GOLD, scale=(1, 1, 0.7)))
    for k in range(7):
        parts.append(cuboid(f'{name}_pedal{k}', (0.12, 0.018, 0.012), V((0.31, (k - 3) * 0.045, 0.05)), GOLD, 0.003))
    # soundbox: lofted from a wide bottom near the column to a narrow top at the player's shoulder
    b0, b1 = V((0.12, 0, 0.14)), V((-0.6, 0, 1.47)); ax = (b1 - b0).normalized(); nrm = V((ax.z, 0, -ax.x))   # soundboard faces up/forward
    bm = bmesh.new(); rings_ = []; nseg = 24; arc = 14
    for j in range(nseg + 1):
        t = j / nseg; c = b0.lerp(b1, t); hw = 0.2 * (1 - t) + 0.06 * t; dp = 0.24 * (1 - t) + 0.07 * t
        ring = []
        for i in range(arc + 1):
            a = math.pi * i / arc; y = -hw * math.cos(a); d = -dp * math.sin(a)
            ring.append(bm.verts.new(c + V((0, y, 0)) + nrm * d))
        rings_.append(ring)
    for j in range(nseg):
        for i in range(arc): bm.faces.new((rings_[j][i], rings_[j][i + 1], rings_[j + 1][i + 1], rings_[j + 1][i]))
    for j in range(nseg): bm.faces.new((rings_[j][0], rings_[j + 1][0], rings_[j + 1][arc], rings_[j][arc]))
    bm.faces.new(list(reversed(rings_[0]))); bm.faces.new(rings_[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name + '_box'); bm.to_mesh(me); bm.free()
    box_ = bpy.data.objects.new(name + '_box', me); coll('house').objects.link(box_); me.materials.append(MAPLE)
    for p in me.polygons: p.use_smooth = True
    add_bevel(box_, 0.006, 2, math.radians(40)); parts.append(box_)
    # a gilt stripe down the soundboard and gold edging
    parts.append(tube(name + '_board_line', [b0 + nrm * 0.004 + V((0, 0, 0.02)), b1 + nrm * 0.004], 0.006, GOLD, res=2))
    for s in (-1, 1):
        parts.append(tube(f'{name}_edge{s}', [b0 + V((0, s * 0.2, 0)), b1 + V((0, s * 0.06, 0))], 0.006, GOLD, res=2))
    # the column with a crown
    cx = 0.27
    parts.append(cylinder(name + '_col', 0.04, 0.034, 1.5, V((cx, 0, 0.13 + 0.75)), GOLD, 24))
    for k in range(8): parts.append(cylinder(f'{name}_flute{k}', 0.006, 0.006, 1.3, V((cx + 0.038 * math.cos(k * 0.785), 0.038 * math.sin(k * 0.785), 0.9)), GOLD, 8))
    parts.append(cylinder(name + '_capital', 0.075, 0.045, 0.14, V((cx, 0, 1.69)), GOLD, 32))
    parts.append(sphere(name + '_crown', 0.06, V((cx, 0, 1.8)), GOLD, scale=(1, 1, 0.8)))
    parts.append(cylinder(name + '_cbase', 0.06, 0.07, 0.08, V((cx, 0, 0.17)), GOLD, 24))
    # the neck: high at the column, dipping, a small hump, down to the soundbox top
    neck = [V((cx, 0, 1.66)), V((0.12, 0, 1.68)), V((-0.08, 0, 1.6)), V((-0.28, 0, 1.6)), V((-0.45, 0, 1.58)), V((-0.6, 0, 1.5))]
    parts.append(tube(name + '_neck', neck, 0.032, MAPLE, res=10))
    parts.append(tube(name + '_neck_gilt', [p + V((0, 0, 0.026)) for p in neck], 0.012, GOLD, res=10))
    # strings: vertical from the soundboard to the neck
    def neck_z(xx):
        for a, b in zip(neck, neck[1:]):
            if b.x <= xx <= a.x: t = (a.x - xx) / (a.x - b.x); return a.z + (b.z - a.z) * t - 0.03
        return neck[-1].z - 0.03
    for k in range(40):
        xx = 0.1 - k * (0.66 / 39)
        t = (b0.x - xx) / (b0.x - b1.x); zb = b0.z + (b1.z - b0.z) * max(0.0, min(1.0, t)) + 0.01
        m_ = G['RED'] if k % 7 == 0 else G['NAVY'] if k % 7 == 3 else G['NYLON']
        parts.append(cylinder(f'{name}_str{k}', 0.0012 + 0.0016 * (1 - k / 39), 0.0012 + 0.0016 * (1 - k / 39), neck_z(xx) - zb, V((xx, 0, (neck_z(xx) + zb) / 2)), m_, 6))
    bpy.context.view_layer.update()
    Mw = Matrix.Translation(T(x, 0, z)) @ Matrix.Rotation(yaw, 4, 'Z')
    for p in parts: p.matrix_world = Mw @ p.matrix_world
    # a velvet harp stool behind it
    sx, sz = x - math.cos(yaw) * 0.75, z + math.sin(yaw) * 0.75
    cylinder(name + '_stool', 0.2, 0.2, 0.12, T(sx, 0.5, sz), G['CHAMP'], 40, bevel=0.04)
    for k in range(4):
        a = k * math.pi / 2 + 0.785
        tube(f'{name}_stool_leg{k}', [T(sx + math.cos(a) * 0.12, 0.44, sz + math.sin(a) * 0.12), T(sx + math.cos(a) * 0.17, 0.0, sz + math.sin(a) * 0.17)], 0.012, G['GOLD'], res=2)

# ================================================================== the listening console (after the homepage)
def listening_console(cx, cz, G):
    WAL = G['WAL']; y_leg, body = 0.2, 0.46; top = y_leg + body; w, d = 2.0, 0.48
    tbox('lc_body', w, body, d, cx, y_leg, cz, WAL, bevel=0.012)
    tbox('lc_top', w + 0.04, 0.03, d + 0.03, cx, top, cz, mat('walnut'), bevel=0.008)
    for s in (-1, 1):
        tbox(f'lc_door{s}', w / 2 - 0.06, body - 0.08, 0.02, cx + s * w / 4, y_leg + 0.04, cz + d / 2 + 0.005, WAL, bevel=0.004)
        c = tbox(f'lc_cane{s}', w / 2 - 0.2, body - 0.2, 0.004, cx + s * w / 4, y_leg + 0.1, cz + d / 2 + 0.017, G['CANE'])
        cylinder(f'lc_pull{s}', 0.018, 0.018, 0.02, T(cx + s * 0.06, y_leg + body / 2, cz + d / 2 + 0.03), G['BRASS'], 20, axis='Y')
    for (dx, dz) in ((-0.92, -0.18), (0.92, -0.18), (-0.92, 0.18), (0.92, 0.18)):
        cylinder(f'lc_leg{dx}{dz}', 0.012, 0.022, y_leg, T(cx + dx, y_leg / 2, cz + dz), G['BRASS'], 16)
    y = top + 0.03
    # turntable
    tx = cx + 0.12
    tbox('tt_plinth', 0.46, 0.08, 0.36, tx, y, cz, mat('walnut'), bevel=0.012)
    tbox('tt_deck', 0.44, 0.006, 0.34, tx, y + 0.08, cz, G['MBLACK'])
    cylinder('tt_platter', 0.15, 0.15, 0.022, T(tx - 0.05, y + 0.097, cz), G['STEEL'], 64)
    cylinder('tt_vinyl', 0.148, 0.148, 0.004, T(tx - 0.05, y + 0.11, cz), G['VINYL'], 64)
    for k in range(5):
        r_ = 0.06 + k * 0.018; rg = cylinder(f'tt_groove{k}', r_, r_, 0.0005, T(tx - 0.05, y + 0.1125, cz), plain('groove', srgb('#2a2a2c'), 0.25), 64, cap=False)
    cylinder('tt_label', 0.05, 0.05, 0.001, T(tx - 0.05, y + 0.1125, cz), G['LABELRED'], 40)
    cylinder('tt_spindle', 0.004, 0.004, 0.02, T(tx - 0.05, y + 0.12, cz), G['CHROME'], 12)
    cylinder('tt_armbase', 0.025, 0.028, 0.03, T(tx + 0.16, y + 0.1, cz - 0.11), G['BRASS'], 24)
    tube('tt_arm', [T(tx + 0.16, y + 0.12, cz - 0.11), T(tx + 0.12, y + 0.125, cz - 0.02), T(tx + 0.03, y + 0.122, cz + 0.06)], 0.004, G['CHROME'], res=6)
    tbox('tt_head', 0.02, 0.008, 0.035, tx + 0.025, y + 0.112, cz + 0.07, G['MBLACK'])
    cylinder('tt_weight', 0.014, 0.014, 0.03, T(tx + 0.17, y + 0.12, cz - 0.15), G['BRASS'], 16, axis='Y')
    cylinder('tt_knob', 0.015, 0.015, 0.012, T(tx - 0.19, y + 0.09, cz + 0.13), G['BRASS'], 16)
    sphere('tt_led', 0.005, T(tx - 0.15, y + 0.085, cz + 0.15), emissive('led_red', (1, 0.35, 0.25), 8))
    # speakers in walnut cabinets with brass rings
    for s in (-1, 1):
        sx = cx + s * 0.78
        tbox(f'sp{s}', 0.32, 0.46, 0.3, sx, y, cz, mat('walnut'), bevel=0.015)
        tbox(f'sp{s}_grille', 0.28, 0.42, 0.006, sx, y + 0.02, cz + 0.151, plain('grille', srgb('#2f2a26'), 0.9))
        cylinder(f'sp{s}_woofer', 0.1, 0.1, 0.01, T(sx, y + 0.16, cz + 0.157), plain('cone', srgb('#1d1b19'), 0.6), 40, axis='Y')
        ring = cylinder(f'sp{s}_ring', 0.105, 0.105, 0.008, T(sx, y + 0.16, cz + 0.16), G['BRASS'], 48, axis='Y', cap=False); ring.modifiers.new('t', 'SOLIDIFY').thickness = 0.008
        sphere(f'sp{s}_dome', 0.03, T(sx, y + 0.16, cz + 0.16), G['BRASS'], scale=(1, 0.45, 1))
        cylinder(f'sp{s}_tweeter', 0.03, 0.03, 0.01, T(sx, y + 0.36, cz + 0.157), G['BRASS'], 32, axis='Y')
        tbox(f'sp{s}_badge', 0.06, 0.012, 0.004, sx, y + 0.04, cz + 0.157, G['BRASS'])
    # the valve amplifier
    ax_ = cx - 0.36
    tbox('amp_chassis', 0.3, 0.05, 0.24, ax_, y, cz, G['CHROME'], bevel=0.006)
    for dx in (-0.08, 0.08): tbox(f'amp_xfmr{dx}', 0.08, 0.08, 0.08, ax_ + dx, y + 0.05, cz - 0.06, G['MBLACK'], bevel=0.006)
    for k, dx in enumerate((-0.09, 0.0, 0.09)):
        cylinder(f'valve{k}', 0.016, 0.016, 0.07, T(ax_ + dx, y + 0.085, cz + 0.06), plain('valve_glass', srgb('#f3e6d4'), 0.05, transmission=0.9), 16)
        sphere(f'valve_top{k}', 0.016, T(ax_ + dx, y + 0.12, cz + 0.06), plain('valve_glass', srgb('#f3e6d4'), 0.05, transmission=0.9))
        cylinder(f'valve_fil{k}', 0.006, 0.006, 0.04, T(ax_ + dx, y + 0.08, cz + 0.06), G['GLOW'], 8)
    light('amp_glow', 'POINT', T(ax_, y + 0.1, cz + 0.06), 4, (1.0, 0.5, 0.2), size=0.05)
    # metronome and a few records leaning against the cabinet
    mx = cx + 0.4
    cyl = cylinder('metro', 0.025, 0.07, 0.2, T(mx, y + 0.1, cz), mat('walnut'), 4); cyl.rotation_euler = (0, 0, math.pi / 4)
    tube('metro_rod', [T(mx, y + 0.04, cz + 0.04), T(mx + 0.03, y + 0.2, cz + 0.035)], 0.002, G['BRASS'], res=1)

# ================================================================== great room
def great_room(G):
    kill('mb_')
    # the fireplace front clad in book-matched viola marble, a brass reveal round the fire, a gilt disc above
    fx = WX + 0.78; VI = G['VIOLA']
    tbox('fpm_low', 0.03, 0.2, 1.6, fx + 0.015, 0.42, FZ, VI, bevel=0.003)
    for s in (-1, 1): tbox(f'fpm_side{s}', 0.03, 0.5, 0.225, fx + 0.015, 0.62, FZ + s * 0.6875, VI, bevel=0.002)
    tbox('fpm_up', 0.03, 1.78, 1.6, fx + 0.015, 1.12, FZ, VI, bevel=0.003)
    for (w_, h_, y_, z_) in ((1.17, 0.012, 1.115, FZ), (1.17, 0.012, 0.613, FZ)): tbox(f'fpm_brass{y_}', 0.04, h_, w_, fx + 0.02, y_, z_, G['BRASS'])
    for s in (-1, 1): tbox(f'fpm_brass_s{s}', 0.04, 0.51, 0.012, fx + 0.02, 0.613, FZ + s * 0.581, G['BRASS'])
    tbox('fpm_cap', 0.05, 0.02, 1.62, fx + 0.02, 2.9, FZ, G['BRASS'])
    cylinder('fp_disc', 0.62, 0.62, 0.03, T(fx + 0.03, 4.3, FZ), G['GOLD'], 128, axis='X', bevel=0.006)
    for k, r_ in enumerate((0.5, 0.36, 0.2)):
        rg = cylinder(f'fp_disc_ring{k}', r_, r_, 0.012, T(fx + 0.048, 4.3, FZ), G['BRONZE'], 96, axis='X', cap=False); rg.modifiers.new('t', 'SOLIDIFY').thickness = 0.01
    l = light('fp_disc_l', 'SPOT', T(fx + 1.4, 6.9, FZ), 380, kelvin(2700), size=0.05, spot=math.radians(26), blend=0.6); look_at(l, T(fx, 3.6, FZ))
    # a warm cove along the top of the fireplace wall and a grazing wash down it
    tbox('gr_cove', 0.04, 0.03, 11.6, WX + 0.03, H - 0.12, -6.1, emissive('led', (1.0, 0.78, 0.52), 9))
    wl = light('gr_wash', 'AREA', T(WX + 0.35, H - 0.2, -6.2), 700, kelvin(2700), size=0.3); wl.data.shape = 'RECTANGLE'; wl.data.size = 0.3; wl.data.size_y = 11.0
    wl.rotation_euler = (0, math.radians(-18), 0)
    # champagne velvet drapes at both ends of the glass wall on a brass rod
    tube('drape_rod', [T(WX + 0.1, 6.95, -11.82), T(13.4, 6.95, -11.82)], 0.016, G['BRASS'], res=2)
    for xx in (WX + 0.1, 13.4): sphere(f'rod_finial{xx}', 0.035, T(xx, 6.95, -11.82), G['BRASS'])
    drape('drape_l', WX + 0.15, WX + 0.95, 6.92, 0.56, -11.8, G['CHAMP'], folds=7)
    drape('drape_r', 12.55, 13.4, 6.92, 0.0, -11.8, G['CHAMP'], folds=8, flare=0.09)
    drape('sheer_r', 11.6, 12.6, 6.92, 0.0, -11.9, plain('sheer', srgb('#f4ede1'), 0.9, transmission=0.6, alpha=0.75), folds=10, amp=0.04)
    # the chandelier over the living group
    chandelier('chand', 6.9, FZ, H, 4.6, G, rings=((1.0, 16, 0.0), (0.62, 10, 0.45), (0.3, 6, 0.85)), lights=8, power=45)
    # concert harp between the piano and the tree; the listening console under the window
    harp('harp', 10.0, -11.0, math.radians(-35), G)
    listening_console(8.0, -11.6, G)
    # side tables with lamps at the sofa ends, a styled coffee table
    kill('ct_bowl', 'ct_vase', 'ct_twig')
    for zz in (FZ + 1.95,):
        cylinder(f'st_top{zz}', 0.24, 0.24, 0.025, T(8.1, 0.55, zz), G['VIOLA'], 48, bevel=0.005)
        cylinder(f'st_base{zz}', 0.06, 0.16, 0.54, T(8.1, 0.27, zz), G['BRASS'], 32)
        table_lamp(f'tl{zz}', 8.1, 0.565, zz, G)
    cylinder('ct_tray', 0.2, 0.2, 0.012, T(6.38, 0.358, FZ + 0.38), G['BRASS'], 48)
    for k, (dx, h_) in enumerate(((-0.06, 0.14), (0.05, 0.1), (0.0, 0.07))):
        cylinder(f'ct_candle{k}', 0.03, 0.03, h_, T(6.38 + dx, 0.364 + h_ / 2, FZ + 0.38 + (k - 1) * 0.07), G['IVORY'], 24)
        sphere(f'ct_flame{k}', 0.008, T(6.38 + dx, 0.364 + h_ + 0.014, FZ + 0.38 + (k - 1) * 0.07), emissive('candle_flame', (1, 0.7, 0.35), 20), scale=(1, 1, 1.8))
    light('ct_candles', 'POINT', T(6.38, 0.55, FZ + 0.42), 6, (1, 0.6, 0.3), size=0.05)
    bouquet('ct_roses', 6.3, 0.54, FZ + 0.0, 0.13, G)
    cylinder('ct_rose_vase', 0.06, 0.05, 0.14, T(6.3, 0.43, FZ + 0.0), G['CRYSTAL'], 32)
    # window seat: more cushions and a folded throw
    pillow('ws_pil1', 0.48, 0.44, 0.15, T(WX + 0.42, 0.66, -11.7), G['VWINE'], pinch=0.08)
    pillow('ws_pil2', 0.42, 0.4, 0.14, T(WX + 0.82, 0.64, -11.74), G['CHAMP'], pinch=0.08)
    tbox('ws_throw', 0.5, 0.06, 0.62, WX + 2.25, 0.5, -11.58, G['KCREAM'], bevel=0.025)
    # a bar cart with crystal decanters near the foyer opening
    bar_cart(6.25, -1.15, G)
    # a stone plinth with a bronze sculpture, an olive tree, art up the stair
    tbox('plinth_sc', 0.42, 1.0, 0.42, 10.7, 0, -7.5, G['MARBLE'], bevel=0.006)
    tor = bpy.data.objects.new('sculpture', bpy.data.meshes.new('sculpture')); coll('house').objects.link(tor)
    bm = bmesh.new()
    for k in range(64):
        t = k / 64 * 2 * math.pi
        p = V((0.16 * math.sin(t), 0.09 * math.sin(2 * t), 0.18 + 0.15 * math.cos(t)))
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=0.045 + 0.02 * math.sin(t * 3) ** 2, matrix=Matrix.Translation(p))
    bm.to_mesh(tor.data); bm.free(); tor.data.materials.append(G['BRONZE'])
    rm = tor.modifiers.new('r', 'REMESH'); rm.mode = 'VOXEL'; rm.voxel_size = 0.008; sm = tor.modifiers.new('s', 'SMOOTH'); sm.iterations = 8
    for p in tor.data.polygons: p.use_smooth = True
    tor.location = T(10.7, 1.0, -7.5)
    l = light('sc_spot', 'SPOT', T(10.7, H - 0.05, -7.5), 120, kelvin(2800), size=0.03, spot=math.radians(14), blend=0.5)
    olive_tree('olive', 12.95, -6.55, G)
    framed_art('stair_art1', 0.9, 1.15, 14.7, 2.75, -1.6, (-1, 0), G, seed=3)
    framed_art('stair_art2', 0.9, 1.15, 14.7, 3.95, -3.1, (-1, 0), G, seed=5)
    for k, (zz, yy) in enumerate(((-1.6, 2.75), (-3.1, 3.95))):
        tbox(f'stair_pl{k}', 0.06, 0.03, 0.5, 14.66, yy + 0.08, zz, G['BRASS'], bevel=0.008)
        pl = light(f'stair_pll{k}', 'AREA', T(14.55, yy + 0.06, zz), 14, kelvin(2700), size=0.5); pl.data.shape = 'RECTANGLE'; pl.data.size = 0.08; pl.data.size_y = 0.5
        pl.rotation_euler = (0, math.radians(-30), 0)
    # skirting along the right-hand walls of the room
    tbox('gr_skirt', 0.02, 0.12, 6.2, 14.69, 0, -3.1, mat('limewash'))

def bar_cart(x, z, G):
    for s in (-1, 1):
        for t in (-1, 1): tube(f'bc_post{s}{t}', [T(x + s * 0.38, 0.06, z + t * 0.2), T(x + s * 0.38, 0.86, z + t * 0.2)], 0.009, G['BRASS'], res=2)
        cylinder(f'bc_wheel{s}', 0.05, 0.05, 0.02, T(x + s * 0.38, 0.05, z + 0.2), G['MBLACK'], 24, axis='Y')
        cylinder(f'bc_wheel2{s}', 0.05, 0.05, 0.02, T(x + s * 0.38, 0.05, z - 0.2), G['MBLACK'], 24, axis='Y')
    tube('bc_handle', [T(x - 0.38, 0.86, z - 0.2), T(x - 0.38, 0.86, z + 0.2)], 0.009, G['BRASS'], res=2)
    for y in (0.22, 0.68): tbox(f'bc_shelf{y}', 0.78, 0.015, 0.42, x, y, z, G['MIRROR'])
    for k, (dx, dz, h_, liq) in enumerate(((-0.22, -0.06, 0.2, 'WHISKY'), (-0.05, 0.07, 0.24, 'WHISKY'), (0.12, -0.08, 0.18, None))):
        cylinder(f'bc_dec{k}', 0.05, 0.05, h_, T(x + dx, 0.695 + h_ / 2, z + dz), G['CRYSTAL'], 32, bevel=0.01)
        if liq: cylinder(f'bc_liq{k}', 0.044, 0.044, h_ * 0.55, T(x + dx, 0.7 + h_ * 0.275, z + dz), G[liq], 32)
        sphere(f'bc_stop{k}', 0.025, T(x + dx, 0.695 + h_ + 0.03, z + dz), G['CRYSTAL'])
    for k in range(4): cylinder(f'bc_glass{k}', 0.032, 0.028, 0.08, T(x + 0.26 + (k % 2) * 0.07, 0.735, z + (k // 2) * 0.08 - 0.04), G['CRYSTAL'], 24)
    cylinder('bc_bucket', 0.1, 0.08, 0.2, T(x - 0.15, 0.335, z), G['BRASS'], 40)
    cylinder('bc_bottle', 0.037, 0.037, 0.24, T(x - 0.15, 0.45, z), G['BOTTLE'], 24)
    cylinder('bc_bottle_neck', 0.014, 0.02, 0.1, T(x - 0.15, 0.62, z), G['BOTTLE'], 16)
    cylinder('bc_foil', 0.016, 0.016, 0.05, T(x - 0.15, 0.66, z), G['GOLD'], 16)
    for k in range(5): tbox(f'bc_book{k}', 0.035, 0.24 - k * 0.01, 0.2, x + 0.1 + k * 0.04, 0.235, z, plain(f'bc_bk{k}', srgb(['#2f4a3e', '#7d2c33', '#e9e3d8', '#2e3a4d', '#c9a35c'][k]), 0.7), bevel=0.003)

def olive_tree(name, x, z, G):
    cylinder(name + '_pot', 0.32, 0.26, 0.62, T(x, 0.31, z), G['LIMESTONE'], 48, bevel=0.02)
    rr = random.Random(4)
    trunk = [T(x, 0.5, z), T(x + 0.05, 1.1, z - 0.03), T(x - 0.04, 1.6, z + 0.04), T(x + 0.02, 2.0, z)]
    tube(name + '_trunk', trunk, 0.05, plain('bark', srgb('#6b5e50'), 0.9), res=8)
    bm = bmesh.new()
    for i in range(420):
        a = rr.uniform(0, 2 * math.pi); e = rr.uniform(-0.3, 1.2); rad = rr.uniform(0.25, 0.75)
        p = T(x + math.cos(a) * math.cos(e) * rad, 2.2 + math.sin(e) * rad * 0.7, z + math.sin(a) * math.cos(e) * rad)
        q = Euler((rr.uniform(0, 3.14), rr.uniform(0, 3.14), rr.uniform(0, 3.14))).to_matrix().to_4x4()
        bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1.0, matrix=Matrix.Translation(p) @ q @ Matrix.Diagonal((0.05, 0.012, 0.006, 1)))
    obj_from_bm(name + '_leaves', bm, G['OLIVE'], uv=False, smooth=True)
    for k in range(5):
        a = k * 1.25; tube(f'{name}_br{k}', [T(x + 0.02, 1.9, z), T(x + math.cos(a) * 0.3, 2.2, z + math.sin(a) * 0.3), T(x + math.cos(a) * 0.55, 2.4, z + math.sin(a) * 0.55)], 0.018, plain('bark', srgb('#6b5e50'), 0.9), res=6)

# ================================================================== foyer
def foyer(G):
    bpy.data.objects['floor_foyer'].data.materials[0] = G['MARBLE']
    for (w, d, x, z) in ((0.012, 11.5, 0.3, -6.0), (0.012, 11.5, 3.05, -6.0), (2.76, 0.012, 1.675, -11.75), (2.76, 0.012, 1.675, -0.25)):
        tbox(f'fy_inlay{x}{z}', w, 0.002, d, x, 0.0, z, G['BRASS'])
    # tall panel mouldings on the street wall, prints inside two of them, a round mirror over the bench
    kill('peg', 'scarf', 'print', 'pic_light')
    centres = (-3.0, -4.6, -6.2, -7.8, -9.4, -11.0)
    for k, zc in enumerate(centres):
        frame_rect(f'fy_panel{k}', 0.0, 0.32, 3.0, zc - 0.7, zc + 0.7, mat('limewash'))
    for k, (z, seed) in enumerate(((-7.8, 4), (-9.4, 8))):
        tbox(f'print_frame{k}', 0.035, 1.24, 0.98, 0.0175, 1.08, z, G['GOLD'], bevel=0.003)
        p = tbox(f'print{k}', 0.01, 1.14, 0.88, 0.04, 1.13, z, image_mat(f'printx{k}', RM.abstract_print(seed, 0.88, 1.14), 0.9)); face_uv(p, 'x', (0.88, 1.14))
        tbox(f'print_light{k}', 0.12, 0.03, 0.45, 0.08, 1.85, z, G['BRASS'], bevel=0.008)
        pl = light(f'print_light_l{k}', 'AREA', T(0.18, 1.8, z), 16, kelvin(2700), size=0.45); pl.data.shape = 'RECTANGLE'; pl.data.size = 0.08; pl.data.size_y = 0.45
        pl.rotation_euler = (0, math.radians(30), 0)
    cylinder('fy_mirror_frame', 0.46, 0.46, 0.04, T(0.02, 1.55, -4.6), G['GOLD'], 96, axis='X', bevel=0.01)
    cylinder('fy_mirror', 0.42, 0.42, 0.01, T(0.045, 1.55, -4.6), G['MIRROR'], 96, axis='X')
    kill('fy_bench_cushion')
    pillow('fy_bench_cushion', 1.5, 0.36, 0.07, T(0.2, 0.525, -4.6), G['CHAMP'], rot=(math.pi / 2, 0, math.pi / 2), pinch=0.03)
    # cornice and cove on the plaster side
    tbox('fy_cornice', 0.08, 0.1, 11.7, 0.04, 3.3, -6.15, mat('limewash'), bevel=0.01)
    tbox('fy_cove', 0.02, 0.012, 11.6, 0.085, 3.3, -6.15, emissive('led', (1.0, 0.78, 0.52), 9))
    tbox('fy_skirt', 0.02, 0.14, 11.7, 0.01, 0, -6.15, mat('limewash'))
    # the console: viola marble on brass, flowers, sconces either side of the name
    kill_exact('console', 'console_bracket'); kill('fy_branch', 'fy_vase2', 'fy_book', 'fy_tray')
    tbox('fy_console', 2.0, 0.05, 0.42, 1.75, 0.82, -11.75, G['VIOLA'], bevel=0.006)
    for s in (-1, 1):
        tube(f'fy_console_leg{s}', [T(1.75 + s * 0.85, 0.0, -11.62), T(1.75 + s * 0.85, 0.82, -11.62)], 0.014, G['BRASS'], res=2)
        tube(f'fy_console_legb{s}', [T(1.75 + s * 0.85, 0.0, -11.88), T(1.75 + s * 0.85, 0.82, -11.88)], 0.014, G['BRASS'], res=2)
        tube(f'fy_console_rail{s}', [T(1.75 + s * 0.85, 0.12, -11.62), T(1.75 + s * 0.85, 0.12, -11.88)], 0.01, G['BRASS'], res=2)
        sconce(f'fy_sconce{s}', 1.75 + s * 1.15, 1.55, -11.99, 0, 1, G)
    bpy.data.objects['fy_vase'].location = T(1.15, 1.03, -11.76)
    bouquet('fy_flowers', 1.15, 1.42, -11.76, 0.28, G, n=34)
    tbox('fy_book_a', 0.3, 0.045, 0.22, 2.2, 0.87, -11.74, plain('book_sand', srgb('#cfc6b8'), 0.75), bevel=0.003)
    tbox('fy_book_b', 0.26, 0.035, 0.2, 2.21, 0.915, -11.73, plain('book_green', srgb('#355244'), 0.75), bevel=0.003)
    sphere('fy_orb', 0.07, T(2.22, 1.02, -11.73), G['BRONZE'])
    # a chandelier down the middle of the hall
    chandelier('fy_chand', 1.75, -6.4, 3.4, 2.45, G, rings=((0.42, 8, 0.0), (0.22, 5, 0.3)), lights=3, power=30)

# ================================================================== kitchen
def kitchen(G):
    kill('k_splash', 'k_sink', 'faucet', 'hob', 'k_shelf', 'shelf_jar', 'shelf_plate', 'k_garland', 'k_pendant', 'tall_oven_seam', 'tall_oven_pull', 'oven_', 'k_board_lean', 'canister')
    MAR = G['MARBLE']
    tbox('k_splash', 0.03, CH - 0.94, 2.6, 21.985, 0.94, -3.6, MAR)
    # a wine-red range with brass, and a plaster hood with a brass strap
    rz, rx = -3.6, 21.69
    tbox('range', 0.64, 0.93, 1.0, rx - 0.02, 0.02, rz, G['ENAMEL'], bevel=0.012)
    tbox('range_top', 0.66, 0.03, 1.02, rx - 0.02, 0.95, rz, G['MBLACK'], bevel=0.004)
    for s in (-1, 1):
        tbox(f'range_door{s}', 0.01, 0.42, 0.44, rx - 0.345, 0.2, rz + s * 0.24, G['ENAMEL'], bevel=0.004)
        tbox(f'range_win{s}', 0.006, 0.2, 0.3, rx - 0.352, 0.32, rz + s * 0.24, G['BLACKGLASS'])
    tube('range_rail', [T(rx - 0.39, 0.7, rz - 0.48), T(rx - 0.39, 0.7, rz + 0.48)], 0.012, G['BRASS'], res=2)
    for k in range(6): cylinder(f'range_knob{k}', 0.022, 0.022, 0.03, T(rx - 0.355, 0.8, rz - 0.4 + k * 0.16), G['BRASS'], 20, axis='X')
    for (dz, dx) in ((-0.25, -0.15), (0.25, -0.15), (-0.25, 0.12), (0.25, 0.12)):
        rg = cylinder(f'burner{dz}{dx}', 0.08, 0.08, 0.012, T(rx + dx, 0.985, rz + dz), G['BRASS'], 32, cap=False); rg.modifiers.new('t', 'SOLIDIFY').thickness = 0.01
    bpy.data.objects['pot'].location = T(rx - 0.15, 1.06, rz - 0.25)
    bm = bmesh.new()
    prof = [(0.0, 1.95, 0.56, 0.6), (0.0, 2.25, 0.5, 0.56), (0.0, CH, 0.34, 0.4)]
    rings_ = []
    for (_, y, d, hw) in prof:
        rings_.append([bm.verts.new(T(22.0 - dd, y, rz + ss)) for (dd, ss) in ((0, -hw), (d, -hw), (d, hw), (0, hw))])
    for a, b in zip(rings_, rings_[1:]):
        for i in range(4): bm.faces.new((a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]))
    bm.faces.new(list(reversed(rings_[0])))
    obj_from_bm('hood', bm, mat('limewash'), uv=True); add_bevel(bpy.data.objects['hood'], 0.01, 2)
    tbox('hood_strap', 0.58, 0.07, 1.22, 22.0 - 0.29, 1.95, rz, G['BRASS'], bevel=0.004)
    l = light('hood_l', 'AREA', T(21.72, 1.93, rz), 60, kelvin(2800), size=0.5); l.data.size = 0.4
    # garland with lights across the hood strap
    bm = bmesh.new(); rr = random.Random(8)
    for i in range(60):
        t = i / 59; zz = rz - 0.62 + 1.24 * t; yy = 2.0 - 0.12 * math.sin(math.pi * t)
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=rr.uniform(0.035, 0.05), matrix=Matrix.Translation(T(21.4 + rr.uniform(-0.02, 0.02), yy, zz)))
    obj_from_bm('k_garland2', bm, plain('pine_a', srgb('#21402c'), 0.9), uv=False, smooth=True)
    for i in range(14):
        t = rr.uniform(0, 1); sphere(f'k_gl_light{i}', 0.008, T(21.36, 2.0 - 0.12 * math.sin(math.pi * t) + 0.02, rz - 0.62 + 1.24 * t), emissive('fairy', (1, 0.78, 0.45), 18))
    # jars and a board along the counter
    for k, (c, h_) in enumerate((('#ece6db', 0.22), ('#9aa58f', 0.18), ('#ece6db', 0.14))):
        cylinder(f'k_jar{k}', 0.055, 0.055, h_, T(21.82, 0.94 + h_ / 2, -2.55 - k * 0.13), plain(f'jar{k}', srgb(c), 0.4), 32)
    tbox('k_board2', 0.02, 0.4, 0.3, 21.95, 0.94, -4.55, G['OAK'], bevel=0.006)
    # the oven tower becomes a lit wine wall behind glass
    wz = -5.75
    tbox('wine_back', 0.01, 2.3, 1.5, 21.38 - 0.0, 0.25, wz, G['WALD'])
    for y_ in (0.27, 2.52): tbox(f'wine_led{y_}', 0.012, 0.006, 1.44, 21.25, y_, wz, emissive('led', (1.0, 0.78, 0.52), 9))
    wl_ = light('wine_top', 'AREA', T(21.3, 2.5, wz), 25, kelvin(2600), size=0.1); wl_.data.shape = 'RECTANGLE'; wl_.data.size = 0.12; wl_.data.size_y = 1.4
    bpy.data.objects['tall_oven'].location.x += 0.0
    specs = []
    bm = bmesh.new()
    for i in range(6):
        for j in range(11):
            zz = wz - 0.6 + i * 0.24; yy = 0.38 + j * 0.2
            res = bmesh.ops.create_cone(bm, cap_ends=True, segments=16, radius1=0.036, radius2=0.036, depth=0.12, matrix=Matrix.Translation(T(21.33, yy, zz)) @ Matrix.Rotation(math.pi / 2, 4, 'Y'))
            res2 = bmesh.ops.create_cone(bm, cap_ends=True, segments=12, radius1=0.014, radius2=0.014, depth=0.05, matrix=Matrix.Translation(T(21.25, yy, zz)) @ Matrix.Rotation(math.pi / 2, 4, 'Y'))
            mi = 0 if (i + j) % 3 else 1
            for f in {f for v in res['verts'] + res2['verts'] for f in v.link_faces}: f.material_index = mi
    wb = obj_from_bm('wine_bottles', bm, None, uv=False, smooth=True)
    wb.data.materials.append(G['WINEB']); wb.data.materials.append(G['BOTTLE'])
    for j in range(12): tbox(f'wine_rack{j}', 0.17, 0.01, 1.48, 21.295, 0.3 + j * 0.2, wz, G['BRASS'])
    tbox('wine_glass', 0.01, 2.36, 1.56, 21.2, 0.22, wz, G['CRYSTAL'])
    for s in (-1, 1): tbox(f'wine_frame{s}', 0.03, 2.4, 0.03, 21.2, 0.2, wz + s * 0.79, G['BRASS'])
    for y_ in (0.2, 2.57): tbox(f'wine_frame_h{y_}', 0.03, 0.03, 1.6, 21.2, y_, wz, G['BRASS'])
    # island: an undermount sink with a brass bridge faucet, three brass dome pendants, flowers, a cake under a cloche
    ix, iz = 18.4, -3.4
    tbox('isl_sink', 0.7, 0.004, 0.42, ix + 0.75, 0.946, iz - 0.15, plain('sink', srgb('#2b2a28'), 0.5))
    tube('isl_faucet', [T(ix + 0.75, 0.95, iz - 0.42), T(ix + 0.75, 1.32, iz - 0.42), T(ix + 0.75, 1.38, iz - 0.3), T(ix + 0.75, 1.28, iz - 0.18)], 0.013, G['BRASS'], res=10)
    for s in (-1, 1): cylinder(f'isl_tap{s}', 0.02, 0.02, 0.08, T(ix + 0.75 + s * 0.12, 0.99, iz - 0.42), G['BRASS'], 16)
    for k, dx in enumerate((-1.05, 0.0, 1.05)):
        tube(f'k_pend_cord{k}', [T(ix + dx, CH, iz), T(ix + dx, 2.15, iz)], 0.003, G['BLACK'], res=1)
        dome = sphere(f'k_pend{k}', 0.22, T(ix + dx, 1.98, iz), G['BRASS'], scale=(1, 1, 0.6))
        bpy.context.view_layer.update()
        cut = bmesh.new(); cut.from_mesh(dome.data)
        bmesh.ops.delete(cut, geom=[v for v in cut.verts if v.co.z < -0.02], context='VERTS'); cut.to_mesh(dome.data); cut.free()
        dome.modifiers.new('t', 'SOLIDIFY').thickness = 0.006
        sphere(f'k_pend_bulb{k}', 0.05, T(ix + dx, 1.96, iz), G['OPALG'])
        light(f'k_pend_l{k}', 'SPOT', T(ix + dx, 1.93, iz), 160, kelvin(2700), size=0.06, spot=math.radians(80), blend=0.8)
    kill('jug', 'euc')
    cylinder('k_vase', 0.09, 0.12, 0.3, T(ix - 1.15, 1.09, iz - 0.1), G['CERAMIC'], 48)
    bouquet('k_hydrangea', ix - 1.15, 1.42, iz - 0.1, 0.26, G, n=40, colours=('PETAL', 'BLUSH', 'PETAL'))
    cylinder('cake_stand', 0.15, 0.15, 0.015, T(ix + 0.05, 1.1, iz + 0.15), G['CRYSTAL'], 48)
    cylinder('cake_stem', 0.025, 0.06, 0.16, T(ix + 0.05, 1.01, iz + 0.15), G['CRYSTAL'], 24)
    cylinder('cake', 0.11, 0.11, 0.1, T(ix + 0.05, 1.16, iz + 0.15), G['IVORY'], 48, bevel=0.01)
    for k in range(6):
        a = k * 1.05; sphere(f'cake_berry{k}', 0.014, T(ix + 0.05 + math.cos(a) * 0.06, 1.215, iz + 0.15 + math.sin(a) * 0.06), G['LABELRED'])
    cl = sphere('cloche', 0.15, T(ix + 0.05, 1.11, iz + 0.15), G['CRYSTAL'], scale=(1, 1, 1.15))
    bpy.context.view_layer.update(); cut = bmesh.new(); cut.from_mesh(cl.data)
    bmesh.ops.delete(cut, geom=[v for v in cut.verts if v.co.z < 0.0], context='VERTS'); cut.to_mesh(cl.data); cut.free()
    sphere('cloche_knob', 0.02, T(ix + 0.05, 1.29, iz + 0.15), G['BRASS'])
    # cognac leather pads on the stools
    for x in (17.5, 18.4, 19.3): cylinder(f'k_stool_pad{x}', 0.175, 0.175, 0.05, T(x, 0.685, -2.6), G['COGNAC'], 48, bevel=0.02)

# ================================================================== studio
def studio(G):
    rug = bpy.data.objects['ctrl_rug']; rug.data.materials[0] = G['PERSIAN']
    for name in ('ctrl_rug', 'booth_rug'):
        o = bpy.data.objects[name]; o.data.materials.clear(); o.data.materials.append(G['PERSIAN'])
        me = o.data; lay = me.uv_layers.active.data
        for poly in me.polygons:
            for li in poly.loop_indices:
                co = me.vertices[me.loops[li].vertex_index].co; lay[li].uv = ((co.x / 4.1 + 0.5) * 4.4, (co.y / 4.75 + 0.5) * 5.0)
    kill('cr_cab', 'cr_gear', 'cr_gk', 'cr_gled', 'cr_pot', 'cr_leaf')
    # a tufted cognac Chesterfield under three gold records
    cx, cz = 15.15, -11.35
    tbox('ch_base', 1.9, 0.26, 0.8, cx, 0.1, cz, G['COGNAC'], bevel=0.06, segs=4)
    for s in (-1, 1): tbox(f'ch_arm{s}', 0.2, 0.42, 0.8, cx + s * 0.92, 0.1, cz, G['COGNAC'], bevel=0.09, segs=5)
    tbox('ch_back', 1.9, 0.48, 0.2, cx, 0.32, cz - 0.32, G['COGNAC'], bevel=0.08, segs=5)
    for s in (-0.42, 0.42): pillow(f'ch_seat{s}', 0.82, 0.62, 0.12, T(cx + s, 0.42, cz + 0.06), G['COGNAC'], rot=(math.pi / 2, 0, 0), pinch=0.03)
    for i in range(7):
        for j in range(2): sphere(f'ch_btn{i}{j}', 0.012, T(cx - 0.75 + i * 0.25, 0.55 + j * 0.15, cz - 0.21), G['COGNAC'])
    for k in range(4): cylinder(f'ch_foot{k}', 0.025, 0.02, 0.1, T(cx + (-0.85 if k < 2 else 0.85), 0.05, cz + (-0.3 if k % 2 else 0.3)), G['BRASS'], 16)
    pillow('ch_pil', 0.42, 0.4, 0.13, T(cx - 0.6, 0.62, cz - 0.12), G['VGREEN'], pinch=0.08)
    for k, x in enumerate((14.45, 15.15, 15.85)):
        tbox(f'gr_frame{k}', 0.52, 0.66, 0.04, x, 1.25, -11.8, G['MBLACK'], bevel=0.006)
        tbox(f'gr_mat{k}', 0.46, 0.6, 0.004, x, 1.28, -11.778, plain('gr_mat', srgb('#1b1a1a'), 0.9))
        cylinder(f'gr_disc{k}', 0.15, 0.15, 0.004, T(x, 1.63, -11.774), G['GOLD'], 64, axis='Y')
        cylinder(f'gr_lbl{k}', 0.045, 0.045, 0.002, T(x, 1.63, -11.771), G['LABELRED'], 32, axis='Y')
        tbox(f'gr_plaque{k}', 0.24, 0.05, 0.003, x, 1.35, -11.774, G['BRASS'])
    for s in (-1, 1): sconce(f'cr_sconce{s}', cx + s * 1.25, 1.75, -11.86, 0, 1, G)
    cylinder('cr_side', 0.2, 0.2, 0.02, T(16.5, 0.5, -11.4), G['VIOLA'], 40)
    tube('cr_side_leg', [T(16.5, 0, -11.4), T(16.5, 0.5, -11.4)], 0.016, G['BRASS'], res=2)
    cylinder('cr_side_cup', 0.04, 0.035, 0.09, T(16.45, 0.555, -11.35), G['CERAMIC'], 24)
    # booth: a vintage ribbon microphone on display by the glass
    vx, vz = 18.2, -11.4
    cylinder('vm_base', 0.12, 0.12, 0.02, T(vx, 0.01, vz), G['CHROME'], 40)
    tube('vm_pole', [T(vx, 0.02, vz), T(vx, 1.5, vz)], 0.01, G['CHROME'], res=2)
    tbox('vm_body', 0.09, 0.2, 0.07, vx, 1.52, vz, G['CHROME'], bevel=0.03)
    for k in range(9): tbox(f'vm_slot{k}', 0.092, 0.006, 0.072, vx, 1.55 + k * 0.016, vz, plain('vm_slot', srgb('#2b2b2b'), 0.5))
    tube('vm_yoke', [T(vx - 0.06, 1.5, vz), T(vx - 0.06, 1.62, vz), T(vx + 0.06, 1.62, vz), T(vx + 0.06, 1.5, vz)], 0.005, G['CHROME'], res=6)

# ================================================================== library and archive
def mezz(G):
    y0 = MZ
    o = bpy.data.objects['lib_rug']; o.data.materials.clear(); o.data.materials.append(G['PERSIAN'])
    me = o.data; lay = me.uv_layers.active.data
    for poly in me.polygons:
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co; lay[li].uv = ((co.x / 2.6 + 0.5) * 4.4, (co.y / 2.0 + 0.5) * 5.0)
    chandelier('lib_chand', 16.4, -4.5, H, y0 + 2.35, G, rings=((0.6, 10, 0.0), (0.34, 6, 0.32)), lights=4, power=30)
    # an antique globe, an ottoman, a second chair
    gx, gz = 15.15, -3.35
    for k in range(3):
        a = k * 2.094; tube(f'globe_leg{k}', [T(gx, y0 + 0.55, gz), T(gx + math.cos(a) * 0.22, y0, gz + math.sin(a) * 0.22)], 0.012, G['WAL'], res=2)
    sphere('globe', 0.22, T(gx, y0 + 0.82, gz), image_mat('globe_map', globe_tex(), 0.5), segs=48, rings=24)
    mr = cylinder('globe_meridian', 0.245, 0.245, 0.012, T(gx, y0 + 0.82, gz), G['BRASS'], 64, axis='Y', cap=False); mr.modifiers.new('t', 'SOLIDIFY').thickness = 0.008
    mr.rotation_euler = (math.radians(90), math.radians(23), 0)
    cylinder('globe_ring', 0.26, 0.26, 0.02, T(gx, y0 + 0.62, gz), G['WAL'], 64, cap=False).modifiers.new('t', 'SOLIDIFY').thickness = 0.02
    cylinder('lib_ottoman', 0.28, 0.28, 0.36, T(16.35, y0 + 0.19, -3.45), G['CHAMP'], 48, bevel=0.06)
    RM.club_chair('lib_club2', 17.45, y0 + 0.012, -4.1, 3.2, {**G, 'VGREEN': G['VWINE']})
    # art on the archive rack's back panel and on the stair parapet
    framed_art('lib_art1', 0.85, 1.1, 18.925, y0 + 1.4, -6.3, (-1, 0), G, seed=11)
    framed_art('lib_art2', 0.62, 0.8, 18.925, y0 + 1.3, -7.85, (-1, 0), G, seed=13, frame='WAL')
    for k, zz in enumerate((-6.3, -7.85)):
        pl = light(f'lib_artl{k}', 'SPOT', T(17.6, H - 0.05, zz), 160, kelvin(2700), size=0.03, spot=math.radians(22), blend=0.5); look_at(pl, T(18.92, y0 + 1.6, zz))
    # archive: a persian runner down the aisle and a lit vitrine of vintage microphones
    rn = tbox('arch_runner', 1.1, 0.01, 6.0, 20.3, y0, -7.9, G['PERSIAN'])
    me = rn.data; lay = me.uv_layers.active.data
    for poly in me.polygons:
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co; lay[li].uv = (co.x + 2.2, (co.y / 6.0 + 0.5) * 5.0)
    kill('arch_stool')
    vx, vz = 21.5, -3.6
    tbox('vit_base', 0.8, 0.85, 0.5, vx, y0, vz, G['WAL'], bevel=0.008)
    tbox('vit_glass', 0.78, 0.55, 0.48, vx, y0 + 0.86, vz, G['CRYSTAL'], bevel=0.004)
    tbox('vit_top', 0.82, 0.02, 0.52, vx, y0 + 1.41, vz, G['BRASS'])
    for (dx, dz) in ((-0.39, -0.24), (0.39, -0.24), (-0.39, 0.24), (0.39, 0.24)): tbox(f'vit_post{dx}{dz}', 0.012, 0.55, 0.012, vx + dx, y0 + 0.86, vz + dz, G['BRASS'])
    tbox('vit_felt', 0.76, 0.01, 0.46, vx, y0 + 0.85, vz, plain('felt_green', srgb('#2c4d3e'), 0.95))
    for k, dx in enumerate((-0.24, 0.0, 0.24)):
        tube(f'vit_stand{k}', [T(vx + dx, y0 + 0.86, vz), T(vx + dx, y0 + 1.06, vz)], 0.006, G['CHROME'], res=1)
        if k == 0: sphere('vit_ball', 0.055, T(vx + dx, y0 + 1.13, vz), G['CHROME'])
        elif k == 1:
            tbox('vit_ribbon', 0.07, 0.16, 0.05, vx + dx, y0 + 1.06, vz, G['CHROME'], bevel=0.024)
            for j in range(7): tbox(f'vit_slot{j}', 0.072, 0.005, 0.052, vx + dx, y0 + 1.09 + j * 0.014, vz, plain('vm_slot', srgb('#2b2b2b'), 0.5))
        else:
            cylinder('vit_capsule', 0.035, 0.03, 0.14, T(vx + dx, y0 + 1.13, vz), G['GOLD'], 24)
            sphere('vit_capsule_head', 0.036, T(vx + dx, y0 + 1.2, vz), plain('mic_mesh', srgb('#8f8b84'), 0.5, 0.5))
    light('vit_l', 'POINT', T(vx, y0 + 1.33, vz), 6, kelvin(3000), size=0.05)

def globe_tex():
    from PIL import Image, ImageDraw, ImageFilter
    W_, H_ = 1024, 512; im = Image.new('RGB', (W_, H_), '#c9b48a'); d = ImageDraw.Draw(im); rr = random.Random(3)
    for i in range(14):
        cx, cy = rr.uniform(0, W_), rr.uniform(80, 430); pts = []
        for k in range(14):
            a = k / 14 * 2 * math.pi; r_ = rr.uniform(30, 110)
            pts.append((cx + math.cos(a) * r_ * 1.4, cy + math.sin(a) * r_))
        d.polygon(pts, fill=rr.choice(['#8a6a45', '#9a7b52', '#7d5e3c']))
    im = im.filter(ImageFilter.GaussianBlur(3)); d = ImageDraw.Draw(im)
    for k in range(1, 12): d.line([(k * W_ / 12, 0), (k * W_ / 12, H_)], fill='#a58c64', width=1)
    for k in range(1, 6): d.line([(0, k * H_ / 6), (W_, k * H_ / 6)], fill='#a58c64', width=1)
    p = '/tmp/globe.png'; im.save(p); return p

def build(G):
    g = mats()
    great_room(g)
    foyer(g)
    kitchen(g)
    studio(g)
    mezz(g)


# ================================================================== round two: three chandelier styles, a double-height foyer, finer furniture
def candle_chandelier(name, cx, cz, top, drop, G, tiers=((1.0, 12, 0.0), (0.58, 8, 0.48), (0.3, 5, 0.86))):
    """A classic brass candle chandelier: a turned column, S-curved arms, drip pans, ivory sleeves, flame bulbs and crystal drops."""
    BR = G['BRASS']; FL = emissive('flame_bulb', (1.0, 0.72, 0.38), 22)
    tube(name + '_chain', [T(cx, top, cz), T(cx, drop + 1.05, cz)], 0.01, BR, res=2)
    cylinder(name + '_canopy', 0.13, 0.08, 0.08, T(cx, top - 0.04, cz), BR, 40)
    for k, (y, r_) in enumerate(((drop + 1.0, 0.05), (drop + 0.8, 0.09), (drop + 0.55, 0.06), (drop + 0.3, 0.1), (drop + 0.05, 0.12), (drop - 0.12, 0.07))):
        sphere(f'{name}_bal{k}', r_, T(cx, y, cz), BR, scale=(1, 1, 0.8))
    tube(name + '_col', [T(cx, drop - 0.15, cz), T(cx, drop + 1.0, cz)], 0.025, BR, res=2)
    sphere(name + '_finial', 0.05, T(cx, drop - 0.26, cz), G['CRYSTAL'], scale=(1, 1, 1.5))
    for t, (r, n, dy) in enumerate(tiers):
        y = drop + dy
        for i in range(n):
            a = i / n * 2 * math.pi + t * 0.3; ca, sa = math.cos(a), math.sin(a)
            P = lambda rr, yy: T(cx + ca * rr, yy, cz + sa * rr)
            tube(f'{name}_arm{t}_{i}', [P(0.04, y + 0.16), P(r * 0.35, y + 0.02), P(r * 0.7, y - 0.06), P(r * 0.95, y - 0.02), P(r, y + 0.06)], 0.011, BR, res=8)
            cylinder(f'{name}_pan{t}_{i}', 0.045, 0.03, 0.018, P(r, y + 0.075), BR, 20)
            cylinder(f'{name}_sleeve{t}_{i}', 0.017, 0.017, 0.12, P(r, y + 0.145), G['IVORY'], 16)
            sphere(f'{name}_flame{t}_{i}', 0.016, P(r, y + 0.225), FL, scale=(1, 1, 1.8))
            sphere(f'{name}_drop{t}_{i}', 0.018, P(r, y + 0.02), G['CRYSTAL'], scale=(1, 1, 1.6))
    for i in range(8):
        a = i / 8 * 2 * math.pi
        light(f'{name}_l{i}', 'POINT', T(cx + math.cos(a) * 0.8, drop + 0.25, cz + math.sin(a) * 0.8), 34, kelvin(2500), size=0.12)

def hang_lantern(name, cx, cz, top, bottom, G, w=0.42, h=0.85):
    """A tall square brass lantern on a chain: glass sides, a crown and a cluster of candle bulbs."""
    BR = G['BRASS']; FL = emissive('flame_bulb', (1.0, 0.72, 0.38), 22)
    tube(name + '_chain', [T(cx, top, cz), T(cx, bottom + h + 0.2, cz)], 0.008, BR, res=1)
    cylinder(name + '_canopy', 0.08, 0.06, 0.05, T(cx, top - 0.025, cz), BR, 32)
    y0 = bottom
    cuboid(name + '_base', (w + 0.04, w + 0.04, 0.04), T(cx, y0 + 0.02, cz), BR, 0.006)
    sphere(name + '_bfin', 0.04, T(cx, y0 - 0.03, cz), BR, scale=(1, 1, 1.4))
    cuboid(name + '_top', (w + 0.06, w + 0.06, 0.04), T(cx, y0 + h, cz), BR, 0.006)
    bm = bmesh.new(); ap = T(cx, y0 + h + 0.22, cz)
    corners = [T(cx + sx * (w + 0.06) / 2, y0 + h + 0.02, cz + sz * (w + 0.06) / 2) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    vs = [bm.verts.new(c) for c in corners]; va = bm.verts.new(ap)
    for k in range(4): bm.faces.new((vs[k], vs[(k + 1) % 4], va))
    obj_from_bm(name + '_crown', bm, BR, uv=False)
    sphere(name + '_cfin', 0.035, ap + V((0, 0, 0.03)), BR)
    for sx in (-1, 1):
        for sz in (-1, 1):
            tube(f'{name}_post{sx}{sz}', [T(cx + sx * w / 2, y0 + 0.04, cz + sz * w / 2), T(cx + sx * w / 2, y0 + h, cz + sz * w / 2)], 0.012, BR, res=1)
    for yy in (y0 + h * 0.33, y0 + h * 0.66):
        for sx, sz, ln, ax in ((0, -1, w, 'x'), (0, 1, w, 'x'), (-1, 0, w, 'z'), (1, 0, w, 'z')):
            if ax == 'x': tube(f'{name}_rail{yy:.2f}{sx}{sz}', [T(cx - w / 2, yy, cz + sz * w / 2), T(cx + w / 2, yy, cz + sz * w / 2)], 0.004, BR, res=1)
            else: tube(f'{name}_rail{yy:.2f}{sx}{sz}', [T(cx + sx * w / 2, yy, cz - w / 2), T(cx + sx * w / 2, yy, cz + w / 2)], 0.004, BR, res=1)
    cuboid(name + '_glass', (w - 0.01, w - 0.01, h - 0.05), T(cx, y0 + h / 2 + 0.02, cz), G['CRYSTAL'])
    cylinder(name + '_cluster', 0.04, 0.05, 0.08, T(cx, y0 + 0.08, cz), BR, 20)
    for k in range(4):
        a = k * math.pi / 2 + 0.785
        p = T(cx + math.cos(a) * 0.07, y0 + 0.15, cz + math.sin(a) * 0.07)
        cylinder(f'{name}_sl{k}', 0.014, 0.014, 0.12, p + V((0, 0, 0.04)), G['IVORY'], 12)
        sphere(f'{name}_fl{k}', 0.014, p + V((0, 0, 0.12)), FL, scale=(1, 1, 1.8))
    light(name + '_l', 'POINT', T(cx, y0 + 0.3, cz), 40, kelvin(2500), size=0.1)

def sputnik(name, cx, cz, top, y, G, n=22, reach=0.55):
    BR = G['BRASS']
    tube(name + '_rod', [T(cx, top, cz), T(cx, y + 0.09, cz)], 0.012, BR, res=1)
    cylinder(name + '_canopy', 0.1, 0.07, 0.05, T(cx, top - 0.025, cz), BR, 32)
    sphere(name + '_core', 0.1, T(cx, y, cz), BR)
    ga = math.pi * (3 - math.sqrt(5))
    for i in range(n):
        zz = 1 - 2 * (i + 0.5) / n; rr = math.sqrt(1 - zz * zz); a = i * ga
        d = V((math.cos(a) * rr, math.sin(a) * rr, zz * 0.75)).normalized()
        if d.z > 0.85: continue
        ln = reach * (0.8 + 0.2 * math.sin(i * 1.7))
        c = T(cx, y, cz)
        tube(f'{name}_arm{i}', [c + d * 0.08, c + d * ln], 0.006, BR, res=1)
        sphere(f'{name}_g{i}', 0.045, c + d * (ln + 0.04), G['OPALG'], segs=20, rings=10)
    for i in range(4):
        a = i * math.pi / 2
        light(f'{name}_l{i}', 'POINT', T(cx + math.cos(a) * 0.35, y, cz + math.sin(a) * 0.35), 30, kelvin(2600), size=0.15)

def night_window_tex(seed):
    from PIL import Image, ImageDraw, ImageFilter
    rr = random.Random(seed); W_, H_ = 520, 1040
    im = Image.new('RGB', (W_, H_)); d = ImageDraw.Draw(im)
    for yy in range(H_):
        t = yy / H_; c = (int(14 + 22 * t), int(20 + 26 * t), int(46 + 30 * t)); d.line([(0, yy), (W_, yy)], fill=c)
    for k in range(70): x, y = rr.uniform(0, W_), rr.uniform(0, H_ * 0.6); d.ellipse([x, y, x + 2, y + 2], fill=(235, 235, 255))
    base = H_ * 0.78
    x = 0
    while x < W_:
        bw = rr.uniform(40, 110); bh = rr.uniform(60, 230)
        d.rectangle([x, base - bh, x + bw, H_], fill=(18, 22, 38))
        for wy in range(int(base - bh + 10), H_, 16):
            for wx in range(int(x + 6), int(x + bw - 6), 12):
                if rr.random() < 0.3: d.rectangle([wx, wy, wx + 5, wy + 7], fill=(255, 214, 150))
        x += bw + rr.uniform(2, 12)
    im = im.filter(ImageFilter.GaussianBlur(0.8)); d = ImageDraw.Draw(im)
    for k in range(120):
        x, y, s = rr.uniform(0, W_), rr.uniform(0, H_), rr.uniform(1.5, 4.5); d.ellipse([x, y, x + s, y + s], fill=(245, 245, 250))
    p = f'/tmp/nightwin_{seed}.png'; im.save(p); return p

def arched_window(name, c, w, h, normal, G, seed=1):
    """A tall arched window (a lit night view behind glass) with a brass frame and muntins, set on a wall."""
    nx, nz = normal; r = w / 2; y0 = c[1]; ys = y0 + h - r
    def P(u, y, off=0.0):            # u across the window, y up
        if nx: return T(c[0] + nx * off, y, c[2] - u * nx)
        return T(c[0] + u * nz, y, c[2] + nz * off)
    outline = [(-r, y0), (r, y0)] + [(r * math.cos(a), ys + r * math.sin(a)) for a in [k / 24 * math.pi for k in range(25)]] + [(-r, y0)]
    bm = bmesh.new(); vs = [bm.verts.new(P(u, y, 0.012)) for u, y in outline[:-1]]
    f = bm.faces.new(vs); lay = bm.loops.layers.uv.verify()
    for l in f.loops:
        u, y = outline[vs.index(l.vert)]; l[lay].uv = (u / w + 0.5, (y - y0) / h)
    ob = obj_from_bm(name, bm, None, uv=False)
    m = image_mat(name + '_view', night_window_tex(seed), 0.2, emit=0.55); ob.data.materials.append(m)
    pts = [P(u, y, 0.02) for u, y in outline]
    tube(name + '_frame', pts, 0.022, G['BRASS'], res=1)
    tube(name + '_mv', [P(0, y0, 0.022), P(0, ys + r, 0.022)], 0.01, G['BRASS'], res=1)
    for k in range(1, 3): tube(f'{name}_mh{k}', [P(-r, y0 + k * (ys - y0) / 3, 0.022), P(r, y0 + k * (ys - y0) / 3, 0.022)], 0.008, G['BRASS'], res=1)
    tube(name + '_ma', [P(r * math.cos(a), ys + r * 0.55 * math.sin(a), 0.022) for a in [k / 12 * math.pi for k in range(13)]], 0.008, G['BRASS'], res=1)
    if nx: tbox(name + '_sill', 0.12, 0.05, w + 0.16, c[0] + nx * 0.06, y0 - 0.05, c[2], G['MARBLE'], bevel=0.008)
    else: tbox(name + '_sill', w + 0.16, 0.05, 0.12, c[0], y0 - 0.05, c[2] + nz * 0.06, G['MARBLE'], bevel=0.008)

def foyer_double(G, CEIL):
    kill_exact('ceiling_foyer', 'fy_wash'); kill('fy_dl', 'foyer_flute', 'fy_chand')
    tbox('ceiling_foyer_hi', 3.375, 0.2, 12.0, 3.375 / 2, H, -6.0, CEIL)
    RM.fluted_panel('foyer_flutes', 3.375, 0.0, H, -3.0, -12.0, 0.032, G['WAL'])
    tbox('fy_cornice_top', 0.1, 0.12, 11.9, 0.05, H - 0.12, -6.05, mat('limewash'), bevel=0.012)
    tbox('fy_cove_top', 0.02, 0.012, 11.8, 0.105, H - 0.125, -6.05, emissive('led', (1.0, 0.78, 0.52), 9))
    wl = light('fy_wash_hi', 'AREA', T(3.0, H - 0.25, -7.5), 650, kelvin(2700), size=0.2); wl.data.shape = 'RECTANGLE'; wl.data.size = 0.2; wl.data.size_y = 8.8
    wl.rotation_euler = (0, math.radians(-22), 0)
    for z in (-1.5, -4.5, -7.5, -10.5): can(f'fy_dlh{z}', 1.75, H, z, G, beam=40, energy=240)
    for k, z in enumerate((-3.9, -6.65, -9.4)):
        arched_window(f'fy_arch{k}', (0.0, 3.95, z), 1.3, 2.7, (1, 0), G, seed=20 + k)
        frame_rect(f'fy_upanel{k}', 0.0, 3.7, H - 0.35, z - 0.95, z + 0.95, mat('limewash'))
    arched_window('fy_arch_end', (1.75, 3.95, -12.0), 1.6, 2.9, (0, 1), G, seed=31)
    for k, z in enumerate((-3.6, -6.4, -9.2)): hang_lantern(f'fy_lan{k}', 1.75, z, H, 2.55, G)

def refine_furniture(G):
    # an oval coffee table: viola marble on a fluted walnut drum with a brass foot
    kill_exact('ct_top', 'ct_base')
    t = cylinder('ct_top', 0.5, 0.5, 0.05, T(6.35, 0.335, FZ), G['VIOLA'], 96, bevel=0.012); t.scale = (0.9, 1.5, 1)
    b = cylinder('ct_drum', 0.5, 0.5, 0.28, T(6.35, 0.17, FZ), mat('walnut_fluted'), 96); b.scale = (0.56, 1.05, 1)
    f = cylinder('ct_foot', 0.5, 0.5, 0.03, T(6.35, 0.015, FZ), G['BRASS'], 96); f.scale = (0.6, 1.1, 1)
    # the sofa on a brass plinth, with velvet bolsters and piped seat edges
    kill_exact('sofa_plinth')
    tbox('sofa_plinth', 0.86, 0.1, 3.0, 8.1, 0, FZ, G['BRASS'])
    for s in (-1, 1):
        cylinder(f'sofa_bolster{s}', 0.1, 0.1, 0.62, T(7.95, 0.63, FZ + s * 1.3), G['CHAMP'], 40, axis='X', bevel=0.03)
        for e in (-1, 1): cylinder(f'sofa_bolster_cap{s}{e}', 0.045, 0.045, 0.012, T(7.95 + e * 0.31, 0.63, FZ + s * 1.3), G['BRASS'], 24, axis='X')
        tube(f'sofa_pipe{s}', [T(7.55, 0.6, FZ + s * 0.02), T(7.55, 0.6, FZ + s * 1.42)], 0.008, mat('boucle'), res=1)
    # brass edges on the built-in shelves and stage
    import re
    for o in list(bpy.data.objects):
        mm = re.match(r'bi(\d)_shelf(\d)$', o.name)
        if mm:
            ln = o.dimensions.y; zc = -o.location.y; y = o.location.z - o.dimensions.z / 2
            tbox(o.name + '_brass', 0.004, 0.028, ln, WX + 0.382, y, zc, G['BRASS'])
        mm = re.match(r'bi(\d)_div(\d+)$', o.name)
        if mm:
            tbox(o.name + '_brass', 0.004, 2.8, 0.025, WX + 0.382, 0.42, -o.location.y, G['BRASS'])
    tbox('stage_nose_f', 3.02, 0.014, 0.012, 11.3, 0.266, -0.9 + 0.004, G['BRASS'])
    for s in (-1, 1): tbox(f'stage_nose{s}', 0.012, 0.014, 2.2, 11.3 + s * 1.504, 0.266, -2.0, G['BRASS'])

def build2(G_):
    g = mats()
    kill('chand', 'lib_chand')
    candle_chandelier('chand', 6.9, FZ, H, 4.55, g)
    foyer_double(g, G_['CEIL'])
    sputnik('lib_chand', 16.4, -4.5, H, MZ + 2.55, g)
    refine_furniture(g)
