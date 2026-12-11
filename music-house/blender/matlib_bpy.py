"""Blender materials built from the procedural texture library (tex/). UVs are in metres; 'tile' is the
real-world size one texture repeat covers."""
import os, bpy

TEX = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex')

SPEC = {
    'walnut':        dict(col='walnut_col.jpg', nrm='walnut_nrm.png', rgh='walnut_rgh.jpg', tile=1.0),
    'walnut_fluted': dict(col='walnut_fluted_col.jpg', nrm='walnut_fluted_nrm.png', rgh='walnut_fluted_rgh.jpg', tile=1.0, nstr=1.2),
    'oak_floor':     dict(col='oak_floor_col.jpg', nrm='oak_floor_nrm.png', rgh='oak_floor_rgh.jpg', tile=2.4),
    'oak':           dict(col='oak_floor_col.jpg', nrm='oak_floor_nrm.png', rgh='oak_floor_rgh.jpg', tile=2.4, offset=(0.13, 0.04)),
    'limewash':      dict(col='limewash_col.jpg', nrm='limewash_nrm.png', rgh='limewash_rgh.jpg', tile=3.0, nstr=0.6),
    'marble':        dict(col='marble_col.jpg', nrm='marble_nrm.png', rgh='marble_rgh.jpg', tile=1.6),
    'limestone':     dict(col='limestone_col.jpg', nrm='limestone_nrm.png', rgh='limestone_rgh.jpg', tile=2.4),
    'persian':       dict(col='persian_col.jpg', nrm='persian_nrm.png', rgh='persian_rgh.jpg', tile=(4.4, 5.0), clamp=True),
    'wool_charcoal': dict(col='wool_charcoal_col.jpg', nrm='wool_charcoal_nrm.png', rgh='wool_charcoal_rgh.jpg', tile=0.4),
    'boucle':        dict(col='boucle_col.jpg', nrm='boucle_nrm.png', rgh='boucle_rgh.jpg', tile=0.25, nstr=1.2),
    'linen':         dict(col='linen_col.jpg', nrm='linen_nrm.png', rgh='linen_rgh.jpg', tile=0.12),
    'velvet_green':  dict(col='velvet_green_col.jpg', nrm='velvet_nrm.png', rgh='velvet_rgh.jpg', tile=0.5, sheen=1.0),
    'velvet_wine':   dict(col='velvet_wine_col.jpg', nrm='velvet_nrm.png', rgh='velvet_rgh.jpg', tile=0.5, sheen=1.0),
    'knit_cream':    dict(col='knit_cream_col.jpg', nrm='knit_nrm.png', rgh='knit_rgh.jpg', tile=0.16, nstr=1.2),
    'knit_wine':     dict(col='knit_wine_col.jpg', nrm='knit_nrm.png', rgh='knit_rgh.jpg', tile=0.16, nstr=1.2),
    'knit_green':    dict(col='knit_green_col.jpg', nrm='knit_nrm.png', rgh='knit_rgh.jpg', tile=0.16, nstr=1.2),
    'cashmere_rust': dict(col='cashmere_rust_col.jpg', nrm='knit_nrm.png', rgh='knit_rgh.jpg', tile=0.07, sheen=0.4),
    'leather':       dict(col='leather_col.jpg', nrm='leather_nrm.png', rgh='leather_rgh.jpg', tile=0.4),
    'brass':         dict(col='brass_col.jpg', nrm='brass_nrm.png', rgh='brass_rgh.jpg', tile=0.3, metal=1.0),
    'black_steel':   dict(col='black_steel_col.jpg', nrm='black_steel_nrm.png', rgh='black_steel_rgh.jpg', tile=0.3),
    'lacquer':       dict(color=(0.006, 0.006, 0.007), rgh='lacquer_rgh.jpg', tile=0.5, coat=1.0),
    'kraft':         dict(col='kraft_col.jpg', nrm='kraft_nrm.png', rgh='kraft_rgh.jpg', tile=0.5),
    'fir':           dict(col='fir_col.png', nrm='fir_nrm.png', tile=1.0, alpha=True, clamp=True, sss=0.15),
}


def _img(path, non_color):
    name = os.path.basename(path)
    im = bpy.data.images.get(name) or bpy.data.images.load(path, check_existing=True)
    if non_color: im.colorspace_settings.name = 'Non-Color'
    return im


def material(name, **override):
    if name in bpy.data.materials and not override: return bpy.data.materials[name]
    sp = dict(STYLED[name]) if (os.environ.get('STYLE') and name in STYLED) else dict(SPEC[name]); sp.update(override)
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; N, Lk = nt.nodes, nt.links
    bsdf = N['Principled BSDF']
    uv = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping')
    t = sp.get('tile', 1.0); tx, ty = (t, t) if not isinstance(t, tuple) else t
    mp.inputs['Scale'].default_value = (1 / tx, 1 / ty, 1)
    if 'offset' in sp: mp.inputs['Location'].default_value = (*sp['offset'], 0)
    Lk.new(uv.outputs['UV'], mp.inputs['Vector'])
    def tex(fn, non_color):
        n = N.new('ShaderNodeTexImage'); n.image = _img(os.path.join(TEX, fn), non_color)
        n.extension = 'EXTEND' if sp.get('clamp') else 'REPEAT'; n.interpolation = 'Linear'
        Lk.new(mp.outputs['Vector'], n.inputs['Vector']); return n
    if 'col' in sp:
        c = tex(sp['col'], False); Lk.new(c.outputs['Color'], bsdf.inputs['Base Color'])
        if sp.get('alpha'): Lk.new(c.outputs['Alpha'], bsdf.inputs['Alpha'])
    if 'color' in sp: bsdf.inputs['Base Color'].default_value = (*sp['color'], 1)
    if 'rgh' in sp:
        r = tex(sp['rgh'], True); Lk.new(r.outputs['Color'], bsdf.inputs['Roughness'])
    else: bsdf.inputs['Roughness'].default_value = sp.get('roughness', 0.6)
    if 'nrm' in sp:
        n = tex(sp['nrm'], True); nm = N.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = sp.get('nstr', 1.0)
        Lk.new(n.outputs['Color'], nm.inputs['Color']); Lk.new(nm.outputs['Normal'], bsdf.inputs['Normal'])
    bsdf.inputs['Metallic'].default_value = sp.get('metal', 0.0)
    if 'rgh' not in sp: bsdf.inputs['Roughness'].default_value = sp.get('roughness', 0.6)
    if sp.get('sheen'):
        bsdf.inputs['Sheen Weight'].default_value = sp['sheen']; bsdf.inputs['Sheen Roughness'].default_value = 0.35
        bc = sp.get('color'); bsdf.inputs['Sheen Tint'].default_value = (1, 1, 1, 1) if not bc else (*[min(1.0, c * 2.2 + 0.08) for c in bc], 1)
    if sp.get('coat'):
        bsdf.inputs['Coat Weight'].default_value = sp['coat']; bsdf.inputs['Coat Roughness'].default_value = 0.03
    if sp.get('sss'):
        bsdf.inputs['Subsurface Weight'].default_value = sp['sss']
    if sp.get('alpha'):
        try: m.surface_render_method = 'DITHERED'
        except Exception: pass
    return m


def plain(name, rgb, roughness=0.6, metal=0.0, emit=None, strength=1.0, transmission=0.0, alpha=1.0):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Roughness'].default_value = roughness; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = strength
    if transmission: b.inputs['Transmission Weight'].default_value = transmission
    if alpha < 1: b.inputs['Alpha'].default_value = alpha
    return m


def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


# the stylized set: designed colour and soft sheen instead of photographic texture
_s = srgb
STYLED = {
    'walnut':        dict(col='walnut_fine_col.jpg', nrm='walnut_fine_nrm.png', tile=1.2, roughness=0.42, nstr=0.4),
    'walnut_fluted': dict(col='walnut_fine_col.jpg', nrm='flute_nrm.png', tile=1.2, roughness=0.45, nstr=1.0),
    'oak_floor':     dict(col='oak_chevron_col.jpg', nrm='oak_chevron_nrm.png', tile=2.7, roughness=0.38),
    'oak':           dict(col='oak_soft_col.jpg', tile=2.4, roughness=0.45, offset=(0.13, 0.04)),
    'limewash':      dict(col='limewash_mottle_col.jpg', tile=3.0, roughness=0.93),
    'marble':        dict(col='marble_cal_col.jpg', tile=1.8, roughness=0.16),
    'marble_viola':  dict(col='marble_viola_col.jpg', tile=1.5, roughness=0.14),
    'velvet_champagne': dict(color=_s('#b08f5f'), roughness=0.75, sheen=0.7),
    'velvet_rose':   dict(color=_s('#a8676a'), roughness=0.8, sheen=0.6),
    'leather_cognac': dict(color=_s('#8a4b26'), roughness=0.42),
    'limestone':     dict(color=_s('#e3dccf'), roughness=0.55),
    'persian':       dict(col='oushak_col.jpg', tile=(4.4, 5.0), clamp=True, roughness=0.95),
    'wool_charcoal': dict(color=_s('#3e3f44'), roughness=0.95),
    'boucle':        dict(color=_s('#e6dccb'), roughness=0.9, sheen=0.25),
    'linen':         dict(color=_s('#e2d8c6'), roughness=0.9, sheen=0.2),
    'velvet_green':  dict(color=_s('#2c4d3e'), roughness=0.8, sheen=0.5),
    'velvet_wine':   dict(color=_s('#6a2331'), roughness=0.8, sheen=0.5),
    'knit_cream':    dict(color=_s('#efe7d8'), nrm='knit_nrm.png', tile=0.16, nstr=0.6, roughness=0.95),
    'knit_wine':     dict(color=_s('#6c2432'), nrm='knit_nrm.png', tile=0.16, nstr=0.6, roughness=0.95),
    'knit_green':    dict(color=_s('#2f5242'), nrm='knit_nrm.png', tile=0.16, nstr=0.6, roughness=0.95),
    'cashmere_rust': dict(color=_s('#93513a'), roughness=0.95, sheen=0.3),
    'leather':       dict(color=_s('#6e5646'), roughness=0.5),
    'brass':         dict(color=_s('#cba66c'), metal=1.0, roughness=0.3),
    'black_steel':   dict(color=_s('#242426'), roughness=0.45),
    'lacquer':       dict(color=(0.006, 0.006, 0.007), roughness=0.08, coat=1.0),
    'kraft':         dict(color=_s('#c8a57b'), roughness=0.85),
}
