"""The kitchen island's flowers, remade: three antique hydrangea heads of real four-petalled florets over broad
serrated leaves, in the ceramic vase. Built into the baked house (web_baked.blend) so the bake sees the kitchen's own
lights, the old mounded bouquet taken out first so it casts no shadow, and only the new pieces baked (corner colours).
Writes web/app/dist/assets/hydrangea.glb; the page drops the old bouquet's faces and loads this in their place.

python3 hydrangea.py            build, bake, export
PREVIEW=1 python3 hydrangea.py  also save a quick close render to out/
"""
import os, sys, math, random, time
import bpy, bmesh
import numpy as np
from mathutils import Vector, Matrix, Quaternion
sys.path.insert(0, os.path.dirname(__file__))
from common import T
from matlib_bpy import plain, srgb

OUT = '/home/claude/house/web/build'
ASSETS = '/home/claude/house/web/app/dist/assets'
K = 8.0
IX, IZ = 18.4, -3.4
CX, CZ = IX - 1.15, IZ - 0.1          # the vase's axis (page coordinates)
RIM = 1.24                              # top of the vase
OLD_C, OLD_R = Vector((CX, 1.36, CZ)), 0.46   # the old bouquet and its leaves sit inside this ball
rr = random.Random(7)

bpy.ops.wm.open_mainfile(filepath=os.path.join(OUT, 'web_baked.blend'))

# ---------------------------------------------------------------- take the old bouquet out of the baked house
OLD_MATS = {'petal', 'petal_blush', 'leaf_dark'}
removed = 0
for o in [o for o in bpy.data.objects if o.type == 'MESH']:
    mats = o.data.materials
    if not any(m and m.name in OLD_MATS for m in mats): continue
    bm = bmesh.new(); bm.from_mesh(o.data); mw = o.matrix_world
    dead = []
    for f in bm.faces:
        m = mats[f.material_index] if f.material_index < len(mats) else None
        if not m or m.name not in OLD_MATS: continue
        c = mw @ f.calc_center_median(); page = Vector((c.x, c.z, -c.y))
        if (page - OLD_C).length < OLD_R: dead.append(f)
    if dead:
        bmesh.ops.delete(bm, geom=dead, context='FACES'); bm.to_mesh(o.data); removed += len(dead)
    bm.free()
print('old bouquet faces removed', removed, flush=True)

# ---------------------------------------------------------------- materials (plain colour; the light is baked)
def mat(name, hexc, rough=0.7):
    m = bpy.data.materials.get(name) or plain(name, srgb(hexc), rough)
    m.use_backface_culling = False
    return m
M = dict(cream=mat('hyd_cream', '#efe8da'), blush=mat('hyd_blush', '#e8c6c0'), rose=mat('hyd_rose', '#d3a0a6'),
         sage=mat('hyd_sage', '#c8cfaa'), lilac=mat('hyd_lilac', '#cbbcd3'), leaf=mat('hyd_leaf', '#3a5638', 0.55),
         stem=mat('hyd_stem', '#5d7046', 0.6), core=mat('hyd_core', '#59603f', 0.8))
ORDER = list(M)

def obj(name, bm, smooth=True):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for k in ORDER: me.materials.append(M[k])
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    ob['cls'] = 'vert'
    return ob

def P(v):  # page -> blender
    return T(v.x, v.y, v.z)

# ---------------------------------------------------------------- a floret: four rounded, cupped petals
def petal_outline(n=10, length=1.0, width=0.6):
    pts = []
    for i in range(n + 1):
        t = i / n * math.pi
        # a rounded spade: narrow at the base, broad and round at the tip
        r = length * (0.12 + 0.88 * math.sin(t) ** 0.45)
        a = (t - math.pi / 2) * width
        pts.append((math.cos(a) * r, math.sin(a) * r))
    return pts
OUTLINE = petal_outline()

def floret(bm, centre, normal, size, spin, mi):
    """centre and normal in page space."""
    n = normal.normalized()
    q = n.to_track_quat('Z', 'Y') @ Quaternion((0, 0, 1), spin)
    for k in range(4):
        rot = Quaternion((0, 0, 1), k * math.pi / 2 + rr.uniform(-0.12, 0.12))
        s = size * rr.uniform(0.88, 1.1)
        base = bm.verts.new(P(centre + q @ Vector((0, 0, size * 0.12))))
        ring = []
        for (x, y) in OUTLINE:
            d = math.hypot(x, y)
            z = size * (0.18 * d * d - 0.05 * d)        # cupped up toward the tip, a touch of droop past it
            local = rot @ Vector((x * s, y * s, z))
            ring.append(bm.verts.new(P(centre + q @ local)))
        for a, b in zip(ring, ring[1:]):
            f = bm.faces.new((base, a, b)); f.material_index = mi
            f.normal_update()
            if f.normal.dot(P(n)) < 0: f.normal_flip()

def head(name, c, r, tilt, palette, count):
    """A mophead: florets packed over most of a squashed ball, the lower edge tucked under."""
    bm = bmesh.new()
    up = Vector((0, 1, 0))
    tq = tilt
    golden = math.pi * (3 - math.sqrt(5))
    for i in range(count):
        y = 1 - (i + 0.5) / count * 1.45          # down to about 25 degrees below the equator
        if y < -0.45: continue
        rad = math.sqrt(max(0.0, 1 - y * y)); th = i * golden
        d = Vector((math.cos(th) * rad, y, math.sin(th) * rad))
        d = (d + Vector((rr.uniform(-1, 1), rr.uniform(-1, 1), rr.uniform(-1, 1))) * 0.05).normalized()
        dd = tq @ d
        pos = c + Vector((dd.x * r, dd.y * r * 0.82, dd.z * r)) * rr.uniform(0.93, 1.04)
        w = rr.random()
        mi = ORDER.index(palette[min(int(w * len(palette)), len(palette) - 1)])
        floret(bm, pos, dd, r * rr.uniform(0.095, 0.115), rr.uniform(0, math.pi), mi)
    # an inner core so no gap shows the leaves through
    core = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r * 0.82)
    m = Matrix.Translation(P(c)) @ Matrix.Diagonal((1, 1, 0.82, 1))
    bmesh.ops.transform(bm, matrix=m, verts=core['verts'])
    for f in {f for v in core['verts'] for f in v.link_faces}: f.material_index = ORDER.index('core')
    bm.verts.ensure_lookup_table()
    return obj(name, bm)

# ---------------------------------------------------------------- leaves: broad, serrated, folded at the rib
def leaf(bm, root, direction, length, width, droop):
    d = direction.normalized(); side = d.cross(Vector((0, 1, 0))).normalized()
    if side.length < 0.1: side = Vector((1, 0, 0))
    n_seg = 10; rows = []
    for i in range(n_seg + 1):
        t = i / n_seg
        half = width * math.sin(math.pi * min(1, t * 1.05)) ** 0.8 * (1 - 0.15 * t)
        teeth = 1 + (0.08 if i % 2 else -0.04) if 0 < i < n_seg else 1
        along = root + d * (length * t) + Vector((0, -droop * t * t, 0))
        mid = along + Vector((0, length * 0.03 * math.sin(math.pi * t), 0))
        fold = Vector((0, -half * 0.25, 0))
        rows.append((bm.verts.new(P(along + side * half * teeth + fold)), bm.verts.new(P(mid)), bm.verts.new(P(along - side * half * teeth + fold))))
    for a, b in zip(rows, rows[1:]):
        for f in (bm.faces.new((a[0], b[0], b[1], a[1])), bm.faces.new((a[1], b[1], b[2], a[2]))):
            f.material_index = ORDER.index('leaf'); f.normal_update()
            if f.normal.z < 0: f.normal_flip()

def tube(bm, pts, r, mi, res=6):
    rings = []
    for i, p in enumerate(pts):
        a = pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]; a.normalize()
        s = a.cross(Vector((0, 1, 0))) if abs(a.y) < 0.95 else a.cross(Vector((1, 0, 0)))
        s.normalize(); u = a.cross(s)
        rings.append([bm.verts.new(P(p + (s * math.cos(t) + u * math.sin(t)) * r)) for t in (2 * math.pi * k / res for k in range(res))])
    for A, B in zip(rings, rings[1:]):
        for k in range(res):
            f = bm.faces.new((A[k], A[(k + 1) % res], B[(k + 1) % res], B[k])); f.material_index = mi

base = Vector((CX, RIM, CZ))
heads = [
    (Vector((CX - 0.11, RIM + 0.15, CZ + 0.05)), 0.13, Quaternion((0, 0, 1), 0.25), ['cream', 'cream', 'blush', 'sage']),
    (Vector((CX + 0.12, RIM + 0.12, CZ - 0.01)), 0.115, Quaternion((0, 0, 1), -0.35), ['blush', 'rose', 'blush', 'cream', 'lilac']),
    (Vector((CX + 0.0, RIM + 0.27, CZ - 0.1)), 0.11, Quaternion((1, 0, 0), -0.3), ['cream', 'sage', 'cream', 'blush']),
]
new = []
for i, (c, r, tq, pal) in enumerate(heads):
    new.append(head(f'hyd_head{i}', c, r, tq, pal, 230))
bm = bmesh.new()
for c, r, _, _ in heads:
    tube(bm, [base + Vector((0, -0.06, 0)), base.lerp(c, 0.5) + Vector((0, 0.01, 0)), c - Vector((0, r * 0.5, 0))], 0.006, ORDER.index('stem'))
for k in range(7):
    a = k / 7 * 2 * math.pi + rr.uniform(-0.25, 0.25)
    d = Vector((math.cos(a), rr.uniform(0.15, 0.45), math.sin(a)))
    root = base + Vector((math.cos(a) * 0.05, 0.02, math.sin(a) * 0.05))
    leaf(bm, root, d, rr.uniform(0.15, 0.2), rr.uniform(0.045, 0.06), rr.uniform(0.05, 0.09))
new.append(obj('hyd_leaves', bm, smooth=False))
print('built', [(o.name, len(o.data.polygons)) for o in new], flush=True)

# ---------------------------------------------------------------- bake the kitchen's light into the new corners
sc = bpy.context.scene; cy = sc.cycles; sc.render.engine = 'CYCLES'
cy.device = 'CPU'; cy.samples = int(os.environ.get('VSAMPLES', 96))
cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 1
for m in bpy.data.materials:                      # as in the house bake: metals and coats lit as plain paint
    b = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if m.use_nodes else None
    if b is None: continue
    for key, v in (('Metallic', 0.0), ('Coat Weight', 0.0)):
        if key in b.inputs:
            for l in list(b.inputs[key].links): m.node_tree.links.remove(l)
            b.inputs[key].default_value = v
for o in new:
    a = o.data.color_attributes.new('lmc', 'FLOAT_COLOR', 'CORNER'); o.data.color_attributes.active_color = a
bpy.ops.object.select_all(action='DESELECT')
for o in new: o.select_set(True)
bpy.context.view_layer.objects.active = new[0]
t = time.time()
bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, target='VERTEX_COLORS', use_clear=True)
print('baked', round(time.time() - t), 's', flush=True)

# ---------------------------------------------------------------- export the new pieces alone
for o in new:
    a = o.data.color_attributes['lmc']; n = len(a.data)
    c = np.empty(n * 4, np.float32); a.data.foreach_get('color', c); c = c.reshape(n, 4)
    print(o.name, 'light', np.percentile(c[:, :3], [5, 50, 95]).round(2))
    c[:, :3] = np.clip(c[:, :3] / K, 0, 1); c[:, 3] = 1; a.data.foreach_set('color', c.ravel())
bpy.ops.object.select_all(action='DESELECT')
for o in new: o.select_set(True)
path = os.path.join(ASSETS, 'hydrangea.glb')
bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True,
    export_texcoords=False, export_normals=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False,
    export_materials='EXPORT', export_cameras=False, export_lights=False)
print('wrote', path, os.path.getsize(path) // 1024, 'KB')

if os.environ.get('PREVIEW'):
    cam = bpy.data.cameras.new('pv'); co = bpy.data.objects.new('pv', cam); sc.collection.objects.link(co)
    co.location = P(Vector((CX - 0.75, RIM + 0.35, CZ + 0.7))); look = P(Vector((CX, RIM + 0.12, CZ)))
    co.rotation_euler = (look - co.location).to_track_quat('-Z', 'Y').to_euler(); cam.lens = 50
    sc.camera = co; sc.render.resolution_x, sc.render.resolution_y = 900, 700; cy.samples = 48
    sc.render.filepath = '/home/claude/house/out/hydrangea_preview.png'; bpy.ops.render.render(write_still=True)
