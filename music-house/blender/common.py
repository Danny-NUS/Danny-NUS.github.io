"""Shared Blender helpers. Geometry is placed in the web scene's coordinates (three.js: x right, y up, z toward
the viewer) through T(); Blender's own axes are x, y = -z, z = y, which glTF export turns back into three's."""
import math, bpy, bmesh
from mathutils import Vector, Matrix, Euler

def T(x, y, z): return Vector((x, -z, y))

def coll(name):
    c = bpy.data.collections.get(name)
    if not c: c = bpy.data.collections.new(name); bpy.context.scene.collection.children.link(c)
    return c

def obj_from_bm(name, bm, mat=None, collection='house', smooth=False, uv=True, uv_origin=None):
    me = bpy.data.meshes.new(name)
    if uv: uv_box(bm, uv_origin)
    bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); coll(collection).objects.link(ob)
    if mat is not None:
        for m in (mat if isinstance(mat, (list, tuple)) else [mat]): me.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    return ob

def uv_box(bm, origin=None):
    """UVs in metres by projecting each face on the axis it faces (world-aligned: textures run on across pieces).
    Floor faces: u = x, v = y. Walls: u along the wall, v = height, so wood grain and planks read the right way."""
    o = origin or Vector((0, 0, 0))
    lay = bm.loops.layers.uv.verify()
    for f in bm.faces:
        n = f.normal; ax = max(range(3), key=lambda i: abs(n[i]))
        for l in f.loops:
            c = l.vert.co + o
            if ax == 2: l[lay].uv = (c.x, c.y)
            elif ax == 0: l[lay].uv = (c.y * (1 if n.x > 0 else -1), c.z)
            else: l[lay].uv = (c.x * (-1 if n.y > 0 else 1), c.z)

def cuboid(name, size, center, mat=None, bevel=0.0, segs=3, collection='house', rot=None, uv_world=True):
    """size and center in Blender axes."""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    if rot: bmesh.ops.rotate(bm, cent=Vector((0, 0, 0)), matrix=Euler(rot).to_matrix(), verts=bm.verts)
    ob = obj_from_bm(name, bm, mat, collection, uv_origin=Vector(center) if uv_world else None)
    ob.location = center
    if bevel: add_bevel(ob, bevel, segs)
    return ob

def tbox(name, w, h, d, x, y0, z, mat=None, bevel=0.0, segs=3, collection='house'):
    """Box in three.js terms: width along x, height along y from y0, depth along z, centred at x, z."""
    return cuboid(name, (w, d, h), T(x, y0 + h / 2, z), mat, bevel, segs, collection)

def add_bevel(ob, width, segs=3, angle=None):
    b = ob.modifiers.new('bevel', 'BEVEL'); b.width = width; b.segments = segs
    b.limit_method = 'ANGLE' if angle else 'NONE'
    if angle: b.angle_limit = angle
    b.harden_normals = False
    ob.data.polygons.foreach_set('use_smooth', [True] * len(ob.data.polygons))
    try: ob.data.set_sharp_from_angle(angle=math.radians(40))
    except Exception: pass
    return b

def subsurf(ob, levels=2):
    s = ob.modifiers.new('sub', 'SUBSURF'); s.levels = s.render_levels = levels
    ob.data.polygons.foreach_set('use_smooth', [True] * len(ob.data.polygons)); return s

def cylinder(name, r1, r2, h, center, mat=None, segs=48, axis='Z', collection='house', bevel=0.0, cap=True):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=cap, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=h)
    if axis == 'X': bmesh.ops.rotate(bm, cent=Vector(), matrix=Matrix.Rotation(math.pi / 2, 3, 'Y'), verts=bm.verts)
    if axis == 'Y': bmesh.ops.rotate(bm, cent=Vector(), matrix=Matrix.Rotation(math.pi / 2, 3, 'X'), verts=bm.verts)
    ob = obj_from_bm(name, bm, mat, collection, smooth=True, uv_origin=Vector(center))
    ob.location = center
    if bevel: add_bevel(ob, bevel, 2, math.radians(50))
    return ob

def sphere(name, r, center, mat=None, scale=(1, 1, 1), segs=32, rings=16, collection='house'):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=r)
    bmesh.ops.scale(bm, vec=Vector(scale), verts=bm.verts)
    ob = obj_from_bm(name, bm, mat, collection, smooth=True, uv_origin=Vector(center)); ob.location = center; return ob

def tube(name, pts, radius, mat=None, segs=10, collection='house', res=4):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = radius; cu.bevel_resolution = max(2, segs // 4)
    cu.resolution_u = res; cu.use_fill_caps = True
    sp = cu.splines.new('NURBS'); sp.points.add(len(pts) - 1)
    for p, q in zip(sp.points, pts): p.co = (*q, 1)
    sp.use_endpoint_u = True; sp.order_u = 3
    ob = bpy.data.objects.new(name, cu); coll(collection).objects.link(ob)
    if mat: cu.materials.append(mat)
    return ob

def pillow(name, w, h, t, center, mat, rot=(0, 0, 0), pinch=0.07, res=16, collection='house'):
    """A soft cushion: two shaped grids joined at the seam, then smoothed. w along x, h along z, t thickness along y."""
    bm = bmesh.new(); vs = {}
    for side in (-1, 1):
        for i in range(res + 1):
            for j in range(res + 1):
                u, v = i / res * 2 - 1, j / res * 2 - 1
                edge = 1 - pinch * (1 - v * v)
                x = u * w / 2 * (1 - pinch * (1 - v * v)); z = v * h / 2 * (1 - pinch * (1 - u * u))
                bulge = (1 - abs(u) ** 2.4) ** 0.6 * (1 - abs(v) ** 2.4) ** 0.6
                y = side * t / 2 * bulge
                vs[(side, i, j)] = bm.verts.new((x, y, z))
    for side in (-1, 1):
        for i in range(res):
            for j in range(res):
                q = [vs[(side, i, j)], vs[(side, i + 1, j)], vs[(side, i + 1, j + 1)], vs[(side, i, j + 1)]]
                bm.faces.new(q if side > 0 else q[::-1])
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.rotate(bm, cent=Vector(), matrix=Euler(rot).to_matrix(), verts=bm.verts)
    ob = obj_from_bm(name, bm, mat, collection, smooth=True, uv_origin=Vector(center)); ob.location = center
    subsurf(ob, 1); return ob

def light(name, kind, loc, energy, color=(1, 0.85, 0.7), size=0.1, rot=None, spot=None, blend=0.6, collection='lights'):
    l = bpy.data.lights.new(name, kind); l.energy = energy; l.color = color
    if kind in ('POINT', 'SPOT'): l.shadow_soft_size = size
    if kind == 'AREA': l.size = size
    if kind == 'SPOT': l.spot_size = spot or math.radians(70); l.spot_blend = blend
    o = bpy.data.objects.new(name, l); coll(collection).objects.link(o); o.location = loc
    if rot: o.rotation_euler = rot
    o.visible_camera = False; o.visible_glossy = kind != 'AREA'
    return o

def lean(ob, yaw, tilt):
    """Turn a cushion to face a direction, then lean its top back about the world Y axis."""
    ob.rotation_euler = Euler((0, 0, yaw)); ob.rotation_euler.rotate(Euler((0, tilt, 0))); return ob

def look_at(ob, target):
    d = Vector(target) - ob.location; ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()

def kelvin(k):
    """Approximate blackbody RGB (linear) for a colour temperature."""
    t = k / 100
    r = 255 if t <= 66 else 329.7 * (t - 60) ** -0.1332
    g = 99.47 * math.log(t) - 161.1 if t <= 66 else 288.1 * (t - 60) ** -0.0755
    b = 255 if t >= 66 else (0 if t <= 19 else 138.5 * math.log(t - 10) - 305.0)
    c = [max(0, min(255, v)) / 255 for v in (r, g, b)]
    return tuple(x ** 2.2 for x in c)
