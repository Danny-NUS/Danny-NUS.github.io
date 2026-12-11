"""List atlas faces that no light ever reached in the last bake (hidden inside or under something):
the next prep drops them so their lightmap space goes to faces people see."""
import bpy, numpy as np, json, sys
bpy.ops.wm.open_mainfile(filepath='/home/claude/house/web/build/web_baked.blend')
dead = []
for z in 'AB':
    img = bpy.data.images.load(f'/home/claude/house/web/build/lm_{z}.exr'); w, h = img.size
    px = np.empty(w * h * 4, np.float32); img.pixels.foreach_get(px); lum = px.reshape(h, w, 4)[..., :3].max(-1)
    for o in bpy.data.objects:
        if o.type != 'MESH' or o.get('zone') != z: continue
        me = o.data; lm = me.uv_layers['lm']
        uv = np.empty(len(me.loops) * 2, np.float32); lm.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
        for p in me.polygons:
            pts = uv[p.loop_start:p.loop_start + p.loop_total]; c = pts.mean(0)
            samples = np.vstack([c, c + (pts - c) * 0.8])
            xs = np.clip((samples[:, 0] * w).astype(int), 0, w - 1); ys = np.clip((samples[:, 1] * h).astype(int), 0, h - 1)
            if lum[ys, xs].max() < 1e-4:
                dead.append([round(v, 4) for v in p.center] + [round(v, 3) for v in p.normal] + [round(p.area, 4)])
json.dump(dead, open('/home/claude/house/web/build/dead_faces.json', 'w'))
print('dead faces', len(dead), 'area m2', round(sum(d[6] for d in dead)))
