"""Christmas on the fireplace bench: a lit fir garland, brass candlesticks with pillar candles, three knitted
stockings (wine, green, cream) hung on the fireplace block."""
import math, random, bpy, bmesh
from mathutils import Vector, Matrix, Quaternion
import matlib_bpy as ML
from common import *

WX, FZ = 3.625, -6.8
R = random.Random(23)

def build(sc):
    FIR = ML.material('fir'); BRASS = ML.material('brass')
    # garland: overlapping fronds along the front of the bench, with lights, berries and a few cones
    import os
    if os.environ.get('STYLE'):
        import tree as _t
        G = _t.felt('garland_felt', '#1d3f2c', '#356548', sheen=0.6, bump=0.3, scale=60)
        gb = bmesh.new(); z = -10.95
        while z < -2.95:
            c = T(WX + 0.84 + R.uniform(-0.05, 0.05), 0.48 + R.uniform(0, 0.03), z)
            r = R.uniform(0.045, 0.065)
            bmesh.ops.create_icosphere(gb, subdivisions=2, radius=r, matrix=Matrix.Translation(c) @ Matrix.Diagonal((1.0, 1.4, 0.75, 1)))
            z += R.uniform(0.05, 0.08)
        obj_from_bm('garland', gb, G, smooth=True, uv=False)
    bm = bmesh.new(); lay = bm.loops.layers.uv.verify()
    z = -10.95 if not os.environ.get('STYLE') else 99
    while z < -2.95:
        p = T(WX + 0.84 + R.uniform(-0.05, 0.05), 0.445 + R.uniform(0, 0.03), z)
        d = Vector((R.uniform(-0.35, 0.35), -1 if R.random() < 0.5 else 1, R.uniform(-0.1, 0.25))).normalized()
        q = d.to_track_quat('Y', 'Z') @ Quaternion((0, 1, 0), R.uniform(-0.9, 0.9))
        ln = R.uniform(0.2, 0.34); w = ln * 0.7
        m = Matrix.Translation(p) @ q.to_matrix().to_4x4()
        vs = [bm.verts.new(m @ Vector(c)) for c in ((-w / 2, -ln * 0.3, 0), (w / 2, -ln * 0.3, 0), (w / 2, ln * 0.7, 0), (-w / 2, ln * 0.7, 0))]
        f = bm.faces.new(vs)
        for loop, uv in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))): loop[lay].uv = uv
        z += R.uniform(0.025, 0.05)
    if not os.environ.get('STYLE'): obj_from_bm('garland', bm, FIR, uv=False)
    LED = bpy.data.materials.get('fairy')
    lb, berries, cones = bmesh.new(), bmesh.new(), bmesh.new()
    for i in range(260):
        bmesh.ops.create_icosphere(lb, subdivisions=1, radius=0.006, matrix=Matrix.Translation(T(WX + 0.84 + R.uniform(-0.11, 0.11), 0.47 + R.uniform(0, 0.07), R.uniform(-10.9, -3.0))))
    for i in range(70):
        c = T(WX + 0.86 + R.uniform(-0.08, 0.08), 0.5 + R.uniform(0, 0.04), R.uniform(-10.9, -3.0))
        for k in range(3): bmesh.ops.create_icosphere(berries, subdivisions=2, radius=0.012, matrix=Matrix.Translation(c + Vector((R.uniform(-0.015, 0.015), R.uniform(-0.015, 0.015), R.uniform(0, 0.01)))))
    for i in range(14):
        c = T(WX + 0.88 + R.uniform(-0.06, 0.06), 0.48, R.uniform(-10.8, -3.1))
        bmesh.ops.create_uvsphere(cones, u_segments=12, v_segments=10, radius=0.035, matrix=Matrix.Translation(c) @ Matrix.Rotation(R.uniform(0, 3), 4, 'Z') @ Matrix.Diagonal((1.6, 1, 1, 1)))
    if LED: obj_from_bm('garland_lights', lb, LED, uv=False)
    obj_from_bm('garland_berries', berries, ML.plain('berry', ML.srgb('#7d1c26'), 0.25), smooth=True, uv=False)
    co = obj_from_bm('garland_cones', cones, ML.plain('pinecone', ML.srgb('#5a3f2a'), 0.85), smooth=True, uv=False)
    d = co.modifiers.new('d', 'DISPLACE'); tx = bpy.data.textures.new('cone', 'VORONOI'); tx.noise_scale = 0.012; d.texture = tx; d.strength = 0.008
    # candles in brass holders, lit
    WAX = bpy.data.materials.new('wax'); WAX.use_nodes = True; b = WAX.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*ML.srgb('#efe6d3'), 1); b.inputs['Roughness'].default_value = 0.45
    b.inputs['Subsurface Weight'].default_value = 0.4; b.inputs['Subsurface Radius'].default_value = (0.04, 0.02, 0.01)
    FLAME = bpy.data.materials.new('candle_flame'); FLAME.use_nodes = True; nt = FLAME.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (1, 0.62, 0.25, 1); e.inputs['Strength'].default_value = 40
    o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0])
    for i, (z, h) in enumerate(((-10.05, 0.3), (-9.82, 0.2), (-9.62, 0.24), (-4.15, 0.26), (-3.92, 0.18))):
        x = WX + 0.6
        cylinder(f'cs_base{i}', 0.055, 0.06, 0.012, T(x, 0.426, z), BRASS, 40)
        cylinder(f'cs_stem{i}', 0.018, 0.022, 0.06, T(x, 0.46, z), BRASS, 24)
        cylinder(f'cs_cup{i}', 0.045, 0.03, 0.025, T(x, 0.5, z), BRASS, 32)
        cylinder(f'candle{i}', 0.034, 0.034, h, T(x, 0.512 + h / 2, z), WAX, 40, bevel=0.003)
        tube(f'wick{i}', [T(x, 0.512 + h, z), T(x, 0.512 + h + 0.008, z), T(x + 0.002, 0.512 + h + 0.014, z)], 0.0012, ML.plain('wick', (0.02, 0.02, 0.02), 0.9))
        sphere(f'flame{i}', 0.008, T(x, 0.512 + h + 0.03, z), FLAME, scale=(0.75, 0.75, 2.2), segs=16, rings=10)
        light(f'candle_light{i}', 'POINT', T(x, 0.512 + h + 0.04, z), 1.6, (1.0, 0.6, 0.28), size=0.01)
    # stockings: a puffy knitted outline with a contrasting cuff, toes pointing toward the window
    outline = [(-0.075, 0.0), (0.075, 0.0), (0.078, -0.27), (0.11, -0.305), (0.17, -0.325), (0.205, -0.355), (0.21, -0.39), (0.19, -0.42),
               (0.14, -0.437), (0.02, -0.437), (-0.05, -0.425), (-0.085, -0.39), (-0.088, -0.3)]
    for k, (dz, body, cuff) in enumerate(((-0.5, 'knit_wine', 'knit_cream'), (0.0, 'knit_green', 'knit_cream'), (0.5, 'knit_cream', 'knit_wine'))):
        bm = bmesh.new(); vs = [bm.verts.new((0, x, y)) for x, y in outline]; f = bm.faces.new(vs)
        ex = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=Vector((0.045, 0, 0)), verts=[v for v in ex['geom'] if isinstance(v, bmesh.types.BMVert)])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        ob = obj_from_bm(f'stocking{k}', bm, ML.material(body), uv=True)
        add_bevel(ob, 0.02, 4); subsurf(ob, 2)
        ob.location = T(WX + 0.79, 1.82, FZ + dz)
        cf = cuboid(f'stocking{k}_cuff', (0.06, 0.19, 0.1), T(WX + 0.81, 1.79, FZ + dz), ML.material(cuff), bevel=0.025, segs=4)
        hk = tube(f'stocking{k}_hook', [T(WX + 0.78, 1.87, FZ + dz), T(WX + 0.83, 1.88, FZ + dz), T(WX + 0.84, 1.84, FZ + dz)], 0.004, BRASS)
