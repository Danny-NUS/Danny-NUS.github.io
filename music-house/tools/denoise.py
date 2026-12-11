import bpy, numpy as np, sys, time
src, dst = sys.argv[-2], sys.argv[-1]
img = bpy.data.images.load(src)
w, h = img.size
sc = bpy.context.scene
for o in list(sc.objects): bpy.data.objects.remove(o, do_unlink=True)
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam
sc.render.engine = 'BLENDER_WORKBENCH'; sc.render.resolution_x, sc.render.resolution_y = w, h; sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.image_settings.color_depth = '32'
sc.view_settings.view_transform = 'Standard'
ng = bpy.data.node_groups.new('comp', 'CompositorNodeTree'); sc.compositing_node_group = ng
ng.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
N = ng.nodes; i = N.new('CompositorNodeImage'); i.image = img
d = N.new('CompositorNodeDenoise'); print([s.name for s in d.inputs], [p for p in dir(d) if not p.startswith('_')][-12:])
o = N.new('NodeGroupOutput')
ng.links.new(i.outputs['Image'], d.inputs['Image']); ng.links.new(d.outputs['Image'], o.inputs[0])
sc.render.filepath = dst
t = time.time(); bpy.ops.render.render(write_still=True); print('denoised', round(time.time() - t, 1))
