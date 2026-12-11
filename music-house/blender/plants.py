"""A fiddle-leaf fig by the glass and a bowl of paperwhites on the bench."""
import math, random, bpy, bmesh
from mathutils import Vector, Matrix, Quaternion, Euler
import matlib_bpy as ML
from common import *

R = random.Random(31)
WX = 3.625

def leaf_material():
    m = bpy.data.materials.get('leaf_fig')
    if m: return m
    m = bpy.data.materials.new('leaf_fig'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; b = N['Principled BSDF']
    tc = N.new('ShaderNodeTexCoord'); sep = N.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['UV'], sep.inputs[0])
    # a pale midrib and side veins over a deep green
    ab = N.new('ShaderNodeMath'); ab.operation = 'ABSOLUTE'; sub = N.new('ShaderNodeMath'); sub.operation = 'SUBTRACT'; sub.inputs[1].default_value = 0.5
    nt.links.new(sep.outputs['X'], sub.inputs[0]); nt.links.new(sub.outputs[0], ab.inputs[0])
    vein = N.new('ShaderNodeMath'); vein.operation = 'LESS_THAN'; vein.inputs[1].default_value = 0.012; nt.links.new(ab.outputs[0], vein.inputs[0])
    wave = N.new('ShaderNodeTexWave'); wave.wave_type = 'BANDS'; wave.inputs['Scale'].default_value = 7; wave.inputs['Distortion'].default_value = 1.5
    mp = N.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, 0, 0.9); nt.links.new(tc.outputs['UV'], mp.inputs['Vector']); nt.links.new(mp.outputs[0], wave.inputs['Vector'])
    side = N.new('ShaderNodeMath'); side.operation = 'GREATER_THAN'; side.inputs[1].default_value = 0.93; nt.links.new(wave.outputs['Fac'], side.inputs[0])
    mx = N.new('ShaderNodeMath'); mx.operation = 'MAXIMUM'; nt.links.new(vein.outputs[0], mx.inputs[0]); nt.links.new(side.outputs[0], mx.inputs[1])
    col = N.new('ShaderNodeMix'); col.data_type = 'RGBA'; col.inputs['A'].default_value = (*ML.srgb('#2c4a26'), 1); col.inputs['B'].default_value = (*ML.srgb('#7a9a5c'), 1)
    nt.links.new(mx.outputs[0], col.inputs['Factor']); nt.links.new(col.outputs['Result'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.38; b.inputs['Subsurface Weight'].default_value = 0.1
    return m

def leaf(bm, lay, m, L, W):
    """Violin-shaped leaf, folded slightly along the midrib, cupped at the tip."""
    nu, nv = 6, 10
    vs = {}
    for j in range(nv + 1):
        t = j / nv
        half = W / 2 * (0.35 + 0.65 * math.sin(math.pi * min(1, t * 1.15)) ** 0.8) * (1 - 0.25 * math.exp(-((t - 0.45) / 0.12) ** 2))
        for i in range(nu + 1):
            s = i / nu * 2 - 1
            x = s * half; y = t * L; z = abs(s) * half * 0.35 - 0.04 * L * t * t
            vs[(i, j)] = bm.verts.new(m @ Vector((x, y, z)))
    for j in range(nv):
        for i in range(nu):
            f = bm.faces.new((vs[(i, j)], vs[(i + 1, j)], vs[(i + 1, j + 1)], vs[(i, j + 1)]))
            for loop, (a, b) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): loop[lay].uv = (a / nu, b / nv)

def fig(x, z, s):
    base = T(x, 0, z)
    cylinder('fig_pot', 0.25 * s / 1.35, 0.21 * s / 1.35, 0.5, base + Vector((0, 0, 0.25)), ML.plain('pot_charcoal', ML.srgb('#2f2f31'), 0.55), 64, bevel=0.01)
    cylinder('fig_soil', 0.23 * s / 1.35, 0.23 * s / 1.35, 0.01, base + Vector((0, 0, 0.495)), ML.plain('soil', ML.srgb('#2d241d'), 1.0), 32)
    BARK = ML.plain('fig_bark', ML.srgb('#6b5a48'), 0.8)
    stems = [[base + Vector((0, 0, 0.5)), base + Vector((0.05, -0.03, 1.1)), base + Vector((0.02, 0.04, 1.6)), base + Vector((0.08, 0.02, 2.05))],
             [base + Vector((0.03, 0, 1.15)), base + Vector((0.25, -0.1, 1.45)), base + Vector((0.38, -0.12, 1.7))],
             [base + Vector((0.02, 0.02, 1.4)), base + Vector((-0.22, 0.12, 1.65)), base + Vector((-0.3, 0.16, 1.85))]]
    for i, st in enumerate(stems): tube(f'fig_stem{i}', st, 0.022 if i == 0 else 0.013, BARK)
    bm = bmesh.new(); lay = bm.loops.layers.uv.verify()
    for st in stems:
        for k in range(14 if st is stems[0] else 8):
            t = R.uniform(0.35 if st is stems[0] else 0.2, 1.0)
            seg = min(int(t * (len(st) - 1)), len(st) - 2); f = t * (len(st) - 1) - seg
            p = st[seg].lerp(st[seg + 1], f)
            a = R.uniform(0, 6.28); out = Vector((math.cos(a), math.sin(a), R.uniform(-0.1, 0.9))).normalized()
            q = out.to_track_quat('Y', 'Z') @ Quaternion((0, 1, 0), R.uniform(-0.6, 0.6))
            L = R.uniform(0.22, 0.34); leaf(bm, lay, Matrix.Translation(p + out * 0.03) @ q.to_matrix().to_4x4(), L, L * R.uniform(0.62, 0.75))
    obj_from_bm('fig_leaves', bm, leaf_material(), smooth=True, uv=False).modifiers.new('s', 'SOLIDIFY').thickness = 0.002

def paperwhites(x, z):
    base = T(x, 0.42, z)
    cylinder('pw_bowl', 0.15, 0.1, 0.08, base + Vector((0, 0, 0.04)), ML.plain('stone_bowl', ML.srgb('#cfc8bc'), 0.6), 48, bevel=0.01)
    peb = bmesh.new()
    for i in range(40):
        a = R.uniform(0, 6.28); r = R.uniform(0, 0.12)
        bmesh.ops.create_icosphere(peb, subdivisions=2, radius=R.uniform(0.012, 0.02), matrix=Matrix.Translation(base + Vector((math.cos(a) * r, math.sin(a) * r, 0.078))) @ Matrix.Diagonal((1, 0.8, 0.6, 1)))
    obj_from_bm('pw_pebbles', peb, ML.plain('pebble', ML.srgb('#efebe4'), 0.5), smooth=True, uv=False)
    STALK = ML.plain('stalk', ML.srgb('#4f6b3a'), 0.5); PET = ML.plain('petal', ML.srgb('#f6f3ec'), 0.5); CUP = ML.plain('corona', ML.srgb('#e9c46a'), 0.5)
    pbm, cbm = bmesh.new(), bmesh.new()
    for k in range(7):
        a = R.uniform(0, 6.28); r = R.uniform(0, 0.06); hgt = R.uniform(0.32, 0.46)
        b0 = base + Vector((math.cos(a) * r, math.sin(a) * r, 0.08)); top = b0 + Vector((R.uniform(-0.04, 0.04), R.uniform(-0.04, 0.04), hgt))
        tube(f'pw_stalk{k}', [b0, b0.lerp(top, 0.5), top], 0.0035, STALK)
        tube(f'pw_leaf{k}', [b0, b0.lerp(top, 0.45) + Vector((R.uniform(-0.05, 0.05), R.uniform(-0.05, 0.05), 0)), top + Vector((R.uniform(-0.08, 0.08), R.uniform(-0.08, 0.08), -0.1))], 0.004, STALK)
        for fl in range(R.randint(3, 6)):
            d = Vector((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-0.2, 0.6))).normalized(); c = top + d * 0.035
            q = d.to_track_quat('Z', 'Y')
            for pk in range(6):
                ang = pk * math.pi / 3; m = Matrix.Translation(c) @ q.to_matrix().to_4x4() @ Matrix.Rotation(ang, 4, 'Z') @ Matrix.Translation((0.011, 0, 0)) @ Matrix.Diagonal((0.011, 0.007, 0.0015, 1))
                bmesh.ops.create_uvsphere(pbm, u_segments=8, v_segments=6, radius=1.0, matrix=m)
            bmesh.ops.create_cone(cbm, cap_ends=True, segments=10, radius1=0.004, radius2=0.006, depth=0.006, matrix=Matrix.Translation(c + d * 0.003) @ q.to_matrix().to_4x4())
    obj_from_bm('pw_petals', pbm, PET, smooth=True, uv=False); obj_from_bm('pw_coronas', cbm, CUP, smooth=True, uv=False)

def build(sc):
    fig(12.9, -8.15, 1.15)
    paperwhites(WX + 0.72, -3.2)
