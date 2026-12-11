"""Daytime for the loft: the same house, lit by a low winter sun and a pale sky through the great room's glass, with
the lamps turned well down. Baked exactly like the night (same atlas UVs, same corner colours) so the page can swap
one set of light for the other.

python3 daylight.py test     a few small renders, night and day from the same cameras, to set the balance
python3 daylight.py bake     the atlases (lm_A_day.exr, lm_B_day.exr) and the corners (lmc_day), into web_baked_day.blend
"""
import os, sys, math, time
import bpy
from mathutils import Vector
OUT = '/home/claude/house/web/build'
ATLAS = 4096
LAMPS = float(os.environ.get('LAMPS', 0.3))      # what is left of the lamps by day
SUN = float(os.environ.get('SUN', 4.0))
SKY = float(os.environ.get('SKY', 2600.0))

def P(x, y, z): return Vector((x, -z, y))       # page -> blender

def daytime():
    sc = bpy.context.scene
    for o in bpy.data.objects:
        if o.type == 'LIGHT':
            if o.name.startswith('sky_'): o.data.energy = 0.0   # the city's glow at night
            else: o.data.energy *= LAMPS
    for name in ('glass', 'outside_ovhide'):                   # the panes and the painted skyline would stop the sun
        o = bpy.data.objects.get(name)
        if o: o.hide_render = True
    for m in bpy.data.materials:                               # glowing things (bulbs, shades) turned down too
        if not m.use_nodes: continue
        for n in m.node_tree.nodes:
            if n.type == 'EMISSION': n.inputs['Strength'].default_value *= LAMPS
            if n.type == 'BSDF_PRINCIPLED' and 'Emission Strength' in n.inputs: n.inputs['Emission Strength'].default_value *= LAMPS
    # a low December sun from behind the great room's glass, a little from the west
    sun = bpy.data.lights.new('day_sun', 'SUN'); sun.energy = SUN; sun.angle = math.radians(1.5); sun.color = (1.0, 0.93, 0.82)
    so = bpy.data.objects.new('day_sun', sun); sc.collection.objects.link(so)
    d = Vector((0.45, -0.72, -0.52)).normalized(); so.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    # the sky seen through the glass: one broad soft panel just outside it
    sky = bpy.data.lights.new('day_sky', 'AREA'); sky.shape = 'RECTANGLE'; sky.size = 24.0; sky.size_y = 9.0
    sky.energy = SKY; sky.color = (0.82, 0.9, 1.0)
    ko = bpy.data.objects.new('day_sky', sky); sc.collection.objects.link(ko)
    ko.location = P(9.0, 4.5, -13.2); ko.rotation_euler = Vector((0, -1, 0)).to_track_quat('-Z', 'Y').to_euler()
    w = sc.world
    if w and w.use_nodes:
        for n in w.node_tree.nodes:
            if n.type == 'BACKGROUND': n.inputs[0].default_value = (0.55, 0.68, 0.9, 1); n.inputs[1].default_value = float(os.environ.get('WORLD', 1.5))

def settings(samples):
    sc = bpy.context.scene; cy = sc.cycles; sc.render.engine = 'CYCLES'
    cy.device = 'CPU'; cy.samples = samples
    cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 1; cy.transmission_bounces = 4; cy.transparent_max_bounces = 16
    for m in bpy.data.materials:
        b = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if m.use_nodes else None
        if b is None: continue
        for k, v in (('Metallic', 0.0), ('Coat Weight', 0.0)):
            if k in b.inputs:
                for l in list(b.inputs[k].links): m.node_tree.links.remove(l)
                b.inputs[k].default_value = v

def test():
    import json
    views = json.load(open('/home/claude/house/web/app/dist/assets/scene.json'))['views']
    for tag in os.environ.get('TAGS', 'night,day').split(','):
        bpy.ops.wm.open_mainfile(filepath=os.path.join(OUT, 'web_prep.blend'))
        settings(24)
        if tag == 'day': daytime()
        sc = bpy.context.scene
        cam = bpy.data.cameras.new('t'); co = bpy.data.objects.new('t', cam); sc.collection.objects.link(co); sc.camera = co
        sc.render.resolution_x, sc.render.resolution_y = 560, 350
        sc.view_settings.view_transform = 'AgX'
        for v in os.environ.get('VIEWS', 'great,library,control').split(','):
            V = views[v]; co.location = P(*V['pos']); look = P(*V['look'])
            co.rotation_euler = (look - co.location).to_track_quat('-Z', 'Y').to_euler()
            cam.sensor_fit = 'VERTICAL'; cam.angle_y = math.radians(V['vfov'])
            sc.render.filepath = f'/home/claude/house/out/day_{tag}_{v}.png'
            t = time.time(); bpy.ops.render.render(write_still=True); print(tag, v, round(time.time() - t), 's', flush=True)

def bake():
    t0 = time.time()
    bpy.ops.wm.open_mainfile(filepath=os.path.join(OUT, 'web_prep.blend'))
    settings(int(os.environ.get('ASAMPLES', 16)))
    daytime()
    sc = bpy.context.scene; cy = sc.cycles
    sc.render.bake.margin = 2; sc.render.bake.margin_type = 'EXTEND'
    atlas = [o for o in bpy.data.objects if o.get('cls') == 'atlas' and o.type == 'MESH' and o.data.polygons and 'lm' in o.data.uv_layers]
    vert = [o for o in bpy.data.objects if o.get('cls') == 'vert' and o.type == 'MESH' and o.data.polygons]
    def select(objs):
        bpy.ops.object.select_all(action='DESELECT')
        for o in objs: o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
    for z in 'AB':
        members = [o for o in atlas if o.get('zone') == z]
        img = bpy.data.images.new(f'lm_{z}_day', ATLAS, ATLAS, alpha=False, float_buffer=True)
        for m in {m for o in members for m in o.data.materials if m}:
            n = m.node_tree.nodes.get('lm_target') or m.node_tree.nodes.new('ShaderNodeTexImage')
            n.name = 'lm_target'; n.image = img; m.node_tree.nodes.active = n
        for o in members: o.data.uv_layers.active = o.data.uv_layers['lm']
        t = time.time(); select(members)
        bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, uv_layer='lm', margin=2, target='IMAGE_TEXTURES', use_clear=True)
        print('atlas', z, 'baked', round(time.time() - t), 's', flush=True)
        img.filepath_raw = os.path.join(OUT, f'lm_{z}_day.exr'); img.file_format = 'OPEN_EXR'; img.save()
        for o in members: o.data.uv_layers.active = o.data.uv_layers['UVMap']
    for m in bpy.data.materials:
        if m.use_nodes and 'lm_target' in m.node_tree.nodes: m.node_tree.nodes.remove(m.node_tree.nodes['lm_target'])
    for o in vert:
        a = o.data.color_attributes.get('lmc') or o.data.color_attributes.new('lmc', 'FLOAT_COLOR', 'CORNER')
        o.data.color_attributes.active_color = a
    t = time.time(); select(vert); cy.samples = int(os.environ.get('VSAMPLES', 32))
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, target='VERTEX_COLORS', use_clear=True)
    print('corners baked', round(time.time() - t), 's', flush=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'web_baked_day.blend'))
    print('day bake done', round(time.time() - t0), 's', flush=True)

if __name__ == '__main__':
    if 'test' in sys.argv: test()
    if 'bake' in sys.argv: bake()
