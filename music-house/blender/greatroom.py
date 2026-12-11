"""The great room, built at detail level in Blender, in the web scene's coordinates (see common.T).
Run:  python3 greatroom.py -- out.png [preview]"""
import sys, os, math, random
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import bpy, bmesh
from mathutils import Vector, Euler, Matrix
import matlib_bpy as ML
from common import *

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = args[0] if args else '/tmp/great.png'
PREVIEW = 'preview' in args
NOPETS = 'nopets' in args
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
R = random.Random(7)

L_, D_, H, MZ, SLAB, WX, FZ = 22.0, 12.0, 7.2, 3.6, 0.4, 3.625, -6.8
mat = ML.material
srgb = ML.srgb
LIME, OAK, WAL, WALF = mat('limewash'), mat('oak_floor'), mat('walnut'), mat('walnut_fluted')
BLACK, BRASS, BOUCLE, LINEN = mat('black_steel'), mat('brass'), mat('boucle'), mat('linen')
VGREEN, VWINE, KCREAM, RUST = mat('velvet_green'), mat('velvet_wine'), mat('knit_cream'), mat('cashmere_rust')
CEIL = ML.plain('ceiling', srgb('#e9ddcb'), 0.93)
DARKSTONE = ML.plain('dark_stone', srgb('#1e1c1b'), 0.28)
CERAMIC = ML.plain('ceramic', srgb('#ece6db'), 0.35)
SAGE = ML.plain('ceramic_sage', srgb('#9aa58f'), 0.45)

def emissive(name, rgb, strength):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (*rgb, 1); e.inputs['Strength'].default_value = strength
    o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0]); return m

def window_glass():
    m = bpy.data.materials.new('window_glass'); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    tr = nt.nodes.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value = (0.92, 0.95, 0.95, 1)
    gl = nt.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = 0.02
    fr = nt.nodes.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.5
    mx = nt.nodes.new('ShaderNodeMixShader'); o = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(fr.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(gl.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0])
    return m
GLASS = window_glass()

def translucent_shade(name, rgb, glow):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes
    b = N['Principled BSDF']; b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Roughness'].default_value = 1.0
    b.inputs['Subsurface Weight'].default_value = 0.0; b.inputs['Transmission Weight'].default_value = 0.35
    b.inputs['Emission Color'].default_value = (1, 0.78, 0.5, 1); b.inputs['Emission Strength'].default_value = glow
    return m

def place(objs, loc, rotz=0.0):
    """Move objects built around the origin to a spot (three.js x, z) and turn them (three's rotation.y)."""
    bpy.context.view_layer.update()
    M_ = Matrix.Translation(T(loc[0], 0, loc[1])) @ Matrix.Rotation(rotz, 4, 'Z')
    for o in objs: o.matrix_world = M_ @ o.matrix_world
    return objs

# ================================================================== shell
tbox('floor', L_ - 3.5, 0.02, D_, 3.5 + (L_ - 3.5) / 2, -0.02, -D_ / 2, OAK)
tbox('floor_foyer', 3.5, 0.02, D_, 1.75, -0.02, -D_ / 2, mat('limestone'))
tbox('wall_foyer', 0.25, H, 9, 3.5, 0, -7.5, LIME)
tbox('wall_foyer_lintel', 0.25, H - 3.4, 3, 3.5, 3.4, -1.5, LIME)
tbox('wall_back_mezz', 8.5, H, 0.25, 17.75, 0, -12.125, LIME)
tbox('wall_right', 0.25, H, 12, 22.125, 0, -6, LIME)
tbox('ceiling', L_ - 3.5, 0.2, D_, 3.5 + (L_ - 3.5) / 2, H, -D_ / 2, CEIL)
tbox('ceiling_foyer', 3.375, 0.2, D_, 3.375 / 2, 3.4, -D_ / 2, CEIL)
tbox('wall_foyer_back', 3.5, H, 0.25, 1.75, 0, -12.125, LIME)
# skirting shadow gap along the glass
tbox('glass_sill', 13.5 - WX, 0.03, 0.18, (WX + 13.5) / 2, 0, -11.93, BLACK)

# the glass wall: big panes, slim black frames, a transom at the mezzanine line
bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=0.5)
bmesh.ops.scale(bm, vec=Vector((13.5 - WX, H, 1)), verts=bm.verts)
bmesh.ops.rotate(bm, cent=Vector(), matrix=Matrix.Rotation(math.pi / 2, 3, 'X'), verts=bm.verts)
g = obj_from_bm('window_glass', bm, GLASS); g.location = T((WX + 13.5) / 2, H / 2, -12.0)
for k in range(6):
    x = WX + 0.035 + k * ((13.5 - WX - 0.07) / 5)
    tbox(f'mullion_{k}', 0.07, H, 0.14, x, 0, -11.98, BLACK, bevel=0.004)
for y in (0.0, MZ - 0.035, H - 0.07):
    tbox(f'transom_{y:.1f}', 13.5 - WX, 0.07, 0.14, (WX + 13.5) / 2, y, -11.98, BLACK, bevel=0.004)

# outside: the city and falling snow
sky = bpy.data.materials.new('skyline'); sky.use_nodes = True; nt = sky.node_tree
for n in list(nt.nodes): nt.nodes.remove(n)
ti = nt.nodes.new('ShaderNodeTexImage'); ti.image = bpy.data.images.load(os.path.join(ML.TEX, 'skyline_col.jpg')); ti.extension = 'EXTEND'
em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 0.8
out = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(ti.outputs[0], em.inputs[0]); nt.links.new(em.outputs[0], out.inputs[0])
bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=0.5)
bmesh.ops.scale(bm, vec=Vector((90, 35.2, 1)), verts=bm.verts); bmesh.ops.rotate(bm, cent=Vector(), matrix=Matrix.Rotation(math.pi / 2, 3, 'X'), verts=bm.verts)
lay = bm.loops.layers.uv.verify()
for f in bm.faces:
    for l in f.loops: l[lay].uv = (l.vert.co.x / 90 + 0.5, l.vert.co.z / 35.2 + 0.5)
bd = bpy.data.meshes.new('backdrop'); bm.to_mesh(bd); bm.free(); bd.materials.append(sky)
bdo = bpy.data.objects.new('backdrop', bd); coll('outside').objects.link(bdo); bdo.location = T(8.5, 14.0, -70); bdo.scale = (1.45, 1.45, 1.45)
SNOW = emissive('snow', (0.85, 0.88, 0.95), 0.55)
bm = bmesh.new()
for i in range(900):
    p = Vector((R.uniform(-6, 24), R.uniform(13, 40), R.uniform(-1, 16)))
    bmesh.ops.create_icosphere(bm, subdivisions=1, radius=R.uniform(0.012, 0.03), matrix=Matrix.Translation(p))
sn = obj_from_bm('snow', bm, SNOW, 'outside', uv=False)

# ================================================================== the mezzanine block seen from the great room
WHITE = ML.plain('slab_white', srgb('#ece5da'), 0.85)
tbox('slab_main', 7.3, SLAB, D_, 18.35, MZ - SLAB, -D_ / 2, WHITE, bevel=0.004)
tbox('slab_landing', 1.2, SLAB, 5.8, 14.1, MZ - SLAB, -9.1, WHITE, bevel=0.004)
tbox('slab_main_top', 7.3, 0.02, D_, 18.35, MZ - 0.02, -D_ / 2, OAK)
tbox('stair_wall', 0.25, MZ + 1.05, 6.2, 14.825, 0, -3.1, LIME, bevel=0.004)
for i in range(20):
    tbox(f'tread_{i}', 1.05, 0.08, 0.3, 14.12, (i + 1) * 0.18 - 0.08, -0.55 - i * 0.28, mat('oak'), bevel=0.006)
def frameless(name, w, x, y0, z, side=False):
    h = 1.05
    if side: tbox(name, 0.012, h, w, x, y0, z, GLASS); tbox(name + '_shoe', 0.06, 0.05, w, x, y0, z, BLACK)
    else: tbox(name, w, h, 0.012, x, y0, z, GLASS); tbox(name + '_shoe', w, 0.05, 0.06, x, y0, z, BLACK)
frameless('rail_side', 5.8, 13.53, MZ, -9.1, True); frameless('rail_front', 7.3, 18.35, MZ, -0.03)
def studio_pane(name, w, x, z, side=False):
    h = MZ - SLAB
    if side: tbox(name, 0.012, h, w, x, 0, z, GLASS)
    else: tbox(name, w, h, 0.012, x, 0, z, GLASS)
    for (a, b, c, d_, e, f) in ((0.035, h, 0.035, x - (0 if side else w / 2), 0, z - (w / 2 if side else 0)), (0.035, h, 0.035, x + (0 if side else w / 2), 0, z + (w / 2 if side else 0))):
        tbox(name + '_post', a, b, c, d_, e, f, BLACK)
    tbox(name + '_head', 0.04 if side else w, 0.04, w if side else 0.04, x, h - 0.04, z, BLACK)
studio_pane('ctrl_side', 4.8, 13.5, -9.6, True); studio_pane('ctrl_front', 4.15, 15.575, -7.2); studio_pane('booth_front', 4.3, 19.85, -7.2)
for i in range(48): tbox(f'slat_{i}', 0.035, 2.9, 0.035, 13.66 + i * 0.083, 0.1, -11.86, WAL)
tbox('ctrl_rug', 4.1, 0.012, 4.75, 15.55, 0.0, -9.6, mat('wool_charcoal'))

# ================================================================== the fireplace block, the floating bench, the window seat
def fireplace():
    # the block, built round its fire opening
    tbox('fp_bottom', 0.78, 0.2, 1.6, WX + 0.39, 0.42, FZ, LIME, bevel=0.006)
    tbox('fp_top', 0.78, H - 1.12, 1.6, WX + 0.39, 1.12, FZ, LIME, bevel=0.006)
    tbox('fp_left', 0.78, 0.5, 0.225, WX + 0.39, 0.62, FZ - 0.6875, LIME)
    tbox('fp_right', 0.78, 0.5, 0.225, WX + 0.39, 0.62, FZ + 0.6875, LIME)
    # a black steel firebox lining
    tbox('fb_back', 0.02, 0.5, 1.15, WX + 0.37, 0.62, FZ, BLACK)
    tbox('fb_floor', 0.42, 0.01, 1.15, WX + 0.58, 0.62, FZ, BLACK)
    tbox('fb_roof', 0.42, 0.01, 1.15, WX + 0.58, 1.11, FZ, BLACK)
    for s in (-1, 1): tbox(f'fb_side{s}', 0.42, 0.5, 0.01, WX + 0.58, 0.62, FZ + s * 0.57, BLACK)
    # a bed of dark stones, three logs and the flames
    STONE = ML.plain('fire_stones', srgb('#2a2826'), 0.6)
    bm = bmesh.new()
    for i in range(140):
        p = T(WX + R.uniform(0.45, 0.74), 0.64, FZ + R.uniform(-0.52, 0.52))
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=R.uniform(0.018, 0.034), matrix=Matrix.Translation(p) @ Matrix.Diagonal((1, 1, 0.6, 1)))
    obj_from_bm('fire_stones', bm, STONE, smooth=True)
    LOG = bpy.data.materials.new('log'); LOG.use_nodes = True; nt = LOG.node_tree; N = nt.nodes
    b = N['Principled BSDF']; b.inputs['Base Color'].default_value = (*srgb('#2b211b'), 1); b.inputs['Roughness'].default_value = 0.9
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 18; nz.inputs['Detail'].default_value = 6
    ramp = N.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position = 0.62; ramp.color_ramp.elements[0].color = (0, 0, 0, 1)
    ramp.color_ramp.elements[1].position = 0.7; ramp.color_ramp.elements[1].color = (1, 0.32, 0.05, 1)
    nt.links.new(nz.outputs['Fac'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 6
    for i, (dz, ang) in enumerate(((-0.22, 0.25), (0.18, -0.2), (0.0, 0.05))):
        o = cylinder(f'log_{i}', 0.045, 0.04, 0.62, T(WX + 0.58, 0.7 + (0.06 if i == 2 else 0), FZ + dz), LOG, 16, 'Y')
        o.rotation_euler = (0, 0, ang)
    FL = bpy.data.materials.new('flame'); FL.use_nodes = True; nt = FL.node_tree; N = nt.nodes
    for n in list(N): N.remove(n)
    tc = N.new('ShaderNodeTexCoord'); sep = N.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['UV'], sep.inputs[0])
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 4.0; nz.inputs['Detail'].default_value = 3; nt.links.new(tc.outputs['UV'], nz.inputs['Vector'])
    # tongue shape: bright at the base and centre, thinning upward, broken by noise
    mth = N.new('ShaderNodeMath'); mth.operation = 'SUBTRACT'; mth.inputs[0].default_value = 0.5; nt.links.new(sep.outputs['X'], mth.inputs[1])
    ab = N.new('ShaderNodeMath'); ab.operation = 'ABSOLUTE'; nt.links.new(mth.outputs[0], ab.inputs[0])
    wid = N.new('ShaderNodeMath'); wid.operation = 'MULTIPLY_ADD'; wid.inputs[1].default_value = -0.42; wid.inputs[2].default_value = 0.48; nt.links.new(sep.outputs['Y'], wid.inputs[0])
    sh = N.new('ShaderNodeMath'); sh.operation = 'SUBTRACT'; nt.links.new(wid.outputs[0], sh.inputs[0]); nt.links.new(ab.outputs[0], sh.inputs[1])
    nn = N.new('ShaderNodeMath'); nn.operation = 'MULTIPLY_ADD'; nn.inputs[1].default_value = 0.35; nn.inputs[2].default_value = -0.17; nt.links.new(nz.outputs['Fac'], nn.inputs[0])
    sh2 = N.new('ShaderNodeMath'); sh2.operation = 'ADD'; nt.links.new(sh.outputs[0], sh2.inputs[0]); nt.links.new(nn.outputs[0], sh2.inputs[1])
    mask = N.new('ShaderNodeMath'); mask.operation = 'MULTIPLY'; mask.inputs[1].default_value = 9.0; mask.use_clamp = True; nt.links.new(sh2.outputs[0], mask.inputs[0])
    ramp = N.new('ShaderNodeValToRGB'); cr = ramp.color_ramp
    cr.elements[0].position = 0.0; cr.elements[0].color = (1.0, 0.18, 0.02, 1); cr.elements[1].position = 1.0; cr.elements[1].color = (1.0, 0.75, 0.35, 1)
    nt.links.new(sep.outputs['Y'], ramp.inputs[0])
    inv = N.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1.0; nt.links.new(sep.outputs['Y'], inv.inputs[1])
    e = N.new('ShaderNodeEmission'); e.inputs['Strength'].default_value = 14
    rgbmix = N.new('ShaderNodeMix'); rgbmix.data_type = 'RGBA'; rgbmix.inputs['B'].default_value = (1, 0.86, 0.55, 1)
    nt.links.new(inv.outputs[0], rgbmix.inputs['Factor']); nt.links.new(ramp.outputs[0], rgbmix.inputs['A'])
    nt.links.new(rgbmix.outputs['Result'], e.inputs['Color'])
    tr = N.new('ShaderNodeBsdfTransparent'); mx = N.new('ShaderNodeMixShader'); o = N.new('ShaderNodeOutputMaterial')
    nt.links.new(mask.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(e.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0])
    for i in range(9):
        w, h = R.uniform(0.16, 0.26), R.uniform(0.2, 0.34)
        bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=4, y_segments=6, size=0.5)
        lay = bm.loops.layers.uv.verify()
        for f in bm.faces:
            for l in f.loops: l[lay].uv = (l.vert.co.x + 0.5, l.vert.co.y + 0.5)
        bmesh.ops.scale(bm, vec=Vector((w, h, 1)), verts=bm.verts)
        for v in bm.verts: v.co.z = 0.04 * math.sin((v.co.y / h + 0.5) * 3 + i)   # a slight curl
        bmesh.ops.rotate(bm, cent=Vector(), matrix=Matrix.Rotation(math.pi / 2, 3, 'X'), verts=bm.verts)
        me = bpy.data.meshes.new(f'flame_{i}'); bm.to_mesh(me); bm.free(); me.materials.append(FL)
        ob = bpy.data.objects.new(f'flame_{i}', me); coll('house').objects.link(ob)
        ob.location = T(WX + R.uniform(0.5, 0.66), 0.66 + h / 2, FZ + R.uniform(-0.38, 0.38)); ob.rotation_euler = (0, 0, R.uniform(-0.6, 0.6) + math.pi / 2)
    light('fire_point', 'POINT', T(WX + 0.6, 0.85, FZ), 60, (1.0, 0.45, 0.12), size=0.15)
    light('fire_glow', 'AREA', T(WX + 0.95, 0.85, FZ), 70, (1.0, 0.5, 0.18), size=0.8, rot=(0, math.radians(-90), 0))
fireplace()
tbox('bench', 0.98, 0.34, 8.6, WX + 0.49, 0.08, -7.1, LIME, bevel=0.008)
tbox('bench_plinth', 0.7, 0.08, 8.4, WX + 0.35, 0, -7.1, BLACK)
tbox('seat', 2.8, 0.34, 0.9, WX + 1.4, 0.08, -11.55, LIME, bevel=0.008)
tbox('seat_plinth', 2.6, 0.08, 0.7, WX + 1.3, 0, -11.55, BLACK)
c = pillow('seat_cushion', 1.36, 0.7, 0.075, T(WX + 1.2, 0.46, -11.58), VGREEN, rot=(math.pi / 2, 0, 0), pinch=0.02)

# ================================================================== walnut built-ins with records, books and light
SLEEVES = [ML.plain(f'sleeve_{i}', srgb(c), 0.7) for i, c in enumerate(['#ece8e1', '#d6cfc3', '#2a2a2c', '#6b6660', '#b9a68a', '#2f4a3e', '#8c8478', '#c8bfb2', '#7a2a30', '#3b4a5e', '#d9b77a'])]
BOOKS = [ML.plain(f'book_{i}', srgb(c), 0.75) for i, c in enumerate(['#e9e3d8', '#cfc6b8', '#3a3a3c', '#6f675e', '#a8977c', '#355244', '#5c3e2b', '#7d2c33', '#2e3a4d', '#bfae8e'])]
def shelf_contents(name, z0, z1, y, kind):
    if os.environ.get('LOOK') == 'sky': return shelf_simple(name, z0, z1, y, kind)
    bm = bmesh.new(); mats = SLEEVES if kind == 'records' else BOOKS; fidx = []
    z = z0 + 0.03
    while z < z1 - 0.04:
        if kind == 'records':
            run = R.randint(18, 60)
            for i in range(run):
                t = R.uniform(0.0035, 0.006)
                if z + t > z1 - 0.04: break
                lean = R.uniform(-0.01, 0.01)
                m = Matrix.Translation(T(WX + 0.21, y + 0.158, z + t / 2)) @ Matrix.Rotation(lean, 4, 'X') @ Matrix.Diagonal((0.315, t, 0.315, 1))
                r_ = bmesh.ops.create_cube(bm, size=1.0, matrix=m); fidx.append((r_['verts'], R.randrange(len(mats))))
                z += t + 0.0004
            z += R.uniform(0.06, 0.22)
        else:
            if R.random() < 0.15:                                     # a short stack lying flat
                hgt = 0
                for i in range(R.randint(2, 5)):
                    th = R.uniform(0.025, 0.05); dz = R.uniform(0.2, 0.26)
                    m = Matrix.Translation(T(WX + 0.2, y + hgt + th / 2, z + dz / 2)) @ Matrix.Rotation(R.uniform(-0.05, 0.05), 4, 'Z') @ Matrix.Diagonal((R.uniform(0.15, 0.2), dz, th, 1))
                    r_ = bmesh.ops.create_cube(bm, size=1.0, matrix=m); fidx.append((r_['verts'], R.randrange(len(mats)))); hgt += th
                z += 0.3; continue
            run = R.randint(6, 22)
            for i in range(run):
                t = R.uniform(0.018, 0.048); hh = R.uniform(0.2, 0.31); dd = R.uniform(0.14, 0.22)
                if z + t > z1 - 0.04: break
                m = Matrix.Translation(T(WX + 0.3 - dd / 2, y + hh / 2, z + t / 2)) @ Matrix.Diagonal((dd, t, hh, 1))
                r_ = bmesh.ops.create_cube(bm, size=1.0, matrix=m); fidx.append((r_['verts'], R.randrange(len(mats))))
                z += t + 0.001
            z += R.uniform(0.12, 0.4)
    bm.faces.ensure_lookup_table()
    vmat = {}
    for vs, mi in fidx:
        for v in vs: vmat[v] = mi
    for f in bm.faces: f.material_index = vmat.get(f.verts[0], 0)
    return obj_from_bm(name, bm, mats, smooth=False)

def shelf_simple(name, z0, z1, y, kind):
    """Game-like shelves: records and books as soft rounded volumes in a few colours."""
    mats = SLEEVES if kind == 'records' else BOOKS; objs = []
    z = z0 + 0.05; k = 0
    while z < z1 - 0.12:
        if kind == 'records':
            w = min(R.uniform(0.18, 0.42), z1 - 0.06 - z); hgt, dep = 0.3, 0.31
        else:
            w = min(R.uniform(0.05, 0.11), z1 - 0.06 - z); hgt, dep = R.uniform(0.2, 0.3), R.uniform(0.16, 0.22)
        if w < 0.04: break
        o = tbox(f'{name}_{k}', dep, hgt, w, WX + 0.31 - dep / 2, y + 0.002, z + w / 2, mats[R.randrange(len(mats))], bevel=min(0.012, w * 0.2), segs=3)
        if kind != 'records' and R.random() < 0.25: o.rotation_euler = (math.radians(R.choice([-1, 1]) * R.uniform(6, 12)), 0, 0)
        objs.append(o); k += 1
        z += w + (R.uniform(0.004, 0.01) if R.random() > 0.18 else R.uniform(0.1, 0.25))
    return objs

COVERS = []
def cover_mat(i):
    import numpy as np
    from PIL import Image, ImageDraw
    rr = random.Random(100 + i); im = Image.new('RGB', (512, 512), rr.choice(['#e8e1d4', '#2a2a2c', '#7a2a30', '#2f4a3e', '#d9b77a', '#3b4a5e']))
    d = ImageDraw.Draw(im)
    for k in range(rr.randint(1, 4)):
        c = rr.choice(['#e8e1d4', '#c8553d', '#2a2a2c', '#d9b77a', '#6b8f71', '#f2efe9'])
        if rr.random() < 0.5: d.ellipse([rr.randint(-100, 300), rr.randint(-100, 300), rr.randint(250, 600), rr.randint(250, 600)], fill=c)
        else: d.rectangle([rr.randint(0, 200), rr.randint(0, 300), rr.randint(250, 512), rr.randint(320, 512)], fill=c)
    p = f'/tmp/cover_{i}.png'; im.save(p)
    m = bpy.data.materials.new(f'cover_{i}'); m.use_nodes = True; nt = m.node_tree; ti = nt.nodes.new('ShaderNodeTexImage'); ti.image = bpy.data.images.load(p)
    nt.links.new(ti.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); nt.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.6
    return m

def builtins():
    for run, (z0, z1) in enumerate(((-11.95, -7.7), (-5.9, -2.8))):
        ln, zc = z1 - z0, (z0 + z1) / 2
        tbox(f'bi{run}_back', 0.02, 2.8, ln, WX + 0.01, 0.42, zc, WAL)
        tbox(f'bi{run}_top', 0.4, 0.035, ln, WX + 0.2, 3.185, zc, WAL, bevel=0.003)
        nd = max(2, round(ln / 1.05)); step = ln / nd
        for k in range(nd + 1): tbox(f'bi{run}_div{k}', 0.38, 2.8, 0.025, WX + 0.19, 0.42, z0 + k * step + (0.0125 if k == 0 else -0.0125 if k == nd else 0), WAL, bevel=0.002)
        for s, y in enumerate((0.74, 1.26, 1.78, 2.30, 2.82)):
            tbox(f'bi{run}_shelf{s}', 0.37, 0.028, ln - 0.01, WX + 0.195, y, zc, WAL, bevel=0.002)
            tbox(f'bi{run}_led{s}', 0.012, 0.006, ln - 0.06, WX + 0.36, y - 0.007, zc, emissive('led', (1.0, 0.78, 0.52), 9))
            light(f'bi{run}_ledl{s}', 'AREA', T(WX + 0.3, y - 0.012, zc), 5.5, kelvin(2700), size=0.05, rot=(0, 0, 0)).data.shape = 'RECTANGLE'
            l = bpy.data.objects[f'bi{run}_ledl{s}']; l.data.size = 0.05; l.data.size_y = ln - 0.1; l.rotation_euler = (math.pi, 0, 0)
        for s, y in enumerate((0.42, 0.768)):
            shelf_contents(f'bi{run}_records{s}', z0, z1, y, 'records')
        for s, y in enumerate((1.288, 1.808, 2.328)):
            shelf_contents(f'bi{run}_books{s}', z0, z1, y, 'books')
        # a few things on the top shelf and face-out sleeves
        for k in range(3):
            zz = z0 + (k + 0.5) * ln / 3
            if k == 1:
                cylinder(f'bi{run}_vase{k}', 0.06, 0.08, 0.22, T(WX + 0.2, 2.848 + 0.11, zz), SAGE if run else CERAMIC, 32)
            else:
                cylinder(f'bi{run}_bowl{k}', 0.1, 0.06, 0.07, T(WX + 0.2, 2.848 + 0.035, zz), CERAMIC, 40)
        for k in range(2):
            cm = cover_mat(run * 2 + k); zz = z0 + 0.4 + k * (ln - 0.8)
            cv = tbox(f'bi{run}_cover{k}', 0.006, 0.315, 0.315, WX + 0.34, 0.768, zz, cm)
            cv.rotation_euler = (0, math.radians(-8), 0)
            me = cv.data; lay = me.uv_layers.active.data
            for poly in me.polygons:
                for li in poly.loop_indices:
                    co = me.vertices[me.loops[li].vertex_index].co; lay[li].uv = (co.y / 0.315 + 0.5, co.z / 0.315 + 0.5)
builtins()

# ================================================================== the Persian rug with fringe
def rug():
    x0, x1, z0, z1 = 4.95, 9.35, -4.3, -9.3
    o = tbox('rug', x1 - x0, 0.012, abs(z1 - z0), (x0 + x1) / 2, 0.0, (z0 + z1) / 2, mat('persian'))
    me = o.data; lay = me.uv_layers.active.data
    for poly in me.polygons:
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co + o.location
            lay[li].uv = (co.x - x0, co.y - (-z0))
    FR = ML.plain('fringe', srgb('#e6dccb'), 0.9)
    bm = bmesh.new()
    for zz, s in ((z0, 1), (z1, -1)):
        x = x0 + 0.03
        while x < x1 - 0.03:
            ln = R.uniform(0.07, 0.1); ang = R.uniform(-0.25, 0.25)
            m = Matrix.Translation(T(x, 0.004, zz + s * ln / 2)) @ Matrix.Rotation(ang, 4, 'Z') @ Matrix.Diagonal((0.003, ln, 0.003, 1))
            bmesh.ops.create_cube(bm, size=1.0, matrix=m); x += R.uniform(0.006, 0.01)
    obj_from_bm('rug_fringe', bm, FR, uv=False)
rug()

# ================================================================== sofa, lounge chair, pouf, table, lamps
def sofa():
    cx, cz = 8.05, FZ
    objs = []
    objs.append(tbox('sofa_plinth', 0.86, 0.1, 3.0, cx + 0.05, 0, cz, BLACK))
    objs.append(tbox('sofa_base', 1.08, 0.25, 3.3, cx, 0.1, cz, BOUCLE, bevel=0.05, segs=5))
    objs.append(tbox('sofa_back', 0.24, 0.5, 2.9, cx + 0.42, 0.33, cz, BOUCLE, bevel=0.07, segs=6))
    for s in (-1, 1): objs.append(tbox(f'sofa_arm{s}', 1.08, 0.42, 0.22, cx, 0.33, cz + s * 1.54, BOUCLE, bevel=0.08, segs=6))
    for s in (-1, 1):
        objs.append(pillow(f'sofa_seat{s}', 0.84, 1.42, 0.17, T(cx - 0.08, 0.43, cz + s * 0.71), BOUCLE, rot=(math.pi / 2, 0, 0), pinch=0.02, res=20))
        objs.append(lean(pillow(f'sofa_backc{s}', 1.42, 0.46, 0.2, T(cx + 0.24, 0.72, cz + s * 0.71), BOUCLE, pinch=0.03, res=20), math.pi / 2, math.radians(10)))
    # throw pillows: green velvet and wine velvet at one end, a linen lumbar at the other
    lean(pillow('pil_green', 0.5, 0.5, 0.16, T(cx + 0.1, 0.74, cz - 1.2), VGREEN, pinch=0.08), math.pi / 2 + 0.22, math.radians(16))
    lean(pillow('pil_wine', 0.44, 0.44, 0.15, T(cx + 0.02, 0.71, cz - 0.8), VWINE, pinch=0.08), math.pi / 2 - 0.18, math.radians(20))
    lean(pillow('pil_linen', 0.6, 0.32, 0.14, T(cx + 0.06, 0.66, cz + 0.95), LINEN, pinch=0.06), math.pi / 2 + 0.08, math.radians(18))
    return objs
SOFA = sofa()

def throw():
    """A rust cashmere throw folded over the sofa's near arm: a soft profile swept across the arm, gently rippled."""
    prof = [(5.44, 0.47), (5.43, 0.66), (5.41, 0.745), (5.36, 0.785), (5.26, 0.795), (5.16, 0.785), (5.11, 0.745), (5.095, 0.6), (5.09, 0.36)]
    bm = bmesh.new(); lay = bm.loops.layers.uv.verify(); rows = []
    nx = 24
    for i in range(nx + 1):
        x = 7.72 + i / nx * 0.58
        row = []
        for j, (y, z) in enumerate(prof):
            wob = 0.012 * math.sin(i * 0.9 + j * 0.7) * (1 if j in (0, 1, len(prof) - 1, len(prof) - 2) else 0.3)
            row.append(bm.verts.new((x, y + (wob if y < 5.2 else -wob), z)))
        rows.append(row)
    acc = [0.0]
    for j in range(1, len(prof)): acc.append(acc[-1] + math.dist(prof[j], prof[j - 1]))
    for i in range(nx):
        for j in range(len(prof) - 1):
            f = bm.faces.new((rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1]))
            for loop, (a, b) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): loop[lay].uv = (a / nx * 0.58, acc[b])
    ob = obj_from_bm('throw', bm, RUST, smooth=True, uv=False)
    ob.modifiers.new('thick', 'SOLIDIFY').thickness = 0.012; subsurf(ob, 2)
throw()

def lounge_chair():
    objs = []
    # tubular sled frame, then seat and back in green velvet
    for s in (-1, 1):
        objs.append(tube(f'lc_frame{s}', [T(0.42, 0.02, s * 0.36), T(-0.36, 0.02, s * 0.36), T(-0.42, 0.06, s * 0.36), T(-0.4, 0.62, s * 0.36), T(-0.36, 0.7, s * 0.36)], 0.012, BLACK))
    objs.append(tbox('lc_rail', 0.03, 0.03, 0.74, 0.3, 0.2, 0, BLACK))
    objs.append(pillow('lc_seat', 0.78, 0.7, 0.15, T(0.04, 0.3, 0), VGREEN, rot=(math.pi / 2, 0, 0), pinch=0.02, res=18))
    objs.append(lean(pillow('lc_back', 0.7, 0.62, 0.15, T(-0.3, 0.62, 0), VGREEN, pinch=0.03, res=18), math.pi / 2, math.radians(-14)))
    objs.append(lean(pillow('lc_pillow', 0.42, 0.34, 0.12, T(-0.2, 0.56, 0.08), KCREAM, pinch=0.08), math.pi / 2 + 0.2, math.radians(-18)))
    return place(objs, (5.85, -3.75), 1.2)
lounge_chair()

o = cylinder('pouf', 0.36, 0.36, 0.4, T(5.35, 0.2, -9.15), BOUCLE, 64); add_bevel(o, 0.08, 8, math.radians(30))

def coffee_table():
    tbox('ct_top', 0.82, 0.04, 1.5, 6.35, 0.32, FZ, DARKSTONE, bevel=0.008)
    tbox('ct_base', 0.6, 0.32, 1.2, 6.35, 0, FZ, BLACK, bevel=0.004)
    tbox('ct_book1', 0.26, 0.035, 0.34, 6.3, 0.36, FZ - 0.35, BOOKS[0], bevel=0.003)
    tbox('ct_book2', 0.22, 0.028, 0.3, 6.31, 0.395, FZ - 0.34, BOOKS[5], bevel=0.003)
    o = sphere('ct_bowl', 0.11, T(6.32, 0.37, FZ + 0.3), BRASS, scale=(1, 1, 0.45))
    cylinder('ct_vase', 0.035, 0.05, 0.16, T(6.42, 0.44, FZ + 0.05), SAGE, 32)
    for i in range(7):
        a = R.uniform(0, 6.28); tube(f'ct_twig{i}', [T(6.42, 0.5, FZ + 0.05), T(6.42 + math.cos(a) * 0.06, 0.72, FZ + 0.05 + math.sin(a) * 0.06), T(6.42 + math.cos(a) * 0.12, 0.85 + R.uniform(0, 0.12), FZ + 0.05 + math.sin(a) * 0.12)], 0.003, ML.plain('twig', srgb('#5b4632'), 0.8))
coffee_table()

def arc_lamp():
    bx, bz, sx, sz = 5.05, -2.35, 6.0, -3.55
    tbox('al_base', 0.34, 0.07, 0.34, bx, 0, bz, DARKSTONE, bevel=0.01)
    tube('al_arc', [T(bx, 0.07, bz), T(bx, 1.4, bz - 0.05), T(bx + 0.1, 2.3, bz - 0.25), T(bx + 0.45, 2.5, bz - 0.65), T(sx - 0.25, 2.35, sz + 0.3), T(sx, 2.12, sz)], 0.013, BRASS, res=12)
    sh = cylinder('al_shade', 0.22, 0.3, 0.26, T(sx, 1.95, sz), translucent_shade('shade', srgb('#efe6d6'), 0.8), 64, cap=False)
    sh.modifiers.new('s', 'SOLIDIFY').thickness = 0.004
    light('al_bulb', 'POINT', T(sx, 1.93, sz), 22, kelvin(2700), size=0.04)
arc_lamp()

def mobile():
    cx, cz, top = 6.9, FZ, 5.3
    tube('mb_stem', [T(cx, H, cz), T(cx, (H + top) / 2, cz), T(cx, top, cz)], 0.004, BLACK)
    OPAL = bpy.data.materials.new('opal'); OPAL.use_nodes = True; b = OPAL.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (1, 0.97, 0.92, 1); b.inputs['Roughness'].default_value = 0.35; b.inputs['Transmission Weight'].default_value = 0.6
    b.inputs['Emission Color'].default_value = (1, 0.82, 0.6, 1); b.inputs['Emission Strength'].default_value = 3.5
    for i, (ln, dy, a) in enumerate(((1.3, 0.2, 0.0), (0.9, -0.3, 2.1), (1.1, 0.45, 3.9), (0.7, -0.1, 5.2))):
        ex, ez, ey = cx + math.cos(a) * ln, cz + math.sin(a) * ln, top + dy
        tube(f'mb_rod{i}', [T(cx, top, cz), T((cx + ex) / 2, (top + ey) / 2, (cz + ez) / 2), T(ex, ey, ez)], 0.005, BRASS)
        sphere(f'mb_globe{i}', 0.1, T(ex, ey - 0.08, ez), OPAL, segs=48, rings=24)
        light(f'mb_light{i}', 'POINT', T(ex, ey - 0.08, ez), 14, kelvin(2600), size=0.08)
mobile()

# ================================================================== modules: piano, tree, Christmas, plants, pets
import piano, tree, xmas, plants
piano.build(sc, place)
(tree.build_stylized if os.environ.get('STYLE') else tree.build)(sc)
xmas.build(sc)
plants.build(sc)
if not NOPETS:
    if os.environ.get('LOOK') == 'sky': import pets_shell as pets
    else: import pets
    pets.build(sc, place)
if not os.environ.get('GREATONLY'):
    import rooms
    rooms.build(globals())
    if not os.environ.get('NOLUXE'):
        import luxe; luxe.build(globals()); luxe.build2(globals())
        import xmas2; xmas2.build(globals())
        import xmas3; xmas3.build(globals())
        import links; links.build(globals())

# ================================================================== light, camera, render
for i, x in enumerate([5.2, 7.1, 9.0, 10.9, 12.8]):
    for j, z in enumerate([-1.6, -3.5, -5.4, -7.3, -9.2, -11.1]):
        cylinder(f'dl_can_{i}_{j}', 0.05, 0.05, 0.01, T(x, H - 0.005, z), emissive('downlight', (1, 0.86, 0.68), 6), 24)
        if (i + j) % 2 == 0 or x < 8:
            light(f'dl_{i}_{j}', 'SPOT', T(x, H - 0.04, z), 140, kelvin(2700), size=0.04, rot=(0, 0, 0), spot=math.radians(55), blend=0.9)
light('window_cool', 'AREA', T(8.5, 3.6, -12.6), 260, (0.55, 0.65, 1.0), size=9.5, rot=(math.radians(-90), 0, 0)).data.size_y = 7
bpy.data.objects['window_cool'].data.shape = 'RECTANGLE'
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.012, 0.018, 0.035, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 1.0
if os.environ.get('STYLE'):
    w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.02, 0.022, 0.04, 1)
if os.environ.get('LOOK') == 'sky':
    w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.11, 0.09, 0.08, 1)
    f = light('sky_fill', 'AREA', T(9.5, 3.2, 2.5), 380, (1.0, 0.82, 0.62), size=9.0); look_at(f, T(6.5, 1.5, -8))
    rim = light('sky_rim', 'AREA', T(8.5, 4.0, -13.0), 900, (0.55, 0.68, 1.0), size=10.0); look_at(rim, T(7.5, 1.0, -6))
    sc.view_settings.view_transform = os.environ.get('VT', 'AgX')
    try: sc.view_settings.look = os.environ.get('VLOOK', 'AgX - Punchy')
    except Exception as e: print('look', e)
    sc.view_settings.exposure = float(os.environ.get('EXPOSURE', 0.0))
if os.environ.get('OUTLINE'):
    sc.render.use_freestyle = True; sc.render.line_thickness_mode = 'ABSOLUTE'; sc.render.line_thickness = float(os.environ.get('OUTLINE'))
    fs = sc.view_layers[0].freestyle_settings; fs.crease_angle = math.radians(140)
    ls = fs.linesets[0] if fs.linesets else fs.linesets.new('lines')
    ls.select_by_visibility = True; ls.select_silhouette = True; ls.select_border = True; ls.select_crease = True; ls.select_contour = True
    if ls.linestyle is None: ls.linestyle = bpy.data.linestyles.new('ink')
    ls.linestyle.color = (0.18, 0.12, 0.09); ls.linestyle.alpha = 0.75
    for name in ('outside',):
        c = bpy.data.collections.get(name)
        if c: ls.select_by_collection = True; ls.collection = c; ls.collection_negation = 'EXCLUSIVE'

cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); coll('cams').objects.link(cam); sc.camera = cam
cam.location = T(9.7, 1.55, 0.9); look_at(cam, T(6.5, 1.95, -9.0))
cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 24; cam.data.lens = 24 / (2 * math.tan(math.radians(23)))
cam.data.clip_start = 0.05; cam.data.clip_end = 200

sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'
cy.samples = int(os.environ.get('SAMPLES', 16 if PREVIEW else 160)); cy.use_adaptive_sampling = True; cy.adaptive_threshold = 0.02
cy.use_denoising = True; cy.max_bounces = 10; cy.diffuse_bounces = 4; cy.glossy_bounces = 4; cy.transmission_bounces = 8; cy.transparent_max_bounces = 48
cy.sample_clamp_indirect = 8; cy.use_light_tree = True; cy.tile_size = 768; cy.use_auto_tile = True; cy.caustics_reflective = False; cy.caustics_refractive = False
sc.render.resolution_x, sc.render.resolution_y = (int(os.environ.get('RESX', 800)), int(os.environ.get('RESX', 800)) * 5 // 8) if PREVIEW else (1920, 1200)
if os.environ.get('LOOK') != 'sky':
    sc.view_settings.view_transform = 'AgX'
    try: sc.view_settings.look = 'AgX - Medium High Contrast'
    except Exception: pass
    sc.view_settings.exposure = float(os.environ.get('EXPOSURE', 0.3))
sc.render.filepath = OUT
if os.environ.get('LOOK'):
    import looks
    look = os.environ['LOOK']
    if look in ('cel', 'flat'):
        cy.max_bounces = 2; cy.diffuse_bounces = 1
    looks.apply(look)

# ================================================================== the whole house: one camera per zone and the dollhouse overview
def set_cam(pos, look, vfov):
    cam.location = T(*pos); look_at(cam, T(*look)); cam.data.lens = 24 / (2 * math.tan(math.radians(vfov / 2)))
TARGET = Vector((11.2, 2.2, -6.0)); _d = Vector((-0.22, 0.5, 1)).normalized()
VIEWDEFS = {
    'overview': (tuple(TARGET + _d * 28.5), tuple(TARGET), 35),
    'listening': ((5.7, 1.3, -10.25), (9.1, 0.95, -11.7), 50),
    'great':    ((9.7, 1.55, 0.9), (6.5, 1.95, -9.0), 46),
    'foyer':    ((2.55, 1.55, -0.35), (1.25, 2.6, -11.5), 62),
    'stage':    ((13.6, 1.6, 0.6), (10.6, 1.0, -2.9), 44),
    'control':  ((14.0, 1.5, -7.45), (17.6, 1.15, -10.6), 56),
    'booth':    ((17.95, 1.5, -7.45), (21.3, 1.15, -10.5), 58),
    'kitchen':  ((15.4, 1.65, -0.25), (20.4, 0.95, -4.3), 56),
    'library':  ((15.8, 3.6 + 1.6, -0.45), (16.9, 3.6 + 1.25, -10.5), 54),
    'archive':  ((20.3, 3.6 + 1.6, -0.4), (20.3, 3.6 + 1.0, -10.0), 50),
    'blog':     ((18.35, 3.6 + 1.5, -0.95), (19.9, 3.6 + 0.85, -2.45), 52),
    'tree':     ((9.3, 1.75, -6.9), (12.05, 2.55, -10.3), 52),
}
HIDE_OVERVIEW = [o for o in bpy.data.objects if o.name.startswith(('ceiling', 'dl_can_')) or o.name.endswith(('_trim', '_lens'))]
HIDE_OVERVIEW += list(coll('outside').objects)
ov_fill = None; view_fill = None
FILL = {'listening': 50, 'foyer': 70, 'stage': 0, 'control': 90, 'booth': 90, 'kitchen': 80, 'library': 70, 'archive': 70, 'great': 0, 'overview': 0}
def set_view(v):
    global ov_fill, view_fill
    if view_fill is None:
        view_fill = light('view_fill', 'AREA', T(0, 0, 0), 1, (1.0, 0.84, 0.66), size=2.5)
    pos_, look_, _ = VIEWDEFS[v]
    view_fill.location = T(pos_[0], pos_[1] + 0.5, pos_[2]) + (T(*pos_) - T(*look_)).normalized() * 0.8; look_at(view_fill, T(*look_))
    view_fill.data.energy = FILL.get(v, 0); view_fill.hide_render = FILL.get(v, 0) == 0
    pos, look, vfov = VIEWDEFS[v]; set_cam(pos, look, vfov)
    ov = v == 'overview'
    for o in HIDE_OVERVIEW: o.hide_render = ov
    if ov and ov_fill is None:
        ov_fill = light('ov_fill', 'AREA', T(8.0, 22.0, 16.0), 9000, (1.0, 0.88, 0.76), size=20.0); look_at(ov_fill, T(11, 0, -6))
    if ov_fill: ov_fill.hide_render = not ov
    nt_ = sc.world.node_tree; bg = nt_.nodes['Background']
    if 'night_bg' not in nt_.nodes:                     # the camera sees night; reflections and light keep the warm world
        nb = nt_.nodes.new('ShaderNodeBackground'); nb.name = 'night_bg'; nb.inputs['Color'].default_value = (0.012, 0.016, 0.03, 1)
        lp = nt_.nodes.new('ShaderNodeLightPath'); mx = nt_.nodes.new('ShaderNodeMixShader'); mx.name = 'night_mix'
        outn = [n for n in nt_.nodes if n.type == 'OUTPUT_WORLD'][0]
        nt_.links.new(lp.outputs['Is Camera Ray'], mx.inputs[0]); nt_.links.new(bg.outputs[0], mx.inputs[1]); nt_.links.new(nb.outputs[0], mx.inputs[2])
        nt_.links.new(mx.outputs[0], outn.inputs['Surface'])
    lp_ = [n for n in nt_.nodes if n.type == 'LIGHT_PATH'][0]; mx_ = nt_.nodes['night_mix']
    for l_ in list(mx_.inputs[0].links): nt_.links.remove(l_)
    if ov: nt_.links.new(lp_.outputs['Is Camera Ray'], mx_.inputs[0])
    else: mx_.inputs[0].default_value = 0.0

if os.environ.get('EXPORT'):
    import webexport; webexport.run(globals()); sys.exit(0)
if os.environ.get('PROBE'):
    v, pts = os.environ['PROBE'].split(':'); set_view(v); bpy.context.view_layer.update()
    sc.render.resolution_x, sc.render.resolution_y = 1600, 1000
    fr = cam.data.view_frame(scene=sc)                 # tr, br, bl, tl in camera space
    dg = bpy.context.evaluated_depsgraph_get()
    for p in pts.split(';'):
        u, vv = map(float, p.split(','))
        top = fr[3].lerp(fr[0], u); bot = fr[2].lerp(fr[1], u); q = top.lerp(bot, vv)
        o_ = cam.matrix_world.translation; d_ = (cam.matrix_world @ q - o_).normalized()
        hit, loc, nrm, idx, ob, _ = sc.ray_cast(dg, o_, d_)
        print('PROBE', u, vv, ob.name if hit else None, tuple(round(c, 2) for c in loc) if hit else None)
        k = 0
        while hit and 'glass' in ob.name and k < 4:
            k += 1
            hit2, loc2, n2, i2, ob2, _ = sc.ray_cast(dg, loc + d_ * 0.01, d_)
            r_ = d_ - 2 * d_.dot(nrm) * nrm
            hit3, loc3, n3, i3, ob3, _ = sc.ray_cast(dg, loc + r_ * 0.01, r_)
            print('   through:', ob2.name if hit2 else None, tuple(round(c, 2) for c in loc2) if hit2 else None, '| reflected:', ob3.name if hit3 else None, tuple(round(c, 2) for c in loc3) if hit3 else None)
            hit, loc, nrm, ob = hit2, loc2, n2, ob2
    sys.exit(0)
if os.environ.get('PROJECT'):
    import json, links
    from bpy_extras.object_utils import world_to_camera_view
    out = {}
    for v in os.environ['PROJECT'].split(','):
        set_view(v); bpy.context.view_layer.update(); pts = []
        dg = bpy.context.evaluated_depsgraph_get(); o_ = cam.matrix_world.translation
        def hidden(p):
            d_ = (p - o_); dist = d_.length; hit, loc, *_ = sc.ray_cast(dg, o_, d_.normalized(), distance=dist)
            return bool(hit) and (loc - o_).length < dist - 0.25
        for h in links.HOTSPOTS:
            q = world_to_camera_view(sc, cam, T(*h[6])); pts.append(dict(id=h[0], room=h[1], en=h[2], zh=h[3], obj=h[4], target=h[5], x=q.x, y=1 - q.y, z=q.z, hidden=hidden(T(*h[6]))))
        for e in links.EASTER:
            q = world_to_camera_view(sc, cam, T(*e[3])); pts.append(dict(id=e[0], room=e[1], egg=e[2], x=q.x, y=1 - q.y, z=q.z))
        out[v] = pts
    json.dump(out, open(os.environ.get('PROJECT_OUT', 'out/hotspots.json'), 'w'), ensure_ascii=False, indent=1)
    print('projected', list(out))
if os.environ.get('VIEWS'):
    outdir = os.environ.get('OUTDIR', 'out/views'); os.makedirs(outdir, exist_ok=True)
    views = os.environ['VIEWS'].split(',')
    for v in views:
        set_view(v); sc.render.filepath = os.path.join(outdir, v + '.png'); bpy.ops.render.render(write_still=True); print('view done', v, flush=True)
    if os.environ.get('PASSES'):
        extra = [x for x in os.environ.get('PASSEXTRA', '').split(',') if x]
        import looks; looks.render_passes_multi(sc, [((lambda v=v: set_view(v)), os.path.join(outdir, v + '.png')) for v in views + extra])
    print('done all'); sys.exit(0)
if os.environ.get('SAVEBLEND'): bpy.ops.wm.save_as_mainfile(filepath=os.environ['SAVEBLEND'])
if os.environ.get('BORDERS'):
    sc.render.use_border = True; sc.render.use_crop_to_border = False
    for k, b in enumerate(os.environ['BORDERS'].split(';')):
        vals = list(map(float, b.split(','))); x0, x1, y0, y1 = vals[:4]
        if len(vals) > 4: sc.cycles.samples = int(vals[4])
        sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = x0, x1, y0, y1
        sc.render.filepath = OUT.replace('.png', f'_b{k}.png'); bpy.ops.render.render(write_still=True)
else:
    bpy.ops.render.render(write_still=True)
    if os.environ.get('PASSES'):
        import looks; looks.render_passes(sc, OUT)
print('done', OUT)
