"""A full Christmas tree from fir-frond cards on whorled branches, with warm lights, baubles, a wine velvet
ribbon, a brass star and wrapped presents."""
import math, random, bpy, bmesh
from mathutils import Vector, Matrix, Euler, Quaternion
import matlib_bpy as ML
from common import *

TX, TZ = 12.05, -10.25          # three.js x, z
R = random.Random(11)

def card_quad(bm, lay, m, w, l):
    vs = [bm.verts.new(m @ Vector(p)) for p in ((-w / 2, 0, 0), (w / 2, 0, 0), (w / 2, l, 0), (-w / 2, l, 0))]
    f = bm.faces.new(vs)
    for loop, uv in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))): loop[lay].uv = uv
    return f

def build(sc):
    FIR = ML.material('fir'); BRASS = ML.material('brass'); VW = ML.material('velvet_wine'); VG = ML.material('velvet_green')
    BARK = ML.plain('bark', ML.srgb('#4a3626'), 0.9)
    base = T(TX, 0, TZ)
    # planter and trunk
    cylinder('tree_planter', 0.36, 0.3, 0.34, base + Vector((0, 0, 0.17)), ML.plain('planter', ML.srgb('#e9e2d6'), 0.5), 64, bevel=0.01)
    cylinder('tree_soil', 0.33, 0.33, 0.01, base + Vector((0, 0, 0.335)), ML.plain('soil', ML.srgb('#2d241d'), 1.0), 48)
    cylinder('tree_trunk', 0.06, 0.02, 3.45, base + Vector((0, 0, 0.34 + 1.72)), BARK, 16)
    bm = bmesh.new(); lay = bm.loops.layers.uv.verify()
    twig = bmesh.new()
    tips = []
    h0, h1, rmax = 0.55, 3.55, 1.3
    h = h0; whorl = 0
    while h < h1:
        f = (h - h0) / (h1 - h0)
        rad = rmax * (1 - f) ** 1.05 + 0.08
        n = max(4, int(9 - 4 * f))
        a0 = R.uniform(0, 6.28)
        for k in range(n):
            a = a0 + k * 2 * math.pi / n + R.uniform(-0.2, 0.2)
            L = rad * R.uniform(0.85, 1.08)
            droop = -0.25 + 0.55 * f + R.uniform(-0.08, 0.08)       # lower branches sag, upper ones lift
            d = Vector((math.cos(a), math.sin(a), droop)).normalized()
            start = base + Vector((0, 0, h))
            end = start + d * L
            # twig
            mid = start + d * L * 0.5 + Vector((0, 0, -0.04 * (1 - f)))
            seg = end - start; m = Matrix.Translation((start + end) / 2) @ seg.to_track_quat('Y', 'Z').to_matrix().to_4x4() @ Matrix.Diagonal((0.012, seg.length, 0.012, 1))
            bmesh.ops.create_cube(twig, size=1.0, matrix=m)
            # cards: a main frond along the branch and side fronds splaying out, with a little roll
            for c in range(3 + int(L * 4)):
                t = R.uniform(0.0, 0.75) if c else 0.0
                p = start + d * L * t
                side = Vector((-math.sin(a), math.cos(a), 0))
                yaw = R.uniform(-0.7, 0.7) if c else R.uniform(-0.1, 0.1)
                dir_ = (d * math.cos(yaw) + side * math.sin(yaw)).normalized()
                q = dir_.to_track_quat('Y', 'Z')
                q = q @ Quaternion((0, 1, 0), R.uniform(-0.5, 0.5))      # roll about the frond
                ln = (L * (1 - t) + 0.12) * R.uniform(0.75, 1.0)
                w = ln * R.uniform(0.62, 0.8)
                card_quad(bm, lay, Matrix.Translation(p) @ q.to_matrix().to_4x4(), w, ln)
            tips.append((end, d, f))
        # filler fronds near the trunk so the tree reads full
        for k in range(5):
            a = R.uniform(0, 6.28); d = Vector((math.cos(a), math.sin(a), R.uniform(-0.3, 0.6))).normalized()
            p = base + Vector((0, 0, h + R.uniform(-0.08, 0.08)))
            card_quad(bm, lay, Matrix.Translation(p) @ d.to_track_quat('Y', 'Z').to_matrix().to_4x4() @ Matrix.Rotation(R.uniform(-1, 1), 4, 'Y'), 0.35 * (1 - f) + 0.15, 0.45 * (1 - f) + 0.2)
        h += R.uniform(0.15, 0.2) * (1 - 0.3 * f); whorl += 1
    # a leader at the top
    for k in range(6):
        a = k * 1.05; d = Vector((math.cos(a) * 0.25, math.sin(a) * 0.25, 1)).normalized()
        card_quad(bm, lay, Matrix.Translation(base + Vector((0, 0, 3.4))) @ d.to_track_quat('Y', 'Z').to_matrix().to_4x4() @ Matrix.Rotation(a, 4, 'Y'), 0.16, 0.36)
    fo = obj_from_bm('tree_foliage', bm, FIR, uv=False)
    obj_from_bm('tree_twigs', twig, BARK, uv=False)
    # lights along the branches, mostly toward the tips
    LED = bpy.data.materials.get('fairy') or bpy.data.materials.new('fairy')
    LED.use_nodes = True; nt = LED.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (1.0, 0.72, 0.4, 1); e.inputs['Strength'].default_value = 26
    o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0])
    lb = bmesh.new()
    for i in range(520):
        end, d, f = tips[R.randrange(len(tips))]
        t = R.uniform(0.35, 1.0)
        start = end - d * (end - base).length * 0.0
        p = base + (end - base) * t + Vector((R.uniform(-0.05, 0.05), R.uniform(-0.05, 0.05), R.uniform(0.0, 0.06)))
        bmesh.ops.create_icosphere(lb, subdivisions=1, radius=0.0065, matrix=Matrix.Translation(p))
    obj_from_bm('tree_lights', lb, LED, uv=False)
    for i, z in enumerate((0.9, 1.6, 2.3, 3.0)):
        light(f'tree_glow{i}', 'POINT', base + Vector((0, 0, z)), 9 - i * 1.5, kelvin(2500), size=0.4)
    # baubles: cream ceramic, champagne, wine; each with a small brass cap
    CREAM = ML.plain('bauble_cream', ML.srgb('#efe8da'), 0.18)
    CHAMP = ML.plain('bauble_champ', ML.srgb('#cdb07a'), 0.22, 1.0)
    WINE = ML.plain('bauble_wine', ML.srgb('#6d1f2c'), 0.2)
    bb = {m.name: bmesh.new() for m in (CREAM, CHAMP, WINE)}; caps = bmesh.new()
    for i in range(70):
        end, d, f = tips[R.randrange(len(tips))]
        t = R.uniform(0.7, 0.95); p = base + (end - base) * t - Vector((0, 0, 0.07))
        r = R.uniform(0.032, 0.055) * (1.1 - 0.4 * f)
        m = [CREAM, CHAMP, WINE][i % 3]
        bmesh.ops.create_uvsphere(bb[m.name], u_segments=24, v_segments=14, radius=r, matrix=Matrix.Translation(p))
        bmesh.ops.create_cone(caps, cap_ends=True, segments=12, radius1=r * 0.28, radius2=r * 0.28, depth=r * 0.3, matrix=Matrix.Translation(p + Vector((0, 0, r * 0.98))))
    for m in (CREAM, CHAMP, WINE): obj_from_bm('baubles_' + m.name, bb[m.name], m, smooth=True, uv=False)
    obj_from_bm('bauble_caps', caps, BRASS, uv=False)
    # a wine velvet ribbon spiralling down, lying on the outside of the cone
    rb = bmesh.new(); lay2 = rb.loops.layers.uv.verify(); prev = None; N = 520
    for i in range(N + 1):
        t = i / N; z = 3.25 - t * 2.75; f = (z - h0) / (h1 - h0)
        rad = rmax * (1 - f) ** 1.05 + 0.12; a = t * math.pi * 2 * 3.0
        c = base + Vector((math.cos(a) * rad, math.sin(a) * rad, z + 0.03 * math.sin(t * 60)))
        out = Vector((math.cos(a), math.sin(a), 0.35)).normalized(); tang = Vector((-math.sin(a), math.cos(a), -0.15)).normalized()
        up = out.cross(tang).normalized()
        v1, v2 = rb.verts.new(c + up * 0.026), rb.verts.new(c - up * 0.026)
        if prev:
            fc = rb.faces.new((prev[0], prev[1], v2, v1))
            for loop, uv in zip(fc.loops, ((t * 20, 0), (t * 20, 0.07), (t * 20, 0.07), (t * 20, 0))): loop[lay2].uv = uv
        prev = (v1, v2)
    ro = obj_from_bm('tree_ribbon', rb, VW, smooth=True, uv=False); ro.modifiers.new('s', 'SOLIDIFY').thickness = 0.003
    # brass star
    sh = []
    for i in range(10):
        a = math.pi / 2 + i * math.pi / 5; r = 0.17 if i % 2 == 0 else 0.07
        sh.append((math.cos(a) * r, math.sin(a) * r))
    sb = bmesh.new(); vs = [sb.verts.new((x, 0, y)) for x, y in sh]; fc = sb.faces.new(vs)
    ex = bmesh.ops.extrude_face_region(sb, geom=[fc]); bmesh.ops.translate(sb, vec=Vector((0, 0.03, 0)), verts=[v for v in ex['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(sb, faces=sb.faces)
    st = obj_from_bm('tree_star', sb, ML.plain('star_brass', ML.srgb('#d8bd86'), 0.22, 1.0), uv=False); st.location = base + Vector((0, -0.015, 3.78)); add_bevel(st, 0.006, 2)
    light('star_light', 'POINT', base + Vector((0, -0.25, 3.75)), 3, kelvin(2600), size=0.1)
    # presents
    KR, PAPER = ML.material('kraft'), ML.plain('gift_cream', ML.srgb('#ece5d6'), 0.6)
    gifts = [((11.1, -9.3), 0.42, 0.3, KR, VG, 0.3), ((12.8, -9.15), 0.34, 0.28, VG, VW, -0.2), ((11.85, -8.95), 0.28, 0.22, PAPER, VW, 0.5),
             ((13.05, -9.85), 0.3, 0.36, KR, VW, 0.1), ((11.45, -8.65), 0.22, 0.16, VW, BRASS, -0.4), ((12.45, -8.75), 0.36, 0.14, KR, VG, 0.15)]
    for i, ((x, z), s, hgt, body, rib, rot) in enumerate(gifts):
        objs = [cuboid(f'gift{i}', (s, s * 0.85, hgt), (0, 0, hgt / 2), body, bevel=0.004)]
        objs.append(cuboid(f'gift{i}_r1', (s + 0.006, 0.045, hgt + 0.006), (0, 0, hgt / 2), rib))
        objs.append(cuboid(f'gift{i}_r2', (0.045, s * 0.85 + 0.006, hgt + 0.006), (0, 0, hgt / 2), rib))
        for k, a in enumerate((0.6, -0.6)):
            lp = sphere(f'gift{i}_bow{k}', 0.05, Vector((math.cos(a) * 0.045 * (1 if k else -1), 0, hgt + 0.03)), rib, scale=(1.0, 0.45, 0.6))
            lp.rotation_euler = (0, a, 0); objs.append(lp)
        objs.append(sphere(f'gift{i}_knot', 0.022, Vector((0, 0, hgt + 0.012)), rib))
        bpy.context.view_layer.update()
        M_ = Matrix.Translation(T(x, 0, z)) @ Matrix.Rotation(rot, 4, 'Z')
        for o in objs: o.matrix_world = M_ @ o.matrix_world


def felt(name, lo, hi, sheen=0.6, bump=0.25, scale=38):
    """A soft matte green with a darker underside and a faint needle bump: the stylized tree's surface."""
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; b = N['Principled BSDF']
    tc = N.new('ShaderNodeTexCoord'); sep = N.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Generated'], sep.inputs[0])
    mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs['A'].default_value = (*ML.srgb(lo), 1); mx.inputs['B'].default_value = (*ML.srgb(hi), 1)
    nt.links.new(sep.outputs['Z'], mx.inputs['Factor']); nt.links.new(mx.outputs['Result'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.85; b.inputs['Sheen Weight'].default_value = sheen; b.inputs['Sheen Roughness'].default_value = 0.4
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = scale; nz.inputs['Detail'].default_value = 2
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; nt.links.new(nz.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m

def build_stylized(sc):
    BRASS = ML.material('brass'); VW = ML.material('velvet_wine'); VG = ML.material('velvet_green')
    base = T(TX, 0, TZ)
    cylinder('tree_planter', 0.36, 0.3, 0.34, base + Vector((0, 0, 0.17)), ML.plain('planter', ML.srgb('#e9e2d6'), 0.5), 64, bevel=0.015)
    cylinder('tree_trunk', 0.06, 0.05, 0.4, base + Vector((0, 0, 0.5)), ML.plain('bark', ML.srgb('#5a4330'), 0.9), 16)
    GREEN = felt('tree_felt', '#1b3a2a', '#335d43')
    tiers = [(0.48, 0.8, 1.22), (0.8, 0.78, 1.1), (1.12, 0.76, 0.97), (1.44, 0.74, 0.84), (1.75, 0.72, 0.71), (2.05, 0.7, 0.58), (2.35, 0.66, 0.46), (2.64, 0.62, 0.34), (2.92, 0.6, 0.22)]
    def radius_at(z):
        best = 0.0
        for z0, h, r in tiers:
            if z0 <= z <= z0 + h: best = max(best, r * (1 - (z - z0) / h))
        return best
    for i, (z0, h, r) in enumerate(tiers):
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=64, radius1=r, radius2=0.02, depth=h)
        ph = R.uniform(0, 6.28)
        for v in bm.verts:
            if v.co.z < -h / 2 + 1e-4:
                a = math.atan2(v.co.y, v.co.x); k = 1 + 0.045 * math.sin(14 * a + ph)
                v.co.x *= k; v.co.y *= k; v.co.z -= 0.03 * (0.5 + 0.5 * math.sin(14 * a + ph))
        ob = obj_from_bm(f'tree_tier{i}', bm, GREEN, smooth=True, uv=False); ob.location = base + Vector((0, 0, z0 + h / 2))
        ob.rotation_euler = (0, 0, R.uniform(0, 6.28)); subsurf(ob, 1)
    LED = bpy.data.materials.get('fairy') or bpy.data.materials.new('fairy')
    LED.use_nodes = True; nt = LED.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (1.0, 0.74, 0.42, 1); e.inputs['Strength'].default_value = 22
    o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0])
    lb = bmesh.new()
    for i in range(520):
        z = R.uniform(0.55, 3.45); a = R.uniform(0, 6.28); rr = radius_at(z) + 0.012
        if rr < 0.05: continue
        bmesh.ops.create_icosphere(lb, subdivisions=1, radius=0.009, matrix=Matrix.Translation(base + Vector((math.cos(a) * rr, math.sin(a) * rr, z))))
    obj_from_bm('tree_lights', lb, LED, uv=False)
    for i, z in enumerate((0.9, 1.6, 2.3, 3.0)):
        light(f'tree_glow{i}', 'POINT', base + Vector((0, 0, z)) + Vector((0, -0.5, 0)), 8 - i * 1.5, kelvin(2500), size=0.4)
    CREAM = ML.plain('bauble_cream', ML.srgb('#efe8da'), 0.15)
    CHAMP = ML.plain('bauble_champ', ML.srgb('#d2b47c'), 0.2, 1.0)
    WINE = ML.plain('bauble_wine', ML.srgb('#7a2232'), 0.15)
    bb = {m.name: bmesh.new() for m in (CREAM, CHAMP, WINE)}; caps = bmesh.new()
    for i in range(44):
        z = R.uniform(0.6, 3.3); a = R.uniform(0, 6.28); rr = radius_at(z)
        if rr < 0.12: continue
        r = R.uniform(0.035, 0.055) * (0.7 + 0.3 * rr / 1.25); p = base + Vector((math.cos(a) * (rr + r * 0.4), math.sin(a) * (rr + r * 0.4), z - 0.05))
        m = [CREAM, CHAMP, WINE][i % 3]
        bmesh.ops.create_uvsphere(bb[m.name], u_segments=24, v_segments=14, radius=r, matrix=Matrix.Translation(p))
        bmesh.ops.create_cone(caps, cap_ends=True, segments=12, radius1=r * 0.3, radius2=r * 0.3, depth=r * 0.3, matrix=Matrix.Translation(p + Vector((0, 0, r * 0.98))))
    for m in (CREAM, CHAMP, WINE): obj_from_bm('baubles_' + m.name, bb[m.name], m, smooth=True, uv=False)
    obj_from_bm('bauble_caps', caps, BRASS, uv=False)
    rb = bmesh.new(); prev = None; N = 480
    for i in range(N + 1):
        t = i / N; z = 3.2 - t * 2.6; a = t * math.pi * 2 * 2.7
        rad = radius_at(z) + 0.03
        c = base + Vector((math.cos(a) * rad, math.sin(a) * rad, z))
        out = Vector((math.cos(a), math.sin(a), 0.4)).normalized(); tang = Vector((-math.sin(a), math.cos(a), -0.12)).normalized()
        up = out.cross(tang).normalized()
        v1, v2 = rb.verts.new(c + up * 0.03), rb.verts.new(c - up * 0.03)
        if prev: rb.faces.new((prev[0], prev[1], v2, v1))
        prev = (v1, v2)
    ro = obj_from_bm('tree_ribbon', rb, VW, smooth=True, uv=False); ro.modifiers.new('s', 'SOLIDIFY').thickness = 0.006
    sh = []
    for i in range(10):
        a = math.pi / 2 + i * math.pi / 5; r = 0.19 if i % 2 == 0 else 0.08
        sh.append((math.cos(a) * r, math.sin(a) * r))
    sb = bmesh.new(); vs = [sb.verts.new((x, 0, y)) for x, y in sh]; fc = sb.faces.new(vs)
    ex = bmesh.ops.extrude_face_region(sb, geom=[fc]); bmesh.ops.translate(sb, vec=Vector((0, 0.04, 0)), verts=[v for v in ex['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(sb, faces=sb.faces)
    STAR = bpy.data.materials.new('star_glow'); STAR.use_nodes = True; b = STAR.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*ML.srgb('#e3c78f'), 1); b.inputs['Metallic'].default_value = 0.8; b.inputs['Roughness'].default_value = 0.25
    b.inputs['Emission Color'].default_value = (1, 0.8, 0.5, 1); b.inputs['Emission Strength'].default_value = 3.0
    st = obj_from_bm('tree_star', sb, STAR, uv=False); st.location = base + Vector((0, -0.02, 3.66)); add_bevel(st, 0.01, 3)
    light('star_light', 'POINT', base + Vector((0, -0.3, 3.62)), 4, kelvin(2600), size=0.1)
    KR, PAPER = ML.material('kraft'), ML.plain('gift_cream', ML.srgb('#ece5d6'), 0.6)
    gifts = [((11.1, -9.3), 0.42, 0.3, KR, VG, 0.3), ((12.8, -9.15), 0.34, 0.28, VG, VW, -0.2), ((11.85, -8.95), 0.28, 0.22, PAPER, VW, 0.5),
             ((13.05, -9.85), 0.3, 0.36, KR, VW, 0.1), ((11.45, -8.65), 0.22, 0.16, VW, BRASS, -0.4), ((12.45, -8.75), 0.36, 0.14, KR, VG, 0.15)]
    for i, ((x, z), s, hgt, body, rib, rot) in enumerate(gifts):
        objs = [cuboid(f'gift{i}', (s, s * 0.85, hgt), (0, 0, hgt / 2), body, bevel=0.012, segs=3)]
        objs.append(cuboid(f'gift{i}_r1', (s + 0.008, 0.05, hgt + 0.008), (0, 0, hgt / 2), rib, bevel=0.004))
        objs.append(cuboid(f'gift{i}_r2', (0.05, s * 0.85 + 0.008, hgt + 0.008), (0, 0, hgt / 2), rib, bevel=0.004))
        for k, a in enumerate((0.6, -0.6)):
            lp = sphere(f'gift{i}_bow{k}', 0.055, Vector((math.cos(a) * 0.05 * (1 if k else -1), 0, hgt + 0.035)), rib, scale=(1.0, 0.5, 0.62))
            lp.rotation_euler = (0, a, 0); objs.append(lp)
        objs.append(sphere(f'gift{i}_knot', 0.025, Vector((0, 0, hgt + 0.015)), rib))
        bpy.context.view_layer.update()
        M_ = Matrix.Translation(T(x, 0, z)) @ Matrix.Rotation(rot, 4, 'Z')
        for o in objs: o.matrix_world = M_ @ o.matrix_world
