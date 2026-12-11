"""Animal eyes that sit in the head instead of on it: an eyeball with a radial iris and pupil (round for dogs,
slit for cats), a wet cornea over it, and almond-shaped lids with a dark rim. Closed lids for a sleeping animal."""
import math, bpy, bmesh
from mathutils import Vector, Matrix, Quaternion
import matlib_bpy as ML
from common import *
from pets_toy import surface

def iris_material(name, inner, outer, ring, sclera, r_iris, pupil, slit):
    m = bpy.data.materials.get('eye_' + name)
    if m: return m
    m = bpy.data.materials.new('eye_' + name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links; b = N['Principled BSDF']
    tc = N.new('ShaderNodeTexCoord')
    sep = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sep.inputs[0])
    def vec(x, y, z):
        c = N.new('ShaderNodeCombineXYZ')
        for i, v in enumerate((x, y, z)):
            if isinstance(v, (int, float)): c.inputs[i].default_value = v
            else: L.new(v, c.inputs[i])
        return c.outputs[0]
    def length(v):
        n = N.new('ShaderNodeVectorMath'); n.operation = 'LENGTH'; L.new(v, n.inputs[0]); return n.outputs['Value']
    def math_(op, a, b_=None, clamp=False):
        n = N.new('ShaderNodeMath'); n.operation = op; n.use_clamp = clamp
        (L.new(a, n.inputs[0]) if not isinstance(a, (int, float)) else n.inputs[0].__setattr__('default_value', a))
        if b_ is not None: (L.new(b_, n.inputs[1]) if not isinstance(b_, (int, float)) else n.inputs[1].__setattr__('default_value', b_))
        return n.outputs[0]
    # coordinates are in eyeball units (the object is scaled so its radius is 1); +X looks out
    rr = length(vec(0.0, sep.outputs['Y'], sep.outputs['Z']))
    t = math_('DIVIDE', rr, r_iris)
    ramp = N.new('ShaderNodeValToRGB'); cr = ramp.color_ramp
    cr.elements[0].position = 0.0; cr.elements[0].color = (*ML.srgb(inner), 1)
    e = cr.elements.new(0.62); e.color = (*ML.srgb(outer), 1)
    e = cr.elements.new(0.9); e.color = (*ML.srgb(ring), 1)
    cr.elements[-1].position = 1.0; cr.elements[-1].color = (*ML.srgb(ring), 1)
    L.new(t, ramp.inputs['Fac'])
    # radial fibres in the iris
    ang = math_('ARCTAN2', sep.outputs['Z'], sep.outputs['Y'])
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 9.0; nz.inputs['Detail'].default_value = 4; nz.noise_dimensions = '2D'
    L.new(vec(ang, t, 0.0), nz.inputs['Vector'])
    fib = math_('MULTIPLY_ADD', nz.outputs['Fac'], 0.55); N[fib.node.name].inputs[2].default_value = 0.72
    shade = N.new('ShaderNodeVectorMath'); shade.operation = 'SCALE'; L.new(ramp.outputs['Color'], shade.inputs[0]); L.new(fib, shade.inputs['Scale'])
    in_iris = math_('LESS_THAN', t, 1.0)
    front = math_('GREATER_THAN', sep.outputs['X'], 0.0)
    iris_on = math_('MULTIPLY', in_iris, front)
    col = N.new('ShaderNodeMix'); col.data_type = 'RGBA'; col.inputs['A'].default_value = (*ML.srgb(sclera), 1)
    L.new(iris_on, col.inputs['Factor']); L.new(shade.outputs['Vector'], col.inputs['B'])
    pr = length(vec(0.0, math_('MULTIPLY', sep.outputs['Y'], slit), sep.outputs['Z']))
    pup = math_('LESS_THAN', pr, pupil)
    pup = math_('MULTIPLY', pup, front)
    col2 = N.new('ShaderNodeMix'); col2.data_type = 'RGBA'; col2.inputs['B'].default_value = (0.004, 0.004, 0.005, 1)
    L.new(pup, col2.inputs['Factor']); L.new(col.outputs['Result'], col2.inputs['A'])
    L.new(col2.outputs['Result'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.4
    return m

def cornea_material():
    m = bpy.data.materials.get('cornea')
    if m: return m
    m = bpy.data.materials.new('cornea'); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    tr = nt.nodes.new('ShaderNodeBsdfTransparent'); gl = nt.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = 0.01
    fr = nt.nodes.new('ShaderNodeLayerWeight'); fr.inputs['Blend'].default_value = 0.12
    mx = nt.nodes.new('ShaderNodeMixShader'); o = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(fr.outputs['Fresnel'], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(gl.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0])
    return m

def lid_material():
    m = bpy.data.materials.get('eyelid')
    if m: return m
    m = bpy.data.materials.new('eyelid'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'lid'; nt.links.new(a.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.75; b.inputs['Sheen Weight'].default_value = 0.0
    return m

def frame(fwd, up=Vector((0, 0, 1))):
    x = fwd.normalized(); y = up.cross(x).normalized(); z = x.cross(y).normalized()
    return Matrix((x, y, z)).transposed()          # columns: local x, y, z in object space

def eye(name, body, outside, inside, r, side, *, kind='dog', toward=Vector((1, 0, 0)), sink=0.72,
        iris=('#7a4d2a', '#4a2b14', '#1a0d06', '#2a1e18'), coat=lambda p: '#888888', closed=False, band=0.42, rimw=0.12):
    loc, n = surface(body, outside, inside)
    fwd = (n * 0.55 + toward.normalized() * 0.45).normalized()
    R = frame(fwd)
    c = loc - fwd * r * sink
    out = []
    if not closed:
        cat = kind == 'cat'
        mat = iris_material(name.split('_')[0] + kind, *iris, r_iris=0.9 if cat else 0.86, pupil=0.5 if cat else 0.36, slit=2.8 if cat else 1.0)
        ball = sphere(name, 1.0, c, mat, segs=48, rings=32); ball.rotation_euler = R.to_euler(); ball.scale = (r, r, r)
        cor = sphere(name + '_cornea', 1.0, c, cornea_material(), segs=48, rings=32); cor.rotation_euler = R.to_euler(); cor.scale = (r * 1.04, r * 1.04, r * 1.04)
        out += [ball, cor]
    if closed:
        # a sleeping eye is a soft dark seam curving down, tucked into the fur, with a faint lash fringe
        pts = []
        for i in range(15):
            t = -1 + 2 * i / 14
            q = loc + R @ Vector((0, t * r * 1.35, -r * (0.32 * (1 - t * t) + 0.05)))
            ok, hit, hn, _ = body.closest_point_on_mesh(body.matrix_world.inverted() @ q)
            pts.append(body.matrix_world @ hit + (body.matrix_world.to_3x3() @ hn).normalized() * r * (0.02 - 0.06 * t * t))
        seam = tube(name + '_seam', [tuple(p) for p in pts], r * 0.075, ML.plain('lash', (0.035, 0.02, 0.013), 0.6), collection='pets', res=6)
        lash = tube(name + '_lash', [tuple(p + (R @ Vector((0.3, 0, -1))).normalized() * r * 0.07) for p in pts[2:-2]], r * 0.05, ML.plain('lash', (0.035, 0.02, 0.013), 0.6), collection='pets', res=6)
        return [seam, lash], c
    # lids: a slightly larger shell, opened in an almond (or closed to a seam), dark at the rim, coat-coloured beyond
    W, Hu, Hl, tilt = (0.95, 0.5, 0.42, 0.18 * side) if kind == 'cat' else (0.85, 0.42, 0.34, -0.05 * side)
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=64, v_segments=40, radius=r * 1.09)
    lay = bm.verts.layers.float.new('edge')
    for v in bm.verts:
        d = v.co.normalized(); u = math.atan2(d.y, d.x); w = math.atan2(d.z, math.hypot(d.x, d.y)) - tilt * u
        k = max(0.0, 1 - (u / W) ** 2)
        up, lo = (0.0, 0.0) if closed else (Hu * k ** 0.7, -Hl * k ** 0.85)
        inside_open = (abs(u) < W) and (lo < w < up) and d.x > 0
        dist = min(abs(w - up), abs(w - lo)) if abs(u) < W else abs(abs(u) - W) + abs(w)
        v[lay] = dist if not inside_open else -1.0
    # keep only a band of lid around the opening: the rest of the eye is inside the head
    gone = [f for f in bm.faces if all(v[lay] < 0 for v in f.verts) or all(v[lay] > band for v in f.verts) or f.calc_center_median().normalized().x < 0.05]
    bmesh.ops.delete(bm, geom=gone, context='FACES')
    me = bpy.data.meshes.new(name + '_lids'); bm.to_mesh(me)
    ca = me.color_attributes.new('lid', 'FLOAT_COLOR', 'POINT')
    world = Matrix.Translation(c) @ R.to_4x4()
    for i, v in enumerate(bm.verts):
        e = max(0.0, v[lay])
        coatc = ML.srgb(coat(world @ v.co))
        rim = ML.srgb('#1f1612')
        t = min(1.0, e / rimw)
        col = tuple(rim[j] * (1 - t) + coatc[j] * t for j in range(3))
        if closed and e < 0.035: col = rim
        ca.data[i].color = (*col, 1)
    bm.free()
    me.materials.append(lid_material()); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    lid = bpy.data.objects.new(name + '_lids', me); coll('pets').objects.link(lid)
    lid.matrix_world = world
    lid.modifiers.new('s', 'SOLIDIFY').thickness = r * 0.06
    out.append(lid)
    return out, c
