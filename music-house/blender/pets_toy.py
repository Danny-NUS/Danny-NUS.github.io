"""The three pets as stylized characters for the game-like look: big soft heads, clean colour fields painted
as smooth vertex colour, glossy eyes with a catchlight. Golden asleep, collie sitting, white ragdoll loafing."""
import math, random, bpy, bmesh
from mathutils import Vector, Matrix, Quaternion, Euler
import matlib_bpy as ML
from common import *
import pets as _pets
from pets import mball, ball, ell, cap, chain, glossy
_pets.STYLE = False      # toy proportions are drawn as they are; no extra bulk for fur

def toy_material(name):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; b = N['Principled BSDF']
    a = N.new('ShaderNodeVertexColor'); a.layer_name = 'paint'; nt.links.new(a.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.62; b.inputs['Sheen Weight'].default_value = 0.7; b.inputs['Sheen Roughness'].default_value = 0.35
    b.inputs['Subsurface Weight'].default_value = 0.06
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 30; nz.inputs['Detail'].default_value = 2
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.08; nt.links.new(nz.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m

def paint(ob, fn, smooth=3):
    """fn(co, normal) -> (r, g, b) in sRGB hex or tuple; then a few rounds of neighbour averaging soften the borders."""
    me = ob.data
    cols = []
    for v in me.vertices:
        c = fn(v.co, v.normal); cols.append(ML.srgb(c) if isinstance(c, str) else c)
    nb = [[] for _ in me.vertices]
    for e in me.edges: a, b = e.vertices; nb[a].append(b); nb[b].append(a)
    for _ in range(smooth):
        cols = [tuple((sum(cols[j][k] for j in nb[i]) + cols[i][k] * 2) / (len(nb[i]) + 2) for k in range(3)) if nb[i] else cols[i] for i in range(len(cols))]
    at = me.color_attributes.new('paint', 'FLOAT_COLOR', 'POINT')
    for i, c in enumerate(cols): at.data[i].color = (*c, 1)
    me.materials.clear(); me.materials.append(toy_material('toy_' + ob.name))

def surface(ob, outside, inside):
    """Where a ray from outside toward inside first meets the body (object space)."""
    d = (Vector(inside) - Vector(outside)).normalized()
    ok, loc, n, _ = ob.ray_cast(Vector(outside), d)
    return (loc, n) if ok else (Vector(inside), d * -1)

def eye(name, ob, outside, inside, r, iris, pupil_r=0.55, out=None):
    loc, n = surface(ob, outside, inside)
    c = loc + n * r * 0.35
    parts = [sphere(name, r, c, glossy('toy_eye_' + iris, ML.srgb(iris), 0.04))]
    if pupil_r: parts.append(sphere(name + '_pupil', r * pupil_r, c + n * r * 0.62, glossy('toy_pupil', (0.01, 0.01, 0.012), 0.03), scale=(1, 1, 1)))
    hl = c + n * r * 0.9 + Vector((0, 0, r * 0.45)) + n.cross(Vector((0, 0, 1))).normalized() * r * 0.3
    parts.append(sphere(name + '_glint', r * 0.22, hl, ML.plain('toy_glint', (1, 1, 1), 0.2, emit=(1, 1, 1), strength=2.0)))
    return parts

def ear_cone(bm, base, axis, r, h, bend=0.0, fwd=Vector((1, 0, 0)), segs=20):
    """A rounded cone standing on base along axis; its upper part tips toward fwd by bend."""
    q = Vector((0, 0, 1)).rotation_difference(axis.normalized())
    res = bmesh.ops.create_cone(bm, cap_ends=True, segments=segs, radius1=r, radius2=r * 0.12, depth=h,
                                matrix=Matrix.Translation(base + axis.normalized() * h / 2) @ q.to_matrix().to_4x4())
    for v in res['verts']:
        t = max(0.0, (v.co - base).dot(axis.normalized()) / h)
        v.co += fwd * bend * t * t
    return res

def finish(ob):
    sm = ob.modifiers.get('smooth')
    if sm: sm.iterations = 10
    sub = ob.modifiers.new('sub', 'SUBSURF'); sub.levels = 0; sub.render_levels = 1

# ------------------------------------------------------------------ bodies: simple solids unioned into one smooth skin
def E_(c, r, rot=(0, 0, 0)): return ('E', Vector(c), Vector(r), Euler(rot))
def C_(p0, p1, r): return ('C', Vector(p0), Vector(p1), r)
def K_(base, axis, r, h, bend=0.0, fwd=(1, 0, 0)): return ('K', Vector(base), Vector(axis), r, h, bend, Vector(fwd))
def tail(pts, r0, r1): return [C_(pts[i], pts[i + 1], r0 + (r1 - r0) * i / (len(pts) - 1)) for i in range(len(pts) - 1)]

def body(name, parts, voxel=0.007, smooth=12):
    bm = bmesh.new()
    for p in parts:
        if p[0] == 'E':
            _, c, r, rot = p
            m = Matrix.Translation(c) @ rot.to_matrix().to_4x4() @ Matrix.Diagonal((r.x, r.y, r.z, 1))
            bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=20, radius=1.0, matrix=m)
        elif p[0] == 'C':
            _, a, b, r = p; d = b - a
            q = Vector((0, 0, 1)).rotation_difference(d.normalized())
            bmesh.ops.create_cone(bm, cap_ends=True, segments=24, radius1=r, radius2=r, depth=d.length, matrix=Matrix.Translation((a + b) / 2) @ q.to_matrix().to_4x4())
            for e in (a, b): bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=14, radius=r, matrix=Matrix.Translation(e))
        else:
            _, base, axis, r, h, bend, fwd = p
            ear_cone(bm, base, axis, r, h, bend, fwd)
    me = bpy.data.meshes.new(name + '_raw'); bm.to_mesh(me); bm.free()
    raw = bpy.data.objects.new(name + '_raw', me); bpy.context.scene.collection.objects.link(raw)
    rm = raw.modifiers.new('remesh', 'REMESH'); rm.mode = 'VOXEL'; rm.voxel_size = voxel; rm.adaptivity = 0
    sm = raw.modifiers.new('smooth', 'SMOOTH'); sm.factor = 0.5; sm.iterations = smooth
    bpy.context.view_layer.update()
    me2 = bpy.data.meshes.new_from_object(raw.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(raw); ob = bpy.data.objects.new(name, me2); coll('pets').objects.link(ob)
    me2.polygons.foreach_set('use_smooth', [True] * len(me2.polygons))
    return ob

# ------------------------------------------------------------------ golden retriever, asleep with its head on its paws
def golden():
    P = [E_((-0.08, 0, 0.17), (0.45, 0.2, 0.168)),
         E_((0.5, 0, 0.17), (0.15, 0.15, 0.13)), E_((0.64, 0, 0.13), (0.085, 0.075, 0.06))]
    for s in (-1, 1):
        P += [E_((-0.28, s * 0.13, 0.13), (0.14, 0.08, 0.11)), E_((-0.06, s * 0.17, 0.04), (0.085, 0.05, 0.04)),
              C_((0.18, s * 0.09, 0.06), (0.47, s * 0.09, 0.045), 0.045), E_((0.53, s * 0.09, 0.04), (0.075, 0.055, 0.04)),
              E_((0.46, s * 0.145, 0.12), (0.06, 0.03, 0.105), (s * 0.35, 0, 0))]
    P += tail([(-0.48, 0, 0.15), (-0.58, 0.12, 0.08), (-0.49, 0.3, 0.05), (-0.28, 0.37, 0.05)], 0.058, 0.045)
    ob = body('golden', P, smooth=26)
    def col(c, n):
        light = c.x > 0.6 or (c.z < 0.08 and 0.1 < c.x < 0.45) or (c.z < 0.07 and abs(c.y) > 0.13 and c.x < 0.1) or (c.x > 0.46 and c.z < 0.075) or (c.y > 0.3 and c.z < 0.08)
        ear = abs(c.y) > 0.125 and 0.4 < c.x < 0.54 and c.z > 0.05
        return '#f2d49c' if light else ('#c7852f' if ear else '#e0a14a')
    paint(ob, col)
    out = [ob]
    loc, n = surface(ob, (1.0, 0, 0.15), (0.6, 0, 0.13))
    out.append(sphere('golden_nose', 0.032, loc + n * 0.012, glossy('toy_nose', (0.03, 0.025, 0.025), 0.2), scale=(0.85, 1.3, 0.8)))
    for s in (-1, 1):
        pts = []
        for k in range(6):
            t = k / 5; y = s * (0.035 + 0.055 * t); zz = 0.2 - 0.014 * math.sin(math.pi * t)
            l2, n2 = surface(ob, (1.0, y, zz + 0.04), (0.5, y * 0.8, zz)); pts.append(l2 + n2 * 0.003)
        out.append(tube(f'golden_lid{s}', pts, 0.005, ML.plain('toy_line', ML.srgb('#4a2f1c'), 0.5)))
    for o in out[1:]:
        for c_ in list(o.users_collection): c_.objects.unlink(o)
        coll('pets').objects.link(o)
    return out

# ------------------------------------------------------------------ border collie, sitting
def collie():
    P = [E_((-0.1, 0, 0.17), (0.18, 0.18, 0.17)), C_((-0.08, 0, 0.26), (0.03, 0, 0.46), 0.145), E_((0.07, 0, 0.47), (0.13, 0.15, 0.15)),
         C_((0.04, 0, 0.52), (0.07, 0, 0.6), 0.1), E_((0.09, 0, 0.71), (0.155, 0.155, 0.14)), E_((0.235, 0, 0.67), (0.085, 0.07, 0.058))]
    for s in (-1, 1):
        P += [E_((-0.06, s * 0.125, 0.14), (0.14, 0.075, 0.12)), C_((0.1, s * 0.07, 0.36), (0.13, s * 0.07, 0.06), 0.047),
              E_((0.165, s * 0.07, 0.035), (0.068, 0.05, 0.036)), E_((0.04, s * 0.165, 0.035), (0.088, 0.048, 0.036)),
              K_((0.04, s * 0.095, 0.8), (0.05, s * 0.55, 1.0), 0.062, 0.12, 0.075, (1, s * 0.15, -0.55))]
    P += tail([(-0.26, 0, 0.09), (-0.31, 0.15, 0.05), (-0.18, 0.3, 0.04), (0.0, 0.33, 0.04)], 0.05, 0.04)
    ob = body('collie', P)
    def col(c, n):
        chest = 0.28 < c.z < 0.6 and abs(c.y) < 0.105 and n.x > 0.1 and c.x > 0.0
        muzzle = c.x > 0.2 and c.z < 0.72
        blaze = abs(c.y) < 0.028 and c.x > 0.12 and 0.7 < c.z < 0.84
        legs = c.x > 0.06 and c.z < 0.42 and abs(c.y) < 0.11
        feet = c.z < 0.06
        tl = c.y > 0.26 and c.x > -0.07
        return '#f3eee6' if (chest or muzzle or blaze or legs or feet or tl) else '#29282e'
    paint(ob, col, smooth=2)
    out = [ob]
    for s in (-1, 1): out += eye(f'collie_eye{s}', ob, (0.7, s * 0.2, 0.77), (0.1, s * 0.04, 0.74), 0.026, '#3b2414')
    loc, n = surface(ob, (0.8, 0, 0.7), (0.2, 0, 0.68))
    out.append(sphere('collie_nose', 0.026, loc + n * 0.012, glossy('toy_nose', (0.03, 0.025, 0.025), 0.2), scale=(0.85, 1.3, 0.8)))
    for o in out[1:]:
        for c_ in list(o.users_collection): c_.objects.unlink(o)
        coll('pets').objects.link(o)
    return out

# ------------------------------------------------------------------ white ragdoll, a loaf with big blue eyes
def ragdoll():
    P = [E_((0, 0, 0.12), (0.22, 0.15, 0.12)), E_((0.13, 0, 0.13), (0.12, 0.13, 0.11)), E_((0.25, 0, 0.24), (0.12, 0.13, 0.11)),
         E_((0.27, 0, 0.21), (0.09, 0.14, 0.08)), E_((0.355, 0, 0.205), (0.035, 0.05, 0.03))]
    for s in (-1, 1):
        P += [E_((0.27, s * 0.06, 0.04), (0.06, 0.045, 0.035)), K_((0.22, s * 0.075, 0.31), (0.08, s * 0.5, 1.0), 0.045, 0.08)]
    P += tail([(-0.2, 0, 0.08), (-0.16, 0.15, 0.055), (0.04, 0.2, 0.05), (0.2, 0.16, 0.05)], 0.055, 0.05)
    ob = body('ragdoll', P, voxel=0.006)
    def col(c, n):
        if c.z > 0.32 and abs(c.y) > 0.05: return '#ead9c5'
        if c.y > 0.17 and c.x > 0.12: return '#efe4d4'
        return '#f8f5f0'
    paint(ob, col)
    out = [ob]
    INNER = ML.plain('toy_inner_ear', ML.srgb('#efbcb6'), 0.6)
    for s in (-1, 1):
        ibm = bmesh.new(); ear_cone(ibm, Vector((0.238, s * 0.074, 0.318)), Vector((0.08, s * 0.5, 1.0)), 0.028, 0.06, segs=12)
        out.append(obj_from_bm(f'cat_inner{s}', ibm, INNER, smooth=True, uv=False))
        out += eye(f'cat_eye{s}', ob, (0.8, s * 0.22, 0.27), (0.25, s * 0.045, 0.24), 0.028, '#5c9ad6', pupil_r=0.5)
    loc, n = surface(ob, (0.8, 0, 0.215), (0.3, 0, 0.21))
    out.append(sphere('cat_nose', 0.012, loc + n * 0.004, ML.plain('toy_cat_nose', ML.srgb('#e3a2a0'), 0.4), scale=(0.8, 1.3, 0.7)))
    for o in out[1:]:
        for c_ in list(o.users_collection): c_.objects.unlink(o)
        coll('pets').objects.link(o)
    return out

def build(sc, place):
    g = golden()
    for o in g: o.location.z += 0.05
    place(g, (5.25, -5.05), -math.pi / 2 + 0.75)
    c = collie(); place(c, (11.0, -7.7), -1.75)
    r = ragdoll()
    bpy.context.view_layer.update()
    for o in r: o.location.z += 0.49
    place(r, (4.65, -11.58), -1.25)
    cylinder('golden_mat', 0.55, 0.57, 0.06, T(5.25, 0.03, -5.05), ML.material('boucle'), 64, bevel=0.02)
