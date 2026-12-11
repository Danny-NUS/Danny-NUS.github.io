"""Pets between cartoon and real, furred with shell layers: the same technique the web version will use, so the
render and the live page match. Breed-true bodies, eyes a little larger than life, combed plush fur."""
import math, random, bpy, bmesh
from mathutils import Vector, Matrix, Quaternion, Euler, noise
import matlib_bpy as ML
from common import *
from pets_toy import body, surface, ear_cone, E_, C_, K_, tail
from pets_semi import nose_mat, relink
import eyes as EY

def shell_material(name, base_rough=0.75, sheen=0.5, scale=420.0, occ_min=0.5):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links; b = N['Principled BSDF']
    rest = N.new('ShaderNodeAttribute'); rest.attribute_name = 'rest'
    lay = N.new('ShaderNodeAttribute'); lay.attribute_name = 'shell_t'
    col = N.new('ShaderNodeAttribute'); col.attribute_name = 'paint'
    vor = N.new('ShaderNodeTexVoronoi'); vor.voronoi_dimensions = '3D'; vor.inputs['Scale'].default_value = scale; vor.inputs['Randomness'].default_value = 1.0
    L.new(rest.outputs['Vector'], vor.inputs['Vector'])
    # strand radius narrows toward the tips
    inv = N.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1.0; L.new(lay.outputs['Fac'], inv.inputs[1])
    pw = N.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 0.7; L.new(inv.outputs[0], pw.inputs[0])
    rad = N.new('ShaderNodeMath'); rad.operation = 'MULTIPLY_ADD'; rad.inputs[1].default_value = 0.42; rad.inputs[2].default_value = 0.05; L.new(pw.outputs[0], rad.inputs[0])
    lt = N.new('ShaderNodeMath'); lt.operation = 'LESS_THAN'; L.new(vor.outputs['Distance'], lt.inputs[0]); L.new(rad.outputs[0], lt.inputs[1])
    base = N.new('ShaderNodeMath'); base.operation = 'LESS_THAN'; base.inputs[1].default_value = 0.001; L.new(lay.outputs['Fac'], base.inputs[0])
    alpha = N.new('ShaderNodeMath'); alpha.operation = 'MAXIMUM'; L.new(lt.outputs[0], alpha.inputs[0]); L.new(base.outputs[0], alpha.inputs[1])
    L.new(alpha.outputs[0], b.inputs['Alpha'])
    # colour: the painted coat, darker deep in the fur, a little per-strand variation
    occ = N.new('ShaderNodeMath'); occ.operation = 'MULTIPLY_ADD'; occ.inputs[1].default_value = 1 - occ_min; occ.inputs[2].default_value = occ_min; L.new(lay.outputs['Fac'], occ.inputs[0])
    var = N.new('ShaderNodeMath'); var.operation = 'MULTIPLY_ADD'; var.inputs[1].default_value = 0.22; var.inputs[2].default_value = 0.89
    L.new(vor.outputs['Color'] if 'Color' in vor.outputs else vor.outputs['Distance'], var.inputs[0])
    f = N.new('ShaderNodeMath'); f.operation = 'MULTIPLY'; L.new(occ.outputs[0], f.inputs[0]); L.new(var.outputs[0], f.inputs[1])
    mul = N.new('ShaderNodeVectorMath'); mul.operation = 'SCALE'; L.new(col.outputs['Color'], mul.inputs[0]); L.new(f.outputs[0], mul.inputs['Scale'])
    L.new(mul.outputs['Vector'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = base_rough; b.inputs['Sheen Weight'].default_value = sheen; b.inputs['Sheen Roughness'].default_value = 0.4
    try: m.surface_render_method = 'DITHERED'
    except Exception: pass
    return m

def coat(ob, colour_fn, length_fn, length, layers=14, comb=(-0.6, 0, -0.35), droop=0.25, scale=600.0, tag='', occ_min=0.55):
    """Paint the body, then grow shell layers along the normals, combed and drooping, carrying the rest position."""
    me = ob.data
    cols = [ML.srgb(colour_fn(v.co, v.normal)) for v in me.vertices]
    nb = [[] for _ in me.vertices]
    for e in me.edges: a, b_ = e.vertices; nb[a].append(b_); nb[b_].append(a)
    for _ in range(2):
        cols = [tuple((sum(cols[j][k] for j in nb[i]) + cols[i][k] * 2) / (len(nb[i]) + 2) for k in range(3)) if nb[i] else cols[i] for i in range(len(cols))]
    lens = [length * max(0.0, length_fn(v.co, v.normal)) for v in me.vertices]
    for _ in range(2):
        lens = [(sum(lens[j] for j in nb[i]) + lens[i] * 2) / (len(nb[i]) + 2) if nb[i] else lens[i] for i in range(len(lens))]
    combv = Vector(comb)
    bm = bmesh.new()
    rest_l, t_l, col_l = [], [], []
    base_co = [v.co.copy() for v in me.vertices]; base_n = [v.normal.copy() for v in me.vertices]
    polys = [tuple(p.vertices) for p in me.polygons]
    for i in range(layers + 1):
        t = i / layers
        vs = []
        for k, (co, n) in enumerate(zip(base_co, base_n)):
            h = lens[k] * t
            p = co + n * h + combv * (h * 0.7 * t) + Vector((0, 0, -1)) * (droop * h * t * t)
            vs.append(bm.verts.new(p)); rest_l.append(co); t_l.append(t); col_l.append(cols[k])
        for poly in polys:
            try: bm.faces.new([vs[j] for j in poly])
            except ValueError: pass
    sm = bpy.data.meshes.new(ob.name + '_coat'); bm.to_mesh(sm); bm.free()
    a1 = sm.attributes.new('rest', 'FLOAT_VECTOR', 'POINT'); a1.data.foreach_set('vector', [c for v in rest_l for c in v])
    a2 = sm.attributes.new('shell_t', 'FLOAT', 'POINT'); a2.data.foreach_set('value', t_l)
    a3 = sm.color_attributes.new('paint', 'FLOAT_COLOR', 'POINT'); a3.data.foreach_set('color', [c for v in col_l for c in (*v, 1.0)])
    sm.polygons.foreach_set('use_smooth', [True] * len(sm.polygons))
    sm.materials.append(shell_material('fur_shell' + tag, scale=scale, occ_min=occ_min))
    so = bpy.data.objects.new(ob.name + '_coat', sm); coll('pets').objects.link(so)
    so.matrix_world = ob.matrix_world.copy()
    ob.hide_render = True                              # the coat's first layer is the solid skin
    return so

def near(points, r):
    return lambda c: min((c - p).length for p in points) < r

def falloff(points, r0, r1):
    """0 at the eye, rising smoothly to 1: short fur round the eye instead of a hole."""
    def f(c):
        d = min((c - p).length for p in points); t = max(0.0, min(1.0, (d - r0) / (r1 - r0))); return t * t * (3 - 2 * t)
    return f


def dog_nose(name, loc, n, r, sx=0.8, sy=1.25, sz=0.8):
    """A leather nose with two dark nostrils on its front face, so it reads as a nose rather than a bead."""
    c = loc + n * r * 0.25
    fwd = Vector((n.x, n.y, 0)).normalized() if abs(n.z) < 0.9 else Vector((1, 0, 0))
    side = Vector((0, 0, 1)).cross(fwd).normalized()
    out = [sphere(name, r, c, nose_mat(), scale=(sx, sy, sz))]
    dark = ML.plain('nostril', ML.srgb('#0d0a0a'), 0.85)
    for s_ in (-1, 1):
        p = c + fwd * r * sx * 0.78 + side * s_ * r * sy * 0.38 - Vector((0, 0, r * sz * 0.12))
        out.append(sphere(f'{name}_nostril{s_}', r * 0.26, p, dark, scale=(0.55, 1.0, 0.62)))
    return out

# ------------------------------------------------------------------ golden retriever, asleep
def golden():
    P = [E_((-0.05, 0, 0.17), (0.42, 0.19, 0.16)), E_((0.2, 0, 0.16), (0.15, 0.16, 0.15)), E_((-0.33, 0, 0.16), (0.15, 0.17, 0.14)),
         C_((0.28, 0, 0.2), (0.4, 0, 0.19), 0.11), E_((0.47, 0, 0.165), (0.12, 0.11, 0.1)), E_((0.53, 0, 0.185), (0.06, 0.08, 0.06)),
         E_((0.615, 0, 0.135), (0.115, 0.055, 0.055)), E_((0.58, 0, 0.1), (0.09, 0.048, 0.035))]
    for s in (-1, 1):
        P += [E_((-0.27, s * 0.13, 0.12), (0.15, 0.075, 0.11)), E_((-0.05, s * 0.16, 0.035), (0.08, 0.045, 0.035)),
              C_((0.2, s * 0.09, 0.06), (0.46, s * 0.085, 0.045), 0.042), E_((0.51, s * 0.085, 0.035), (0.065, 0.048, 0.035)),
              E_((0.43, s * 0.12, 0.112), (0.065, 0.027, 0.098), (s * 0.25, 0, 0))]
    P += tail([(-0.45, 0, 0.15), (-0.6, 0.1, 0.07), (-0.52, 0.28, 0.04), (-0.32, 0.36, 0.04)], 0.045, 0.035)
    ob = body('golden', P, voxel=0.007, smooth=14)
    def colour(c, n):
        if c.x > 0.6: return '#e2b26a'
        if (c.z < 0.08 and 0.05 < c.x < 0.4) or c.x < -0.45 or (c.y > 0.22 and c.z < 0.08): return '#ecc98d'
        if abs(c.y) > 0.1 and 0.36 < c.x < 0.5 and c.z > 0.02: return '#c0813a'
        return '#d79a48' if n.z > 0.3 else '#dfa654'
    def ln(c, n):
        f = 0.6
        if c.x < -0.42 or (c.y > 0.22 and c.z < 0.08): f = 1.0
        elif abs(c.y) > 0.1 and 0.36 < c.x < 0.5: f = 0.9
        elif c.z < 0.08 and 0.05 < c.x < 0.35: f = 0.8
        if c.x > 0.42 and c.z > 0.09 and abs(c.y) < 0.09: f = 0.28
        if c.x > 0.55: f = 0.12
        if c.z < 0.06 and (c.x > 0.45 or abs(c.y) > 0.13): f = min(f, 0.12)
        return f
    lids, centres = [], []
    for s in (-1, 1):
        parts, c = EY.eye(f'golden_eye{s}', ob, (1.0, s * 0.07, 0.205), (0.5, s * 0.05, 0.19), 0.016, s, toward=Vector((1, s * 0.3, 0)), closed=True,
                          coat=lambda p: colour(p, Vector((0, 0, 1))))
        lids += parts; centres.append(c)
    fo = falloff(centres, 0.012, 0.05)
    ln0 = ln; ln = lambda c, n: ln0(c, n) * (0.15 + 0.85 * fo(c))
    co = coat(ob, colour, ln, 0.055, comb=(-0.7, 0, -0.3), tag='_golden')
    out = [ob, co] + lids
    loc, n = surface(ob, (1.0, 0, 0.14), (0.6, 0, 0.13))
    out += dog_nose('golden_nose', loc, n, 0.021, 0.85, 1.3, 0.8)
    return relink(out)

# ------------------------------------------------------------------ border collie, sitting
def collie():
    P = [E_((-0.1, 0, 0.16), (0.17, 0.17, 0.16)), C_((-0.08, 0, 0.24), (0.03, 0, 0.42), 0.135), E_((0.06, 0, 0.41), (0.12, 0.135, 0.14)),
         C_((0.04, 0, 0.47), (0.08, 0, 0.57), 0.085), E_((0.1, 0, 0.65), (0.108, 0.095, 0.092)), E_((0.21, 0, 0.62), (0.088, 0.043, 0.04)),
         E_((0.28, 0, 0.614), (0.032, 0.028, 0.026)), E_((0.19, 0, 0.592), (0.07, 0.034, 0.024))]
    for s in (-1, 1):
        P += [E_((-0.06, s * 0.125, 0.13), (0.15, 0.075, 0.115)), C_((0.08, s * 0.06, 0.33), (0.11, s * 0.06, 0.05), 0.036),
              E_((0.135, s * 0.055, 0.03), (0.05, 0.035, 0.028)), E_((0.03, s * 0.145, 0.03), (0.075, 0.035, 0.028)),
              K_((0.06, s * 0.068, 0.72), (0.0, s * 0.5, 1.0), 0.045, 0.095, 0.05, (1, s * 0.1, -0.55))]
    P += tail([(-0.25, 0, 0.09), (-0.3, 0.14, 0.04), (-0.18, 0.28, 0.03), (0.0, 0.31, 0.03)], 0.04, 0.03)
    ob = body('collie', P, voxel=0.0055, smooth=12)
    eye_parts, centres = [], []
    colour_ = lambda p: '#f2ede4' if (abs(p.y) < 0.018 and p.x > 0.12 and 0.63 < p.z < 0.74) else '#29282d'
    for s in (-1, 1):
        parts, c = EY.eye(f'collie_eye{s}', ob, (0.6, s * 0.18, 0.68), (0.1, s * 0.04, 0.655), 0.017, s, toward=Vector((1, s * 0.28, 0)),
                          iris=('#5e3c1e', '#3d220d', '#120802', '#1a110a'), coat=colour_)
        eye_parts += parts; centres.append(c)
    fo = falloff(centres, 0.016, 0.055)
    def white(c, n):
        collar = 0.48 < c.z < 0.57
        chest = 0.22 < c.z < 0.55 and abs(c.y) < 0.1 and n.x > 0.1 and c.x > 0.0
        muzzle = c.x > 0.2 and c.z < 0.635
        blaze = abs(c.y) < 0.012 and c.x > 0.12 and 0.63 < c.z < 0.74
        legs = c.x > 0.06 and c.z < 0.32 and abs(c.y) < 0.095
        feet = c.z < 0.05
        tl = c.y > 0.25 and c.x > -0.06
        return collar or chest or muzzle or blaze or legs or feet or tl
    colour = lambda c, n: '#f2ede4' if white(c, n) else ('#2b2a2f' if n.z < 0.6 else '#232226')
    def ln(c, n):
        f = 0.5
        if 0.4 < c.z < 0.58: f = 1.0
        if (c.y > 0.12 and c.z < 0.08) or c.x < -0.22: f = 0.95
        if c.z > 0.58: f = 0.2
        if c.x > 0.17 and c.z > 0.55: f = 0.1
        if c.z > 0.71: f = 0.25
        if c.x > 0.05 and c.z < 0.32 and abs(c.y) < 0.095: f = 0.3
        if c.z < 0.05: f = 0.12
        return f * (0.1 + 0.9 * fo(c))
    co = coat(ob, colour, ln, 0.065, comb=(-0.4, 0, -0.6), tag='_collie', scale=620)
    out = [ob, co]
    out += eye_parts
    loc, n = surface(ob, (0.8, 0, 0.616), (0.27, 0, 0.616))
    out += dog_nose('collie_nose', loc, n, 0.0155, 0.8, 1.3, 0.78)
    return relink(out)

# ------------------------------------------------------------------ white ragdoll, a loaf
def ragdoll():
    P = [E_((0, 0, 0.11), (0.2, 0.13, 0.11)), E_((0.12, 0, 0.12), (0.11, 0.12, 0.1)), E_((0.23, 0, 0.2), (0.085, 0.09, 0.08)),
         E_((0.25, 0, 0.175), (0.065, 0.1, 0.06)), E_((0.31, 0, 0.17), (0.03, 0.04, 0.025))]
    for s in (-1, 1):
        P += [E_((0.25, s * 0.05, 0.025), (0.045, 0.035, 0.025)), K_((0.21, s * 0.055, 0.26), (0.05, s * 0.45, 1.0), 0.032, 0.06)]
    P += tail([(-0.18, 0, 0.07), (-0.14, 0.13, 0.045), (0.03, 0.17, 0.04), (0.18, 0.14, 0.04)], 0.035, 0.03)
    ob = body('ragdoll', P, voxel=0.0045, smooth=12)
    eye_parts, centres = [], []
    for s in (-1, 1):
        parts, c = EY.eye(f'cat_eye{s}', ob, (0.7, s * 0.2, 0.22), (0.22, s * 0.04, 0.2), 0.0175, s, kind='cat', toward=Vector((1, s * 0.2, 0)), sink=0.6, band=0.26, rimw=0.18,
                          iris=('#c4e3f8', '#5c9cd8', '#1c4074', '#2b5384'), coat=lambda p: '#d9d0c6')
        eye_parts += parts; centres.append(c)
    fo = falloff(centres, 0.013, 0.045)
    def colour(c, n):
        if c.z > 0.25: return '#e9d6c0'
        if c.y > 0.12 and c.x > 0.12: return '#efe3d3'
        return '#f7f3ed'
    def ln(c, n):
        f = 0.7
        if (c.y > 0.1 and c.z < 0.08) or c.x < -0.15: f = 1.0
        if c.x > 0.12 and c.z < 0.16: f = 0.95
        if c.z > 0.17 and c.x > 0.17: f = 0.3
        if c.x > 0.29: f = 0.12
        if c.z > 0.255: f = 0.2
        if c.z < 0.045 and c.x > 0.2: f = 0.1
        return f * (0.1 + 0.9 * fo(c))
    co = coat(ob, colour, ln, 0.05, comb=(-0.5, 0, -0.2), droop=0.15, tag='_cat', scale=760, occ_min=0.75)
    out = [ob, co] + eye_parts
    for s in (-1, 1):
        ibm = bmesh.new(); ear_cone(ibm, Vector((0.222, s * 0.054, 0.265)), Vector((0.05, s * 0.45, 1.0)), 0.02, 0.045, segs=12)
        out.append(obj_from_bm(f'cat_inner{s}', ibm, ML.plain('inner_ear', ML.srgb('#e8b4ae'), 0.6), smooth=True, uv=False))
    loc, n = surface(ob, (0.8, 0, 0.18), (0.3, 0, 0.17))
    out.append(sphere('cat_nose', 0.009, loc + n * 0.003, ML.plain('cat_nose2', ML.srgb('#d99a98'), 0.4), scale=(0.8, 1.3, 0.7)))
    return relink(out)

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
