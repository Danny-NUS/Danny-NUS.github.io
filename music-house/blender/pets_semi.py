"""The three pets between cartoon and real: breed-true proportions, eyes a touch larger than life, groomed and
clumped fur (Cycles strands here; shell fur on the web), wet glossy eyes and leathery noses."""
import math, random, bpy, bmesh
from mathutils import Vector, Matrix, Quaternion, Euler
import matlib_bpy as ML
from common import *
import pets as _pets
_pets.STYLE = False
from pets import hair_mat, vgroup, fur
from pets_toy import body, surface, ear_cone, E_, C_, K_, tail

def skin(name, hexcol):
    return ML.plain('skin_' + name, ML.srgb(hexcol), 0.8)

def nose_mat():
    m = bpy.data.materials.get('nose_leather')
    if m: return m
    m = bpy.data.materials.new('nose_leather'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; b = N['Principled BSDF']
    b.inputs['Base Color'].default_value = (*ML.srgb('#1f1a19'), 1); b.inputs['Roughness'].default_value = 0.55
    b.inputs['Coat Weight'].default_value = 0.12; b.inputs['Coat Roughness'].default_value = 0.35
    v = N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 220
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.35; nt.links.new(v.outputs['Distance'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m

def iris_mat(name, inner, outer):
    m = bpy.data.materials.get('iris_' + name)
    if m: return m
    m = bpy.data.materials.new('iris_' + name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; b = N['Principled BSDF']
    tc = N.new('ShaderNodeTexCoord'); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 60; nz.inputs['Detail'].default_value = 4
    nt.links.new(tc.outputs['Object'], nz.inputs['Vector'])
    mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs['A'].default_value = (*ML.srgb(outer), 1); mx.inputs['B'].default_value = (*ML.srgb(inner), 1)
    nt.links.new(nz.outputs['Fac'], mx.inputs['Factor']); nt.links.new(mx.outputs['Result'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.3; b.inputs['Coat Weight'].default_value = 1.0; b.inputs['Coat Roughness'].default_value = 0.02
    return m

def eye(name, ob, outside, inside, r, inner, outer, pupil=0.5, slit=False):
    loc, n = surface(ob, outside, inside)
    c = loc + n * r * 0.15
    parts = [sphere(name, r, c, iris_mat(name.split('_')[0], inner, outer))]
    sc_ = (0.35, 1.0, 1.0) if slit else (1, 1, 1)
    p = sphere(name + '_pupil', r * pupil, c + n * r * 0.86, ML.plain('pupil_wet', (0.005, 0.005, 0.006), 0.05))
    p.rotation_euler = n.to_track_quat('X', 'Z').to_euler(); p.scale = (0.3, 1, 1) if not slit else (0.3, 0.38, 1.25)
    parts.append(p)
    return parts

def lid_arc(name, ob, y0, y1, z, x_out=1.0, x_in=0.4):
    pts = []
    for k in range(6):
        t = k / 5; y = y0 + (y1 - y0) * t; zz = z - 0.01 * math.sin(math.pi * t)
        l2, n2 = surface(ob, (x_out, y, zz + 0.03), (x_in, y * 0.8, zz)); pts.append(l2 + n2 * 0.002)
    return tube(name, pts, 0.0035, ML.plain('lid_dark', ML.srgb('#3b2618'), 0.5))

def relink(objs):
    for o in objs:
        for c_ in list(o.users_collection): c_.objects.unlink(o)
        coll('pets').objects.link(o)
    return objs

# ------------------------------------------------------------------ golden retriever, asleep with its head on its paws
def golden():
    P = [E_((-0.05, 0, 0.17), (0.42, 0.19, 0.16)), E_((0.2, 0, 0.16), (0.15, 0.16, 0.15)), E_((-0.33, 0, 0.16), (0.15, 0.17, 0.14)),
         C_((0.28, 0, 0.2), (0.4, 0, 0.19), 0.11), E_((0.47, 0, 0.165), (0.12, 0.11, 0.1)), E_((0.53, 0, 0.185), (0.06, 0.08, 0.06)),
         E_((0.6, 0, 0.135), (0.1, 0.065, 0.055)), E_((0.57, 0, 0.1), (0.08, 0.055, 0.035))]
    for s in (-1, 1):
        P += [E_((-0.27, s * 0.13, 0.12), (0.15, 0.075, 0.11)), E_((-0.05, s * 0.16, 0.035), (0.08, 0.045, 0.035)),
              C_((0.2, s * 0.09, 0.06), (0.46, s * 0.085, 0.045), 0.042), E_((0.51, s * 0.085, 0.035), (0.065, 0.048, 0.035)),
              E_((0.44, s * 0.112, 0.12), (0.055, 0.025, 0.085), (s * 0.3, 0, 0))]
    P += tail([(-0.45, 0, 0.15), (-0.6, 0.1, 0.07), (-0.52, 0.28, 0.04), (-0.32, 0.36, 0.04)], 0.04, 0.03)
    ob = body('golden', P, voxel=0.006, smooth=14)
    ob.data.materials.append(skin('golden', '#c79250'))
    def ln(c):
        f = 1.0
        if c.x < -0.42 or (c.y > 0.22 and c.z < 0.08): f = 1.9          # tail plume
        elif abs(c.y) > 0.1 and 0.38 < c.x < 0.5 and c.z < 0.2: f = 1.35  # ears
        elif c.z < 0.08 and 0.05 < c.x < 0.35: f = 1.4                    # chest and belly feathering
        if c.x > 0.42 and c.z > 0.09 and abs(c.y) < 0.09: f = 0.4         # face
        if c.x > 0.55: f = 0.22                                           # muzzle
        if c.z < 0.05 and (c.x > 0.45 or abs(c.y) > 0.13): f = min(f, 0.45)  # paws
        return f / 1.9
    vgroup(ob, 'len', ln)
    vgroup(ob, 'dens', lambda c: 0.0 if (c.x > 0.67 and c.z < 0.15) else 1.0)
    fur(ob, hair_mat('golden_fur2', 0.34, 0.72, 0.24, 0.14), 26000, 0.04, children=12, normal=1.0, align=(-0.7, 0, -0.4), density='dens', lengthg='len', rough=0.0015, clump=0.4, thick=0.0005)
    out = [ob]
    loc, n = surface(ob, (1.0, 0, 0.14), (0.6, 0, 0.13))
    out.append(sphere('golden_nose', 0.026, loc + n * 0.006, nose_mat(), scale=(0.8, 1.25, 0.8)))
    for s in (-1, 1): out.append(lid_arc(f'golden_lid{s}', ob, s * 0.032, s * 0.078, 0.2))
    return relink(out)

# ------------------------------------------------------------------ border collie, sitting
def collie():
    P = [E_((-0.1, 0, 0.16), (0.16, 0.16, 0.16)), C_((-0.08, 0, 0.25), (0.03, 0, 0.47), 0.12), E_((0.06, 0, 0.45), (0.11, 0.12, 0.14)),
         C_((0.04, 0, 0.52), (0.08, 0, 0.63), 0.08), E_((0.1, 0, 0.71), (0.1, 0.085, 0.085)), E_((0.2, 0, 0.68), (0.085, 0.042, 0.04)),
         E_((0.27, 0, 0.675), (0.03, 0.03, 0.028)), E_((0.18, 0, 0.65), (0.06, 0.035, 0.025))]
    for s in (-1, 1):
        P += [E_((-0.06, s * 0.12, 0.13), (0.14, 0.07, 0.115)), C_((0.08, s * 0.055, 0.38), (0.11, s * 0.055, 0.05), 0.032),
              E_((0.135, s * 0.055, 0.03), (0.05, 0.035, 0.028)), E_((0.03, s * 0.145, 0.03), (0.075, 0.035, 0.028)),
              K_((0.06, s * 0.062, 0.775), (0.0, s * 0.5, 1.0), 0.042, 0.095, 0.05, (1, s * 0.1, -0.55))]
    P += tail([(-0.25, 0, 0.09), (-0.3, 0.14, 0.04), (-0.18, 0.28, 0.03), (0.0, 0.31, 0.03)], 0.035, 0.025)
    ob = body('collie', P, voxel=0.005, smooth=12)
    ob.data.materials.append(skin('collie', '#2a2729'))
    def white(c, n):
        collar = 0.53 < c.z < 0.63
        chest = 0.25 < c.z < 0.6 and abs(c.y) < 0.1 and n.x > 0.1 and c.x > 0.0
        muzzle = c.x > 0.19 and c.z < 0.7
        blaze = abs(c.y) < 0.018 and c.x > 0.12 and 0.69 < c.z < 0.8
        legs = c.x > 0.06 and c.z < 0.36 and abs(c.y) < 0.09
        feet = c.z < 0.05
        tl = c.y > 0.25 and c.x > -0.06
        return 1.0 if (collar or chest or muzzle or blaze or legs or feet or tl) else 0.0
    eyes_at = [surface(ob, (0.6, s * 0.17, 0.74), (0.1, s * 0.035, 0.715))[0] for s in (-1, 1)]
    clear = lambda c: float(min((c - e).length for e in eyes_at) > 0.026)
    vgroup(ob, 'white', lambda c, n: white(c, n) * clear(c)); vgroup(ob, 'black', lambda c, n: (1.0 - white(c, n)) * clear(c))
    def ln(c):
        f = 0.5
        if 0.45 < c.z < 0.64: f = 1.0                                     # ruff
        if c.y > 0.12 and c.z < 0.08 or c.x < -0.22: f = 0.95            # tail and breeches
        if c.z > 0.64: f = 0.18                                           # head
        if c.x > 0.17 and c.z > 0.6: f = 0.1                              # muzzle
        if c.z > 0.76: f = 0.22                                           # ears
        if c.x > 0.05 and c.z < 0.36 and abs(c.y) < 0.09: f = 0.25        # front legs
        return f
    vgroup(ob, 'len', ln)
    fur(ob, hair_mat('collie_black2', 0.96, 0.12, 0.22, 0.04), 22000, 0.042, children=12, normal=1.0, align=(-0.4, 0, -0.55), density='black', lengthg='len', rough=0.0015, clump=0.4, thick=0.00045)
    fur(ob, hair_mat('collie_white2', 0.03, 0.3, 0.28, 0.04), 12000, 0.042, children=12, normal=1.0, align=(-0.12, 0, -0.55), density='white', lengthg='len', rough=0.0015, clump=0.4, thick=0.00045)
    out = [ob]
    for s in (-1, 1): out += eye(f'collie_eye{s}', ob, (0.6, s * 0.17, 0.74), (0.1, s * 0.035, 0.715), 0.017, '#6b4021', '#2e1a0c')
    loc, n = surface(ob, (0.8, 0, 0.68), (0.25, 0, 0.675))
    out.append(sphere('collie_nose', 0.022, loc + n * 0.006, nose_mat(), scale=(0.8, 1.25, 0.8)))
    return relink(out)

# ------------------------------------------------------------------ white ragdoll, a loaf
def ragdoll():
    P = [E_((0, 0, 0.11), (0.2, 0.13, 0.11)), E_((0.12, 0, 0.12), (0.11, 0.12, 0.1)), E_((0.23, 0, 0.2), (0.085, 0.09, 0.08)),
         E_((0.25, 0, 0.175), (0.065, 0.1, 0.06)), E_((0.31, 0, 0.17), (0.03, 0.04, 0.025))]
    for s in (-1, 1):
        P += [E_((0.25, s * 0.05, 0.025), (0.045, 0.035, 0.025)), K_((0.21, s * 0.055, 0.26), (0.05, s * 0.45, 1.0), 0.032, 0.06)]
    P += tail([(-0.18, 0, 0.07), (-0.14, 0.13, 0.045), (0.03, 0.17, 0.04), (0.18, 0.14, 0.04)], 0.032, 0.028)
    ob = body('ragdoll', P, voxel=0.0045, smooth=12)
    ob.data.materials.append(skin('cat', '#efe9e1'))
    def ln(c):
        f = 0.75
        if c.y > 0.1 and c.z < 0.08 or c.x < -0.15: f = 1.0              # tail
        if c.x > 0.12 and c.z < 0.16: f = 0.9                             # ruff
        if c.z > 0.17 and c.x > 0.17: f = 0.28                            # face
        if c.x > 0.29: f = 0.14                                           # muzzle
        if c.z > 0.255: f = 0.22                                          # ears
        if c.z < 0.04 and c.x > 0.2: f = 0.25                             # paws
        return f
    vgroup(ob, 'len', ln)
    eyes_at = [surface(ob, (0.7, s * 0.2, 0.22), (0.22, s * 0.04, 0.2))[0] for s in (-1, 1)]
    vgroup(ob, 'dens', lambda c: float(min((c - e).length for e in eyes_at) > 0.024))
    fur(ob, hair_mat('cat_fur2', 0.02, 0.4, 0.3, 0.04, tint=(1, 0.98, 0.95)), 22000, 0.036, children=12, normal=1.0, align=(-0.5, 0, -0.25), density='dens', lengthg='len', rough=0.002, clump=0.3, thick=0.0004)
    out = [ob]
    for s in (-1, 1):
        out += eye(f'cat_eye{s}', ob, (0.7, s * 0.2, 0.22), (0.22, s * 0.04, 0.2), 0.02, '#8fc3f0', '#3d77b8', pupil=0.55, slit=True)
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
