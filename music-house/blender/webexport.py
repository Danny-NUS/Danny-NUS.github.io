"""Export the house for the web.

prep  : turn every visible thing into a plain mesh (modifiers applied, transforms baked in), thin out the
        heaviest meshes, sort objects into classes (lit by a lightmap atlas, lit by baked corner colours,
        self-lit, glass), give the atlas objects a shared lightmap UV, save web_prep.blend
bake  : open web_prep.blend, bake the house's own lights into the atlas and the corner colours, save
        web_baked.blend and the raw atlas
glb   : open web_baked.blend, join by class, shrink textures, write house.glb + scene.json
"""
import os, sys, math, json, time
import bpy, bmesh
import numpy as np
from mathutils import Matrix, Vector

OUT = '/home/claude/house/web/build'
os.makedirs(OUT, exist_ok=True)
ATLAS = int(os.environ.get('ATLAS', 4096))
K = 8.0                      # baked light is stored divided by K

def stats(G):
    dg = bpy.context.evaluated_depsgraph_get()
    rows = []; tot = 0
    for o in bpy.data.objects:
        if o.type not in ('MESH', 'CURVE', 'FONT') or o.hide_render: continue
        e = o.evaluated_get(dg)
        try: me = e.to_mesh()
        except Exception: continue
        n = sum(len(p.vertices) - 2 for p in me.polygons); tot += n
        rows.append((n, o.name)); e.to_mesh_clear()
    rows.sort(reverse=True)
    print('objects', len(rows), 'tris', tot)
    for r in rows[:40]: print(r)

# ------------------------------------------------------------------ material facts
def principled(m):
    if not m or not m.use_nodes: return None
    return next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)

def mat_kind(m):
    """'emit' for something that glows, 'glass' for see-through panes, else 'lit'."""
    if m is None: return 'lit'
    n = m.name.lower()
    b = principled(m)
    if 'glass' in n and 'bottle' not in n and 'whisky' not in n: return 'glass'
    if b is None:
        # hand-built emission trees (skyline, screens, flames)
        if any(x.type == 'EMISSION' for x in m.node_tree.nodes): return 'emit'
        return 'lit'
    es = b.inputs['Emission Strength'].default_value
    ec = b.inputs['Emission Color']
    ecv = max(ec.default_value[:3]) if not ec.is_linked else 1.0
    if es * ecv > 0.8: return 'emit'
    if b.inputs['Transmission Weight'].default_value > 0.5 and not b.inputs['Base Color'].is_linked: return 'glass'
    if b.inputs['Alpha'].default_value < 0.6 and not b.inputs['Alpha'].is_linked: return 'glass'
    return 'lit'

# ------------------------------------------------------------------ prep
def outward(me):
    """Closed pieces wound inside-out bake black (the bake shades from the normal side): turn each one right way out."""
    bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table()
    seen = bytearray(len(bm.faces)); flipped = 0
    for f0 in bm.faces:
        if seen[f0.index]: continue
        seen[f0.index] = 1; stack = [f0]; isl = []; closed = True
        while stack:
            f = stack.pop(); isl.append(f)
            for e in f.edges:
                lf = e.link_faces
                if len(lf) != 2: closed = False
                for g in lf:
                    if not seen[g.index]: seen[g.index] = 1; stack.append(g)
        if not closed or len(isl) < 4: continue
        vol = 0.0
        for f in isl:
            a = f.verts[0].co
            for i in range(1, len(f.verts) - 1): vol += a.dot(f.verts[i].co.cross(f.verts[i + 1].co))
        if vol < 0:
            bmesh.ops.reverse_faces(bm, faces=isl); flipped += 1
            if abs(vol) / 6 > 0.5: print('  big inside-out piece', me.name, round(abs(vol) / 6, 2), 'm3')
    if flipped: bm.to_mesh(me)
    bm.free(); return flipped

def realize():
    """Every renderable object becomes a single-user mesh with modifiers applied and its transform baked in."""
    dg = bpy.context.evaluated_depsgraph_get()
    objs = [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE', 'FONT', 'SURFACE', 'META') and not o.hide_render]
    # thin the heaviest meshes first (decimate is applied by the evaluation below)
    heavy = 0
    for o in objs:
        e = o.evaluated_get(dg)
        try: me = e.to_mesh()
        except Exception: continue
        n = sum(len(p.vertices) - 2 for p in me.polygons); e.to_mesh_clear()
        cards = any(m and m.name.startswith('fir_soft') for m in getattr(o.data, 'materials', []))
        if n > 4000 and o.type == 'MESH' and not cards and not o.name.startswith(('tree_ornaments', 'tree_lights', 'tree_orn', 'piano_keys')):
            d = o.modifiers.new('web_decimate', 'DECIMATE'); d.ratio = max(0.14, 3000 / n); heavy += 1
    dg = bpy.context.evaluated_depsgraph_get(); dg.update()
    out = []; inside_out = 0
    for o in objs:
        e = o.evaluated_get(dg)
        me = bpy.data.meshes.new_from_object(e, preserve_all_data_layers=True, depsgraph=dg)
        me.transform(o.matrix_world)
        if o.matrix_world.determinant() < 0: me.flip_normals()
        inside_out += outward(me)
        if o.type == 'MESH':
            old = o.data; o.modifiers.clear(); o.data = me
            if old.users == 0: bpy.data.meshes.remove(old)
            o.matrix_world = Matrix.Identity(4)
            out.append(o)
        else:
            n = bpy.data.objects.new(o.name + '_m', me)
            for c in o.users_collection: c.objects.link(n)
            bpy.data.objects.remove(o, do_unlink=True); out.append(n)
    # drop whatever does not render
    for o in list(bpy.data.objects):
        if o.type in ('MESH',) and o.hide_render: bpy.data.objects.remove(o, do_unlink=True)
    print('realized', len(out), 'decimated', heavy, 'turned right way out', inside_out)
    return [o for o in out if o.name in bpy.data.objects]

def area_and_size(o):
    me = o.data; a = sum(p.area for p in me.polygons)
    if not me.vertices: return 0, 0
    co = np.array([v.co for v in me.vertices]); ext = co.max(0) - co.min(0)
    return a, float(ext.max())

def cull_hidden(objs):
    """Faces nobody can ever see: the outsides of the side and back walls, the undersides of floors, the tops of
    roofs. Dropping them frees lightmap space for what is seen. (Blender axes: the house spans x 0..22, y 0..12.)"""
    gone = 0
    for o in objs:
        if o.get('cls') == 'outside' or not o.data.polygons: continue
        bm = bmesh.new(); bm.from_mesh(o.data)
        dead = []
        for f in bm.faces:
            c, n = f.calc_center_median(), f.normal
            if ((c.x < 0.06 and n.x < -0.9) or (c.x > 21.94 and n.x > 0.9) or (c.y > 11.94 and n.y > 0.9)
                    or (c.z < 0.03 and n.z < -0.9) or (c.z > 7.15 and n.z > 0.9)):
                dead.append(f)
        if dead:
            gone += len(dead); bmesh.ops.delete(bm, geom=dead, context='FACES'); bm.to_mesh(o.data)
        bm.free()
    print('culled faces', gone)
    path = os.path.join(OUT, 'dead_faces.json')
    if not os.path.exists(path): return
    from mathutils import kdtree
    dead = json.load(open(path)); kd = kdtree.KDTree(len(dead))
    for i, d in enumerate(dead): kd.insert(d[:3], i)
    kd.balance(); gone = 0
    for o in objs:
        if o.get('cls') != 'atlas' or not o.data.polygons: continue
        bm = bmesh.new(); bm.from_mesh(o.data); kill = []
        for f in bm.faces:
            co, i, dist = kd.find(f.calc_center_median())
            if dist < 0.0015 and Vector(dead[i][3:6]).dot(f.normal) > 0.98 and abs(dead[i][6] - f.calc_area()) < 0.002 + 0.02 * f.calc_area():
                kill.append(f)
        if kill: gone += len(kill); bmesh.ops.delete(bm, geom=kill, context='FACES'); bm.to_mesh(o.data)
        bm.free()
    print('dropped unlit faces', gone, 'of', len(dead))

def classify(objs, G, ov):
    outside = set(o.name for o in bpy.data.collections['outside'].all_objects) if 'outside' in bpy.data.collections else set()
    counts = {}
    for o in objs:
        kinds = [mat_kind(m) for m in o.data.materials] or ['lit']
        if all(k == 'emit' for k in kinds): cls = 'emit'
        elif all(k == 'glass' for k in kinds): cls = 'glass'
        else:
            a, s = area_and_size(o)
            cut = any(m and m.name.startswith('fir_soft') for m in o.data.materials)     # frond cards keep corner colours
            keys = o.name.startswith('piano_keys')                                     # keys are split and pressed later
            cls = 'atlas' if (a > 0.25 or s > 0.7) and len(o.data.polygons) < 40000 and not cut and not keys else 'vert'
        if o.name in outside or o.name.replace('_m', '') in outside: cls = 'outside'
        o['cls'] = cls
        if cls == 'atlas':                     # A: foyer, great room, stage; B: under and on the mezzanine
            co = np.array([v.co for v in o.data.vertices]); o['zone'] = 'B' if co.mean(0)[0] >= 14.55 else 'A'
        if o.name in ov or o.name.startswith(('ceiling', 'dl_can_')) or o.name.endswith(('_trim', '_lens')): o['ovhide'] = 1
        counts[cls] = counts.get(cls, 0) + 1
    print('classes', counts)

def ensure_uv(o):
    if not o.data.uv_layers: o.data.uv_layers.new(name='UVMap')
    first = o.data.uv_layers[0]
    if first.name != 'UVMap': first.name = 'UVMap'

def lightmap_uv(objs):
    """Smart-project each atlas object into a 'lm' layer, then pack every island of every object into one square."""
    for o in objs:
        ensure_uv(o)
        lm = o.data.uv_layers.get('lm') or o.data.uv_layers.new(name='lm')
        o.data.uv_layers.active = lm
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    t = time.time()
    bpy.ops.uv.smart_project(angle_limit=math.radians(85), island_margin=0.0, area_weight=0.0, correct_aspect=True, scale_to_bounds=False)
    print('smart project', round(time.time() - t, 1)); t = time.time()
    bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.average_islands_scale()
    print('average scale', round(time.time() - t, 1)); t = time.time()
    bpy.ops.uv.pack_islands(rotate=True, margin_method='FRACTION', margin=2 / ATLAS, shape_method='CONCAVE')
    print('pack', round(time.time() - t, 1))
    bpy.ops.object.mode_set(mode='OBJECT')
    for o in objs: o.data.uv_layers.active = o.data.uv_layers['UVMap']

def prep(G):
    t0 = time.time()
    for c in bpy.data.collections: c.hide_viewport = False
    for o in bpy.data.objects: o.hide_viewport = False
    ov = set()
    for o in G['HIDE_OVERVIEW']:
        try: ov.add(o.name); ov.add(o.name + '_m')
        except ReferenceError: pass
    objs = realize()
    classify(objs, G, ov)
    cull_hidden(objs)
    objs = [o for o in objs if o.name in bpy.data.objects and o.data.polygons]
    for z in 'AB':
        atlas = [o for o in objs if o.get('cls') == 'atlas' and o.get('zone') == z]
        tot = sum(sum(p.area for p in o.data.polygons) for o in atlas)
        print('atlas', z, 'objects', len(atlas), 'area m2', round(tot), 'texels per m', round(ATLAS / math.sqrt(tot * 1.6)))
        lightmap_uv(atlas)
    for o in objs:
        if o.get('cls') in ('vert',): ensure_uv(o)
    # one mesh per class (and per overview visibility) so the bake syncs the scene once
    groups = {}
    for o in objs:
        if o.name not in bpy.data.objects: continue
        groups.setdefault((o.get('cls'), int(o.get('ovhide', 0)), o.get('zone', '')), []).append(o)
    for (cls, ovh, zone), members in groups.items():
        bpy.ops.object.select_all(action='DESELECT')
        for o in members: o.select_set(True)
        bpy.context.view_layer.objects.active = members[0]
        if len(members) > 1: bpy.ops.object.join()
        j = bpy.context.view_layer.objects.active
        j.name = f'{cls}{zone}{"_ovhide" if ovh else ""}'; j['cls'] = cls; j['ovhide'] = ovh
        if zone: j['zone'] = zone
        print('joined', j.name, len(members), len(j.data.polygons))
    # keep the views and the hotspots for the page
    import links
    scene = dict(views={k: dict(pos=v[0], look=v[1], vfov=v[2]) for k, v in G['VIEWDEFS'].items()},
                 hotspots=[dict(id=h[0], room=h[1], en=h[2], zh=h[3], obj=h[4], target=h[5], at=h[6]) for h in links.HOTSPOTS],
                 eggs=[dict(id=e[0], room=e[1], zh=e[2], at=e[3]) for e in links.EASTER])
    json.dump(scene, open(os.path.join(OUT, 'scene_defs.json'), 'w'), ensure_ascii=False, indent=1)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'web_prep.blend'))
    print('prep done', round(time.time() - t0), 's')

# ------------------------------------------------------------------ bake
def bake():
    t0 = time.time()
    bpy.ops.wm.open_mainfile(filepath=os.path.join(OUT, 'web_prep.blend'))
    sc = bpy.context.scene; cy = sc.cycles
    cy.samples = int(os.environ.get('ASAMPLES', 16)); cy.device = 'CPU'
    cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 1; cy.transmission_bounces = 4; cy.transparent_max_bounces = 16
    sc.render.bake.margin = 2; sc.render.bake.margin_type = 'EXTEND'
    for m in bpy.data.materials:                      # metals and coats would bake black: light them as plain paint
        b = principled(m)
        if b is None: continue
        for k, v in (('Metallic', 0.0), ('Coat Weight', 0.0)):
            if k in b.inputs:
                for l in list(b.inputs[k].links): m.node_tree.links.remove(l)
                b.inputs[k].default_value = v
    atlas = [o for o in bpy.data.objects if o.get('cls') == 'atlas' and o.type == 'MESH' and o.data.polygons and 'lm' in o.data.uv_layers]
    vert = [o for o in bpy.data.objects if o.get('cls') == 'vert' and o.type == 'MESH' and o.data.polygons]
    if os.environ.get('ONLY'):
        pat = os.environ['ONLY'].split(',')
        atlas = [o for o in atlas if o.name.startswith(tuple(pat))]; vert = [o for o in vert if o.name.startswith(tuple(pat))]
    def select(objs):
        bpy.ops.object.select_all(action='DESELECT')
        for o in objs: o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
    for z in 'AB':
        members = [o for o in atlas if o.get('zone') == z]
        if not members: continue
        img = bpy.data.images.new(f'lm_{z}', ATLAS, ATLAS, alpha=False, float_buffer=True)
        for m in {m for o in members for m in o.data.materials if m}:
            n = m.node_tree.nodes.get('lm_target') or m.node_tree.nodes.new('ShaderNodeTexImage')
            n.name = 'lm_target'; n.image = img; m.node_tree.nodes.active = n
        for o in members: o.data.uv_layers.active = o.data.uv_layers['lm']
        t = time.time(); select(members)
        bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, uv_layer='lm', margin=2, target='IMAGE_TEXTURES', use_clear=True)
        print('atlas', z, 'baked', len(members), round(time.time() - t), 's', flush=True)
        img.filepath_raw = os.path.join(OUT, f'lm_{z}.exr'); img.file_format = 'OPEN_EXR'; img.save()
        for o in members: o.data.uv_layers.active = o.data.uv_layers['UVMap']
    for m in bpy.data.materials:
        if m.use_nodes and 'lm_target' in m.node_tree.nodes: m.node_tree.nodes.remove(m.node_tree.nodes['lm_target'])
    for o in vert:
        a = o.data.color_attributes.get('lmc') or o.data.color_attributes.new('lmc', 'FLOAT_COLOR', 'CORNER')
        o.data.color_attributes.active_color = a
    t = time.time(); select(vert); cy.samples = int(os.environ.get('VSAMPLES', 32))
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, target='VERTEX_COLORS', use_clear=True)
    print('corners baked', len(vert), round(time.time() - t), 's', flush=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'web_baked.blend'))
    print('bake done', round(time.time() - t0), 's')

# ------------------------------------------------------------------ glb
def lightmap_webp(src_exr, dst, sizes=None):
    """The denoised atlas, divided by K, gamma-encoded into 8 bits, written as WebP."""
    from PIL import Image
    im = bpy.data.images.load(src_exr); w, h = im.size
    px = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(px); rgb = px.reshape(h, w, 4)[::-1, :, :3]
    v = np.clip(rgb / K, 0, 1) ** (1 / 2.2)
    # grow every island a few texels into the empty space so filtering never pulls in black
    cov = (rgb.max(-1) > 1e-5)
    from scipy import ndimage
    idx = ndimage.distance_transform_edt(~cov, return_distances=False, return_indices=True)
    grown = v[idx[0], idx[1]]
    near = ndimage.distance_transform_edt(~cov) <= 6
    v = np.where(near[..., None], grown, v)
    out = (v * 255 + 0.5).astype(np.uint8)
    img = Image.fromarray(out)
    for size, path in (sizes or {w: dst}).items():
        im2 = img if size == w else img.resize((size, size), Image.LANCZOS)
        im2.save(path, 'WEBP', quality=int(os.environ.get('LMQ', 88)), method=6)
        print('lightmap', path, os.path.getsize(path) // 1024, 'KB')

def smooth_corners(me, c):
    """Average each corner's baked light with the other corners at the same point whose faces turn the same way:
    every corner was sampled on its own, so this takes the speckle out without blurring across creases."""
    nl = len(me.loops)
    vi = np.empty(nl, np.int32); me.loops.foreach_get('vertex_index', vi)
    fi = np.empty(nl, np.int32)
    for p in me.polygons: fi[p.loop_start:p.loop_start + p.loop_total] = p.index
    fn = np.empty(len(me.polygons) * 3, np.float32); me.polygons.foreach_get('normal', fn); fn = fn.reshape(-1, 3)
    ln = fn[fi]
    order = np.argsort(vi, kind='stable'); vs = vi[order]
    starts = np.flatnonzero(np.r_[True, vs[1:] != vs[:-1]]); ends = np.r_[starts[1:], len(vs)]
    out = c.copy()
    for s, e in zip(starts, ends):
        if e - s < 2: continue
        idx = order[s:e]; n_ = ln[idx]
        w = np.clip(n_ @ n_.T, 0, 1) ** 4                     # same-facing corners count, creases do not
        out[idx, :3] = (w @ c[idx, :3]) / w.sum(1, keepdims=True)
    return out

def split_keys():
    """The 88 piano keys become one object each, named pkey_<midi>, so the page can press them."""
    src = bpy.data.objects.get('vert')
    if src is None: return
    mats = [m.name if m else '' for m in src.data.materials]
    want = {i for i, n in enumerate(mats) if n in ('key_white', 'key_black')}
    if not want: print('no key materials'); return
    wi = {i for i, n in enumerate(mats) if n == 'key_white'}
    bm = bmesh.new(); bm.from_mesh(src.data); bm.faces.ensure_lookup_table()
    kf = [f for f in bm.faces if f.material_index in want]
    cen = np.array([f.calc_center_median()[:] for f in kf]); white = np.array([f.material_index in wi for f in kf])
    # the keyboard's own direction (however the piano is turned), and which way is up the scale
    c2 = cen[white][:, :2] - cen[white][:, :2].mean(0)
    _, vec = np.linalg.eigh(c2.T @ c2)
    across = np.array([vec[0, -1], vec[1, -1], 0.0])
    back = cen[~white].mean(0) - cen[white].mean(0); back[2] = 0
    back -= across * back.dot(across); back /= np.linalg.norm(back) + 1e-9
    if np.cross(back, [0, 0, 1]).dot(across) < 0: across = -across   # low notes on the player's left
    white_midis = [m for m in range(21, 109) if m % 12 not in (1, 3, 6, 8, 10)]
    black_midis = [m for m in range(21, 109) if m % 12 in (1, 3, 6, 8, 10)]
    a = cen @ across
    nz = np.array([f.normal.z for f in kf])
    def centres(mask, count):
        """Each key's top face tells where the key is: gather top faces that sit together along the keyboard."""
        top = mask & (nz > 0.9) & (cen[:, 2] > cen[mask, 2].max() - 0.006)
        x = np.sort(a[top]); step = (x[-1] - x[0]) / max(1, count - 1)
        cuts = np.flatnonzero(np.diff(x) > 0.45 * step) + 1
        groups = np.split(x, cuts)
        print('  tops', count, '->', len(groups))
        return np.array([g.mean() for g in groups])
    wc = centres(white, 52)
    # black keys stand apart from each other: gather all their faces by the gaps between them
    xb = np.sort(a[~white]); width = (wc[-1] - wc[0]) / 51
    groups = np.split(xb, np.flatnonzero(np.diff(xb) > 0.35 * width) + 1)
    print('  black groups', len(groups))
    stray = None
    if len(groups) == 37:   # one black piece that is not a key (a trim): leave it where it is
        k_ = int(np.argmin([len(g) for g in groups])); stray = (groups[k_].min() - 1e-6, groups[k_].max() + 1e-6); groups.pop(k_)
    bc = np.array([g.mean() for g in groups])
    if len(bc) != 36:   # fall back to halfway between the white keys either side
        bc = np.array([(wc[white_midis.index(m - 1)] + wc[white_midis.index(m + 1)]) / 2 for m in black_midis])
    # every key face goes to the nearest key of its colour
    owner = np.where(white, np.array(white_midis)[np.clip(np.argmin(np.abs(a[:, None] - wc[None, :]), 1), 0, 51)],
                     np.array(black_midis)[np.clip(np.argmin(np.abs(a[:, None] - bc[None, :]), 1), 0, 35)])
    if stray: owner = np.where((~white) & (a >= stray[0]) & (a <= stray[1]), -1, owner)
    made = 0
    for m in sorted(set(owner.tolist()) - {-1}):
        b2 = bm.copy(); b2.faces.ensure_lookup_table()
        keep = {kf[k].index for k in np.flatnonzero(owner == m)}
        bmesh.ops.delete(b2, geom=[f for f in b2.faces if f.index not in keep], context='FACES')
        me = bpy.data.meshes.new(f'pkey_{m}'); b2.to_mesh(me); b2.free()
        for mt in src.data.materials: me.materials.append(mt)
        c = np.array([v.co[:] for v in me.vertices]).mean(0)
        me.transform(Matrix.Translation((-c[0], -c[1], -c[2])))
        o = bpy.data.objects.new(f'pkey_{m}', me); o.location = c; bpy.context.scene.collection.objects.link(o)
        o['cls'] = 'vert'; o['ovhide'] = 0; made += 1
    bmesh.ops.delete(bm, geom=[f for k, f in enumerate(kf) if owner[k] != -1], context='FACES'); bm.to_mesh(src.data); bm.free()
    print('keys', made, 'white faces', int(white.sum()), 'black faces', int((~white).sum()))

def glb(blend, app_assets):
    t0 = time.time()
    bpy.ops.wm.open_mainfile(filepath=blend)
    split_keys()
    # corner colours: smooth the speckle, divide by K so they fit, keep them as the only colour layer
    for o in bpy.data.objects:
        if o.type != 'MESH': continue
        me = o.data
        if o.get('cls') == 'vert' and 'lmc' in me.color_attributes:
            a = me.color_attributes['lmc']; n = len(a.data)
            c = np.empty(n * 4, np.float32); a.data.foreach_get('color', c); c = c.reshape(n, 4)
            if a.domain == 'CORNER' and not o.name.startswith('pkey_'): c = smooth_corners(me, c)
            c[:, :3] = np.clip(c[:, :3] / K, 0, 1); c[:, 3] = 1; a.data.foreach_set('color', c.ravel())
            for other in [x for x in me.color_attributes if x.name != 'lmc']: me.color_attributes.remove(other)
            me.color_attributes.active_color = me.color_attributes['lmc']
            me.color_attributes.active_color_name = 'lmc'
            idx = [x.name for x in me.color_attributes].index('lmc')
            me.color_attributes.render_color_index = idx; me.color_attributes.active_color_index = idx
        else:
            for other in list(me.color_attributes): me.color_attributes.remove(other)
        if o.get('cls') != 'atlas' and 'lm' in me.uv_layers: me.uv_layers.remove(me.uv_layers['lm'])
        if o.get('cls') == 'atlas':
            # UVMap first, lm second: TEXCOORD_0 and TEXCOORD_1
            if not me.uv_layers or me.uv_layers[0].name != 'UVMap': print('warn uv order', o.name, [u.name for u in me.uv_layers])
    # the mezzanine slab's top sits exactly under the oak floor: drop it so the two do not flicker
    for o in bpy.data.objects:
        if o.type != 'MESH' or o.get('cls') != 'atlas': continue
        bm = bmesh.new(); bm.from_mesh(o.data); mats = o.data.materials
        dead = [f for f in bm.faces if mats and mats[f.material_index] and mats[f.material_index].name == 'oak_floor'
                and f.normal.z > 0.9 and abs(f.calc_center_median().z - 3.6) < 0.004]
        bmesh.ops.delete(bm, geom=dead, context='FACES'); bm.to_mesh(o.data); bm.free()
        print('dropped slab faces', o.name, len(dead))
    # only colour, alpha and glow travel to the web: drop normal, roughness and other maps
    for m in bpy.data.materials:
        b = principled(m)
        if b is None: continue
        for key in ('Normal', 'Roughness', 'Metallic', 'Coat Normal', 'Specular Tint', 'Subsurface Weight'):
            if key in b.inputs:
                for l in list(b.inputs[key].links): m.node_tree.links.remove(l)
    # textures no larger than they need to be
    for im in bpy.data.images:
        if not im.users or im.size[0] == 0: continue
        w, h = im.size; cap = 2048 if im.name.startswith('skyline') else 1024
        if max(w, h) > cap:
            s_ = cap / max(w, h); im.scale(max(1, int(w * s_)), max(1, int(h * s_)))
    path = os.path.join(app_assets, os.environ.get('GLB_NAME', 'house.glb'))
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_extras=True, export_apply=True,
        export_texcoords=True, export_normals=False, export_vertex_color='ACTIVE', export_all_vertex_colors=False,
        export_image_format='WEBP', export_image_quality=82, export_materials='EXPORT', export_cameras=False, export_lights=False,
        export_draco_mesh_compression_enable=os.environ.get('DRACO', '1') == '1', export_draco_mesh_compression_level=7,
        export_draco_position_quantization=14, export_draco_texcoord_quantization=14, export_draco_color_quantization=10)
    print('glb', path, os.path.getsize(path) // 1024, 'KB', round(time.time() - t0), 's')

def run(G):
    mode = os.environ.get('EXPORT')
    if mode == 'stats': stats(G); return
    if mode == 'prep': prep(G); return

if __name__ == '__main__':
    if 'bake' in sys.argv: bake()
    if 'glb' in sys.argv:
        assets = '/home/claude/house/web/app/dist/assets'
        glb(os.environ.get('BLEND', os.path.join(OUT, 'web_baked.blend')), assets)
        big, small_ = {}, {}
        for z in 'AB':
            src_ = os.path.join(OUT, f'lm_{z}_dn.exr')
            if not os.path.exists(src_): continue
            lightmap_webp(src_, None, {ATLAS: os.path.join(assets, f'lm_{z}.webp'), ATLAS // 2: os.path.join(assets, f'lm_{z}_2k.webp')})
            big[z] = f'lm_{z}.webp'; small_[z] = f'lm_{z}_2k.webp'
        defs = json.load(open(os.path.join(OUT, 'scene_defs.json')))
        old = json.load(open(os.path.join(assets, 'scene.json'))) if os.path.exists(os.path.join(assets, 'scene.json')) else {}
        defs.update(lightmaps=big, lightmapsSmall=small_, k=K, content=json.load(open(os.path.join(assets, 'content.json'))))
        defs.pop('lightmap', None)
        if old.get('glb'): defs['glb_previous'] = old['glb']
        json.dump(defs, open(os.path.join(assets, 'scene.json'), 'w'), ensure_ascii=False)
