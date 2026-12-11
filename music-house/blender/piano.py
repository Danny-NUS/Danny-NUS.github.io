"""A detailed black grand piano and its bench, built in piano space (X across the keys, Y away from the
player, Z up) and set by the window. Keyboard at Y < 0; the straight (bass) side is at X = 0."""
import math, bpy, bmesh
from mathutils import Vector, Matrix, Euler
import matlib_bpy as ML
from common import *

def outline(n=120):
    """Sampled rim outline (metres), counter-clockwise, from the bass corner."""
    def bez(p0, p1, p2, p3, k):
        return [((1 - t) ** 3 * p0[0] + 3 * (1 - t) ** 2 * t * p1[0] + 3 * (1 - t) * t * t * p2[0] + t ** 3 * p3[0],
                 (1 - t) ** 3 * p0[1] + 3 * (1 - t) ** 2 * t * p1[1] + 3 * (1 - t) * t * t * p2[1] + t ** 3 * p3[1]) for t in [i / k for i in range(1, k + 1)]]
    pts = [(0, 0), (1.5, 0), (1.5, 0.55)]
    pts += bez((1.5, 0.55), (1.5, 1.15), (1.0, 1.15), (0.85, 1.55), 40)
    pts += bez((0.85, 1.55), (0.72, 1.9), (0.5, 2.05), (0.25, 2.05), 30)
    pts += [(0.0, 2.05)]
    return pts

def prism(name, pts, z0, z1, mat, bevel=0.0, inset=None):
    bm = bmesh.new()
    vs = [bm.verts.new((x, y, z0)) for x, y in pts]
    f = bm.faces.new(vs)
    if f.normal.z > 0: f.normal_flip()
    r = bmesh.ops.extrude_face_region(bm, geom=[f])
    top = [v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)]
    for v in top: v.co.z = z1
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if inset:
        topf = [f for f in bm.faces if all(abs(v.co.z - z1) < 1e-6 for v in f.verts)]
        r2 = bmesh.ops.inset_region(bm, faces=topf, thickness=inset[0], depth=-inset[1])
        for f in topf: f.material_index = 1
    ob = obj_from_bm(name, bm, mat, smooth=False)
    if bevel: add_bevel(ob, bevel, 2, math.radians(35))
    return ob

def build(sc, place):
    LAQ = ML.material('lacquer'); BRASS = ML.material('brass')
    PLATE = ML.plain('piano_plate', ML.srgb('#b48f4c'), 0.38, 0.85)
    STRING = ML.plain('piano_string', ML.srgb('#cfcfcf'), 0.25, 1.0)
    IVORY = ML.plain('key_white', ML.srgb('#f2eee4'), 0.22)
    EBONY = ML.plain('key_black', ML.srgb('#111112'), 0.3)
    FELT = ML.plain('felt', ML.srgb('#7a1f2a'), 1.0)
    PAPER = ML.plain('sheet', ML.srgb('#f3efe6'), 0.8)
    LEATHER = ML.material('leather')
    objs = []
    pts = outline()
    # body: rim with a hollow top; the cavity floor is the gold plate
    body = prism('piano_body', pts, 0.67, 0.97, [LAQ, PLATE], bevel=0.006, inset=(0.045, 0.16)); objs.append(body)
    # strings: fanning from the tuning pins near the keys to the hitch pins along the tail
    bm = bmesh.new()
    for i in range(88):
        u = i / 87; x = 0.12 + u * 1.26
        yend = 1.95 - 1.45 * u ** 0.85 if x > 0.2 else 1.9
        yend = min(yend, 1.95 - max(0, x - 0.9) * 0.0)
        p0, p1 = Vector((x, 0.18, 0.835)), Vector((x - 0.05 * (1 - u), max(0.5, yend - 0.08), 0.83))
        d = p1 - p0; m = Matrix.Translation((p0 + p1) / 2) @ d.to_track_quat('Y', 'Z').to_matrix().to_4x4() @ Matrix.Diagonal((0.0016, d.length, 0.0016, 1))
        bmesh.ops.create_cube(bm, size=1.0, matrix=m)
    objs.append(obj_from_bm('piano_strings', bm, STRING, uv=False))
    # dampers row and tuning pin block
    objs.append(cuboid('piano_dampers', (1.3, 0.06, 0.04), (0.77, 0.36, 0.86), FELT))
    objs.append(cuboid('piano_pinblock', (1.36, 0.12, 0.02), (0.77, 0.12, 0.83), PLATE))
    # lid, hinged on the straight side and held open by a prop stick
    lid_pts = [(x, y) for x, y in pts]
    lid = prism('piano_lid', [(x, y) for x, y in lid_pts], 0.0, 0.022, LAQ, bevel=0.004)
    lid.location = (0, 0, 0.972); lid.rotation_euler = (0, math.radians(-38), 0); objs.append(lid)
    lid2 = prism('piano_lid_front', [(0, -0.02), (1.5, -0.02), (1.5, 0.3), (0, 0.3)], 0.972, 0.994, LAQ, bevel=0.003); objs.append(lid2)
    ang = math.radians(38); tip = Vector((1.36 * math.cos(ang), 1.05, 0.972 + 1.36 * math.sin(ang)))
    objs.append(tube('piano_prop', [Vector((1.4, 1.05, 0.97)), (Vector((1.4, 1.05, 0.97)) + tip) / 2, tip], 0.011, LAQ))
    # music desk with a sheet of music
    desk = cuboid('piano_desk', (1.0, 0.018, 0.3), (0.75, 0.3, 1.11), LAQ, bevel=0.003); desk.rotation_euler = (math.radians(-12), 0, 0); objs.append(desk)
    sheet = cuboid('piano_sheet', (0.42, 0.002, 0.29), (0.62, 0.288, 1.115), PAPER); sheet.rotation_euler = (math.radians(-12), 0, 0); objs.append(sheet)
    sheet2 = cuboid('piano_sheet2', (0.42, 0.002, 0.29), (0.98, 0.29, 1.115), PAPER); sheet2.rotation_euler = (math.radians(-12), 0, math.radians(-4)); objs.append(sheet2)
    # keybed, cheek blocks, fallboard, felt strip and the 88 keys
    objs.append(cuboid('piano_keybed', (1.5, 0.32, 0.1), (0.75, -0.13, 0.66), LAQ, bevel=0.004))
    for s, x in ((-1, 0.04), (1, 1.46)): objs.append(cuboid(f'piano_cheek{s}', (0.08, 0.32, 0.13), (x, -0.13, 0.765), LAQ, bevel=0.006))
    objs.append(cuboid('piano_fallboard', (1.42, 0.03, 0.13), (0.75, 0.035, 0.79), LAQ, bevel=0.004))
    objs.append(cuboid('piano_keyslip', (1.42, 0.02, 0.05), (0.75, -0.29, 0.72), LAQ, bevel=0.003))
    objs.append(cuboid('piano_felt', (1.34, 0.01, 0.008), (0.75, 0.012, 0.745), FELT))
    wbm, bbm = bmesh.new(), bmesh.new()
    kw = 1.34 / 52; x0 = 0.08
    for i in range(52):
        x = x0 + (i + 0.5) * kw
        bmesh.ops.create_cube(wbm, size=1.0, matrix=Matrix.Translation((x, -0.12, 0.728)) @ Matrix.Diagonal((kw - 0.0012, 0.15, 0.022, 1)))
    pattern = [1, 1, 0, 1, 1, 1, 0]   # black key after A, then C D, F G A (starting from A0)
    for i in range(51):
        if pattern[i % 7]:
            x = x0 + (i + 1) * kw
            bmesh.ops.create_cube(bbm, size=1.0, matrix=Matrix.Translation((x, -0.075, 0.746)) @ Matrix.Diagonal((kw * 0.56, 0.095, 0.022, 1)))
    wk = obj_from_bm('piano_keys_white', wbm, IVORY, uv=False); add_bevel(wk, 0.0015, 1); objs.append(wk)
    bk = obj_from_bm('piano_keys_black', bbm, EBONY, uv=False); add_bevel(bk, 0.002, 2); objs.append(bk)
    # legs with brass casters, the pedal lyre
    for i, (x, y) in enumerate(((0.12, -0.1), (1.38, -0.1), (0.42, 1.78))):
        objs.append(cylinder(f'piano_leg{i}', 0.055, 0.04, 0.6, Vector((x, y, 0.37)), LAQ, 32))
        objs.append(cylinder(f'piano_legcap{i}', 0.065, 0.065, 0.05, Vector((x, y, 0.68)), LAQ, 32))
        objs.append(cylinder(f'piano_caster{i}', 0.03, 0.03, 0.022, Vector((x, y, 0.035)), BRASS, 24, axis='X'))
        objs.append(cylinder(f'piano_casterh{i}', 0.022, 0.026, 0.04, Vector((x, y, 0.07)), BRASS, 24))
    objs.append(cuboid('piano_lyre_l', (0.035, 0.035, 0.55), (0.69, 0.02, 0.36), LAQ, bevel=0.004))
    objs.append(cuboid('piano_lyre_r', (0.035, 0.035, 0.55), (0.81, 0.02, 0.36), LAQ, bevel=0.004))
    objs.append(cuboid('piano_lyre_box', (0.3, 0.12, 0.06), (0.75, 0.0, 0.07), LAQ, bevel=0.006))
    for k, x in enumerate((0.66, 0.75, 0.84)):
        p = cuboid(f'piano_pedal{k}', (0.03, 0.13, 0.012), (x, -0.1, 0.09), BRASS, bevel=0.004); p.rotation_euler = (math.radians(6), 0, 0); objs.append(p)
    # the bench: lacquer frame, black leather top
    b = []
    b.append(cuboid('pbench_top', (0.82, 0.36, 0.07), (0.75, -0.58, 0.47), LEATHER, bevel=0.025, segs=4))
    b.append(cuboid('pbench_apron', (0.8, 0.34, 0.05), (0.75, -0.58, 0.42), LAQ, bevel=0.004))
    for sx in (-1, 1):
        for sy in (-1, 1): b.append(cuboid(f'pbench_leg{sx}{sy}', (0.04, 0.04, 0.41), (0.75 + sx * 0.36, -0.58 + sy * 0.14, 0.2), LAQ, bevel=0.004))
    place(objs + b, (8.3, -9.9), math.radians(-80))
