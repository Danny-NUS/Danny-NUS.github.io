"""Render a material board of the texture library with Cycles, then label it."""
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
import matlib_bpy as ML

OUT = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else '/tmp/board.png'
SAMPLES = int(os.environ.get('SAMPLES', 96))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

ITEMS = [  # (material, label, swatch kind)
    ('walnut', '胡桃木', 'slab'), ('walnut_fluted', '凹槽胡桃木', 'slab'), ('oak_floor', '浅色橡木地板', 'slab'), ('limewash', '象牙色石灰墙', 'slab'), ('marble', '大理石', 'slab'),
    ('persian', '老波斯地毯', 'rug'), ('wool_charcoal', '炭灰羊毛', 'rug'), ('limestone', '石灰岩', 'slab'), ('kraft', '牛皮纸', 'slab'), ('leather', '皮革', 'cushion'),
    ('boucle', 'bouclé', 'cushion'), ('linen', '亚麻', 'cushion'), ('velvet_green', '墨绿丝绒', 'cushion'), ('velvet_wine', '酒红丝绒', 'cushion'), ('cashmere_rust', '铁锈色羊绒', 'cushion'),
    ('knit_cream', '米白针织', 'cushion'), ('brass', '拉丝香槟铜', 'ball'), ('black_steel', '黑钢', 'ball'), ('lacquer', '钢琴烤漆', 'ball'), ('fir', '冷杉枝', 'fir'),
]
COLS, S, GAP = 5, 0.5, 0.16

def uv_meters(ob, size):
    me = ob.data
    for loop_uv in me.uv_layers.active.data: loop_uv.uv = loop_uv.uv * size

def swatch(kind, mat, x, y):
    if kind in ('slab', 'rug'):
        bpy.ops.mesh.primitive_plane_add(size=S, location=(x, y, 0.0)); ob = bpy.context.object
        uv_meters(ob, S if kind == 'slab' else 1.2)
        if kind == 'rug':
            for l in ob.data.uv_layers.active.data: l.uv = l.uv + Vector((0.0, 0.0))
        sol = ob.modifiers.new('s', 'SOLIDIFY'); sol.thickness = 0.03 if kind == 'slab' else 0.012; sol.offset = 1
        bev = ob.modifiers.new('b', 'BEVEL'); bev.width = 0.004; bev.segments = 3
    elif kind == 'cushion':
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, 0.06)); ob = bpy.context.object
        ob.scale = (S * 0.9, S * 0.9, 0.12); bpy.ops.object.transform_apply(scale=True)
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.uv.cube_project(cube_size=1.0, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
        bev = ob.modifiers.new('b', 'BEVEL'); bev.width = 0.05; bev.segments = 8; bev.limit_method = 'NONE'
        sub = ob.modifiers.new('sub', 'SUBSURF'); sub.levels = sub.render_levels = 2
        ob.data.polygons.foreach_set('use_smooth', [True] * len(ob.data.polygons))
    elif kind == 'ball':
        bpy.ops.mesh.primitive_uv_sphere_add(radius=S * 0.36, location=(x, y, S * 0.36), segments=96, ring_count=48); ob = bpy.context.object
        bpy.ops.object.shade_smooth()
    else:  # a fir frond lying on a linen slab
        bpy.ops.mesh.primitive_plane_add(size=S, location=(x, y, 0.0)); base = bpy.context.object; uv_meters(base, S)
        base.data.materials.append(ML.material('linen'))
        bpy.ops.mesh.primitive_plane_add(size=S * 0.95, location=(x, y, 0.02)); ob = bpy.context.object
        ob.rotation_euler = (0, 0, 0.5)
    ob.data.materials.append(mat)
    return ob

# table, swatches
bpy.ops.mesh.primitive_plane_add(size=12, location=(1.2, -0.8, -0.002)); table = bpy.context.object
table.data.materials.append(ML.plain('table', ML.srgb('#cfc7ba'), 0.7))
pos = []
for i, (m, label, kind) in enumerate(ITEMS):
    cx, cy = (i % COLS) * (S + GAP), -(i // COLS) * (S + GAP + 0.08)
    swatch(kind, ML.material(m), cx, cy)
    pos.append((label, Vector((cx, cy - S / 2 - 0.06, 0))))

# camera looking down at the table, a soft key from the upper left, a fill and a rim
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cx, cy = (COLS - 1) * (S + GAP) / 2, -1.5 * (S + GAP + 0.08)
cam.location = (cx, cy - 1.9, 5.6); cam.data.lens = 48
d = Vector((cx, cy, 0)) - cam.location; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
def area(name, loc, size, energy, color=(1, 1, 1)):
    l = bpy.data.lights.new(name, 'AREA'); l.size = size; l.energy = energy; l.color = color
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector((cx, cy, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area('key', (cx - 3.4, cy + 1.4, 3.4), 2.5, 520, (1.0, 0.93, 0.84))
area('fill', (cx + 3.5, cy - 2.5, 2.8), 4.0, 120, (0.9, 0.94, 1.0))
area('rim', (cx + 0.5, cy + 3.8, 1.6), 2.0, 140, (1.0, 0.95, 0.9))
sc.world = bpy.data.worlds.new('w'); sc.world.use_nodes = True
sc.world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.32, 0.31, 0.3, 1); sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.18

sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1600, 1180
sc.view_settings.view_transform = 'AgX'
try: sc.view_settings.look = 'AgX - Medium High Contrast'
except Exception as e: print('look', e)
sc.render.filepath = OUT
bpy.context.view_layer.update()
labels = []
for label, p in pos:
    v = world_to_camera_view(sc, cam, p); labels.append((label, v.x * sc.render.resolution_x, (1 - v.y) * sc.render.resolution_y))
json.dump(labels, open(OUT + '.json', 'w'), ensure_ascii=False)
if not os.environ.get('NORENDER'): bpy.ops.render.render(write_still=True)
print('done', OUT)
