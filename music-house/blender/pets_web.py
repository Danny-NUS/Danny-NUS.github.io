"""The three pets for the web page: the standing, rigged pets of pets_rig, with the shell coat replaced by what the
page needs to grow its own shells (each skin vertex carries its coat colour, and its fur length in alpha), the
body thinned for the browser, the eyes given a painted iris, and three clips each: walk, idle and call.
usage: python3 pets_web.py -- <outdir>   (writes golden.glb, collie.glb, cat.glb and pets.json)"""
import sys, os, json, math
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import bpy, bmesh
import numpy as np
from mathutils import Vector, Matrix

OUT = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else str(Path(__file__).resolve().parents[2] / 'house' / 'pets')
os.makedirs(OUT, exist_ok=True)
LMAX = 0.12                                   # fur length stored in alpha as a share of this
FPS = 24
# an unhurried indoor walk: shorter steps, a slower beat (about 0.45 m/s for the dogs)
WALK = {'golden': dict(T=25, stride=0.27, duty=0.62, lift=(0.062, 0.05), hb=0.018),
        'collie': dict(T=22, stride=0.25, duty=0.62, lift=(0.058, 0.048), hb=0.016),
        'cat':    dict(T=24, stride=0.13, duty=0.62, lift=(0.035, 0.03), hb=0.008)}
FACES = {'golden': 3800, 'collie': 3800, 'cat': 3300}
IRIS = {'golden': ('#55331a', '#36200e', '#0f0804', '#1a120c', 0.86, 0.36, 1.0),
        'collie': ('#5e3c1e', '#3d220d', '#120802', '#1a110a', 0.86, 0.36, 1.0),
        'cat':    ('#c4e3f8', '#5c9cd8', '#1c4074', '#2b5384', 0.9, 0.5, 2.8)}
TAG = {'_gstd': 'golden', '_cstd': 'collie', '_catstd': 'cat'}
info = {}


def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]


def fake_coat(ob, colour_fn, length_fn, length, layers=14, comb=(-0.6, 0, -0.35), droop=0.25, scale=600.0, tag='', occ_min=0.55):
    """Instead of growing shells here: thin the body, paint each vertex its coat colour, store the fur length in alpha."""
    from common import coll
    pet = TAG[tag]
    me = ob.data
    d = ob.modifiers.new('thin', 'DECIMATE'); d.ratio = min(1.0, FACES[pet] / max(1, len(me.polygons)))
    bpy.context.view_layer.update()
    me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    ob.modifiers.clear(); old = ob.data; ob.data = me2; bpy.data.meshes.remove(old)
    me = ob.data
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    import matlib_bpy as ML
    cols = [ML.srgb(colour_fn(v.co, v.normal)) for v in me.vertices]
    lens = [length * max(0.0, length_fn(v.co, v.normal)) for v in me.vertices]
    nb = [[] for _ in me.vertices]
    for e in me.edges: a, b = e.vertices; nb[a].append(b); nb[b].append(a)
    for _ in range(2):
        cols = [tuple((sum(cols[j][k] for j in nb[i]) + cols[i][k] * 2) / (len(nb[i]) + 2) for k in range(3)) if nb[i] else cols[i] for i in range(len(cols))]
        lens = [(sum(lens[j] for j in nb[i]) + lens[i] * 2) / (len(nb[i]) + 2) if nb[i] else lens[i] for i in range(len(lens))]
    ca = me.color_attributes.new('fur', 'FLOAT_COLOR', 'POINT')
    ca.data.foreach_set('color', [x for c, l in zip(cols, lens) for x in (*c, min(1.0, l / LMAX))])
    me.color_attributes.active_color = ca; me.color_attributes.render_color_index = 0
    m = bpy.data.materials.new(f'fur_{pet}'); m.use_nodes = True
    me.materials.clear(); me.materials.append(m)
    # Blender's z-up comb and droop, given to the page in its y-up axes
    info[pet] = dict(fur=dict(length=LMAX, comb=[comb[0], comb[2], -comb[1]], droop=droop, scale=scale, occ=occ_min), faces=len(me.polygons))
    dummy = bpy.data.objects.new('coat_dummy' + tag, bpy.data.meshes.new('coat_dummy' + tag)); coll('pets').objects.link(dummy)
    return dummy


def paint_eyes(pet):
    """A painted iris: each eyeball gets a front-on image of iris and pupil, mapped by looking at it straight on."""
    inner, outer, ring, sclera, r_iris, pupil, slit = IRIS[pet]
    N = 256
    img = bpy.data.images.new(f'iris_{pet}', N, N, alpha=False)
    y, z = np.meshgrid(np.linspace(-1, 1, N), np.linspace(-1, 1, N))
    rr = np.hypot(y, z); t = rr / r_iris
    stops = [(0.0, srgb(inner)), (0.62, srgb(outer)), (0.9, srgb(ring)), (1.0, srgb(ring))]
    col = np.zeros((N, N, 3))
    for k in range(3):
        col[..., k] = np.interp(np.clip(t, 0, 1), [s[0] for s in stops], [s[1][k] for s in stops])
    ang = np.arctan2(z, y)
    rng = np.random.default_rng(7)
    fib = 0.72 + 0.55 * (0.5 + 0.5 * np.sin(ang * 37 + rng.random() * 6) * np.sin(ang * 11 + t * 5))
    col *= fib[..., None] * 0.9 + 0.1
    col[t >= 1] = srgb(sclera)
    col[np.hypot(y * slit, z) < pupil] = [0.004, 0.004, 0.005]
    # display sRGB in the image
    enc = np.where(col <= 0.0031308, col * 12.92, 1.055 * np.power(np.clip(col, 0, None), 1 / 2.4) - 0.055)
    px = np.concatenate([enc, np.ones((N, N, 1))], axis=2).astype(np.float32)
    img.pixels.foreach_set(px.ravel()); img.pack()
    m = bpy.data.materials.new(f'iris_{pet}'); m.use_nodes = True; nt = m.node_tree
    tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = img; tex.extension = 'EXTEND'
    nt.links.new(tex.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    for o in bpy.data.objects:
        if o.type != 'MESH' or not any(m_.name.startswith('eye_') for m_ in o.data.materials if m_): continue
        me = o.data
        uv = me.uv_layers.new(name='iris')
        for loop in me.loops:
            v = me.vertices[loop.vertex_index].co
            uv.data[loop.index].uv = (0.5 + 0.5 * v.y, 0.5 + 0.5 * v.z)
        me.uv_layers.active = uv
        for u in list(me.uv_layers):
            if u.name != 'iris': me.uv_layers.remove(u)
        me.materials.clear(); me.materials.append(m)


def keyrest(arm, f, bones):
    pb = arm.pose.bones
    for n in bones:
        b = pb[n]; b.location = (0, 0, 0); b.rotation_quaternion = (1, 0, 0, 0)
        b.keyframe_insert('location', frame=f); b.keyframe_insert('rotation_quaternion', frame=f)


def new_action(arm, name):
    if arm.animation_data is None: arm.animation_data_create()
    act = bpy.data.actions.new(name); arm.animation_data.action = act
    return act


def idle(arm, pet, T=96):
    """Standing at ease: breathing, a slow look round, ears and tail alive. Loops: frame T equals frame 0."""
    import pets_rig as PR
    S = PR.STYLE[pet]; rad = math.radians; pb = arm.pose.bones; B = arm.data.bones
    feet = [b.name for b in B if b.name.startswith(('foot.', 'hock.', 'pole.'))]
    for f in range(0, T + 1, 2):
        t = f / T; w = 2 * math.pi * t
        keyrest(arm, f, feet)
        pb['torso'].location = B['torso'].matrix_local.to_3x3().inverted() @ Vector((0, 0, 0.0035 * math.sin(2 * w)))
        pb['torso'].keyframe_insert('location', frame=f)
        pb['chest'].rotation_quaternion = PR.qaxis(arm, 'chest', (0, 1, 0), rad(0.8) * math.sin(2 * w))
        look = rad(16 if pet != 'cat' else 22) * math.sin(w) * (0.6 + 0.4 * math.sin(2 * w + 1.0))
        pb['neck'].rotation_quaternion = PR.qaxis(arm, 'neck', (0, 0, 1), look * 0.45) @ PR.qaxis(arm, 'neck', (0, 1, 0), rad(2.5) * math.sin(3 * w))
        pb['head'].rotation_quaternion = PR.qaxis(arm, 'head', (0, 0, 1), look * 0.55) @ PR.qaxis(arm, 'head', (1, 0, 0), rad(5) * math.sin(w + 0.7))
        for k, s in (('L', 1), ('R', -1)):
            tw = math.exp(-((t - (0.3 if k == 'L' else 0.72)) * 30) ** 2)        # one twitch per ear per loop
            pb[f'ear.{k}'].rotation_quaternion = PR.qaxis(arm, f'ear.{k}', (0, 1, 0), rad(S['ear'] * 1.6) * tw)
        wag = {'golden': (6, 9.0), 'collie': (2, 5.0), 'cat': (1, 14.0)}[pet]
        for i, (amp, lag) in enumerate(S['tail']):
            q = PR.qaxis(arm, f'tail{i + 1}', (0, 0, 1), rad(wag[1] * (1 + i * 0.5)) * math.sin(wag[0] * w - lag))
            if i == 0 and S['raise_']: q = q @ PR.qaxis(arm, 'tail1', (0, 1, 0), rad(S['raise_'] * 0.6))
            if pet == 'cat' and i == 2: q = q @ PR.qaxis(arm, 'tail3', (0, 1, 0), -rad(18) * (0.5 + 0.5 * math.sin(w)))
            pb[f'tail{i + 1}'].rotation_quaternion = q
        for n in ['chest', 'neck', 'head', 'ear.L', 'ear.R', 'tail1', 'tail2', 'tail3']:
            pb[n].keyframe_insert('rotation_quaternion', frame=f)


def call(arm, pet, T=36):
    """Two barks (or two meows): the head goes up and forward, the chest lifts, the tail wags hard. Starts and ends at rest."""
    import pets_rig as PR
    rad = math.radians; pb = arm.pose.bones; B = arm.data.bones
    feet = [b.name for b in B if b.name.startswith(('foot.', 'hock.', 'pole.'))]
    beats = (5, 17) if pet != 'cat' else (4, 20)
    width = 3.2 if pet != 'cat' else 6.0
    for f in range(T + 1):
        t = f / T
        keyrest(arm, f, feet)
        env = sum(math.exp(-((f - b) / width) ** 2) for b in beats)
        settle = math.sin(math.pi * min(1, t * 1.15)) ** 0.6
        up = -rad(14 if pet != 'cat' else 18) * env - rad(3) * settle
        pb['torso'].location = B['torso'].matrix_local.to_3x3().inverted() @ Vector((0, 0, 0.012 * env * (1 if pet != 'cat' else 0.4)))
        pb['torso'].keyframe_insert('location', frame=f)
        pb['chest'].rotation_quaternion = PR.qaxis(arm, 'chest', (0, 1, 0), -rad(4) * env)
        pb['neck'].rotation_quaternion = PR.qaxis(arm, 'neck', (0, 1, 0), up * 0.55)
        pb['head'].rotation_quaternion = PR.qaxis(arm, 'head', (0, 1, 0), up * 0.45 + rad(6) * env * (1 if pet != 'cat' else -0.5))
        for k, s in (('L', 1), ('R', -1)):
            pb[f'ear.{k}'].rotation_quaternion = PR.qaxis(arm, f'ear.{k}', (0, 1, 0), -rad(12) * env)
        for i in range(3):
            if pet == 'cat':
                q = PR.qaxis(arm, f'tail{i + 1}', (0, 1, 0), -rad(10) * settle) @ PR.qaxis(arm, f'tail{i + 1}', (0, 0, 1), rad(8) * math.sin(2 * math.pi * t + i))
            else:
                q = PR.qaxis(arm, f'tail{i + 1}', (0, 0, 1), rad(22 + 10 * i) * settle * math.sin(2 * math.pi * 4 * t - i * 0.7))
                if i == 0: q = q @ PR.qaxis(arm, 'tail1', (0, 1, 0), -rad(14) * settle)
            pb[f'tail{i + 1}'].rotation_quaternion = q
        for n in ['chest', 'neck', 'head', 'ear.L', 'ear.R', 'tail1', 'tail2', 'tail3']:
            pb[n].keyframe_insert('rotation_quaternion', frame=f)
    return [b / FPS for b in beats]


def build(pet):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for m in list(sys.modules):
        if m in ('pets_rig', 'pets_shell', 'pets_toy', 'pets_semi', 'eyes', 'common', 'matlib_bpy'): del sys.modules[m]
    import pets_shell as PS
    PS.coat = fake_coat
    import pets_rig as PR
    PR.PS.coat = fake_coat
    arm, ob, co = {'golden': PR.golden_standing, 'collie': PR.collie_standing, 'cat': PR.cat_standing}[pet]()
    bpy.data.objects.remove(co)
    paint_eyes(pet)
    # drop the corneas (clear glass the page draws as a glint instead)
    for o in list(bpy.data.objects):
        if o.name.endswith('_cornea'): bpy.data.objects.remove(o)
    W = WALK[pet]
    new_action(arm, f'{pet}_walk'); PR.walk(arm, T=W['T'], stride=W['stride'], duty=W['duty'], lift=W['lift'], style=pet, hind_back=W['hb'])
    arm.animation_data.action.name = f'{pet}_walk'
    new_action(arm, f'{pet}_idle'); idle(arm, pet)
    new_action(arm, f'{pet}_call'); beats = call(arm, pet)
    for name in ('walk', 'idle', 'call'):
        act = bpy.data.actions[f'{pet}_{name}']
        tr = arm.animation_data.nla_tracks.new(); tr.name = name; tr.strips.new(act.name, 0, act); tr.mute = True
    arm.animation_data.action = None
    info[pet].update(speed=W['stride'] / (W['duty'] * W['T']) * FPS, walkSecs=W['T'] / FPS, beats=beats)
    # height and length, for the shadow and the click target
    vs = np.array([v.co[:] for v in ob.data.vertices])
    info[pet].update(size=[float(vs[:, 0].max() - vs[:, 0].min()), float(vs[:, 2].max()), float(vs[:, 1].max() - vs[:, 1].min())],
                     centre=[float((vs[:, 0].max() + vs[:, 0].min()) / 2), float(vs[:, 2].mean())])
    bpy.ops.object.select_all(action='DESELECT')
    arm.select_set(True)
    for o in bpy.data.objects:
        if o.type == 'MESH' and (o.parent == arm or o.find_armature() == arm): o.select_set(True)
    sc = bpy.context.scene; sc.render.fps = FPS
    path = os.path.join(OUT, f'{pet}.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_animations=True, export_animation_mode='ACTIONS',
                              export_skins=True, export_force_sampling=True, export_optimize_animation_size=True, export_vertex_color='ACTIVE',
                              export_image_format='WEBP', export_cameras=False, export_lights=False, export_apply=False, export_yup=True)
    print(pet, 'faces', info[pet]['faces'], 'glb KB', os.path.getsize(path) // 1024)


if __name__ == '__main__':
    pets = [a for a in sys.argv[sys.argv.index('--') + 2:]] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 2 else ['golden', 'collie', 'cat']
    for p in pets: build(p)
    old = json.load(open(os.path.join(OUT, 'pets.json'))) if os.path.exists(os.path.join(OUT, 'pets.json')) else {}
    old.update(info)
    json.dump(old, open(os.path.join(OUT, 'pets.json'), 'w'), indent=1)
