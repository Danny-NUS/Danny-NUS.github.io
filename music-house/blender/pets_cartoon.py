"""The three pets as rounded cartoon characters for the web page: big round heads, short legs, a chunky bean
of a body, clean colour blocks (drawn on the page from a few soft shape masks), glossy oval eyes with a
glint, a small nose and a little mouth. Same skeleton and clips as the realistic pets, so the page's walking,
looking and calling still work.
usage: python3 pets_cartoon.py -- <outdir> [golden collie cat]"""
import sys, os, json, math
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import bpy, bmesh
import numpy as np
from mathutils import Vector, Matrix, Euler

OUT = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else str(Path(__file__).resolve().parents[2] / 'house' / 'pets')
os.makedirs(OUT, exist_ok=True)
FPS = 24
V = Vector


def P():
    from pets_toy import E_, C_, K_, tail
    return E_, C_, K_, tail


# ------------------------------------------------------------------ the three designs (Blender axes: +x forward, +z up, +y to the left)
def golden():
    E_, C_, K_, tail = P()
    parts = [E_((0.0, 0, 0.30), (0.25, 0.15, 0.15)), E_((0.13, 0, 0.31), (0.14, 0.145, 0.16)), E_((-0.15, 0, 0.31), (0.13, 0.14, 0.14)),
             C_((0.14, 0, 0.36), (0.23, 0, 0.45), 0.095),
             E_((0.27, 0, 0.51), (0.17, 0.165, 0.155)), E_((0.32, 0, 0.455), (0.12, 0.13, 0.1)),
             E_((0.41, 0, 0.455), (0.085, 0.078, 0.062))]
    for s in (-1, 1):
        parts += [E_((0.235, s * 0.155, 0.46), (0.065, 0.034, 0.115), (s * 0.3, 0.15, 0)),
                  C_((0.15, s * 0.08, 0.26), (0.16, s * 0.08, 0.06), 0.052), E_((0.185, s * 0.08, 0.035), (0.058, 0.047, 0.036)),
                  E_((-0.16, s * 0.088, 0.25), (0.095, 0.062, 0.095)), C_((-0.17, s * 0.088, 0.23), (-0.17, s * 0.088, 0.06), 0.05),
                  E_((-0.145, s * 0.088, 0.035), (0.058, 0.047, 0.036))]
    parts += tail([(-0.25, 0, 0.35), (-0.35, 0, 0.42), (-0.43, 0, 0.46), (-0.49, 0, 0.45)], 0.045, 0.06)
    parts += [E_((-0.47, 0, 0.455), (0.075, 0.06, 0.06), (0, -0.3, 0))]
    joints = spine((0.30, 0.15, 0.24, 0.45, 0.44), head=((0.25, 0.44), (0.45, 0.46)),
                   tail=[(-0.25, 0.35), (-0.35, 0.42), (-0.43, 0.46), (-0.5, 0.45)],
                   ears=((0.23, 0.14, 0.53), (0.235, 0.165, 0.40)),
                   front=(0.15, 0.08, 0.27), hind=(-0.165, 0.088, 0.28))
    face = dict(eye=dict(out=(0.85, 0.32, 0.535), into=(0.27, 0.062, 0.52), r=0.03, kind='dog'),
                nose=dict(out=(0.9, 0, 0.475), into=(0.4, 0, 0.47), r=0.026, colour='#3a2418'),
                mouth=True)
    masks = [dict(c=(0.0, 0, 0.16), r=(0.24, 0.13, 0.06), col='#f6d9a0', soft=0.3),       # belly
             dict(c=(0.215, 0, 0.30), r=(0.085, 0.11, 0.13), col='#f6d9a0', soft=0.14),    # chest
             dict(c=(0.415, 0, 0.445), r=(0.105, 0.095, 0.08), col='#f8e2b0', soft=0.1), # muzzle
             dict(c=(0.0, 0, 0.0), r=(2.0, 2.0, 0.07), col='#f8e2b0', soft=0.14),         # paws
             dict(c=(-0.49, 0, 0.455), r=(0.08, 0.08, 0.08), col='#f3cf8a', soft=0.4),    # tail tip
             dict(c=(0.235, 0.155, 0.46), r=(0.075, 0.05, 0.125), col='#b8681f', soft=0.12),
             dict(c=(0.235, -0.155, 0.46), r=(0.075, 0.05, 0.125), col='#b8681f', soft=0.12),
             dict(c=(0.36, 0.105, 0.47), r=(0.035, 0.03, 0.025), col='#f4a68e', soft=0.95),  # cheeks
             dict(c=(0.36, -0.105, 0.47), r=(0.035, 0.03, 0.025), col='#f4a68e', soft=0.95)]
    return dict(parts=parts, joints=joints, face=face, masks=masks, base='#e8952f', voxel=0.0048)


def collie():
    E_, C_, K_, tail = P()
    parts = [E_((0.0, 0, 0.30), (0.24, 0.135, 0.14)), E_((0.13, 0, 0.31), (0.13, 0.135, 0.15)), E_((-0.14, 0, 0.31), (0.12, 0.13, 0.13)),
             C_((0.13, 0, 0.36), (0.22, 0, 0.45), 0.09), E_((0.17, 0, 0.36), (0.1, 0.12, 0.12)),      # ruff
             E_((0.26, 0, 0.51), (0.155, 0.15, 0.145)),
             E_((0.4, 0, 0.47), (0.1, 0.07, 0.058)), E_((0.47, 0, 0.465), (0.04, 0.045, 0.04))]
    for s in (-1, 1):
        parts += [K_((0.23, s * 0.085, 0.6), (0.0, s * 0.35, 1.0), 0.05, 0.11, 0.04, (1, s * 0.1, -0.3)),
                  C_((0.145, s * 0.075, 0.26), (0.155, s * 0.075, 0.06), 0.048), E_((0.18, s * 0.075, 0.034), (0.055, 0.044, 0.034)),
                  E_((-0.15, s * 0.082, 0.25), (0.088, 0.058, 0.09)), C_((-0.16, s * 0.082, 0.23), (-0.16, s * 0.082, 0.06), 0.047),
                  E_((-0.137, s * 0.082, 0.034), (0.055, 0.044, 0.034))]
    parts += tail([(-0.24, 0, 0.34), (-0.32, 0, 0.3), (-0.37, 0, 0.23), (-0.38, 0, 0.16)], 0.042, 0.055)
    joints = spine((0.30, 0.14, 0.23, 0.45, 0.44), head=((0.24, 0.44), (0.46, 0.465)),
                   tail=[(-0.24, 0.34), (-0.32, 0.3), (-0.37, 0.23), (-0.385, 0.15)],
                   ears=((0.23, 0.085, 0.6), (0.24, 0.12, 0.7)),
                   front=(0.145, 0.075, 0.27), hind=(-0.155, 0.082, 0.28))
    face = dict(eye=dict(out=(0.85, 0.3, 0.545), into=(0.26, 0.058, 0.53), r=0.028, kind='dog'),
                nose=dict(out=(0.95, 0, 0.48), into=(0.45, 0, 0.475), r=0.022, colour='#1d1a1c'),
                mouth=True)
    W = '#f7f3ec'
    masks = [dict(c=(0.0, 0, 0.0), r=(2.0, 2.0, 0.1), col=W, soft=0.12),                 # socks
             dict(c=(0.2, 0, 0.33), r=(0.1, 0.13, 0.15), col=W, soft=0.12),               # chest and collar front
             dict(c=(0.19, 0, 0.42), r=(0.06, 0.15, 0.055), col=W, soft=0.14),             # collar ring
             dict(c=(0.43, 0, 0.455), r=(0.1, 0.09, 0.065), col=W, soft=0.1),            # muzzle
             dict(c=(0.36, 0, 0.56), r=(0.13, 0.022, 0.09), col=W, soft=0.12),            # blaze
             dict(c=(-0.385, 0, 0.15), r=(0.06, 0.06, 0.06), col=W, soft=0.14),            # tail tip
             dict(c=(0.0, 0, 0.17), r=(0.18, 0.11, 0.05), col='#ece6dc', soft=0.4),        # belly
             dict(c=(0.25, 0.1, 0.665), r=(0.03, 0.02, 0.05), col='#d9a6a0', soft=0.3),   # inner ears
             dict(c=(0.25, -0.1, 0.665), r=(0.03, 0.02, 0.05), col='#d9a6a0', soft=0.3),
             dict(c=(0.36, 0.1, 0.475), r=(0.032, 0.028, 0.024), col='#f0a597', soft=0.95),
             dict(c=(0.375, 0.07, 0.6), r=(0.022, 0.02, 0.015), col='#c98a4a', soft=0.3),    # tan brow spots
             dict(c=(0.375, -0.07, 0.6), r=(0.022, 0.02, 0.015), col='#c98a4a', soft=0.3)]
    return dict(parts=parts, joints=joints, face=face, masks=masks, base='#2e2c33', voxel=0.0046)


def cat():
    E_, C_, K_, tail = P()
    parts = [E_((0.0, 0, 0.17), (0.155, 0.095, 0.09)), E_((0.08, 0, 0.18), (0.09, 0.095, 0.1)), E_((-0.09, 0, 0.18), (0.09, 0.095, 0.09)),
             C_((0.09, 0, 0.21), (0.14, 0, 0.26), 0.065),
             E_((0.165, 0, 0.29), (0.11, 0.115, 0.1)), E_((0.18, 0, 0.255), (0.085, 0.125, 0.07)),      # head, cheek fluff
             E_((0.255, 0, 0.262), (0.04, 0.05, 0.032))]
    for s in (-1, 1):
        parts += [K_((0.15, s * 0.06, 0.37), (0.05, s * 0.4, 1.0), 0.04, 0.075),
                  C_((0.08, s * 0.05, 0.16), (0.085, s * 0.05, 0.035), 0.032), E_((0.1, s * 0.05, 0.022), (0.036, 0.03, 0.022)),
                  E_((-0.1, s * 0.058, 0.15), (0.06, 0.042, 0.065)), C_((-0.105, s * 0.058, 0.15), (-0.105, s * 0.058, 0.035), 0.031),
                  E_((-0.09, s * 0.058, 0.022), (0.036, 0.03, 0.022))]
    parts += tail([(-0.15, 0, 0.2), (-0.21, 0, 0.27), (-0.23, 0, 0.36), (-0.2, 0, 0.44)], 0.038, 0.05)
    parts += [E_((-0.205, 0, 0.43), (0.05, 0.05, 0.06))]
    joints = spine((0.17, 0.08, 0.14, 0.26, 0.26), head=((0.14, 0.26), (0.28, 0.27)),
                   tail=[(-0.15, 0.2), (-0.21, 0.27), (-0.23, 0.36), (-0.2, 0.45)],
                   ears=((0.15, 0.06, 0.37), (0.16, 0.09, 0.44)),
                   front=(0.085, 0.05, 0.18), hind=(-0.1, 0.058, 0.19), small=True)
    face = dict(eye=dict(out=(0.7, 0.24, 0.305), into=(0.165, 0.058, 0.295), r=0.026, kind='cat'),
                nose=dict(out=(0.8, 0, 0.275), into=(0.25, 0, 0.27), r=0.012, colour='#e39a9c'),
                mouth=True)
    pt = '#a87c5c'
    masks = [dict(c=(0.25, 0, 0.275), r=(0.06, 0.1, 0.075), col='#dcc2a8', soft=0.9),     # face mask: a soft shadow over the nose and between the eyes
             dict(c=(0.155, 0.075, 0.415), r=(0.05, 0.05, 0.07), col=pt, soft=0.4),          # ears
             dict(c=(0.155, -0.075, 0.415), r=(0.05, 0.05, 0.07), col=pt, soft=0.4),
             dict(c=(-0.21, 0, 0.36), r=(0.06, 0.07, 0.12), col='#b48a6a', soft=0.6),      # tail
             dict(c=(0.0, 0, 0.0), r=(2.0, 2.0, 0.04), col='#ffffff', soft=0.14),           # white mitts
             dict(c=(0.2, 0.072, 0.262), r=(0.022, 0.02, 0.016), col='#f2b2ad', soft=0.95), # cheeks
             dict(c=(0.2, -0.072, 0.262), r=(0.022, 0.02, 0.016), col='#f2b2ad', soft=0.95)]
    return dict(parts=parts, joints=joints, face=face, masks=masks, base='#fbf4ea', voxel=0.0034)


def spine(sp, head, tail, ears, front, hind, small=False):
    """Joint positions for the shared quadruped skeleton, from a few numbers (x, z pairs on the midline)."""
    z, xc, xh, xn, zn = sp
    J = {}
    J['torso'] = (V((0, 0, z)), V((0.06 if not small else 0.04, 0, z)), None)
    J['hips'] = (V((0, 0, z + 0.005)), V((-xh, 0, z + 0.03)), 'torso')
    J['chest'] = (V((0, 0, z + 0.005)), V((xc, 0, z + 0.04)), 'torso')
    J['neck'] = (V((xc, 0, z + 0.04)), V((head[0][0], 0, head[0][1])), 'chest')
    J['head'] = (V((head[0][0], 0, head[0][1])), V((head[1][0], 0, head[1][1])), 'neck')
    tp = [V((x, 0, zz)) for x, zz in tail]
    for i in range(3): J[f'tail{i + 1}'] = (tp[i], tp[i + 1], 'hips' if i == 0 else f'tail{i}')
    k = 0.6 if small else 1.0
    for s, n in ((1, 'L'), (-1, 'R')):
        (ex, ey, ez), (tx, ty, tz) = ears
        J[f'ear.{n}'] = (V((ex, s * ey, ez)), V((tx, s * ty, tz)), 'head')
        fx, fy, fz = front; hx, hy, hz = hind
        J[f'upper.F{n}'] = (V((fx, s * fy, fz)), V((fx + 0.005, s * fy, fz * 0.55)), 'chest')
        J[f'fore.F{n}'] = (V((fx + 0.005, s * fy, fz * 0.55)), V((fx + 0.01, s * fy, 0.04 * k)), f'upper.F{n}')
        J[f'paw.F{n}'] = (V((fx + 0.01, s * fy, 0.04 * k)), V((fx + 0.07 * k, s * fy, 0.018 * k)), f'fore.F{n}')
        J[f'thigh.H{n}'] = (V((hx, s * hy, hz)), V((hx + 0.01, s * hy, hz * 0.6)), 'hips')
        J[f'shin.H{n}'] = (V((hx + 0.01, s * hy, hz * 0.6)), V((hx - 0.025 * k, s * hy, hz * 0.32)), f'thigh.H{n}')
        J[f'meta.H{n}'] = (V((hx - 0.025 * k, s * hy, hz * 0.32)), V((hx - 0.005, s * hy, 0.04 * k)), f'shin.H{n}')
        J[f'paw.H{n}'] = (V((hx - 0.005, s * hy, 0.04 * k)), V((hx + 0.06 * k, s * hy, 0.018 * k)), f'meta.H{n}')
    return J


# ------------------------------------------------------------------ face parts: glossy oval eyes, a nose, a little mouth
def mat(name, hexc, emit=0.0):
    import matlib_bpy as ML
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*ML.srgb(hexc), 1)
    if emit: b.inputs['Emission Color'].default_value = (*ML.srgb(hexc), 1); b.inputs['Emission Strength'].default_value = emit
    return m


def ellipsoid(name, centre, axes, frame_x, frame_z, m):
    """A smooth ellipsoid with semi-axes (a along frame_x, b across, c along frame_z)."""
    from common import coll
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=16, radius=1.0)
    x = V(frame_x).normalized(); zt = V(frame_z); y = zt.cross(x).normalized(); z = x.cross(y).normalized()
    R = Matrix((x, y, z)).transposed()
    for v in bm.verts:
        p = V((v.co.x * axes[0], v.co.y * axes[1], v.co.z * axes[2])); v.co = V(centre) + R @ p
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.materials.append(m)
    ob = bpy.data.objects.new(name, me); coll('pets').objects.link(ob)
    return ob


def face(ob, F, pet):
    from pets_toy import surface
    out = []
    e = F['eye']; r = e['r']
    for s in (-1, 1):
        o = V(e['out']); o.y *= s; i = V(e['into']); i.y *= s
        loc, n = surface(ob, o, i)
        up = V((0, 0, 1))
        c = loc + n * r * 0.18
        if e['kind'] == 'dot':
            n = (n + V((1.4, 0, 0))).normalized()
            out.append(ellipsoid(f'{pet}_eye{s}', c, (r * 0.4, r * 0.95, r * 1.05), n, up, mat('toon_eye_dot', '#3a2820')))
            side = up.cross(n).normalized(); g = c + n * r * 0.4 + up * r * 0.35 + side * r * 0.3
            out.append(ellipsoid(f'{pet}_glint{s}', g, (r * 0.1, r * 0.2, r * 0.22), n, up, mat('toon_glint', '#ffffff')))
            continue
        if e['kind'] == 'cat':
            n = (n + V((1.1, 0, 0))).normalized()           # look straight ahead, not along the cheek's curve (that read as cross-eyed)
            out.append(ellipsoid(f'{pet}_eye{s}', c, (r * 0.42, r * 1.0, r * 1.12), n, up, mat('toon_eye_blue', '#6fa6d8')))
            out.append(ellipsoid(f'{pet}_pupil{s}', c + n * r * 0.22 + V((0, s * r * 0.12, 0)), (r * 0.3, r * 0.4, r * 0.8), n, up, mat('toon_pupil', '#141218')))
        else:
            out.append(ellipsoid(f'{pet}_eye{s}', c, (r * 0.42, r * 0.86, r * 1.12), n, up, mat('toon_eye_dark', '#1a1214')))
        side = up.cross(n).normalized()                          # toward the pet's left for the left eye
        g = c + n * r * 0.42 + up * r * 0.42 - side * s * 0.0 + side * r * 0.28
        out.append(ellipsoid(f'{pet}_glint{s}', g, (r * 0.12, r * 0.27, r * 0.3), n, up, mat('toon_glint', '#ffffff')))
        g2 = c + n * r * 0.42 - up * r * 0.45 - side * r * 0.2
        out.append(ellipsoid(f'{pet}_glint2{s}', g2, (r * 0.08, r * 0.12, r * 0.12), n, up, mat('toon_glint', '#ffffff')))
    nz = F['nose']; loc, n = surface(ob, V(nz['out']), V(nz['into'])); r = nz['r']
    out.append(ellipsoid(f'{pet}_nose', loc + n * r * 0.25, (r * 0.62, r * 1.18, r * 0.8), n, V((0, 0, 1)), mat(f'toon_nose_{pet}', nz['colour'])))
    if F.get('mouth'):
        from common import tube
        # a small 'w' under the nose: two short arcs that meet on the midline
        base = loc - V((0, 0, r * 1.25)); m = mat('toon_mouth', '#3a2620' if pet != 'collie' else '#2a2224')
        for s in (-1, 1):
            pts = []
            for k in range(6):
                t = k / 5; ang = math.pi * t
                q = base + V((0, s * r * 0.95 * (1 - math.cos(ang)) * 0.55, -r * 0.55 * math.sin(ang)))
                qo = q + V((0.3, 0, 0)); ok, hit, hn, _ = ob.ray_cast(qo, V((-1, 0, 0)))
                pts.append(tuple(hit + hn * 0.0025) if ok else tuple(q))
            t_ = tube(f'{pet}_mouth{s}', pts, r * 0.085, m, collection='pets', res=6)
            bpy.context.view_layer.update()
            me = bpy.data.meshes.new_from_object(t_.evaluated_get(bpy.context.evaluated_depsgraph_get()))
            ob2 = bpy.data.objects.new(f'{pet}_mouthm{s}', me); bpy.context.scene.collection.objects.link(ob2)
            bpy.data.objects.remove(t_); out.append(ob2)
    return out


def srgb_lin(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]


def build(pet, info):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for m in list(sys.modules):
        if m in ('pets_rig', 'pets_shell', 'pets_toy', 'pets_semi', 'eyes', 'common', 'matlib_bpy', 'pets', 'pets_web'): del sys.modules[m]
    import pets_rig as PR
    import pets_web as PW
    from pets_toy import body
    if os.environ.get('CHIBI'):
        import pets_chibi as PCH
        D = {'golden': PCH.golden, 'collie': PCH.collie, 'cat': PCH.cat}[pet]()
    else:
        D = {'golden': golden, 'collie': collie, 'cat': cat}[pet]()
    ob = body(f'{pet}_toon', D['parts'], voxel=D['voxel'], smooth=16)
    attach = face(ob, D['face'], pet)
    # thin for the browser, keeping the silhouette smooth
    d = ob.modifiers.new('thin', 'DECIMATE'); d.ratio = min(1.0, 7000 / max(1, len(ob.data.polygons) * 2))
    bpy.context.view_layer.update()
    me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    ob.modifiers.clear(); old = ob.data; ob.data = me2; bpy.data.meshes.remove(old)
    ob.data.polygons.foreach_set('use_smooth', [True] * len(ob.data.polygons))
    base = srgb_lin(D['base'])
    ca = ob.data.color_attributes.new('fur', 'FLOAT_COLOR', 'POINT')
    ca.data.foreach_set('color', [x for _ in ob.data.vertices for x in (*base, 0.0)])
    ob.data.color_attributes.active_color = ca; ob.data.color_attributes.render_color_index = 0
    ob.data.materials.clear(); ob.data.materials.append(bpy.data.materials.new(f'toon_{pet}'))
    arm = PR.make_armature(pet, D['joints'])
    PR.skin(arm, ob, None, [(o, 'head') for o in attach])
    W = {'golden': dict(T=16, stride=0.15, duty=0.6, lift=(0.05, 0.042), hb=0.012),
         'collie': dict(T=15, stride=0.15, duty=0.6, lift=(0.05, 0.042), hb=0.012),
         'cat':    dict(T=18, stride=0.08, duty=0.62, lift=(0.026, 0.022), hb=0.006)}[pet]
    if os.environ.get('CHIBI'):
        W = {'golden': dict(T=13, stride=0.08, duty=0.6, lift=(0.03, 0.026), hb=0.006),
             'collie': dict(T=13, stride=0.08, duty=0.6, lift=(0.03, 0.026), hb=0.006),
             'cat':    dict(T=14, stride=0.06, duty=0.62, lift=(0.022, 0.018), hb=0.004)}[pet]
    PW.new_action(arm, f'{pet}_walk'); PR.walk(arm, T=W['T'], stride=W['stride'], duty=W['duty'], lift=W['lift'], style=pet, hind_back=W['hb'])
    arm.animation_data.action.name = f'{pet}_walk'
    PW.new_action(arm, f'{pet}_idle'); PW.idle(arm, pet)
    PW.new_action(arm, f'{pet}_call'); beats = PW.call(arm, pet)
    for name in ('walk', 'idle', 'call'):
        act = bpy.data.actions[f'{pet}_{name}']
        tr = arm.animation_data.nla_tracks.new(); tr.name = name; tr.strips.new(act.name, 0, act); tr.mute = True
    arm.animation_data.action = None
    vs = np.array([v.co[:] for v in ob.data.vertices])
    # masks in the page's axes: x forward, y up, z = -blender y
    masks = [dict(c=[m['c'][0], m['c'][2], -m['c'][1]], r=[m['r'][0], m['r'][2], m['r'][1]], col=m['col'], soft=m['soft']) for m in D['masks']]
    info[pet] = dict(style='toon', base=D['base'], masks=masks, fur=dict(length=0.0, comb=[0, 0, 0], droop=0, scale=0, occ=1),
                     speed=W['stride'] / (W['duty'] * W['T']) * FPS, walkSecs=W['T'] / FPS, beats=beats,
                     size=[float(vs[:, 0].max() - vs[:, 0].min()), float(vs[:, 2].max()), float(vs[:, 1].max() - vs[:, 1].min())],
                     centre=[float((vs[:, 0].max() + vs[:, 0].min()) / 2), float(vs[:, 2].mean())], faces=len(ob.data.polygons))
    bpy.ops.object.select_all(action='DESELECT'); arm.select_set(True)
    for o in bpy.data.objects:
        if o.type == 'MESH' and (o.parent == arm or o.find_armature() == arm): o.select_set(True)
    bpy.context.scene.render.fps = FPS
    path = os.path.join(OUT, f'{pet}.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_animations=True, export_animation_mode='ACTIONS',
                              export_skins=True, export_force_sampling=True, export_optimize_animation_size=True, export_vertex_color='ACTIVE',
                              export_cameras=False, export_lights=False, export_apply=False, export_yup=True)
    print(pet, 'faces', len(ob.data.polygons), 'KB', os.path.getsize(path) // 1024)


if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--') + 2:] if '--' in sys.argv else []
    pets = args or ['golden', 'collie', 'cat']
    info = json.load(open(os.path.join(OUT, 'pets.json'))) if os.path.exists(os.path.join(OUT, 'pets.json')) else {}
    for p in pets: build(p, info)
    json.dump(info, open(os.path.join(OUT, 'pets.json'), 'w'), indent=1)
