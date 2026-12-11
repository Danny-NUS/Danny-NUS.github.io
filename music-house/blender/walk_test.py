"""Render the golden's walk cycle on a scrolling oak floor, camera riding along. Frames loop: frame T == frame 0.
usage: python3 walk_test.py -- <outdir> [frames=all|0,5,10] [resx] [samples]"""
import sys, math, os
sys.path.insert(0, '/home/claude/house')
import bpy
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
import pets_rig as PR, matlib_bpy as ML
from common import look_at, light, coll

argv = sys.argv[sys.argv.index('--') + 1:]
outdir = argv[0]; which = argv[1] if len(argv) > 1 else 'all'
resx = int(argv[2]) if len(argv) > 2 else 960; samples = int(argv[3]) if len(argv) > 3 else 20
ANIMAL = os.environ.get('ANIMAL', 'golden')
CFG = {'golden': dict(T=20, stride=0.33, duty=0.6, lift=(0.075, 0.06), hb=0.02, tgt=(-0.04, 0, 0.36), off=(1.0, -2.7, 0.45), lens=42),
       'collie': dict(T=18, stride=0.3, duty=0.6, lift=(0.07, 0.055), hb=0.018, tgt=(-0.02, 0, 0.33), off=(0.92, -2.45, 0.42), lens=42),
       'cat':    dict(T=24, stride=0.13, duty=0.62, lift=(0.035, 0.03), hb=0.008, tgt=(0.0, 0, 0.2), off=(0.5, -1.35, 0.25), lens=42)}[ANIMAL]
T, STRIDE, DUTY = CFG['T'], CFG['stride'], CFG['duty']
sc = bpy.context.scene
arm, ob, co = {'golden': PR.golden_standing, 'collie': PR.collie_standing, 'cat': PR.cat_standing}[ANIMAL]()
PR.walk(arm, T=T, stride=STRIDE, duty=DUTY, lift=CFG['lift'], style=ANIMAL, hind_back=CFG['hb'])
sc.frame_start, sc.frame_end = 0, T - 1; sc.render.fps = 24

# a floor of oak boards that scrolls back exactly one stride per cycle, so the loop is seamless
shift = STRIDE / DUTY; W = shift / max(1, round(shift / 0.1))
bpy.ops.mesh.primitive_plane_add(size=1); fl = bpy.context.active_object; fl.name = 'floor'; fl.scale = (30, 14, 1)
m = bpy.data.materials.new('boards'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links; b = N['Principled BSDF']
tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sp.inputs[0])
def op(kind, a, bb=None, v=None):
    n = N.new('ShaderNodeMath'); n.operation = kind
    if isinstance(a, float): n.inputs[0].default_value = a
    else: L.new(a, n.inputs[0])
    if bb is not None:
        if isinstance(bb, float): n.inputs[1].default_value = bb
        else: L.new(bb, n.inputs[1])
    return n.outputs[0]
xw = op('DIVIDE', op('MULTIPLY', sp.outputs['X'], 30.0), W)          # object x is scaled by 12
fr = op('FRACT', xw); idx = op('FLOOR', xw)
seam = op('LESS_THAN', op('MINIMUM', fr, op('SUBTRACT', 1.0, fr)), 0.025)
h = op('FRACT', op('MULTIPLY', op('SINE', op('MULTIPLY', op('MODULO', op('ADD', idx, 600.0), 6.0), 12.9898)), 43758.5))
tint = op('MULTIPLY_ADD', h, 0.12)
N_ = tint.node; N_.inputs[2].default_value = 0.88
val = op('MULTIPLY', tint, op('SUBTRACT', 1.0, op('MULTIPLY', seam, 0.45)))
mix = N.new('ShaderNodeVectorMath'); mix.operation = 'SCALE'; mix.inputs[0].default_value = ML.srgb('#cdb08a'); L.new(val, mix.inputs['Scale'])
L.new(mix.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 0.7
fl.data.materials.append(m)
fl.location.x = 0; fl.keyframe_insert('location', index=0, frame=0)
fl.location.x = -shift; fl.keyframe_insert('location', index=0, frame=T)
try:
    for fc in fl.animation_data.action.fcurves:
        for k in fc.keyframe_points: k.interpolation = 'LINEAR'
except Exception:
    for lay in fl.animation_data.action.layers:
        for st in lay.strips:
            for cb in st.channelbags:
                for fc in cb.fcurves:
                    for k in fc.keyframe_points: k.interpolation = 'LINEAR'

cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
tgt = Vector(CFG['tgt']); cam.location = tgt + Vector(CFG['off']); look_at(cam, tgt); cam.data.lens = CFG['lens']
light('key', 'AREA', Vector((1.6, -1.8, 2.4)), 260, (1, 0.9, 0.8), size=1.6); look_at(bpy.data.objects['key'], tgt)
light('fill', 'AREA', Vector((0.8, 2.2, 1.0)), 70, (0.8, 0.86, 1), size=2.0); look_at(bpy.data.objects['fill'], tgt)
light('rim', 'AREA', Vector((-2.0, 1.0, 1.6)), 120, (1, 0.92, 0.85), size=1.2); look_at(bpy.data.objects['rim'], tgt)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.2, 0.165, 0.13, 1)
sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = True; sc.cycles.transparent_max_bounces = 40
sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 1
sc.render.resolution_x, sc.render.resolution_y = resx, int(resx * float(os.environ.get('ASPECT', 9 / 16)))
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy' if False else 'None'
os.makedirs(outdir, exist_ok=True)
frames = range(T) if which == 'all' else [int(x) for x in which.split(',')]
pb = arm.pose.bones
for f in frames:
    sc.frame_set(f)
    err = max((pb[f'paw.{l}'].head - pb[f'foot.{l}'].head).length for l in ('FL', 'FR', 'HL', 'HR'))
    print(f'frame {f}: worst foot error {err * 100:.1f} cm', flush=True)
    sc.render.filepath = os.path.join(outdir, f'f{f:03d}.png'); bpy.ops.render.render(write_still=True)
