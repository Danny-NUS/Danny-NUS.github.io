"""Natural house companions: breed proportions, soft coats and small everyday gestures.

Run from the repository root with Blender 4.3+:
  blender --background --factory-startup --python music-house/blender/pets_natural.py -- house/pets
Omit the arguments after -- to export all three; append cat/golden/collie for one.
The same house/pets destination is used when -- is omitted entirely.
After exporting, run `cd music-house/app && npm ci && node optimize-pets.mjs`
to produce the deployed Meshopt-compressed assets.
The old chibi assets are retained for history. This exports *_natural.glb and updates
only pet entries/file names in pets.json, preserving navigation and sound credits.
"""
from pathlib import Path
import sys, os, math, json
sys.path.insert(0, str(Path(__file__).resolve().parent))
import bpy, bmesh
import numpy as np
from mathutils import Vector, Matrix
import pets_web as PW
import pets_rig as PR
import pets_shell as PS
import matlib_bpy as ML
from common import coll, sphere
from pets_toy import surface, tail
import pets_behaviors as PB

OUT = Path(sys.argv[sys.argv.index('--') + 1]) if '--' in sys.argv else Path(__file__).resolve().parents[2] / 'house' / 'pets'
OUT.mkdir(parents=True, exist_ok=True)
FPS = 24
PW.FACES = {'golden': 4600, 'collie': 4600, 'cat': 4000}
PW.WALK = {
    'golden': dict(T=30, stride=0.25, duty=0.65, lift=(0.048, 0.042), hb=0.012),
    'collie': dict(T=28, stride=0.23, duty=0.64, lift=(0.046, 0.04), hb=0.012),
    'cat': dict(T=30, stride=0.12, duty=0.66, lift=(0.028, 0.024), hb=0.006),
}
# A quiet room companion has weight and restraint, even when excited.
for pet, s in PR.STYLE.items():
    s['bob'] *= 0.5
    s['nod'] *= 0.6
    s['ear'] *= 0.55
    s['roll'] = tuple(v * 0.6 for v in s['roll'])
    s['tail'] = tuple((v * 0.65, lag) for v, lag in s['tail'])


# A ragdoll's tail is a supple continuation of its spine, with a small hooked tip.
_CAT_TAIL = [(-.24, 0, .25), (-.32, .005, .30), (-.36, .010, .38), (-.33, .020, .45)]
_cat_parts = PR.cat_parts
_cat_joints = PR.cat_joints
def cat_parts():
    parts = _cat_parts()[:-3]
    for i in range(3): parts[i][2].y *= .92
    return parts + tail(_CAT_TAIL, .027, .022)
def cat_joints():
    joints = _cat_joints()
    for i in range(3): joints[f'tail{i + 1}'] = (Vector(_CAT_TAIL[i]), Vector(_CAT_TAIL[i + 1]), 'hips' if i == 0 else f'tail{i}')
    return joints
PR.cat_parts = cat_parts; PR.cat_joints = cat_joints
_eye = PR.EY.eye
def natural_eye(*args, **kw):
    args = list(args)
    if kw.get('kind') == 'cat': args[4] *= .88
    return _eye(*args, **kw)
PR.EY.eye = natural_eye
PW.IRIS['cat'] = ('#94afbd', '#5b7f95', '#334b63', '#374e5b', .86, .53, 2.8)


def coat(ob, colour, length_fn, length, **kw):
    pet = PW.TAG[kw['tag']]
    palette = {
        '#e4b571': '#d6b584', '#c4843a': '#a77b48', '#efcd90': '#e2c9a4',
        '#d39443': '#b68b57', '#dea550': '#c69a63', '#f2ede4': '#e8e4dc',
        '#2b2a2f': '#34343a', '#232226': '#292b31',
    }
    def natural_colour(c, n):
        value = palette.get(colour(c, n), colour(c, n))
        if pet == 'cat':
            # Cream ragdoll with cool grey points, no painted blush or toy stripes.
            base = np.array(ML.srgb('#e9e6df'))
            point = np.array(ML.srgb('#b0aaa4'))
            mask = max(0.0, min(1.0, (c.x - 0.205) / 0.14)) * max(0.0, min(1.0, (c.z - 0.27) / 0.07))
            if c.z > 0.38 and c.x > 0.15: mask = max(mask, 0.7)
            if c.x < -0.24: mask = max(mask, 0.55)
            # The lower muzzle and front of the bib stay softly white.
            if c.x > 0.30 and c.z < 0.313: mask *= 0.15
            col = base * (1 - mask) + point * mask
            # fake_coat expects a hex colour; convert linear to sRGB.
            rgb = [12.92 * v if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055 for v in col]
            value = '#' + ''.join(f'{round(max(0,min(1,v))*255):02x}' for v in rgb)
        return value
    # Short, groomed coat; no exaggerated halo around the silhouette.
    length *= 0.7 if pet != 'cat' else 0.65
    natural_length = (lambda c, n: length_fn(c, n) * (.62 if c.x < -.24 else 1.0)) if pet == 'cat' else length_fn
    dummy = PW.fake_coat(ob, natural_colour, natural_length, length, **kw)
    PW.info[pet]['style'] = 'natural'
    ob.data.validate(verbose=False, clean_customdata=False)
    return dummy


def material(name, hexcol, roughness=0.65):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*ML.srgb(hexcol), 1)
    b.inputs['Roughness'].default_value = roughness
    return m


def attach(arm, obj, bone='head'):
    bpy.context.view_layer.update()
    bone_data = arm.data.bones[bone]
    world = obj.matrix_world.copy()
    obj.parent = arm; obj.parent_type = 'BONE'; obj.parent_bone = bone
    obj.matrix_parent_inverse = (arm.matrix_world @ bone_data.matrix_local @ Matrix.Translation((0, bone_data.length, 0))).inverted()
    obj.matrix_world = world
    for c in list(obj.users_collection): c.objects.unlink(obj)
    coll('pets').objects.link(obj)


def strand(name, points, radius, mat):
    """A tiny tapered round mesh: whiskers and soft lip seams, never an outline."""
    pts = [Vector(p) for p in points]; vertices = []; faces = []; sides = 5
    for i, p in enumerate(pts):
        tangent = (pts[min(i + 1, len(pts) - 1)] - pts[max(0, i - 1)]).normalized()
        u = tangent.cross(Vector((0, 0, 1)))
        if u.length < 1e-5: u = tangent.cross(Vector((0, 1, 0)))
        u.normalize(); v = tangent.cross(u).normalized()
        rr = radius * (1 - 0.82 * i / (len(pts) - 1))
        for j in range(sides):
            a = 2 * math.pi * j / sides
            vertices.append(tuple(p + rr * (u * math.cos(a) + v * math.sin(a))))
        if i:
            for j in range(sides):
                a = (i - 1) * sides + j; b = (i - 1) * sides + (j + 1) % sides
                faces.append((a, b, b + sides, a + sides))
    me = bpy.data.meshes.new(name); me.from_pydata(vertices, [], faces); me.materials.append(mat)
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    obj = bpy.data.objects.new(name, me); coll('pets').objects.link(obj)
    return obj


def details(arm, body, pet):
    # Low intensity, physically sized eye reflections, instead of sticker-like dots.
    glint = material('eye_catchlight', '#c6c8c3', 0.14)
    for eye in list(bpy.data.objects):
        if eye.type == 'MESH' and any(m and m.name.startswith('iris_') for m in eye.data.materials):
            loc = eye.matrix_world @ Vector((0.87, -0.25, 0.25))
            radius = max(eye.scale) * 0.09
            ob = sphere(f'{pet}_{eye.name}_catchlight', radius, loc, glint, segs=10, rings=6)
            attach(arm, ob)
    # The smooth merged paw gains toe division from very fine seams.
    seam = material(f'{pet}_paw_seam', '#67553f' if pet == 'golden' else '#7b7871', 0.92)
    for foot in ('FL', 'FR', 'HL', 'HR'):
        bone = arm.data.bones[f'paw.{foot}']; centre = bone.head_local
        length = 0.036 if pet != 'cat' else 0.022
        spread = 0.011 if pet != 'cat' else 0.006
        for j in (-1, 1):
            pts = []
            for t in (0, .25, .5, .75, 1):
                x = centre.x + length * (1.0 + .75 * t)
                y = centre.y + j * spread
                hit, normal = surface(body, (x, y, .038 if pet == 'cat' else .065), (x, y, .001))
                pts.append(hit + normal * 0.00045)
            ob = strand(f'{pet}_toe_{foot}_{j}', pts, 0.0006 if pet != 'cat' else 0.0004, seam)
            attach(arm, ob, f'paw.{foot}')
    lip = material(f'{pet}_lip', '#554639' if pet == 'golden' else '#4b4543', 0.82)
    if pet == 'cat':
        # Fine bilateral whiskers and a short philtrum give the small muzzle structure.
        whisker = material('ragdoll_whiskers', '#d4d2cc', 0.9)
        for side in (-1, 1):
            for j in range(4):
                start = Vector((.339, side * .025, .303 - .004 * j))
                pts = [start + Vector((-.028 * t - .014 * t * t, side * (.084 + .01 * j) * t, (.022 - .013 * j) * t + .007 * math.sin(t * math.pi))) for t in np.linspace(0, 1, 9)]
                ob = strand(f'cat_whisker_{side}_{j}', pts, .00036, whisker); attach(arm, ob)
        points = []
        for z in (.299, .296, .293):
            hit, n = surface(body, (.7, 0, z), (.30, 0, z)); points.append(hit + n * .001)
        attach(arm, strand('cat_philtrum', points, .0009, lip))
        # A tongue is hidden inside the muzzle at rest, emerging only with the lick.
        bpy.context.view_layer.objects.active = arm; arm.select_set(True)
        bpy.ops.object.mode_set(mode='EDIT')
        b = arm.data.edit_bones.new('tongue'); b.head = (.331, 0, .29); b.tail = (.353, 0, .29); b.parent = arm.data.edit_bones['head']
        bpy.ops.object.mode_set(mode='OBJECT'); arm.pose.bones['tongue'].rotation_mode = 'QUATERNION'
        tongue = sphere('cat_tongue', 1, (.342, 0, .289), material('tongue_rose', '#b88987', .5), scale=(.014, .006, .0022), segs=16, rings=10)
        attach(arm, tongue, 'tongue')
    else:
        # A restrained mouth line follows each muzzle's surface, not the silhouette.
        front, back, z = ((.60, .46, .65) if pet == 'golden' else (.54, .40, .58))
        for side in (-1, 1):
            pts = []
            for t in np.linspace(0, 1, 10):
                x = front + (back - front) * t
                hit, n = surface(body, (x, side * .2, z + .006 * t), (x, 0, z + .006 * t))
                pts.append(hit + n * .001)
            attach(arm, strand(f'{pet}_lip_{side}', pts, .0012, lip))
    # Keep the rigid accessory geometry lean; most pixels belong to the coat.
    for ob in list(bpy.data.objects):
        if ob.type != 'MESH' or ob == body: continue
        if len(ob.data.polygons) > 700:
            dec = ob.modifiers.new('web_detail', 'DECIMATE'); dec.ratio = 700 / len(ob.data.polygons)
            bpy.context.view_layer.objects.active = ob
            bpy.ops.object.modifier_apply(modifier=dec.name)


def reset_pose(arm):
    for b in arm.pose.bones:
        b.location = (0,0,0); b.rotation_quaternion = (1,0,0,0); b.scale = (1,1,1)


def call_once(arm, pet, T=48):
    """One quiet acknowledgement: a small head lift, then a relaxed return."""
    bones = list(arm.pose.bones); B = arm.data.bones
    for f in range(T + 1):
        reset_pose(arm)
        env = math.exp(-((f - 9) / (7 if pet == 'cat' else 4.0)) ** 2)
        envelope = math.sin(math.pi * f / T) ** 2
        for name, deg in (('chest', -1.0), ('neck', -7.5), ('head', -3.0)):
            arm.pose.bones[name].rotation_quaternion = PR.qaxis(arm, name, (0,1,0), math.radians(deg) * env)
        for i in range(3):
            amp = (6 + i * 3) if pet != 'cat' else (2 + i)
            arm.pose.bones[f'tail{i+1}'].rotation_quaternion = PR.qaxis(arm, f'tail{i+1}', (0,0,1), math.radians(amp) * math.sin(f / T * math.pi * 3 - i * .6) * envelope)
        for b in bones:
            b.keyframe_insert('location', frame=f); b.keyframe_insert('rotation_quaternion', frame=f); b.keyframe_insert('scale', frame=f)
    return [9 / FPS]


def make(pet):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    PS.coat = coat; PR.PS.coat = coat
    arm, body, dummy = {'golden': PR.golden_standing, 'collie': PR.collie_standing, 'cat': PR.cat_standing}[pet]()
    bpy.data.objects.remove(dummy)
    PW.paint_eyes(pet)
    for ob in list(bpy.data.objects):
        if ob.name.endswith('_cornea'): bpy.data.objects.remove(ob)
    details(arm, body, pet)
    body.hide_render = False
    W = PW.WALK[pet]
    actions = []
    def add(name, fn):
        reset_pose(arm)
        PW.new_action(arm, f'{pet}_{name}'); fn(); arm.animation_data.action.name = f'{pet}_{name}'
        actions.append(name)
    add('walk', lambda: PR.walk(arm, T=W['T'], stride=W['stride'], duty=W['duty'], lift=W['lift'], style=pet, hind_back=W['hb']))
    add('idle', lambda: PW.idle(arm, pet, T=144))
    beats = []
    def vocal(): beats.extend(call_once(arm, pet))
    add('call', vocal)
    add('sniff', lambda: PB.sniff(arm, pet))
    add('stretch', lambda: PB.stretch(arm, pet))
    if pet == 'cat': add('groom', lambda: PB.groom(arm, pet))
    for name in actions:
        act = bpy.data.actions[f'{pet}_{name}']; tr = arm.animation_data.nla_tracks.new(); tr.name = f'{pet}_{name}'
        tr.strips.new(act.name, 0, act); tr.mute = True
    arm.animation_data.action = None; reset_pose(arm)
    sc = bpy.context.scene; sc.render.fps = FPS; sc.frame_set(0)
    vs = np.array([v.co[:] for v in body.data.vertices])
    PW.info[pet].update(speed=W['stride'] / (W['duty'] * W['T']) * FPS, walkSecs=W['T'] / FPS, beats=beats,
        size=[float(vs[:,0].max()-vs[:,0].min()),float(vs[:,2].max()),float(vs[:,1].max()-vs[:,1].min())],
        centre=[float((vs[:,0].max()+vs[:,0].min())/2),float(vs[:,2].mean())],
        actions=actions, model='Natural proportions, inset eyes, groomed coat and articulated paws')
    bpy.ops.object.select_all(action='DESELECT'); arm.select_set(True)
    for ob in bpy.data.objects:
        if ob.type == 'MESH' and (ob.parent == arm or ob.find_armature() == arm): ob.select_set(True)
    path = OUT / f'{pet}_natural.glb'
    bpy.ops.export_scene.gltf(filepath=str(path), export_format='GLB', use_selection=True, export_animations=True, export_animation_mode='ACTIONS',
        export_skins=True, export_force_sampling=True, export_optimize_animation_size=True, export_vertex_color='ACTIVE',
        export_image_format='WEBP', export_cameras=False, export_lights=False, export_apply=False, export_yup=True)
    print(f'{pet}: {len(body.data.vertices)} body vertices, {path.stat().st_size//1024} KB, actions={actions}')
    if os.environ.get('PET_SAVE_BLEND'):
        bpy.ops.wm.save_as_mainfile(filepath=str(Path(os.environ['PET_SAVE_BLEND']) / f'{pet}.blend'))


if __name__ == '__main__':
    choices = sys.argv[sys.argv.index('--') + 2:] if '--' in sys.argv else []
    for pet in choices or ['golden','collie','cat']: make(pet)
    config_path = OUT / 'pets.json'
    config = json.loads(config_path.read_text()) if config_path.exists() else {}
    config.update(PW.info); config.setdefault('files', {}).update({pet: f'pets/{pet}_natural.glb' for pet in PW.info})
    config_path.write_text(json.dumps(config, separators=(',', ':')) + '\n')
