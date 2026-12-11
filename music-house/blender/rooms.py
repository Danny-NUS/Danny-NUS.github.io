"""The rest of the house at the great room's level of detail: foyer, stage, control room and booth, kitchen,
and on the mezzanine the library and the tape archive. Same coordinates as the web scene (see common.T)."""
import math, random, os
import bpy, bmesh
from mathutils import Vector, Matrix, Euler
import matlib_bpy as ML
from common import *

R = random.Random(23)
H, MZ, SLAB, WX = 7.2, 3.6, 0.4, 3.625
CH = MZ - SLAB                                    # ceiling height under the mezzanine
mat, srgb, plain = ML.material, ML.srgb, ML.plain

def M():
    g = dict(WAL=mat('walnut'), WALF=mat('walnut_fluted'), OAK=mat('oak'), BLACK=mat('black_steel'), BRASS=mat('brass'),
             LINEN=mat('linen'), VGREEN=mat('velvet_green'), VWINE=mat('velvet_wine'), KCREAM=mat('knit_cream'),
             LEATHER=mat('leather'), WOOL=mat('wool_charcoal'), MARBLE=mat('marble'), LIME=mat('limewash'), KRAFT=mat('kraft'),
             BOUCLE=mat('boucle'), PERSIAN=mat('persian'), LIMESTONE=mat('limestone'))
    g.update(MBLACK=plain('matte_black', srgb('#242220'), 0.55), WALD=plain('walnut_dark', srgb('#3a2619'), 0.6),
             CERAMIC=plain('ceramic', srgb('#ece6db'), 0.35), SAGE=plain('ceramic_sage', srgb('#9aa58f'), 0.45),
             DARKSTONE=plain('dark_stone', srgb('#1e1c1b'), 0.28), GREYPLAST=plain('grey_plastic', srgb('#6d6a66'), 0.5),
             PAPER=plain('paper', srgb('#f2ede4'), 0.85), SPRUCE=plain('spruce', srgb('#d9a964'), 0.45),
             ROSEWOOD=plain('rosewood', srgb('#4a2617'), 0.45), STEEL=plain('steel', srgb('#b9b6b0'), 0.35, 0.8),
             BLACKGLASS=plain('black_glass', srgb('#121214'), 0.15), GREEN=plain('leaf', srgb('#3c5a3a'), 0.7),
             ORANGE=plain('clementine', srgb('#e2792a'), 0.55), TAPE=plain('tape', srgb('#3b2a20'), 0.4),
             CREAM=plain('tape_box', srgb('#e9e1d1'), 0.8), LABEL=plain('label', srgb('#faf7f0'), 0.8))
    return g

def emissive(name, rgb, strength):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (*rgb, 1); e.inputs['Strength'].default_value = strength
    o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0]); return m

def image_mat(name, path, rough=0.7, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    ti = nt.nodes.new('ShaderNodeTexImage'); ti.image = bpy.data.images.load(path)
    nt.links.new(ti.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough
    if emit: nt.links.new(ti.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = emit
    return m

def face_uv(ob, axis='x', size=(1, 1)):
    """Map a picture onto a flat panel's faces (axis is the panel's normal, in three's axes)."""
    me = ob.data; lay = me.uv_layers.active.data
    for poly in me.polygons:
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            if axis == 'x': u, v = -co.y / size[0] + 0.5, co.z / size[1] + 0.5      # three z -> -blender y
            else: u, v = co.x / size[0] + 0.5, co.z / size[1] + 0.5
            lay[li].uv = (u, v)

def boxes(name, specs, mats, bevel=0.0, collection='house'):
    """Many boxes in one mesh. spec: (w, h, d, x, y0, z, mat_index[, rot_euler_blender])."""
    bm = bmesh.new()
    for sp in specs:
        w, h, d, x, y0, z, mi = sp[:7]
        rot = Euler(sp[7]).to_matrix().to_4x4() if len(sp) > 7 else Matrix()
        m = Matrix.Translation(T(x, y0 + h / 2, z)) @ rot @ Matrix.Diagonal((w, d, h, 1))
        r_ = bmesh.ops.create_cube(bm, size=1.0, matrix=m)
        for f in {f for v in r_['verts'] for f in v.link_faces}: f.material_index = mi
    ob = obj_from_bm(name, bm, None, collection, uv=True)
    for m_ in mats: ob.data.materials.append(m_)
    if bevel: add_bevel(ob, bevel, 2, math.radians(40))
    return ob

def text(name, body, loc, size, mat_, rot=(math.pi / 2, 0, 0), extrude=0.004, align='CENTER', font='/usr/share/fonts/truetype/google-fonts/ofl/dmsans/DMSans[opsz,wght].ttf'):
    cu = bpy.data.curves.new(name, 'FONT'); cu.body = body; cu.size = size; cu.extrude = extrude; cu.align_x = align; cu.align_y = 'CENTER'
    try: cu.font = bpy.data.fonts.load(font, check_existing=True)
    except Exception: pass
    ob = bpy.data.objects.new(name, cu); coll('house').objects.link(ob); ob.location = loc; ob.rotation_euler = rot
    ob.data.materials.append(mat_); return ob

def stool(name, x, z, y0, seat_h, G, seat=None, r=0.17):
    seat = seat or G['WAL']
    cylinder(name + '_seat', r, r, 0.045, T(x, y0 + seat_h - 0.0225, z), seat, 48, bevel=0.012)
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2; ox, oz = math.cos(a), math.sin(a)
        tube(f'{name}_leg{k}', [T(x + ox * r * 0.55, y0 + seat_h - 0.045, z + oz * r * 0.55), T(x + ox * r * 0.9, y0 + 0.01, z + oz * r * 0.9)], 0.011, G['BLACK'], res=2)
    ring = cylinder(name + '_ring', r * 0.8, r * 0.8, 0.012, T(x, y0 + seat_h * 0.33, z), G['BLACK'], 40, cap=False)
    ring.modifiers.new('t', 'SOLIDIFY').thickness = 0.01

def can(name, x, y, z, G, beam=55, energy=120, temp=2700, target=None):
    """A recessed downlight: a dark trim ring, a glowing lens and the light."""
    cylinder(name + '_trim', 0.055, 0.055, 0.008, T(x, y - 0.004, z), G['MBLACK'], 24)
    cylinder(name + '_lens', 0.04, 0.04, 0.004, T(x, y - 0.009, z), emissive('downlight', (1, 0.86, 0.68), 6), 24)
    l = light(name, 'SPOT', T(x, y - 0.03, z), energy, kelvin(temp), size=0.04, rot=(0, 0, 0), spot=math.radians(beam), blend=0.9)
    if target: look_at(l, T(*target))
    return l

def strip(name, x0, x1, y, z, power=6):
    """An LED strip under a shelf edge: a thin glowing line and a narrow area light."""
    ln = abs(x1 - x0)
    tbox(name + '_led', ln, 0.006, 0.012, (x0 + x1) / 2, y - 0.006, z, emissive('led', (1.0, 0.78, 0.52), 9))
    l = light(name, 'AREA', T((x0 + x1) / 2, y - 0.012, z), power, kelvin(2700), size=0.05)
    l.data.shape = 'RECTANGLE'; l.data.size = ln; l.data.size_y = 0.04
    return l

# ================================================================== foyer
def fluted_panel(name, x_face, y0, y1, z0, z1, pitch, mat_, depth=0.012):
    """Vertical half-round flutes facing -x (three), real geometry so the grazing light picks them out."""
    n = int(abs(z1 - z0) / pitch); seg = 6; bm = bmesh.new(); cols = []
    for i in range(n * seg + 1):
        u = (i % seg) / seg if i < n * seg else 0.0
        bump = math.sin(math.pi * u) ** 0.7 * depth
        z = z0 - (z1 - z0) * 0 + (z1 - z0) * i / (n * seg)
        cols.append([bm.verts.new(T(x_face - 0.004 - bump, y, z)) for y in (y0, y1)])
    for i in range(len(cols) - 1):
        bm.faces.new((cols[i][0], cols[i + 1][0], cols[i + 1][1], cols[i][1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    ob = obj_from_bm(name, bm, mat_, smooth=True)
    for p in ob.data.polygons:
        if p.normal.x > 0: p.flip() if hasattr(p, 'flip') else None
    return ob

def abstract_print(seed, w, h):
    from PIL import Image, ImageDraw, ImageFilter
    rr = random.Random(seed); W_, H_ = int(w * 400), int(h * 400)
    im = Image.new('RGB', (W_, H_), '#efebe4'); d = ImageDraw.Draw(im)
    for i in range(3):
        pts = []; x0, y0 = W_ * rr.uniform(0.12, 0.3), H_ * rr.uniform(0.3, 0.7)
        cx1, cy1, cx2, cy2 = W_ * rr.uniform(0.3, 0.6), H_ * rr.uniform(0, 1), W_ * rr.uniform(0.5, 0.8), H_ * rr.uniform(0, 1)
        x3, y3 = W_ * rr.uniform(0.72, 0.9), H_ * rr.uniform(0.3, 0.7)
        for k in range(60):
            t = k / 59; a = (1 - t) ** 3; b = 3 * (1 - t) ** 2 * t; c = 3 * (1 - t) * t * t; e = t ** 3
            pts.append((a * x0 + b * cx1 + c * cx2 + e * x3, a * y0 + b * cy1 + c * cy2 + e * y3))
        wid = int((40 if i == 0 else 12) + rr.uniform(0, 20)); col = (28, 27, 29) if i == 0 else (90, 88, 86)
        d.line(pts, fill=col, width=wid, joint='curve')
        for p in (pts[0], pts[-1]): d.ellipse([p[0] - wid / 2, p[1] - wid / 2, p[0] + wid / 2, p[1] + wid / 2], fill=col)
    im = im.filter(ImageFilter.GaussianBlur(1.2))
    p = f'/tmp/print_{seed}.png'; im.save(p); return p

def wreath(G, cx, cy, cz):
    """A pine wreath on the inside of the door: clustered needle puffs, a few berries, a wine velvet bow."""
    bm = bmesh.new(); rr = random.Random(5)
    greens = []
    for i in range(170):
        a = rr.uniform(0, 2 * math.pi); rad = 0.22 + rr.uniform(-0.05, 0.05); s = rr.uniform(0.04, 0.065)
        p = T(cx + rr.uniform(0.02, 0.08), cy + math.sin(a) * rad, cz + math.cos(a) * rad)
        r_ = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=s, matrix=Matrix.Translation(p) @ Euler((rr.uniform(0, 3), rr.uniform(0, 3), 0)).to_matrix().to_4x4() @ Matrix.Diagonal((1, 1, 0.7, 1)))
        mi = rr.randrange(2)
        for f in {f for v in r_['verts'] for f in v.link_faces}: f.material_index = mi
    for i in range(26):
        a = rr.uniform(0, 2 * math.pi); rad = 0.22 + rr.uniform(-0.06, 0.06)
        r_ = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=0.014, matrix=Matrix.Translation(T(cx + 0.09, cy + math.sin(a) * rad, cz + math.cos(a) * rad)))
        for f in {f for v in r_['verts'] for f in v.link_faces}: f.material_index = 2
    ob = obj_from_bm('wreath', bm, None, uv=False, smooth=True)
    for m_ in (plain('pine_a', srgb('#21402c'), 0.9), plain('pine_b', srgb('#2e5538'), 0.9), plain('berry', srgb('#7a1f2b'), 0.35)): ob.data.materials.append(m_)
    for s in (-1, 1):
        pillow(f'bow{s}', 0.14, 0.09, 0.05, T(cx + 0.1, cy - 0.22, cz + s * 0.075), G['VWINE'], rot=(s * 0.3, 0, math.pi / 2), pinch=0.25, res=10)
        tb = tbox(f'bow_tail{s}', 0.012, 0.2, 0.05, cx + 0.095, cy - 0.44, cz + s * 0.05, G['VWINE'], bevel=0.004)
        tb.rotation_euler = (s * 0.25, 0, 0)
    sphere('bow_knot', 0.03, T(cx + 0.11, cy - 0.22, cz), G['VWINE'], scale=(0.8, 1.2, 1))

def foyer(G):
    LIME, WAL, WALF = G['LIME'], G['WAL'], G['WALF']
    # the left (street) wall with the door opening, the front piece and the lintel
    tbox('wall_left', 0.25, H, 9.8, -0.125, 0, -7.1, LIME)
    tbox('wall_left_lintel', 0.25, H - 2.7, 1.2, -0.125, 2.7, -1.6, LIME)
    tbox('wall_left_front', 0.25, H, 1.0, -0.125, 0, -0.5, LIME)
    # walnut pivot door, a long brass pull, the wreath
    tbox('door', 0.07, 2.68, 1.16, -0.04, 0.01, -1.6, WAL, bevel=0.004)
    tbox('door_pull', 0.03, 0.9, 0.03, 0.05, 0.62, -1.2, G['BRASS'], bevel=0.008)
    for y in (0.7, 1.45): tbox(f'door_pull_post{y}', 0.05, 0.02, 0.02, 0.02, y, -1.2, G['BRASS'])
    wreath(G, 0.0, 1.75, -1.6)
    # fluted walnut on the foyer face of the dividing wall, up to the foyer ceiling
    fluted_panel('foyer_flutes', 3.375, 0.0, 3.38, -3.0, -12.0, 0.032, G['WAL'])
    tbox('foyer_flute_top', 0.06, 0.02, 9.0, 3.345, 3.38, -7.5, G['WALD'])
    # a Persian runner on the limestone
    x0, x1, z0, z1 = 1.2, 2.3, -3.2, -9.6
    o = tbox('runner', x1 - x0, 0.01, z0 - z1, (x0 + x1) / 2, 0.0, (z0 + z1) / 2, G['PERSIAN'])
    me = o.data; lay = me.uv_layers.active.data
    for poly in me.polygons:
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co + o.location
            lay[li].uv = (co.x - x0 + 1.65, (co.y - (-z0)) * 0.78)
    # two black-and-white prints on the left wall
    for k, (z, seed) in enumerate(((-9.3, 4), (-7.6, 8))):
        tbox(f'print_frame{k}', 0.035, 1.44, 1.14, 0.0175, 0.88, z, G['MBLACK'], bevel=0.003)
        p = tbox(f'print{k}', 0.01, 1.32, 1.02, 0.04, 0.94, z, image_mat(f'print{k}', abstract_print(seed, 1.02, 1.32), 0.9))
        face_uv(p, 'x', (1.02, 1.32))
    # floating walnut bench, a linen cushion, brass pegs with a scarf
    tbox('fy_bench', 0.4, 0.07, 1.7, 0.2, 0.42, -4.6, WAL, bevel=0.006)
    pillow('fy_bench_cushion', 0.6, 0.36, 0.06, T(0.2, 0.52, -4.15), G['LINEN'], rot=(math.pi / 2, 0, math.pi / 2), pinch=0.03)
    for k, z in enumerate((-4.0, -4.6, -5.2)):
        cylinder(f'peg{k}', 0.012, 0.012, 0.09, T(0.045, 1.75, z), G['BRASS'], 16, axis='X')
    tube('scarf', [T(0.07, 1.76, -4.62), T(0.12, 1.5, -4.58), T(0.1, 1.15, -4.55), T(0.08, 0.95, -4.57)], 0.035, G['VWINE'], res=8)
    tube('scarf2', [T(0.07, 1.76, -4.6), T(0.11, 1.55, -4.68), T(0.09, 1.25, -4.72)], 0.033, G['VWINE'], res=8)
    # the console at the end, the name above it in brass letters
    tbox('console', 1.9, 0.1, 0.42, 1.75, 0.8, -11.79, WAL, bevel=0.006)
    tbox('console_bracket', 1.6, 0.04, 0.3, 1.75, 0.76, -11.85, G['MBLACK'])
    text('name', 'Junchuan Zhao', T(1.75, 1.62, -11.985), 0.15, G['BRASS'], extrude=0.006)
    cylinder('fy_vase', 0.08, 0.11, 0.32, T(1.2, 1.06, -11.78), G['DARKSTONE'], 40)
    for i in range(7):
        a = R.uniform(0, 6.28)
        tube(f'fy_branch{i}', [T(1.2, 1.15, -11.78), T(1.2 + math.cos(a) * 0.08, 1.5, -11.78 + math.sin(a) * 0.05), T(1.2 + math.cos(a) * 0.18, 1.85 + R.uniform(0, 0.25), -11.78 + math.sin(a) * 0.1)], 0.004, plain('twig', srgb('#5b4632'), 0.8))
    cylinder('fy_vase2', 0.05, 0.05, 0.36, T(2.35, 1.08, -11.78), G['CERAMIC'], 32)
    tbox('fy_book1', 0.3, 0.04, 0.22, 1.85, 0.9, -11.78, plain('book_sand', srgb('#cfc6b8'), 0.75), bevel=0.003)
    tbox('fy_book2', 0.26, 0.03, 0.2, 1.86, 0.94, -11.77, plain('book_green', srgb('#355244'), 0.75), bevel=0.003)
    tbox('fy_tray', 0.28, 0.015, 0.16, 1.55, 0.9, -11.74, G['BRASS'], bevel=0.004)
    # news board on the fluted wall: walnut frame, linen field, pinned cards
    tbox('news_frame', 0.04, 0.9, 1.25, 3.32, 1.15, -5.6, G['WALD'], bevel=0.004)
    tbox('news_linen', 0.012, 0.82, 1.17, 3.297, 1.19, -5.6, G['LINEN'])
    for k in range(6):
        zz = -5.6 + R.uniform(-0.45, 0.45); yy = R.uniform(1.3, 1.85); w = R.uniform(0.14, 0.24); h = w * R.uniform(0.6, 1.3)
        c = tbox(f'card{k}', 0.004, h, w, 3.288, yy - h / 2, zz, plain(f'card_{k % 3}', srgb(['#faf7f0', '#e6d9c2', '#d8c8ae'][k % 3]), 0.85))
        c.rotation_euler = (R.uniform(-0.06, 0.06), 0, 0)
        sphere(f'pin{k}', 0.008, T(3.283, yy + h / 2 - 0.02, zz), G['BRASS'])
    # a fig by the door
    import plants
    if hasattr(plants, 'fig'):
        try: plants.fig('fy_fig', T(0.55, 0, -0.45), 0.85)
        except Exception as e: print('fig', e)
    for z in (-1.2, -2.8, -4.4, -6.0, -7.6, -9.2, -10.8):
        can(f'fy_dl{z}', 1.75, 3.4, z, G, beam=60, energy=150)
    l = light('fy_wash', 'AREA', T(3.05, 3.3, -7.5), 380, kelvin(2700), size=0.2); l.data.shape = 'RECTANGLE'; l.data.size = 0.2; l.data.size_y = 8.6
    l.rotation_euler = (0, math.radians(-25), 0)
    for k, z in enumerate((-9.3, -7.6)):
        tbox(f'pic_light{k}', 0.12, 0.03, 0.5, 0.08, 2.42, z, G['BRASS'], bevel=0.008)
        pl = light(f'pic_light_l{k}', 'AREA', T(0.18, 2.36, z), 18, kelvin(2700), size=0.5); pl.data.shape = 'RECTANGLE'; pl.data.size = 0.08; pl.data.size_y = 0.5
        pl.rotation_euler = (0, math.radians(30), 0)

# ================================================================== the little stage
def guitar(G, base, up, face):
    """An acoustic guitar: a waisted body (two bouts), spruce top, rosewood sides, walnut neck, brass tuners."""
    def width(x):
        w1 = math.sqrt(max(0.0, 0.19 ** 2 - x * x)); w2 = math.sqrt(max(0.0, 0.145 ** 2 - (x - 0.27) ** 2))
        return (w1 ** 4 + w2 ** 4) ** 0.25
    xs = [-0.19 + i * (0.605 / 60) for i in range(61)]
    outline = [(x, width(x)) for x in xs] + [(x, -width(x)) for x in reversed(xs)]
    outline = [p for i, p in enumerate(outline) if i == 0 or (abs(p[0] - outline[i - 1][0]) + abs(p[1] - outline[i - 1][1])) > 1e-5]
    bm = bmesh.new(); top = [bm.verts.new((x, y, 0.05)) for x, y in outline]; bot = [bm.verts.new((x, y, -0.05)) for x, y in outline]
    ft = bm.faces.new(top); fb = bm.faces.new(bot[::-1]); ft.material_index = 0; fb.material_index = 1
    n = len(outline)
    for i in range(n):
        f = bm.faces.new((bot[i], bot[(i + 1) % n], top[(i + 1) % n], top[i])); f.material_index = 1
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('guitar_body'); bm.to_mesh(me); bm.free()
    body = bpy.data.objects.new('guitar_body', me); coll('house').objects.link(body)
    me.materials.append(G['SPRUCE']); me.materials.append(G['ROSEWOOD']); add_bevel(body, 0.006, 3, math.radians(30))
    parts = [body]
    parts.append(cylinder('g_hole', 0.045, 0.045, 0.002, Vector((0.2, 0, 0.051)), G['MBLACK'], 40))
    ring = cylinder('g_rosette', 0.056, 0.056, 0.002, Vector((0.2, 0, 0.0505)), G['ROSEWOOD'], 40)
    parts.append(ring)
    parts.append(cuboid('g_bridge', (0.03, 0.16, 0.01), Vector((-0.07, 0, 0.055)), G['ROSEWOOD'], 0.003))
    parts.append(cuboid('g_neck', (0.64, 0.052, 0.024), Vector((0.735, 0, 0.042)), G['WAL'], 0.006))
    parts.append(cuboid('g_board', (0.62, 0.05, 0.006), Vector((0.73, 0, 0.057)), G['ROSEWOOD'], 0.001))
    hs = cuboid('g_head', (0.19, 0.08, 0.016), Vector((1.13, 0, 0.035)), G['WAL'], 0.005); hs.rotation_euler = (0, 0.22, 0); parts.append(hs)
    for k in range(3):
        for s in (-1, 1):
            parts.append(cylinder(f'g_tuner{k}{s}', 0.006, 0.006, 0.04, Vector((1.08 + k * 0.045, s * 0.055, 0.035 - k * 0.009)), G['BRASS'], 12, axis='Y'))
    for k in range(6):
        y = (k - 2.5) * 0.0075
        parts.append(tube(f'g_str{k}', [Vector((-0.07, y * 1.4, 0.062)), Vector((0.5, y * 1.1, 0.065)), Vector((1.04, y, 0.064))], 0.0007, G['STEEL'], segs=4, res=1))
    # orient: length along `up`, the top facing `face`
    L_ = up.normalized(); N_ = (face - face.dot(L_) * L_).normalized(); W_ = N_.cross(L_)
    Mx = Matrix(((L_.x, W_.x, N_.x, 0), (L_.y, W_.y, N_.y, 0), (L_.z, W_.z, N_.z, 0), (0, 0, 0, 1)))
    Mw = Matrix.Translation(base) @ Mx @ Matrix.Translation((0.19, 0, 0))
    bpy.context.view_layer.update()
    for p in parts: p.matrix_world = Mw @ p.matrix_world
    return parts

def stage(G):
    y0 = 0.28
    tbox('stage_plinth', 2.88, 0.05, 2.08, 11.3, 0.0, -2.0, G['MBLACK'])
    tbox('stage', 3.0, y0 - 0.04, 2.2, 11.3, 0.04, -2.0, G['WAL'], bevel=0.012)
    tbox('stage_rug', 1.5, 0.01, 1.1, 11.1, y0, -2.15, G['PERSIAN'])
    # microphone on a round-base stand, angled to the performer
    cylinder('mic_base', 0.13, 0.13, 0.018, T(10.95, y0 + 0.009, -2.25), G['MBLACK'], 48, bevel=0.005)
    tube('mic_pole', [T(10.95, y0, -2.25), T(10.95, y0 + 1.42, -2.25)], 0.009, G['BLACK'], res=2)
    tube('mic_clip', [T(10.95, y0 + 1.42, -2.25), T(10.99, y0 + 1.47, -2.18)], 0.007, G['BLACK'], res=2)
    cylinder('mic_handle', 0.019, 0.016, 0.16, T(11.0, y0 + 1.48, -2.15), G['MBLACK'], 24).rotation_euler = (math.radians(55), 0, 0)
    sphere('mic_head', 0.028, T(11.02, y0 + 1.52, -2.08), G['STEEL'], scale=(1, 1, 1.05))
    tube('mic_cable', [T(10.95, y0 + 0.02, -2.25), T(10.7, y0 + 0.006, -2.4), T(10.5, y0 + 0.006, -2.0), T(10.1, y0 + 0.006, -2.3)], 0.005, G['MBLACK'], res=6)
    stool('st_stool', 11.45, -2.45, y0, 0.74, G)
    # guitar resting on an A-frame stand
    gx, gz = 12.05, -2.62
    for s in (-1, 1):
        tube(f'gs_leg{s}', [T(gx - 0.05, y0, gz + s * 0.16), T(gx - 0.13, y0 + 0.62, gz)], 0.007, G['BLACK'], res=2)
    tube('gs_back', [T(gx - 0.25, y0, gz - 0.2), T(gx - 0.14, y0 + 0.6, gz - 0.02)], 0.007, G['BLACK'], res=2)
    tube('gs_cradle', [T(gx - 0.02, y0 + 0.13, gz - 0.17), T(gx + 0.02, y0 + 0.12, gz), T(gx - 0.02, y0 + 0.13, gz + 0.17)], 0.012, G['MBLACK'], res=4)
    guitar(G, T(gx + 0.02, y0 + 0.12, gz), Vector((0.0, 0, 1)) + Vector(T(-0.32, 0, 0)), Vector(T(1, 0, 0.8)))
    # a small wedge monitor and a music stand
    tbox('amp', 0.52, 0.42, 0.32, 12.4, y0, -2.85, plain('tolex', srgb('#3b2a22'), 0.7), bevel=0.012)
    tbox('amp_grille', 0.44, 0.26, 0.004, 12.4, y0 + 0.05, -2.688, G['LINEN'])
    tbox('amp_panel', 0.44, 0.06, 0.004, 12.4, y0 + 0.34, -2.688, plain('amp_panel', srgb('#c8b99a'), 0.4))
    for k in range(5): cylinder(f'amp_knob{k}', 0.01, 0.01, 0.012, T(12.22 + k * 0.08, y0 + 0.37, -2.684), G['MBLACK'], 12, axis='Y')
    tube('ms_pole', [T(10.55, y0, -1.75), T(10.55, y0 + 1.0, -1.75)], 0.008, G['BLACK'], res=2)
    for k in range(3):
        a = k * 2.094; tube(f'ms_foot{k}', [T(10.55, y0 + 0.25, -1.75), T(10.55 + math.cos(a) * 0.22, y0 + 0.005, -1.75 + math.sin(a) * 0.22)], 0.006, G['BLACK'], res=2)
    d = tbox('ms_desk', 0.5, 0.34, 0.012, 10.55, y0 + 0.95, -1.75, G['MBLACK']); bpy.context.view_layer.update()
    d.matrix_world = Matrix.Translation(T(10.55, y0 + 1.05, -1.75)) @ Matrix.Rotation(math.radians(-150), 4, 'Z') @ Matrix.Rotation(math.radians(-30), 4, 'X') @ Matrix.Translation(-T(10.55, y0 + 1.12, -1.75)) @ d.matrix_world
    # two warm theatre spots on the ceiling aimed at the stage
    for k, (x, z) in enumerate(((10.0, 0.2), (12.6, 0.4))):
        cylinder(f'stage_spot{k}', 0.07, 0.07, 0.22, T(x, H - 0.25, z), G['MBLACK'], 24)
        tube(f'stage_spot_rod{k}', [T(x, H, z), T(x, H - 0.14, z)], 0.008, G['BLACK'], res=2)
        l = light(f'stage_light{k}', 'SPOT', T(x, H - 0.36, z), 900, kelvin(2900), size=0.06, spot=math.radians(24), blend=0.5)
        look_at(l, T(11.25, 0.9, -2.1))

# ================================================================== control room and booth
def daw_screen():
    from PIL import Image, ImageDraw
    W_, H_ = 1440, 840; im = Image.new('RGB', (W_, H_), '#16181c'); d = ImageDraw.Draw(im); rr = random.Random(9)
    d.rectangle([0, 0, W_, 46], fill='#22252b'); d.rectangle([0, 46, 230, H_], fill='#1c1f24')
    cols = ['#d9a35b', '#6aa58f', '#c8553d', '#7d8fc9', '#d8c8ae', '#9a7bbf']
    for t in range(9):
        y = 60 + t * 82; c = cols[t % len(cols)]
        d.rectangle([8, y, 222, y + 70], fill='#24282e'); d.rectangle([8, y, 16, y + 70], fill=c)
        x = 240
        while x < W_ - 20:
            ln = rr.randint(120, 420)
            if rr.random() < 0.8:
                d.rounded_rectangle([x, y + 4, min(W_ - 10, x + ln), y + 66], 6, fill=c + '55' if False else '#2c3036')
                for k in range(x + 4, min(W_ - 14, x + ln - 4), 3):
                    a = abs(math.sin(k * 0.05 + t) * math.sin(k * 0.013)) * 26 * rr.uniform(0.6, 1.0)
                    d.line([(k, y + 35 - a), (k, y + 35 + a)], fill=c)
            x += ln + rr.randint(10, 80)
    d.line([(820, 46), (820, H_)], fill='#f2efe9', width=2)
    p = '/tmp/daw.png'; im.save(p); return p

def console(G, cx, cy, cz, tilt):
    """The mixing desk: a sloped matte-black frame with channel strips of knobs, faders and meters."""
    bm = bmesh.new()
    def add(sz, c, mi):
        r_ = bmesh.ops.create_cube(bm, size=1.0, matrix=Matrix.Translation(c) @ Matrix.Diagonal((*sz, 1)))
        for f in {f for v in r_['verts'] for f in v.link_faces}: f.material_index = mi
    def knob(c, r, mi):
        r_ = bmesh.ops.create_cone(bm, cap_ends=True, segments=12, radius1=r, radius2=r * 0.85, depth=0.014, matrix=Matrix.Translation(c))
        for f in {f for v in r_['verts'] for f in v.link_faces}: f.material_index = mi
    add((0.55, 2.2, 0.05), Vector((0, 0, -0.025)), 0)
    n = 24
    for i in range(n):
        y = -1.0 + (i + 0.5) * (2.0 / n)
        add((0.5, 0.004, 0.004), Vector((0, y + 2.0 / n / 2, 0.002)), 1)
        for k in range(5): knob(Vector((0.15 - k * 0.05, y, 0.007)), 0.0085, 2 if k else 3)
        add((0.12, 0.003, 0.003), Vector((-0.17, y, 0.002)), 1)
        add((0.02, 0.014, 0.022), Vector((-0.17 + R.uniform(-0.05, 0.05), y, 0.011)), 4)
    ob = obj_from_bm('console', bm, None, uv=False)
    for m_ in (G['MBLACK'], plain('strip_line', srgb('#3a3936'), 0.6), plain('knob', srgb('#4a4845'), 0.5), plain('knob_red', srgb('#b5523b'), 0.5),
               plain('fader', srgb('#e8e4dc'), 0.45)):
        ob.data.materials.append(m_)
    # meters along the back edge
    mbm = bmesh.new()
    for i in range(n):
        y = -1.0 + (i + 0.5) * (2.0 / n); lit = R.randint(3, 8)
        for k in range(lit):
            bmesh.ops.create_cube(mbm, size=1.0, matrix=Matrix.Translation(Vector((0.195 + k * 0.009, y, 0.003))) @ Matrix.Diagonal((0.006, 0.01, 0.004, 1)))
    me_ = obj_from_bm('console_meters', mbm, emissive('meter_led', (0.55, 1.0, 0.6), 4), uv=False)
    bpy.context.view_layer.update()
    Mw = Matrix.Translation(T(cx, cy, cz)) @ Matrix.Rotation(-tilt, 4, 'Y')
    for o in (ob, me_): o.matrix_world = Mw @ o.matrix_world
    return ob

def monitor_speaker(name, x, y0, z, yaw, G):
    tube(name + '_stand', [T(x, 0, z), T(x, y0, z)], 0.025, G['BLACK'], res=2)
    cylinder(name + '_foot', 0.14, 0.14, 0.015, T(x, 0.0075, z), G['MBLACK'], 32)
    parts = [cuboid(name, (0.24, 0.24, 0.36), T(0, y0 + 0.18, 0), G['MBLACK'], 0.012)]
    parts.append(cylinder(name + '_woofer', 0.075, 0.06, 0.01, T(-0.121, y0 + 0.12, 0), G['GREYPLAST'], 32, axis='X'))
    parts.append(sphere(name + '_dust', 0.025, T(-0.124, y0 + 0.12, 0), G['MBLACK'], scale=(0.4, 1, 1)))
    parts.append(cylinder(name + '_tweeter', 0.022, 0.018, 0.008, T(-0.121, y0 + 0.28, 0), G['STEEL'], 24, axis='X'))
    bpy.context.view_layer.update()
    Mw = Matrix.Translation(T(x, 0, z)) @ Matrix.Rotation(yaw, 4, 'Z')
    for p in parts: p.matrix_world = Mw @ p.matrix_world

def office_chair(name, x, z, yaw, G, mat_=None, y0=0.0):
    mat_ = mat_ or G['LEATHER']; parts = []
    for k in range(5):
        a = k * 2 * math.pi / 5
        parts.append(tube(f'{name}_spoke{k}', [T(0, 0.08, 0), T(math.cos(a) * 0.3, 0.05, math.sin(a) * 0.3)], 0.016, G['MBLACK'], res=2))
        parts.append(sphere(f'{name}_wheel{k}', 0.025, T(math.cos(a) * 0.3, 0.025, math.sin(a) * 0.3), G['MBLACK']))
    parts.append(tube(name + '_post', [T(0, 0.08, 0), T(0, 0.42, 0)], 0.022, G['STEEL'], res=2))
    parts.append(pillow(name + '_seat', 0.5, 0.5, 0.08, T(0, 0.47, 0), mat_, rot=(math.pi / 2, 0, 0), pinch=0.04))
    parts.append(lean(pillow(name + '_back', 0.48, 0.46, 0.07, T(-0.26, 0.78, 0), mat_, pinch=0.05), math.pi / 2, math.radians(-12)))
    parts.append(tube(name + '_spine', [T(-0.05, 0.45, 0), T(-0.28, 0.5, 0), T(-0.3, 0.62, 0)], 0.012, G['BLACK'], res=4))
    for s in (-1, 1): parts.append(tube(f'{name}_arm{s}', [T(-0.25, 0.48, s * 0.25), T(-0.2, 0.66, s * 0.27), T(0.12, 0.66, s * 0.27)], 0.012, G['BLACK'], res=4))
    return place_(parts, (x, z), yaw, y0)

def place_(objs, loc, rotz=0.0, y0=0.0):
    bpy.context.view_layer.update()
    Mw = Matrix.Translation(T(loc[0], y0, loc[1])) @ Matrix.Rotation(rotz, 4, 'Z')
    for o in objs: o.matrix_world = Mw @ o.matrix_world
    return objs

def studio(G, studio_pane):
    # the control-room window into the booth: low-reflection studio glass so the booth reads clearly
    soft = bpy.data.materials.get('studio_glass')
    if soft is None:
        soft = bpy.data.materials.new('studio_glass'); soft.use_nodes = True; nt = soft.node_tree
        for n in list(nt.nodes): nt.nodes.remove(n)
        tr = nt.nodes.new('ShaderNodeBsdfTransparent'); gl = nt.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = 0.05
        mx = nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = 0.04; o = nt.nodes.new('ShaderNodeOutputMaterial')
        nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(gl.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0])
    h_ = CH
    tbox('ctrl_booth', 0.012, h_, 4.8, 17.7, 0, -9.6, soft)
    for dz in (-2.4, 2.4): tbox(f'ctrl_booth_post{dz}', 0.035, h_, 0.035, 17.7, 0, -9.6 + dz, G['BLACK'])
    tbox('ctrl_booth_head', 0.04, 0.04, 4.8, 17.7, h_ - 0.04, -9.6, G['BLACK'])
    # the producer's desk: walnut top on two pedestals, the console, monitors on stands, a screen with a session open
    tbox('cd_top', 0.95, 0.05, 2.8, 16.55, 0.72, -9.6, G['WAL'], bevel=0.008)
    for dz in (-1.3, 1.3): tbox(f'cd_ped{dz}', 0.85, 0.72, 0.05, 16.55, 0, -9.6 + dz, G['WALD'])
    tbox('cd_shelf', 0.8, 0.03, 2.5, 16.6, 0.25, -9.6, G['WALD'])
    for k in range(3): tbox(f'cd_rack{k}', 0.42, 0.088, 0.48, 16.7, 0.3 + k * 0.1, -9.6 + (k - 1) * 0.7, G['MBLACK'], bevel=0.003)
    console(G, 16.42, 0.82, -9.6, 0.14)
    for z, yaw in ((-10.75, math.radians(-22)), (-8.45, math.radians(22))): monitor_speaker(f'mon{z}', 16.85, 0.82, z, yaw, G)
    tbox('screen_body', 0.03, 0.44, 0.76, 16.92, 1.02, -9.6, G['MBLACK'], bevel=0.004)
    sc_ = tbox('screen', 0.004, 0.4, 0.72, 16.903, 1.04, -9.6, image_mat('daw', daw_screen(), 0.4, 1.4)); face_uv(sc_, 'x', (0.72, 0.4))
    me = sc_.data; lay = me.uv_layers.active.data
    for poly in me.polygons:
        for li in poly.loop_indices: u, v = lay[li].uv; lay[li].uv = (1 - u, v)
    tbox('screen_neck', 0.02, 0.18, 0.05, 16.95, 0.84, -9.6, G['MBLACK'])
    tbox('keyboard', 0.15, 0.015, 0.44, 16.2, 0.775, -9.6, G['MBLACK'], bevel=0.003)
    office_chair('cr_chair', 15.75, -9.6, 0.0, G)
    # acoustic cloud above the desk, a small rack cabinet with gear, a plant
    tbox('cr_cloud', 1.8, 0.08, 1.3, 16.0, CH - 0.35, -9.6, G['LINEN'], bevel=0.02)
    for s in (-1, 1): tube(f'cr_cloud_wire{s}', [T(16.0, CH, -9.6 + s * 0.5), T(16.0, CH - 0.27, -9.6 + s * 0.5)], 0.002, G['BLACK'], res=1)
    tbox('cr_cab', 0.55, 0.75, 0.9, 14.15, 0, -11.35, G['WAL'], bevel=0.006)
    for k in range(4):
        tbox(f'cr_gear{k}', 0.02, 0.085, 0.82, 14.43, 0.15 + k * 0.13, -11.35, G['MBLACK'])
        for j in range(5): cylinder(f'cr_gk{k}{j}', 0.008, 0.008, 0.012, T(14.445, 0.19 + k * 0.13, -11.68 + j * 0.13), G['STEEL'], 10, axis='X')
        tbox(f'cr_gled{k}', 0.004, 0.006, 0.02, 14.442, 0.21 + k * 0.13, -11.05, emissive('amber_led', (1, 0.6, 0.2), 6))
    import plants
    cylinder('cr_pot', 0.13, 0.11, 0.26, T(14.15, 0.88, -11.6), G['CERAMIC'], 32)
    for i in range(9):
        a = i * 0.7; tube(f'cr_leaf{i}', [T(14.15, 1.0, -11.6), T(14.15 + math.cos(a) * 0.12, 1.25 + R.uniform(0, 0.15), -11.6 + math.sin(a) * 0.12), T(14.15 + math.cos(a) * 0.25, 1.15 + R.uniform(0, 0.2), -11.6 + math.sin(a) * 0.25)], 0.012, G['GREEN'], res=3)
    tbox('cr_led_desk', 0.012, 0.006, 2.7, 16.1, 0.715, -9.6, emissive('led', (1.0, 0.78, 0.52), 9))
    l = light('cr_desk_glow', 'AREA', T(16.12, 0.7, -9.6), 12, kelvin(2700), size=0.05); l.data.shape = 'RECTANGLE'; l.data.size = 0.04; l.data.size_y = 2.6
    light('cr_screen_glow', 'AREA', T(16.8, 1.24, -9.6), 6, (0.7, 0.78, 1.0), size=0.6, rot=(0, math.radians(-90), 0))
    for (x, z) in ((15.0, -8.4), (15.0, -10.8), (16.4, -8.4), (16.4, -10.8)): can(f'cr_dl{x}{z}', x, CH, z, G, beam=60, energy=120)

    # ---------------------------------------------------------- the booth
    tbox('booth_rug', 4.1, 0.012, 4.6, 19.85, 0.0, -9.6, G['WOOL'])
    # green velvet panels on the right wall, framed in walnut
    for i in range(3):
        for j in range(2):
            z = -11.0 + i * 1.0; y = 0.75 + j * 1.0
            tbox(f'vp_frame{i}{j}', 0.05, 0.94, 0.94, 21.975, y - 0.02, z, G['WALD'], bevel=0.004)
            pillow(f'vp{i}{j}', 0.86, 0.86, 0.09, T(21.93, y + 0.45, z), plain('velvet_panel', srgb('#3f6a55'), 0.8), rot=(0, 0, math.pi / 2), pinch=0.02, res=14)
    vl = light('vp_wash', 'AREA', T(21.5, CH - 0.15, -10.0), 160, kelvin(2700), size=0.2); vl.data.shape = 'RECTANGLE'; vl.data.size = 0.2; vl.data.size_y = 3.0
    vl.rotation_euler = (0, math.radians(30), 0)
    dl_ = light('df_wash', 'AREA', T(19.85, CH - 0.15, -11.5), 120, kelvin(2700), size=0.2); dl_.data.shape = 'RECTANGLE'; dl_.data.size = 2.4; dl_.data.size_y = 0.2
    dl_.rotation_euler = (math.radians(-30), 0, 0)
    # a walnut skyline diffuser on the back wall
    rr = random.Random(12); specs = []
    nx, ny, cell = 16, 10, 0.12
    for i in range(nx):
        for j in range(ny):
            dep = rr.choice([0.03, 0.06, 0.09, 0.12, 0.15, 0.18])
            specs.append((cell - 0.006, cell - 0.006, dep, 18.9 + (i + 0.5) * cell, 0.9 + j * cell, -11.875 + dep / 2, 0))
    boxes('diffuser', specs, [G['WAL']], bevel=0.003)
    # large-diaphragm mic on a boom, pop filter, headphones on the stand
    bx, bz = 19.45, -9.75
    for k in range(3):
        a = k * 2.094 + 0.4; tube(f'bs_leg{k}', [T(bx, 0.32, bz), T(bx + math.cos(a) * 0.32, 0.01, bz + math.sin(a) * 0.32)], 0.01, G['BLACK'], res=2)
    tube('bs_pole', [T(bx, 0.3, bz), T(bx, 1.3, bz)], 0.012, G['BLACK'], res=2)
    sphere('bs_clutch', 0.025, T(bx, 1.3, bz), G['MBLACK'])
    tube('bs_boom', [T(bx - 0.3, 1.18, bz - 0.05), T(bx + 0.42, 1.52, bz + 0.12)], 0.01, G['BLACK'], res=2)
    cylinder('bs_weight', 0.04, 0.04, 0.1, T(bx - 0.33, 1.165, bz - 0.06), G['MBLACK'], 20, axis='X')
    mx, my, mz = bx + 0.45, 1.46, bz + 0.13
    sh = cylinder('mic_shock', 0.07, 0.07, 0.012, T(mx, my, mz), G['MBLACK'], 32, cap=False); sh.modifiers.new('t', 'SOLIDIFY').thickness = 0.006
    cylinder('ldc_body', 0.03, 0.026, 0.15, T(mx, my - 0.02, mz), plain('nickel', srgb('#cfcac0'), 0.3, 0.7), 32)
    sphere('ldc_head', 0.033, T(mx, my + 0.07, mz), plain('mic_mesh', srgb('#8f8b84'), 0.5, 0.5), scale=(1, 1, 1.25))
    cylinder('ldc_ring', 0.034, 0.034, 0.008, T(mx, my + 0.045, mz), G['BRASS'], 32)
    pf = cylinder('popfilter', 0.1, 0.1, 0.008, T(mx + 0.16, my + 0.05, mz), G['MBLACK'], 40, axis='X', cap=False); pf.modifiers.new('t', 'SOLIDIFY').thickness = 0.006
    cylinder('popfilter_mesh', 0.095, 0.095, 0.002, T(mx + 0.16, my + 0.05, mz), plain('pop_mesh', srgb('#2a2a2a'), 0.8, alpha=0.45), 40, axis='X')
    tube('pf_gooseneck', [T(bx + 0.1, 1.27, bz + 0.03), T(mx + 0.1, 1.3, mz + 0.05), T(mx + 0.16, my - 0.05, mz)], 0.005, G['BLACK'], res=6)
    # headphones hanging from a hook on the pole
    hy, hz = 1.05, bz
    tube('hp_band', [T(bx + 0.03, hy + 0.0, hz - 0.08), T(bx + 0.05, hy + 0.12, hz), T(bx + 0.03, hy + 0.0, hz + 0.08)], 0.01, G['MBLACK'], res=8)
    for s in (-1, 1): cylinder(f'hp_cup{s}', 0.045, 0.045, 0.035, T(bx + 0.03, hy - 0.04, hz + s * 0.085), G['LEATHER'], 28, axis='Y')
    # music stand, tall stool, a jar of water on a small table
    tube('bms_pole', [T(20.75, 0, -8.35), T(20.75, 1.05, -8.35)], 0.008, G['BLACK'], res=2)
    for k in range(3):
        a = k * 2.094; tube(f'bms_foot{k}', [T(20.75, 0.25, -8.35), T(20.75 + math.cos(a) * 0.22, 0.005, -8.35 + math.sin(a) * 0.22)], 0.006, G['BLACK'], res=2)
    d = tbox('bms_desk', 0.012, 0.34, 0.5, 20.75, 0.95, -8.35, G['MBLACK']); bpy.context.view_layer.update()
    d.matrix_world = Matrix.Translation(T(20.75, 1.05, -8.35)) @ Matrix.Rotation(math.radians(-25), 4, 'Y') @ Matrix.Translation(-T(20.75, 1.05, -8.35)) @ d.matrix_world
    pp = tbox('bms_sheet', 0.004, 0.3, 0.44, 20.74, 0.97, -8.35, G['PAPER']); bpy.context.view_layer.update()
    pp.matrix_world = Matrix.Translation(T(20.75, 1.05, -8.35)) @ Matrix.Rotation(math.radians(-25), 4, 'Y') @ Matrix.Translation(-T(20.75, 1.05, -8.35)) @ pp.matrix_world
    stool('bo_stool', 21.05, -10.4, 0.0, 0.72, G)
    cylinder('bo_table', 0.2, 0.2, 0.03, T(21.25, 0.55, -8.0), G['WAL'], 40, bevel=0.006)
    tube('bo_table_leg', [T(21.25, 0.0, -8.0), T(21.25, 0.54, -8.0)], 0.02, G['BLACK'], res=2)
    cylinder('bo_table_foot', 0.15, 0.15, 0.015, T(21.25, 0.0075, -8.0), G['BLACK'], 32)
    cylinder('bo_glass', 0.035, 0.03, 0.11, T(21.2, 0.62, -8.0), plain('glass_soft', srgb('#e8eef0'), 0.05, transmission=1.0), 24)
    cylinder('bo_mug', 0.04, 0.04, 0.09, T(21.33, 0.61, -7.92), G['SAGE'], 24)
    # ON AIR over the booth glass, a globe pendant
    tbox('onair_box', 0.36, 0.1, 0.05, 19.2, 2.32, -7.17, G['MBLACK'], bevel=0.006)
    tbox('onair_face', 0.33, 0.075, 0.004, 19.2, 2.332, -7.141, emissive('onair', (1.0, 0.33, 0.2), 5))
    text('onair_text', 'ON AIR', T(19.2, 2.37, -7.137), 0.045, plain('onair_ink', srgb('#3a0d08'), 0.6), rot=(math.pi / 2, 0, 0), extrude=0.0)
    OPAL = bpy.data.materials.get('opal') or plain('opal2', (1, 0.97, 0.92), 0.35, emit=(1, 0.82, 0.6), strength=3.5)
    tube('bo_pendant_cord', [T(19.85, CH, -9.6), T(19.85, 2.55, -9.6)], 0.003, G['BLACK'], res=1)
    sphere('bo_pendant', 0.16, T(19.85, 2.4, -9.6), OPAL, segs=48, rings=24)
    light('bo_pendant_l', 'POINT', T(19.85, 2.4, -9.6), 45, kelvin(2600), size=0.12)
    for (x, z) in ((18.6, -8.2), (21.2, -8.2), (18.6, -11.0), (21.2, -11.0)): can(f'bo_dl{x}{z}', x, CH, z, G, beam=55, energy=100)

# ================================================================== kitchen
def kitchen(G):
    WAL, MARBLE = G['WAL'], G['MARBLE']
    # waterfall marble island with a walnut body on the work side
    ix, iz = 18.4, -3.4
    tbox('isl_top', 3.24, 0.045, 1.04, ix, 0.9, iz, MARBLE, bevel=0.006)
    for s in (-1, 1): tbox(f'isl_end{s}', 0.045, 0.9, 1.04, ix + s * 1.5975, 0, iz, MARBLE, bevel=0.004)
    tbox('isl_body', 3.1, 0.86, 0.72, ix, 0.04, iz - 0.14, WAL, bevel=0.004)
    for k in range(4): tbox(f'isl_groove{k}', 0.006, 0.84, 0.722, ix - 1.16 + k * 0.775, 0.05, iz - 0.14, G['WALD'])
    tbox('isl_toe', 3.0, 0.04, 0.6, ix, 0, iz - 0.14, G['MBLACK'])
    # on the island: a board with bread, a bowl of clementines, eucalyptus in a jug, a stack of plates
    tbox('board', 0.5, 0.025, 0.3, ix - 0.7, 0.945, iz + 0.05, G['OAK'], bevel=0.006)
    sphere('bread', 0.11, T(ix - 0.72, 1.0, iz + 0.05), G['KRAFT'], scale=(1.4, 0.75, 0.55))
    bowl = sphere('fruit_bowl', 0.17, T(ix + 0.25, 1.02, iz + 0.05), G['CERAMIC'], scale=(1, 1, 0.42))
    for k in range(7):
        a = k * 0.9; rr_ = 0.07 if k else 0
        sphere(f'clem{k}', 0.042, T(ix + 0.25 + math.cos(a) * rr_, 1.07 + (0.03 if k == 0 else 0), iz + 0.05 + math.sin(a) * rr_), G['ORANGE'], scale=(1, 1, 0.88))
    cylinder('jug', 0.06, 0.075, 0.24, T(ix + 0.95, 1.06, iz - 0.15), G['CERAMIC'], 40)
    for i in range(9):
        a = R.uniform(0, 6.28); tube(f'euc{i}', [T(ix + 0.95, 1.12, iz - 0.15), T(ix + 0.95 + math.cos(a) * 0.12, 1.4 + R.uniform(0, 0.1), iz - 0.15 + math.sin(a) * 0.08), T(ix + 0.95 + math.cos(a) * 0.28, 1.45 + R.uniform(0, 0.15), iz - 0.15 + math.sin(a) * 0.16)], 0.006, plain('euc', srgb('#8aa392'), 0.7), res=4)
    for k in range(4): cylinder(f'plate{k}', 0.13, 0.12, 0.012, T(ix - 0.1, 0.93 + k * 0.014, iz - 0.25), G['CERAMIC'], 40)
    # three stools on the guest side
    for x in (17.5, 18.4, 19.3): stool(f'k_stool{x}', x, -2.6, 0.0, 0.66, G, r=0.18)
    # the back run along the right wall: two tall walnut units, the counter with sink and hob, a marble splash, a shelf
    for z, kind in ((-1.45, 'fridge'), (-5.75, 'oven')):
        tbox(f'tall_{kind}', 0.62, 2.7, 1.7, 21.69, 0, z, WAL, bevel=0.004)
        tbox(f'tall_{kind}_seam', 0.625, 2.62, 0.006, 21.69, 0.04, z, G['WALD'])
        for s in (-1, 1): tbox(f'tall_{kind}_pull{s}', 0.02, 0.8, 0.02, 21.37, 0.95, z + s * 0.06, G['BRASS'], bevel=0.005)
        if kind == 'oven':
            tbox('oven_glass', 0.01, 0.58, 0.72, 21.375, 1.05, z + 0.42, G['BLACKGLASS'])
            tbox('oven_handle', 0.03, 0.02, 0.6, 21.355, 1.58, z + 0.42, G['BRASS'], bevel=0.005)
            tbox('oven_glow', 0.002, 0.42, 0.6, 21.38, 1.12, z + 0.42, emissive('oven_light', (1, 0.6, 0.3), 1.5))
    tbox('k_base', 0.62, 0.86, 2.6, 21.69, 0.04, -3.6, WAL, bevel=0.003)
    tbox('k_toe', 0.55, 0.04, 2.6, 21.72, 0, -3.6, G['MBLACK'])
    tbox('k_counter', 0.66, 0.04, 2.6, 21.67, 0.9, -3.6, MARBLE, bevel=0.004)
    tbox('k_splash', 0.03, 1.2, 2.6, 21.985, 0.94, -3.6, MARBLE)
    tbox('k_shelf', 0.3, 0.035, 2.4, 21.83, 1.7, -3.6, G['WALD'], bevel=0.004)
    tbox('k_sink', 0.4, 0.004, 0.6, 21.62, 0.941, -3.05, plain('sink', srgb('#2b2a28'), 0.5))
    tube('faucet', [T(21.9, 0.94, -3.05), T(21.9, 1.3, -3.05), T(21.8, 1.38, -3.05), T(21.68, 1.28, -3.05)], 0.012, G['BRASS'], res=10)
    tbox('hob', 0.5, 0.006, 0.6, 21.62, 0.94, -4.25, G['BLACKGLASS'], bevel=0.002)
    for (dx, dz, r) in ((-0.12, -0.14, 0.09), (0.1, 0.12, 0.08)):
        ring = cylinder(f'hob_ring{dz}', r, r, 0.001, T(21.62 + dx, 0.9465, -4.25 + dz), plain('hob_ring', srgb('#5a5856'), 0.4), 40, cap=False)
    cylinder('pot', 0.11, 0.11, 0.13, T(21.52, 1.01, -4.37), plain('enamel_wine', srgb('#7a2a30'), 0.35), 40, bevel=0.01)
    for k, (c, h) in enumerate((('#ece6db', 0.2), ('#9aa58f', 0.16), ('#ece6db', 0.12), ('#d8c8ae', 0.22))):
        cylinder(f'shelf_jar{k}', 0.05, 0.05, h, T(21.85, 1.735 + h / 2, -4.5 + k * 0.32), plain(f'jar{k}', srgb(c), 0.4), 32)
    for k in range(5): cylinder(f'shelf_plate{k}', 0.12, 0.12, 0.012, T(21.88, 1.75 + k * 0.014, -3.0), G['CERAMIC'], 40)
    tbox('k_board_lean', 0.02, 0.42, 0.3, 21.95, 0.94, -2.6, G['OAK'], bevel=0.006).rotation_euler = (0, math.radians(8), 0)
    for k in range(3): cylinder(f'canister{k}', 0.055, 0.055, 0.18 - k * 0.03, T(21.85, 0.94 + (0.18 - k * 0.03) / 2, -2.4 + k * 0.13 - 0.5), G['CERAMIC'], 32)
    # the black linear pendant over the island
    tbox('k_pendant', 0.08, 0.05, 2.6, ix, 2.25, iz, G['MBLACK'], bevel=0.006)
    tbox('k_pendant_diffuser', 0.05, 0.004, 2.5, ix, 2.246, iz, emissive('led', (1.0, 0.78, 0.52), 9))
    for dz in (-0.9, 0.9): tube(f'k_pendant_cable{dz}', [T(ix, CH, iz + dz), T(ix, 2.3, iz + dz)], 0.002, G['BLACK'], res=1)
    l = light('k_pendant_l', 'AREA', T(ix, 2.22, iz), 140, kelvin(2800), size=0.08); l.data.shape = 'RECTANGLE'; l.data.size = 0.08; l.data.size_y = 2.5
    for (x, z) in ((16.2, -1.4), (16.2, -5.6), (20.6, -1.4), (20.6, -5.6)): can(f'k_dl{x}{z}', x, CH, z, G, beam=60, energy=130)
    # a small Christmas note: a garland along the shelf and a gingerbread plate
    bm = bmesh.new(); rr = random.Random(31)
    for i in range(70):
        z = -4.75 + i * (2.3 / 70)
        r_ = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=rr.uniform(0.03, 0.045), matrix=Matrix.Translation(T(21.7 + rr.uniform(-0.02, 0.02), 1.72 - 0.06 * math.sin((i / 70) * math.pi * 3) ** 2, z)))
    obj_from_bm('k_garland', bm, plain('pine_a', srgb('#21402c'), 0.9), uv=False, smooth=True)
    cylinder('cookie_plate', 0.12, 0.11, 0.012, T(ix - 0.25, 0.95, iz + 0.32), G['CERAMIC'], 40)
    for k in range(5):
        a = k * 1.25; cylinder(f'cookie{k}', 0.032, 0.032, 0.01, T(ix - 0.25 + math.cos(a) * 0.06, 0.965 + k * 0.003, iz + 0.32 + math.sin(a) * 0.06), plain('ginger', srgb('#a8692f'), 0.7), 20)

# ================================================================== library and tape archive
BOOKC = ['#e9e3d8', '#cfc6b8', '#3a3a3c', '#6f675e', '#a8977c', '#355244', '#5c3e2b', '#7d2c33', '#2e3a4d', '#bfae8e']
def book_row(name, x0, x1, y, z_front, depth=0.24, rr=None):
    rr = rr or R; specs = []; x = x0 + 0.02
    while x < x1 - 0.04:
        if rr.random() < 0.1:                       # a short stack lying flat
            hgt = 0
            for i in range(rr.randint(2, 4)):
                th = rr.uniform(0.025, 0.045); w = rr.uniform(0.18, 0.24)
                specs.append((w, th, rr.uniform(0.15, 0.2), x + 0.12, y + hgt, z_front - 0.11, rr.randrange(len(BOOKC)))); hgt += th
            x += 0.28; continue
        for i in range(rr.randint(8, 26)):
            t = rr.uniform(0.02, 0.045); hh = rr.uniform(0.21, 0.31); dd = rr.uniform(0.15, depth - 0.02)
            if x + t > x1 - 0.03: break
            specs.append((t, hh, dd, x + t / 2, y, z_front - 0.015 - dd / 2, rr.randrange(len(BOOKC)))); x += t + 0.0015
        x += rr.uniform(0.1, 0.35)
    return boxes(name, specs, [plain(f'book_{i}', srgb(c), 0.75) for i, c in enumerate(BOOKC)], bevel=0.002)

def club_chair(name, x, y0, z, yaw, G):
    parts = [tbox(name + '_base', 0.86, 0.36, 0.86, 0, y0 + 0.06, 0, G['VGREEN'], bevel=0.1, segs=6)]
    parts.append(pillow(name + '_seat', 0.6, 0.62, 0.14, T(0.04, y0 + 0.45, 0), G['VGREEN'], rot=(math.pi / 2, 0, 0), pinch=0.03))
    parts.append(tbox(name + '_back', 0.22, 0.42, 0.86, -0.32, y0 + 0.4, 0, G['VGREEN'], bevel=0.1, segs=6))
    for s in (-1, 1): parts.append(tbox(f'{name}_arm{s}', 0.78, 0.26, 0.16, 0.02, y0 + 0.4, s * 0.35, G['VGREEN'], bevel=0.07, segs=6))
    for (dx, dz) in ((-0.35, -0.35), (-0.35, 0.35), (0.35, -0.35), (0.35, 0.35)): parts.append(cylinder(f'{name}_foot{dx}{dz}', 0.02, 0.016, 0.06, T(dx, y0 + 0.03, dz), G['BRASS'], 16))
    parts.append(lean(pillow(name + '_cushion', 0.4, 0.34, 0.12, T(-0.15, y0 + 0.62, 0.05), G['KCREAM'], pinch=0.08), math.pi / 2 + 0.2, math.radians(-15)))
    return place_(parts, (x, z), yaw)

def mezzanine(G, frameless_pane):
    y0 = MZ; WAL = G['WAL']
    # ---- library: a walnut book wall with light under each shelf and a brass rolling ladder
    x0, x1, zb = 14.85, 18.35, -11.94
    tbox('lib_back', x1 - x0, 3.0, 0.02, (x0 + x1) / 2, y0, zb + 0.01, WAL)
    tbox('lib_top', x1 - x0, 0.04, 0.42, (x0 + x1) / 2, y0 + 3.0, zb + 0.21, WAL, bevel=0.004)
    nd = 5
    for k in range(nd + 1): tbox(f'lib_div{k}', 0.03, 3.0, 0.42, x0 + 0.015 + k * ((x1 - x0 - 0.03) / nd), y0, zb + 0.21, WAL, bevel=0.002)
    rr = random.Random(77)
    for s in range(6):
        y = y0 + 0.08 + s * 0.5
        tbox(f'lib_shelf{s}', x1 - x0, 0.028, 0.4, (x0 + x1) / 2, y, zb + 0.21, WAL, bevel=0.002)
        if s: strip(f'lib_led{s}', x0 + 0.05, x1 - 0.05, y, zb + 0.39, power=4)
        book_row(f'lib_books{s}', x0, x1, y + 0.028, zb + 0.42, rr=rr)
    for k in range(2):
        cylinder(f'lib_bowl{k}', 0.09, 0.06, 0.07, T(x0 + 0.6 + k * 2.2, y0 + 2.6 + 0.028 + 0.035, zb + 0.22), G['CERAMIC'], 40)
    tube('ladder_rail', [T(x0 + 0.05, y0 + 2.92, zb + 0.5), T(x1 - 0.05, y0 + 2.92, zb + 0.5)], 0.012, G['BRASS'], res=2)
    lx = 15.6
    for s in (-0.22, 0.22): tube(f'ladder_side{s}', [T(lx + s, y0 + 0.005, zb + 1.05), T(lx + s, y0 + 2.92, zb + 0.53)], 0.014, G['BRASS'], res=2)
    for k in range(8):
        t = (k + 1) / 9; yy = y0 + 0.005 + t * 2.9; zz = zb + 1.05 - t * 0.52
        tbox(f'ladder_tread{k}', 0.44, 0.025, 0.08, lx, yy, zz, G['OAK'], bevel=0.004)
    # the desk, a lamp, a notebook, a chair
    tbox('lib_desk', 1.6, 0.045, 0.75, 17.4, y0 + 0.72, -8.4, WAL, bevel=0.006)
    for dx in (-0.72, 0.72):
        for dz in (-0.3, 0.3): tube(f'lib_desk_leg{dx}{dz}', [T(17.4 + dx, y0, -8.4 + dz), T(17.4 + dx, y0 + 0.72, -8.4 + dz)], 0.014, G['BLACK'], res=2)
    cylinder('dl_base', 0.08, 0.08, 0.02, T(17.95, y0 + 0.775, -8.6), G['BRASS'], 32)
    tube('dl_arm', [T(17.95, y0 + 0.78, -8.6), T(17.9, y0 + 1.15, -8.62), T(17.7, y0 + 1.25, -8.5)], 0.007, G['BRASS'], res=4)
    sh = cylinder('dl_shade', 0.05, 0.09, 0.1, T(17.66, y0 + 1.2, -8.48), G['BRASS'], 32, cap=False); sh.modifiers.new('t', 'SOLIDIFY').thickness = 0.003
    light('dl_bulb', 'POINT', T(17.66, y0 + 1.17, -8.48), 14, kelvin(2700), size=0.03)
    tbox('nb', 0.36, 0.012, 0.26, 17.3, y0 + 0.765, -8.35, G['PAPER'], bevel=0.003)
    tbox('nb_cover', 0.18, 0.014, 0.26, 17.21, y0 + 0.764, -8.35, plain('nb_cover', srgb('#2f4a3e'), 0.6), bevel=0.003)
    tube('pen', [T(17.38, y0 + 0.782, -8.28), T(17.5, y0 + 0.782, -8.36)], 0.004, G['BRASS'], res=1)
    cylinder('lib_mug', 0.04, 0.04, 0.09, T(16.85, y0 + 0.81, -8.55), G['CERAMIC'], 24)
    for k, c in enumerate(('#5c3e2b', '#cfc6b8', '#7d2c33')): tbox(f'lib_desk_book{k}', 0.26 - k * 0.02, 0.035, 0.19, 17.0, y0 + 0.765 + k * 0.035, -8.62, plain(f'book_{c}', srgb(c), 0.75), bevel=0.003)
    office_chair('lib_chair', 17.35, -7.75, math.pi / 2, G, y0=y0)
    # reading corner: green velvet club chair, a wool rug, a linen floor lamp, a side table with a book
    tbox('lib_rug', 2.6, 0.012, 2.0, 16.6, y0, -4.5, G['WOOL'])
    club_chair('lib_club', 16.1, y0 + 0.012, -4.3, -1.1, G)
    tube('fl_stem', [T(16.95, y0, -3.55), T(16.95, y0 + 1.45, -3.55)], 0.012, G['BLACK'], res=2)
    cylinder('fl_base', 0.14, 0.14, 0.02, T(16.95, y0 + 0.01, -3.55), G['MBLACK'], 32)
    sh = cylinder('fl_shade', 0.14, 0.2, 0.26, T(16.95, y0 + 1.5, -3.55), plain('shade_linen', srgb('#efe6d6'), 1.0, emit=(1, 0.78, 0.5), strength=0.8, transmission=0.3), 48, cap=False)
    sh.modifiers.new('t', 'SOLIDIFY').thickness = 0.004
    light('fl_bulb', 'POINT', T(16.95, y0 + 1.48, -3.55), 26, kelvin(2700), size=0.04)
    cylinder('side_t', 0.22, 0.22, 0.03, T(15.45, y0 + 0.5, -4.85), WAL, 40, bevel=0.006)
    tube('side_t_leg', [T(15.45, y0, -4.85), T(15.45, y0 + 0.5, -4.85)], 0.02, G['BLACK'], res=2)
    tbox('side_book', 0.24, 0.04, 0.17, 15.45, y0 + 0.515, -4.82, plain('book_green', srgb('#355244'), 0.75), bevel=0.003)
    cylinder('side_cup', 0.04, 0.035, 0.08, T(15.55, y0 + 0.595, -4.95), G['SAGE'], 24)
    # glass between library and archive
    frameless_pane('lib_arch_glass', 3.5, 18.5, -10.25)
    for (x, z) in ((15.4, -2.0), (17.6, -2.0), (15.4, -6.0), (17.6, -6.0), (16.5, -10.0)): can(f'lib_dl{x}{z}', x, H, z, G, beam=50, energy=260)

    # ---- tape archive: two walnut racks of reels in boxes, and the machine at the end of the aisle
    rr = random.Random(41)
    for x, face in ((19.2, 1), (21.45, -1)):
        zc, ln = -8.0, 7.0
        tbox(f'rack{x}_back', 0.02, 2.1, ln, x - face * 0.265, y0, zc, G['WAL'])
        tbox(f'rack{x}_top', 0.55, 0.03, ln, x, y0 + 2.1, zc, G['WAL'], bevel=0.003)
        for k in range(8): tbox(f'rack{x}_div{k}', 0.55, 2.1, 0.025, x, y0, zc - ln / 2 + 0.0125 + k * ((ln - 0.025) / 7), G['WAL'], bevel=0.002)
        specs = []
        for s in range(5):
            y = y0 + 0.02 + s * 0.4
            tbox(f'rack{x}_shelf{s}', 0.55, 0.02, ln, x, y, zc, G['WAL'])
            z = zc - ln / 2 + 0.04
            while z < zc + ln / 2 - 0.05:
                if rr.random() < 0.06: z += rr.uniform(0.1, 0.3); continue
                t = rr.uniform(0.04, 0.055)
                specs.append((0.22, 0.24, t - 0.003, x + face * (0.265 - 0.115), y + 0.02, z + t / 2, 0 if rr.random() < 0.75 else 1 if rr.random() < 0.6 else 2))
                specs.append((0.004, 0.08, t - 0.012, x + face * 0.267, y + 0.17, z + t / 2, 3))
                z += t
        rl = light(f'rack{x}_glow', 'AREA', T(x + face * 0.3, y0 + 2.08, zc), 60, kelvin(2700), size=0.1); rl.data.shape = 'RECTANGLE'; rl.data.size = 0.1; rl.data.size_y = ln - 0.2
        rl.rotation_euler = (0, math.radians(-35 * face), 0)
        boxes(f'rack{x}_tapes', specs, [G['CREAM'], G['KRAFT'], plain('tape_box_dark', srgb('#2f3134'), 0.7), G['LABEL']], bevel=0.002)
    # the reel-to-reel on a walnut cabinet
    tbox('rr_cab', 1.4, 0.78, 0.6, 20.3, y0, -11.55, WAL, bevel=0.006)
    tbox('rr_body', 0.82, 0.66, 0.24, 20.3, y0 + 0.78, -11.64, G['MBLACK'], bevel=0.01)
    tbox('rr_face', 0.78, 0.62, 0.004, 20.3, y0 + 0.8, -11.519, plain('rr_face', srgb('#2e2d2b'), 0.45))
    for dx in (-0.2, 0.2):
        reel = cylinder(f'rr_reel{dx}', 0.16, 0.16, 0.012, T(20.3 + dx, y0 + 1.22, -11.49), plain('reel_alu', srgb('#c9c4ba'), 0.35, 0.8), 48, axis='Y')
        cylinder(f'rr_tape{dx}', 0.12 if dx < 0 else 0.08, 0.12 if dx < 0 else 0.08, 0.014, T(20.3 + dx, y0 + 1.22, -11.49), G['TAPE'], 48, axis='Y')
        cylinder(f'rr_hub{dx}', 0.025, 0.025, 0.03, T(20.3 + dx, y0 + 1.22, -11.48), G['MBLACK'], 16, axis='Y')
        for k in range(3):
            a = k * 2.094; cylinder(f'rr_hole{dx}{k}', 0.035, 0.035, 0.016, T(20.3 + dx + math.cos(a) * 0.08, y0 + 1.22 + math.sin(a) * 0.08, -11.49), G['MBLACK'], 20, axis='Y')
    tube('rr_tapepath', [T(20.18, y0 + 1.11, -11.495), T(20.3, y0 + 0.98, -11.495), T(20.42, y0 + 1.15, -11.495)], 0.002, G['TAPE'], res=6)
    tbox('rr_heads', 0.2, 0.06, 0.03, 20.3, y0 + 0.95, -11.5, G['STEEL'], bevel=0.004)
    for k, dx in enumerate((-0.12, 0.12)):
        tbox(f'rr_vu{k}', 0.13, 0.07, 0.004, 20.3 + dx, y0 + 0.84, -11.515, emissive('vu', (1.0, 0.72, 0.38), 3))
    for k, dx in enumerate((-0.33, 0.33)): cylinder(f'rr_knob{k}', 0.016, 0.016, 0.02, T(20.3 + dx, y0 + 0.88, -11.505), G['STEEL'], 16, axis='Y')
    # a linear pendant over the aisle and two cans
    tbox('arch_pendant', 0.06, 0.04, 3.2, 20.32, y0 + 2.55, -8.0, G['MBLACK'], bevel=0.005)
    tbox('arch_pendant_d', 0.04, 0.004, 3.1, 20.32, y0 + 2.546, -8.0, emissive('led', (1.0, 0.78, 0.52), 9))
    for dz in (-1.2, 1.2): tube(f'arch_cable{dz}', [T(20.32, H, -8.0 + dz), T(20.32, y0 + 2.59, -8.0 + dz)], 0.002, G['BLACK'], res=1)
    l = light('arch_pendant_l', 'AREA', T(20.32, y0 + 2.52, -8.0), 90, kelvin(2700), size=0.06); l.data.shape = 'RECTANGLE'; l.data.size = 0.06; l.data.size_y = 3.1
    for z in (-2.0, -4.0): can(f'arch_dl{z}', 20.3, H, z, G, beam=55, energy=260)
    stool('arch_stool', 20.0, -5.2, y0, 0.66, G, r=0.17)

def build(G):
    """G: the great room script's globals (for its glass panes)."""
    g = M()
    foyer(g)
    stage(g)
    studio(g, G['studio_pane'])
    kitchen(g)
    def frameless_pane(name, w, x, z):
        tbox(name, 0.012, H - MZ, w, x, MZ, z, bpy.data.materials.get('studio_glass') or G['GLASS'])
        tbox(name + '_head', 0.04, 0.04, w, x, H - 0.04, z, g['BLACK']); tbox(name + '_post', 0.04, H - MZ, 0.04, x, MZ, z + w / 2, g['BLACK'])
    mezzanine(g, frameless_pane)
    # the dollhouse plinth: a charcoal base under the model with a brass line, seen only from outside
    tbox('plinth', 22.9, 0.34, 12.75, 11.0, -0.36, -5.92, plain('plinth', srgb('#2a2624'), 0.7), bevel=0.02)
    tbox('plinth_line', 22.9, 0.012, 0.012, 11.0, -0.035, 0.455, g['BRASS'])
