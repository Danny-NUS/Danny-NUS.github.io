"""The three pets: a golden retriever asleep by the fire, a border collie sitting by the stage, a white ragdoll
loafing on the window seat. Bodies are metaball sculptures turned into meshes, then furred with Cycles hair."""
import math, random, os, bpy, bmesh
from mathutils import Vector, Matrix, Quaternion, Euler
import matlib_bpy as ML
from common import *

R = random.Random(41)
STYLE = bool(os.environ.get('STYLE'))

def plush(name, hexcol, sheen=0.8):
    """Stylized coat: a matte, velvety surface with a faint clumped bump, like a premium vinyl-and-flock toy."""
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; b = N['Principled BSDF']
    b.inputs['Base Color'].default_value = (*ML.srgb(hexcol), 1); b.inputs['Roughness'].default_value = 0.7
    b.inputs['Sheen Weight'].default_value = sheen; b.inputs['Sheen Roughness'].default_value = 0.35
    b.inputs['Subsurface Weight'].default_value = 0.08
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 28; nz.inputs['Detail'].default_value = 3
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.12; nt.links.new(nz.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m

def paint(ob, mats, fn):
    me = ob.data; me.materials.clear()
    for m in mats: me.materials.append(m)
    for p in me.polygons: p.material_index = fn(p.center, p.normal)

def hair_mat(name, melanin, redness, rough=0.28, rnd=0.15, tint=(1, 1, 1)):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    h = nt.nodes.new('ShaderNodeBsdfHairPrincipled')
    try: h.parametrization = 'MELANIN'
    except Exception: pass
    for k, v in (('Melanin', melanin), ('Melanin Redness', redness), ('Roughness', rough), ('Radial Roughness', 0.4), ('Coat', 0.12), ('Random Color', rnd), ('Random Roughness', 0.1)):
        if k in h.inputs: h.inputs[k].default_value = v
    if 'Tint' in h.inputs: h.inputs['Tint'].default_value = (*tint, 1)
    o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(h.outputs[0], o.inputs[0]); return m

def mball(name, elems, res=0.009):
    mb = bpy.data.metaballs.new(name); mb.resolution = res; mb.render_resolution = res; mb.threshold = 0.6
    for e in elems:
        kind, co, r = e[0], e[1], e[2] * (1.12 if STYLE else 1.0)
        el = mb.elements.new(type=kind); el.co = co; el.radius = r; el.stiffness = e[5] if len(e) > 5 else 2.0
        if len(e) > 3 and e[3] is not None: el.size_x, el.size_y, el.size_z = e[3]
        if len(e) > 4 and e[4] is not None: el.rotation = e[4]
    ob = bpy.data.objects.new(name + '_mb', mb); bpy.context.scene.collection.objects.link(ob)
    bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(ob); mo = bpy.data.objects.new(name, me); coll('pets').objects.link(mo)
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    sm = mo.modifiers.new('smooth', 'CORRECTIVE_SMOOTH'); sm.factor = 0.6; sm.iterations = 6; sm.use_only_smooth = True
    return mo

def ball(co, r, s=2.0): return ('BALL', Vector(co), r, None, None, s)
def ell(co, r, size, rot=None, s=2.0): return ('ELLIPSOID', Vector(co), r, size, rot, s)
def cap(p0, p1, r, s=2.0):
    p0, p1 = Vector(p0), Vector(p1); d = p1 - p0
    q = Vector((1, 0, 0)).rotation_difference(d.normalized())
    return ('CAPSULE', (p0 + p1) / 2, r, (d.length / 2, 1, 1), q, s)
def chain(pts, r0, r1):
    out = []
    for i in range(len(pts) - 1): out.append(cap(pts[i], pts[i + 1], r0 + (r1 - r0) * i / (len(pts) - 1)))
    return out

def vgroup(ob, name, fn):
    g = ob.vertex_groups.new(name=name)
    for v in ob.data.vertices:
        w = max(0.0, min(1.0, fn(v.co, v.normal) if fn.__code__.co_argcount == 2 else fn(v.co)))
        if w > 0: g.add([v.index], w, 'REPLACE')
    return g

def fur(ob, mat, count, length, children=12, normal=0.35, align=(-0.8, 0, -0.35), density=None, lengthg=None, rough=0.004, clump=0.25, thick=0.00045, kink=0.0):
    if STYLE: return None
    if mat.name not in [s.material.name for s in ob.material_slots if s.material]: ob.data.materials.append(mat)
    ob.modifiers.new('fur_' + mat.name, 'PARTICLE_SYSTEM'); ps = ob.particle_systems[-1]; st = ps.settings
    st.type = 'HAIR'; st.count = count; st.hair_length = length; st.emit_from = 'FACE'; st.distribution = 'RAND'; st.use_advanced_hair = True
    # with advanced hair the strand length follows the emission velocity, so scale the direction to the length wanted
    k = length / max(normal, 1e-6)                          # normal sets the length; align only tilts the strands
    st.normal_factor = normal * k; st.object_align_factor = tuple(a * k for a in align); st.tangent_factor = 0.0
    st.child_type = 'INTERPOLATED'; st.child_percent = 2; st.rendered_child_count = children; st.child_length = 1.0
    st.clump_factor = clump; st.clump_shape = 0.2; st.roughness_1 = rough; st.roughness_1_size = 0.6; st.roughness_endpoint = rough * 0.5; st.roughness_end_shape = 1.0
    st.child_radius = 0.012
    if kink: st.kink = 'CURL'; st.kink_amplitude = kink; st.kink_frequency = 3.0
    st.root_radius = 1.0; st.tip_radius = 0.1; st.radius_scale = thick; st.use_close_tip = True
    st.material_slot = mat.name
    if density: ps.vertex_group_density = density
    if lengthg: ps.vertex_group_length = lengthg
    st.display_step = 2; st.render_step = 3
    return ps

def glossy(name, rgb, rough=0.05):
    m = ML.plain(name, rgb, rough); b = m.node_tree.nodes['Principled BSDF']; b.inputs['Coat Weight'].default_value = 1.0; b.inputs['Coat Roughness'].default_value = 0.02; return m

# ------------------------------------------------------------------ golden retriever, lying with head on paws
def golden():
    E = [ell((0.0, 0, 0.21), 0.2, (1.9, 0.95, 0.75)), ball((0.24, 0, 0.22), 0.19), ball((-0.27, 0, 0.2), 0.18),
         cap((0.3, 0, 0.24), (0.44, 0, 0.22), 0.12), ell((0.53, 0, 0.18), 0.12, (1.0, 0.85, 0.82)),
         cap((0.58, 0, 0.14), (0.7, 0, 0.12), 0.062), ell((0.5, 0.1, 0.13), 0.07, (0.9, 0.35, 1.25), Quaternion((1, 0, 0), 0.35)),
         ell((0.5, -0.1, 0.13), 0.07, (0.9, 0.35, 1.25), Quaternion((1, 0, 0), -0.35))]
    for s in (-1, 1):
        E += [cap((0.22, s * 0.09, 0.08), (0.58, s * 0.075, 0.04), 0.048), ell((0.63, s * 0.075, 0.035), 0.055, (1.1, 0.8, 0.55)),
              ell((-0.24, s * 0.15, 0.14), 0.15, (1.0, 0.45, 0.82)), ell((-0.02, s * 0.17, 0.04), 0.07, (1.2, 0.55, 0.5))]
    E += chain([(-0.42, 0, 0.17), (-0.52, 0.08, 0.08), (-0.5, 0.24, 0.04), (-0.36, 0.34, 0.035)], 0.055, 0.04)
    ob = mball('golden', E)
    ob.data.materials.append(ML.plain('golden_skin', ML.srgb('#c08a48'), 0.8))
    vgroup(ob, 'len', lambda c: 0.55 + 0.45 * max(float(c.x < -0.38), float(c.z < 0.1 and c.x > 0.1 and c.x < 0.5), float(abs(c.y) > 0.07 and c.x > 0.44 and c.x < 0.58 and c.z < 0.2), float(c.x > 0.15 and c.x < 0.35 and c.z < 0.15)))
    vgroup(ob, 'dens', lambda c: 0.0 if (c.x > 0.66 and c.z < 0.16) else 1.0)
    fur(ob, hair_mat('golden_fur', 0.26, 0.62, 0.26, 0.16), 20000, 0.045, children=10, normal=1.0, align=(-0.55, 0, -0.3), density='dens', lengthg='len', rough=0.003, clump=0.4, thick=0.0005)
    if STYLE: paint(ob, [plush('golden_plush', '#d39b52'), plush('golden_light', '#e8c58c')], lambda c, n: 1 if (c.x > 0.6 or (c.z < 0.12 and 0.12 < c.x < 0.45) or (c.x < -0.45 and c.z < 0.1)) else 0)
    nose = sphere('golden_nose', 0.024, Vector((0.745, 0, 0.13)), glossy('nose', (0.02, 0.02, 0.02), 0.25), scale=(0.9, 1.2, 0.8))
    lids = [sphere(f'golden_lid{s}', 0.014, Vector((0.605, s * 0.052, 0.198)), ML.plain('lid', ML.srgb('#3a2416'), 0.5), scale=(1.2, 0.6, 0.35)) for s in (-1, 1)]
    for o in [nose] + lids: o.users_collection[0].objects.unlink(o); coll('pets').objects.link(o)
    return [ob, nose] + lids

# ------------------------------------------------------------------ border collie, sitting
def collie():
    E = [ball((-0.12, 0, 0.17), 0.17), cap((-0.08, 0, 0.26), (0.03, 0, 0.5), 0.14), ball((0.05, 0, 0.46), 0.115),
         cap((0.05, 0, 0.56), (0.1, 0, 0.67), 0.085), ball((0.08, 0, 0.58), 0.1), ell((0.13, 0, 0.73), 0.115, (1.05, 0.9, 0.88)),
         cap((0.2, 0, 0.705), (0.31, 0, 0.68), 0.05)]
    for s in (-1, 1):
        E += [ell((-0.09, s * 0.11, 0.14), 0.15, (1.05, 0.5, 0.85)), cap((0.09, s * 0.065, 0.42), (0.13, s * 0.065, 0.05), 0.046),
              ell((0.16, s * 0.065, 0.025), 0.055, (1.1, 0.8, 0.5)), ell((0.04, s * 0.15, 0.03), 0.065, (1.3, 0.55, 0.45))]
    E += chain([(-0.27, 0, 0.09), (-0.3, 0.12, 0.04), (-0.22, 0.26, 0.03), (-0.06, 0.32, 0.03)], 0.05, 0.035)
    ob = mball('collie', E)
    bm = bmesh.new(); bm.from_mesh(ob.data)
    for s in (-1, 1):                                # semi-pricked ears, tips tipping forward
        m = Matrix.Translation((0.1, s * 0.075, 0.85)) @ Euler((s * 0.5, -0.3, 0)).to_matrix().to_4x4()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=16, radius1=0.045, radius2=0.005, depth=0.11, matrix=m)
    bm.to_mesh(ob.data); bm.free(); ob.data.polygons.foreach_set('use_smooth', [True] * len(ob.data.polygons))
    ob.data.materials.append(ML.plain('collie_skin', (0.02, 0.02, 0.02), 0.8))
    def white(c, n):
        chest = n.x > 0.5 and 0.34 < c.z < 0.6 and abs(c.y) < 0.075
        ruff = False
        muzzle = c.x > 0.26 and c.z > 0.62
        blaze = abs(c.y) < 0.022 and c.x > 0.12 and c.z > 0.72
        legs = c.x > 0.07 and c.z < 0.12 and abs(c.y) < 0.1
        feet = c.z < 0.06 and abs(c.y) > 0.11 and c.x > -0.02
        tail = c.x > -0.12 and c.y > 0.27 and c.z < 0.07
        return 1.0 if (chest or ruff or muzzle or blaze or legs or feet or tail) else 0.0
    vgroup(ob, 'white', white); vgroup(ob, 'black', lambda c, n: 1.0 - white(c, n))
    vgroup(ob, 'len', lambda c: (0.45 + 0.55 * float((0.45 < c.z < 0.64 and c.x > -0.05) or (c.y > 0.1 and c.z < 0.1) or c.x < -0.2)) * (0.35 if c.z > 0.66 else 1.0) * (0.6 if (c.z < 0.3 and c.x > 0.05) else 1.0))
    fur(ob, hair_mat('collie_black', 0.97, 0.12, 0.24, 0.04), 18000, 0.035, children=10, normal=1.0, align=(-0.35, 0, -0.35), density='black', lengthg='len', rough=0.002, thick=0.00045, clump=0.35)
    fur(ob, hair_mat('collie_white', 0.02, 0.3, 0.3, 0.04), 9000, 0.032, children=10, normal=1.0, align=(-0.1, 0, -0.35), density='white', lengthg='len', rough=0.002, thick=0.00045, clump=0.35)
    if STYLE: paint(ob, [plush('collie_black', '#25242a', 0.6), plush('collie_white', '#f0ece5')], lambda c, n: int(white(c, n)))
    EYE = glossy('eye_dog', ML.srgb('#2a170c'), 0.05)
    out = [ob]
    for s in (-1, 1): out.append(sphere(f'collie_eye{s}', 0.017, Vector((0.222, s * 0.05, 0.758)), EYE))
    out.append(sphere('collie_nose', 0.022, Vector((0.33, 0, 0.684)), glossy('nose', (0.02, 0.02, 0.02), 0.25), scale=(0.9, 1.2, 0.8)))
    for o in out[1:]: o.users_collection[0].objects.unlink(o); coll('pets').objects.link(o)
    return out

# ------------------------------------------------------------------ white ragdoll, a loaf
def ragdoll():
    E = [ell((0, 0, 0.11), 0.16, (1.45, 0.85, 0.72)), ball((0.14, 0, 0.12), 0.12), ell((0.24, 0, 0.2), 0.09, (0.95, 1.0, 0.88)),
         ell((0.3, 0, 0.175), 0.04, (0.9, 1.1, 0.75)), ell((0.23, 0, 0.16), 0.1, (0.7, 1.15, 0.7))]
    E += chain([(-0.2, 0, 0.07), (-0.16, 0.12, 0.045), (0.0, 0.17, 0.04), (0.14, 0.15, 0.04)], 0.05, 0.045)
    ob = mball('ragdoll', E, res=0.007)
    # ears: rounded cones joined into the body mesh
    bm = bmesh.new(); bm.from_mesh(ob.data)
    for s in (-1, 1):
        m = Matrix.Translation((0.225, s * 0.058, 0.275)) @ Euler((s * 0.4, -0.12, 0)).to_matrix().to_4x4()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=16, radius1=0.038, radius2=0.004, depth=0.08, matrix=m)
    bm.to_mesh(ob.data); bm.free(); ob.data.polygons.foreach_set('use_smooth', [True] * len(ob.data.polygons))
    ob.data.materials.append(ML.plain('cat_skin', ML.srgb('#f1ede6'), 0.8))
    vgroup(ob, 'len', lambda c: (0.55 + 0.45 * float(c.x < -0.1 or (c.x > 0.15 and c.z < 0.17) or c.y > 0.1)) * (0.2 if c.z > 0.255 else 1.0) * (0.45 if (c.x > 0.27 and c.z > 0.15) else 1.0))
    fur(ob, hair_mat('cat_fur', 0.02, 0.4, 0.32, 0.05, tint=(1, 0.98, 0.95)), 16000, 0.05, children=10, normal=1.0, align=(-0.35, 0, -0.1), lengthg='len', rough=0.004, clump=0.15, thick=0.00045)
    if STYLE: paint(ob, [plush('cat_plush', '#f5f1ea'), plush('cat_ear', '#efc9c4', 0.4)], lambda c, n: 1 if (c.z > 0.26 and n.x > 0.3) else 0)
    IRIS = glossy('eye_cat', ML.srgb('#4b86c9'), 0.03); PUP = glossy('pupil', (0.01, 0.01, 0.01), 0.03)
    out = [ob]
    for s in (-1, 1):
        out.append(sphere(f'cat_eye{s}', 0.016, Vector((0.31, s * 0.038, 0.212)), IRIS))
        out.append(sphere(f'cat_pupil{s}', 0.008, Vector((0.3245, s * 0.0395, 0.212)), PUP, scale=(0.5, 0.6, 1.3)))
    out.append(sphere('cat_nose', 0.009, Vector((0.335, 0, 0.19)), ML.plain('cat_nose', ML.srgb('#d99a9a'), 0.4), scale=(0.8, 1.2, 0.7)))
    for o in out[1:]: o.users_collection[0].objects.unlink(o); coll('pets').objects.link(o)
    return out

def _grow(objs, k):
    bpy.context.view_layer.update()
    for o in objs: o.matrix_world = Matrix.Diagonal((k, k, k, 1)) @ o.matrix_world

def build(sc, place):
    g = golden()
    if STYLE: _grow(g, 1.15)
    for o in g: o.location.z += 0.05
    place(g, (5.25, -5.05), -math.pi / 2 + 0.75)
    c = collie()
    if STYLE: _grow(c, 1.15)
    place(c, (11.05, -7.75), -1.75)
    for o in c: o.location.z += 0.0
    r = ragdoll()
    if STYLE: _grow(r, 1.2)
    bpy.context.view_layer.update()
    for o in r: o.location.z += 0.49
    place(r, (4.65, -11.58), -1.25)
    cylinder('golden_mat', 0.52, 0.54, 0.06, T(5.25, 0.03, -5.05), ML.material('boucle'), 64, bevel=0.02)
