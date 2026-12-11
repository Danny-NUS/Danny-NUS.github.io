"""Non-photoreal looks applied over the built scene: 'clay' (matte, no reflections), 'cel' (toon bands),
'flat' (flat colour with three-tone shading). Plus outline passes (normal, depth) for ink lines in post."""
import bpy, math

SKIP = {'skyline', 'snow', 'window_glass'}
KEEP_GLOSS = {'marble', 'marble_viola', 'gold_leaf', 'mirror', 'crystal', 'whisky', 'enamel_wine', 'velvet_green', 'velvet_wine', 'velvet_champagne', 'velvet_rose', 'leather_cognac', 'black_glass', 'bottle_glass', 'chrome', 'lacquer', 'brass', 'star_brass', 'star_glow', 'bauble_cream', 'bauble_champ', 'bauble_wine', 'nose', 'eye_dog', 'eye_cat', 'pupil', 'piano_plate', 'piano_string', 'key_white', 'key_black'}

def _base(nt, b):
    s = b.inputs['Base Color']
    return (s.links[0].from_socket if s.is_linked else None), tuple(s.default_value)

def _emit(b):
    try: return b.inputs['Emission Strength'].default_value > 0, b.inputs['Emission Color']
    except Exception: return False, None

def apply(look):
    for m in bpy.data.materials:
        if m.name in SKIP or not m.use_nodes: continue
        nt = m.node_tree; N, L = nt.nodes, nt.links
        b = next((n for n in N if n.type == 'BSDF_PRINCIPLED'), None)
        out = next((n for n in N if n.type == 'OUTPUT_MATERIAL'), None)
        if b is None or out is None: continue
        src, val = _base(nt, b)
        glow, ecol = _emit(b)
        if look in ('clay', 'sky') and m.name in KEEP_GLOSS: continue
        if look in ('clay', 'sky'):
            for k, v in (('Metallic', 0.0), ('Coat Weight', 0.0), ('Sheen Weight', 0.0), ('Specular IOR Level', 0.12)):
                if k in b.inputs:
                    for l in list(b.inputs[k].links): L.remove(l)
                    b.inputs[k].default_value = v
            for l in list(b.inputs['Roughness'].links): L.remove(l)
            b.inputs['Roughness'].default_value = 1.0
            if 'Transmission Weight' in b.inputs and b.inputs['Transmission Weight'].default_value > 0 and m.name not in ('opal', 'shade'): b.inputs['Transmission Weight'].default_value = 0
            continue
        if look == 'cel':
            sh = N.new('ShaderNodeBsdfToon'); sh.component = 'DIFFUSE'; sh.inputs['Size'].default_value = 0.55; sh.inputs['Smooth'].default_value = 0.04
            col_in = sh.inputs['Color']
        else:  # flat: emission = base colour x three-tone shading x a little ambient occlusion
            geo = N.new('ShaderNodeNewGeometry'); dot = N.new('ShaderNodeVectorMath'); dot.operation = 'DOT_PRODUCT'
            dot.inputs[1].default_value = (-0.45, -0.55, 0.7)
            L.new(geo.outputs['Normal'], dot.inputs[0])
            ramp = N.new('ShaderNodeValToRGB'); cr = ramp.color_ramp; cr.interpolation = 'CONSTANT'
            cr.elements[0].position = 0.0; cr.elements[0].color = (0.6, 0.6, 0.66, 1)
            e = cr.elements.new(0.35); e.color = (0.8, 0.79, 0.8, 1); cr.elements[1].position = 0.7; cr.elements[1].color = (1, 0.97, 0.92, 1)
            rm = N.new('ShaderNodeMapRange'); rm.inputs['From Min'].default_value = -1; L.new(dot.outputs['Value'], rm.inputs['Value']); L.new(rm.outputs['Result'], ramp.inputs['Fac'])
            ao = N.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = 0.6; ao.samples = 8
            aom = N.new('ShaderNodeMapRange'); aom.inputs['To Min'].default_value = 0.55; L.new(ao.outputs['AO'], aom.inputs['Value'])
            mul = N.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs['Factor'].default_value = 1.0
            L.new(ramp.outputs['Color'], mul.inputs['B'])
            mul2 = N.new('ShaderNodeVectorMath'); mul2.operation = 'SCALE'; L.new(mul.outputs['Result'], mul2.inputs[0]); L.new(aom.outputs['Result'], mul2.inputs['Scale'])
            tint = N.new('ShaderNodeVectorMath'); tint.operation = 'MULTIPLY'; tint.inputs[1].default_value = (0.78, 0.68, 0.6)
            L.new(mul2.outputs['Vector'], tint.inputs[0])
            em0 = N.new('ShaderNodeEmission'); em0.inputs['Strength'].default_value = 1.0; L.new(tint.outputs['Vector'], em0.inputs['Color'])
            toon = N.new('ShaderNodeBsdfToon'); toon.component = 'DIFFUSE'; toon.inputs['Size'].default_value = 0.6; toon.inputs['Smooth'].default_value = 0.05
            sh = N.new('ShaderNodeMixShader'); sh.inputs[0].default_value = 0.5
            L.new(em0.outputs[0], sh.inputs[1]); L.new(toon.outputs[0], sh.inputs[2])
            col_in = mul.inputs['A']
            if src is not None: L.new(src, toon.inputs['Color'])
            else: toon.inputs['Color'].default_value = val
        if src is not None: L.new(src, col_in)
        else: col_in.default_value = val
        final = sh
        if glow and ecol is not None:
            em = N.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = b.inputs['Emission Strength'].default_value
            if ecol.is_linked: L.new(ecol.links[0].from_socket, em.inputs['Color'])
            else: em.inputs['Color'].default_value = tuple(ecol.default_value)
            add = N.new('ShaderNodeAddShader'); L.new(sh.outputs[0], add.inputs[0]); L.new(em.outputs[0], add.inputs[1]); final = add
        if look == 'cel' and b.inputs['Alpha'].is_linked:
            pass
        for l in list(out.inputs['Surface'].links): L.remove(l)
        L.new(final.outputs[0], out.inputs['Surface'])

def pass_material(kind):
    m = bpy.data.materials.new('pass_' + kind); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission')
    if kind == 'normal':
        g = nt.nodes.new('ShaderNodeNewGeometry'); vm = nt.nodes.new('ShaderNodeVectorMath'); vm.operation = 'MULTIPLY_ADD'
        vm.inputs[1].default_value = (0.5, 0.5, 0.5); vm.inputs[2].default_value = (0.5, 0.5, 0.5)
        nt.links.new(g.outputs['Normal'], vm.inputs[0]); nt.links.new(vm.outputs[0], e.inputs['Color'])
    else:
        cd = nt.nodes.new('ShaderNodeCameraData'); mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Max'].default_value = 40
        nt.links.new(cd.outputs['View Distance'], mr.inputs['Value']); nt.links.new(mr.outputs['Result'], e.inputs['Strength'])
        e.inputs['Color'].default_value = (1, 1, 1, 1)
    nt.links.new(e.outputs[0], o.inputs[0]); return m

def render_passes(sc, base):
    """Render normal and depth as plain images (one sample each) for edge detection."""
    saved = (sc.cycles.samples, sc.cycles.use_denoising, sc.view_settings.view_transform, sc.view_settings.look, sc.render.filter_size, sc.view_settings.exposure)
    sc.cycles.samples = 1; sc.cycles.use_denoising = False; sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.render.filter_size = 0.01; sc.view_settings.exposure = 0
    sc.render.image_settings.color_depth = '16'
    for kind in ('normal', 'depth'):
        pm = pass_material(kind)
        for o in sc.objects:
            if o.type in ('MESH', 'CURVE') and o.name != 'backdrop':
                o.material_slots.foreach_get if False else None
                for s in o.material_slots: s.link = 'OBJECT'; s.material = pm
                if not o.material_slots: o.data.materials.append(pm) if o.type == 'MESH' else None
            for ps in getattr(o, 'particle_systems', []): pass
        sc.render.filepath = base.replace('.png', f'_{kind}.png'); bpy.ops.render.render(write_still=True)
    sc.render.image_settings.color_depth = '8'


def render_passes_multi(sc, items):
    """Normal and depth for several cameras: items are (set_view, colour_path)."""
    sc.cycles.samples = 1; sc.cycles.use_denoising = False; sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
    sc.render.filter_size = 0.01; sc.view_settings.exposure = 0; sc.render.image_settings.color_depth = '16'
    for kind in ('normal', 'depth'):
        pm = pass_material(kind)
        for o in sc.objects:
            if o.type in ('MESH', 'CURVE', 'FONT') and o.name != 'backdrop':
                for s in o.material_slots: s.link = 'OBJECT'; s.material = pm
                if not o.material_slots and o.type == 'MESH': o.data.materials.append(pm)
        for setv, base in items:
            setv(); sc.render.filepath = base.replace('.png', f'_{kind}.png'); bpy.ops.render.render(write_still=True)
    sc.render.image_settings.color_depth = '8'
