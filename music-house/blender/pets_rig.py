"""Standing, rigged pets that can walk. Bodies are built in a neutral standing pose, a quadruped skeleton is fitted
to the same joint positions, the shell coat is skinned with the body's weights, and the walk is procedural
(lateral-sequence gait, IK feet planted on the floor, spine roll, head nod, tail wag), so it loops cleanly and
exports to glTF for the web."""
import math, bpy, bmesh
from mathutils import Vector, Matrix, Quaternion
import matlib_bpy as ML
from common import *
from pets_toy import body, surface, E_, C_, K_, tail
from pets_semi import relink
import pets_shell as PS
import eyes as EY

V = Vector

# ------------------------------------------------------------------ skeleton
def golden_joints():
    J = {}
    J['torso'] = (V((-0.02, 0, 0.47)), V((0.08, 0, 0.47)), None)
    J['hips'] = (V((-0.02, 0, 0.48)), V((-0.34, 0, 0.5)), 'torso')
    J['chest'] = (V((-0.02, 0, 0.48)), V((0.2, 0, 0.52)), 'torso')
    J['neck'] = (V((0.2, 0, 0.52)), V((0.36, 0, 0.68)), 'chest')
    J['head'] = (V((0.36, 0, 0.68)), V((0.6, 0, 0.69)), 'neck')
    tp = [V((-0.37, 0, 0.52)), V((-0.5, 0, 0.5)), V((-0.62, 0, 0.43)), V((-0.74, 0, 0.33))]
    for i in range(3): J[f'tail{i + 1}'] = (tp[i], tp[i + 1], 'hips' if i == 0 else f'tail{i}')
    for s, k in ((1, 'L'), (-1, 'R')):
        J[f'ear.{k}'] = (V((0.36, s * 0.1, 0.73)), V((0.37, s * 0.13, 0.6)), 'head')
        J[f'upper.F{k}'] = (V((0.2, s * 0.09, 0.44)), V((0.14, s * 0.088, 0.25)), 'chest')
        J[f'fore.F{k}'] = (V((0.14, s * 0.088, 0.25)), V((0.15, s * 0.085, 0.06)), f'upper.F{k}')
        J[f'paw.F{k}'] = (V((0.15, s * 0.085, 0.06)), V((0.23, s * 0.085, 0.02)), f'fore.F{k}')
        J[f'thigh.H{k}'] = (V((-0.27, s * 0.095, 0.45)), V((-0.19, s * 0.095, 0.25)), 'hips')
        J[f'shin.H{k}'] = (V((-0.19, s * 0.095, 0.25)), V((-0.3, s * 0.09, 0.12)), f'thigh.H{k}')
        J[f'meta.H{k}'] = (V((-0.3, s * 0.09, 0.12)), V((-0.28, s * 0.088, 0.05)), f'shin.H{k}')
        J[f'paw.H{k}'] = (V((-0.28, s * 0.088, 0.05)), V((-0.2, s * 0.088, 0.02)), f'meta.H{k}')
    return J

def golden_parts():
    P = [E_((0.02, 0, 0.47), (0.33, 0.145, 0.15)), E_((0.17, 0, 0.45), (0.17, 0.14, 0.17)), E_((-0.24, 0, 0.48), (0.15, 0.135, 0.13)),
         C_((0.2, 0, 0.52), (0.33, 0, 0.66), 0.085), E_((0.26, 0, 0.56), (0.11, 0.1, 0.12)),
         E_((0.39, 0, 0.71), (0.118, 0.105, 0.1)), E_((0.46, 0, 0.715), (0.05, 0.07, 0.055)),
         E_((0.53, 0, 0.68), (0.1, 0.058, 0.054)), E_((0.5, 0, 0.65), (0.085, 0.05, 0.032))]
    for s in (-1, 1):
        P += [E_((0.36, s * 0.112, 0.665), (0.055, 0.025, 0.09), (s * 0.25, 0, 0)),
              C_((0.2, s * 0.09, 0.42), (0.14, s * 0.088, 0.25), 0.056), C_((0.14, s * 0.088, 0.25), (0.15, s * 0.085, 0.06), 0.045),
              E_((0.185, s * 0.085, 0.03), (0.052, 0.038, 0.03)),
              E_((-0.25, s * 0.1, 0.38), (0.11, 0.065, 0.13)),
              C_((-0.27, s * 0.095, 0.42), (-0.19, s * 0.095, 0.25), 0.05), C_((-0.19, s * 0.095, 0.25), (-0.3, s * 0.09, 0.12), 0.042),
              C_((-0.3, s * 0.09, 0.12), (-0.28, s * 0.088, 0.05), 0.032), E_((-0.25, s * 0.088, 0.03), (0.052, 0.038, 0.03))]
    P += tail([(-0.37, 0, 0.52), (-0.5, 0, 0.5), (-0.62, 0, 0.43), (-0.72, 0, 0.35)], 0.042, 0.028)
    return P

def make_armature(name, J, feet_front=('FL', 'FR'), feet_hind=('HL', 'HR')):
    arm_d = bpy.data.armatures.new(name + '_rig'); arm = bpy.data.objects.new(name + '_rig', arm_d); coll('pets').objects.link(arm)
    vl = bpy.context.view_layer; vl.objects.active = arm; arm.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    eb = arm_d.edit_bones
    root = eb.new('root'); root.head = (0, 0, 0); root.tail = (0.15, 0, 0); root.use_deform = False
    for n, (h, t, p) in J.items():
        b = eb.new(n); b.head = h; b.tail = t; b.roll = 0
    for n, (h, t, p) in J.items():
        b = eb[n]; b.parent = eb[p] if p else root
        if p and (eb[p].tail - b.head).length < 1e-4: b.use_connect = True
    eb['torso'].use_deform = False
    for f in feet_front + feet_hind:
        paw = eb[f'paw.{f}']
        t = eb.new(f'foot.{f}'); t.head = paw.head.copy(); t.tail = paw.tail.copy(); t.roll = paw.roll; t.parent = root; t.use_deform = False
        if f in feet_hind:
            hock = eb[f'meta.{f}'].head.copy()
            k = eb.new(f'hock.{f}'); k.head = hock; k.tail = hock + V((0, 0, 0.04)); k.parent = t; k.use_deform = False
        knee = eb[f'upper.{f}'].tail if f in feet_front else eb[f'thigh.{f}'].tail
        pl = eb.new(f'pole.{f}'); off = V((-0.3, 0, 0)) if f in feet_front else V((0.3, 0, 0))
        pl.head = knee + off; pl.tail = knee + off + V((0, 0, 0.04)); pl.parent = root; pl.use_deform = False
    bpy.ops.object.mode_set(mode='OBJECT')
    pb = arm.pose.bones
    for f in feet_front + feet_hind:
        front = f in feet_front
        ik = pb[f'fore.{f}' if front else f'shin.{f}'].constraints.new('IK')
        ik.target = arm; ik.subtarget = f'foot.{f}' if front else f'hock.{f}'; ik.chain_count = 2
        ik.pole_target = arm; ik.pole_subtarget = f'pole.{f}'; ik.use_stretch = False
        if not front:
            dt = pb[f'meta.{f}'].constraints.new('DAMPED_TRACK'); dt.target = arm; dt.subtarget = f'foot.{f}'
        cr = pb[f'paw.{f}'].constraints.new('COPY_ROTATION'); cr.target = arm; cr.subtarget = f'foot.{f}'
    for b in pb: b.rotation_mode = 'QUATERNION'
    fit_poles(arm, feet_front + feet_hind, feet_front)
    return arm

def fit_poles(arm, feet, front):
    """Pick the pole angle per leg that leaves the rest pose untouched."""
    vl = bpy.context.view_layer
    for f in feet:
        b = f'fore.{f}' if f in front else f'shin.{f}'
        ik = arm.pose.bones[b].constraints['IK']; up = f'upper.{f}' if f in front else f'thigh.{f}'
        best = None
        for a in range(-180, 180, 15):
            ik.pole_angle = math.radians(a); vl.update()
            err = sum(abs(x) for n in (b, up) for r_ in (arm.pose.bones[n].matrix - arm.data.bones[n].matrix_local) for x in r_)
            if best is None or err < best[0]: best = (err, a)
        ik.pole_angle = math.radians(best[1])

def skin(arm, ob, coat=None, attach=()):
    """Bone-heat weights on the body; the coat copies them layer by layer; eyes and nose ride on the head bone."""
    vl = bpy.context.view_layer
    for o in vl.objects: o.select_set(False)
    ob.hide_render = False
    ob.select_set(True); arm.select_set(True); vl.objects.active = arm
    bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    if coat is not None:
        nv = len(ob.data.vertices); layers = len(coat.data.vertices) // nv
        names = [g.name for g in ob.vertex_groups]
        per = {}
        for v in ob.data.vertices:
            for g in v.groups:
                if g.weight > 0.002: per.setdefault(g.group, []).append((v.index, g.weight))
        for gi, lst in per.items():
            vg = coat.vertex_groups.new(name=names[gi])
            buckets = {}
            for k, w in lst: buckets.setdefault(round(w, 3), []).append(k)
            for w, ks in buckets.items():
                vg.add([i * nv + k for i in range(layers) for k in ks], w, 'REPLACE')
        coat.parent = arm; coat.matrix_parent_inverse = arm.matrix_world.inverted()
        coat.modifiers.new('rig', 'ARMATURE').object = arm
        ob.hide_render = True
    for o, bone in attach:
        bm_ = arm.data.bones[bone]
        mw = o.matrix_world.copy()
        o.parent = arm; o.parent_type = 'BONE'; o.parent_bone = bone
        o.matrix_parent_inverse = (arm.matrix_world @ bm_.matrix_local @ Matrix.Translation((0, bm_.length, 0))).inverted()
        o.matrix_world = mw

# ------------------------------------------------------------------ golden retriever, standing
def golden_standing():
    ob = body('golden_std', golden_parts(), voxel=0.0075, smooth=22)
    def colour(c, n):
        if c.x > 0.5 and c.z < 0.72: return '#e4b571'                               # muzzle
        if abs(c.y) > 0.085 and 0.3 < c.x < 0.42 and c.z > 0.56: return '#c4843a'   # ears
        under = n.z < -0.35 and c.z > 0.2 and c.x < 0.3
        feather = (n.x < -0.4 and c.z < 0.42 and (c.x < -0.12 or 0.08 < c.x < 0.2)) or (c.x < -0.36 and n.z < 0.1)
        if under or feather: return '#efcd90'
        if c.z > 0.58 and c.x < 0.3: return '#d39443'                                 # saddle
        return '#dea550'
    def ln(c, n):
        f = 0.68
        if c.x < -0.36: f = 1.0 if n.z < 0.3 else 0.75                                  # plumed tail
        if n.z < -0.35 and c.z > 0.2 and c.x < 0.3: f = 0.95                            # belly feathering
        if 0.1 < c.x < 0.32 and n.x > 0.3 and 0.3 < c.z < 0.6: f = 1.0                  # chest ruff
        if c.z < 0.42 and n.x < -0.4 and (c.x < -0.12 or 0.08 < c.x < 0.2): f = 0.9     # leg feathers and trousers
        if c.z < 0.4 and n.x > 0.2 and -0.35 < c.x < 0.25: f = 0.4                      # fronts of the legs
        if abs(c.y) > 0.085 and 0.3 < c.x < 0.42 and c.z > 0.56: f = 0.85              # ears
        if c.x > 0.42 and c.z > 0.62: f = 0.25                                         # face
        if c.x > 0.5: f = 0.12
        if c.z < 0.06: f = 0.12                                                          # paws
        return f
    parts, centres = [], []
    for s in (-1, 1):
        p, c = EY.eye(f'gstd_eye{s}', ob, (0.95, s * 0.26, 0.775), (0.42, s * 0.045, 0.735), 0.0165, s, toward=V((1, s * 0.3, 0)),
                      iris=('#55331a', '#36200e', '#0f0804', '#1a120c'), coat=lambda p: '#dea550')
        parts += p; centres.append(c)
    fo = PS.falloff(centres, 0.014, 0.05)
    co = PS.coat(ob, colour, lambda c, n: ln(c, n) * (0.12 + 0.88 * fo(c)), 0.07, comb=(-0.55, 0, -0.45), droop=0.35, tag='_gstd')
    loc, n = surface(ob, (0.9, 0, 0.69), (0.55, 0, 0.69))
    nose = PS.dog_nose('gstd_nose', loc, n, 0.02, 0.85, 1.3, 0.8)
    arm = make_armature('golden', golden_joints())
    skin(arm, ob, co, [(o, 'head') for o in parts + nose])
    relink([ob, co] + parts + nose)
    return arm, ob, co

# ------------------------------------------------------------------ the walk
def qaxis(arm, bone, axis, ang):
    """A pose rotation of `ang` about a world-space axis, expressed in the bone's rest frame."""
    R = arm.data.bones[bone].matrix_local.to_3x3()
    return Quaternion(R.inverted() @ V(axis), ang)

STYLE = {
    'golden': dict(tail=((16, 0.0), (20, 0.7), (26, 1.4)), wag=2, raise_=14, ear=7, nod=2.5, bob=0.007, roll=(3.5, 2.5), peel=(28, 70, 22, 38)),
    'collie': dict(tail=((5, 0.0), (7, 0.6), (10, 1.2)), wag=1, raise_=-6, ear=3, nod=2.0, bob=0.006, roll=(3.0, 2.2), peel=(28, 70, 22, 38)),
    'cat':    dict(tail=((4, 0.0), (6, 0.8), (9, 1.6)), wag=1, raise_=0, ear=0.6, nod=1.0, bob=0.004, roll=(2.5, 2.0), peel=(30, 65, 25, 45)),
}

def walk(arm, T=20, stride=0.4, duty=0.62, lift=(0.075, 0.06), happy=1.0, style='golden', hind_back=0.02):
    """Lateral-sequence walk on a treadmill: the feet slide back at stride/(duty*T) per frame during stance, so moving the
    world (or the rig) forward at that speed plants them. Keys frames 0..T; frame T equals frame 0."""
    S = STYLE[style]
    pb = arm.pose.bones; B = arm.data.bones
    phase = {'HL': 0.0, 'FL': 0.25, 'HR': 0.5, 'FR': 0.75}
    rad = math.radians
    for f in range(T + 1):
        t = f / T; w = 2 * math.pi * t
        for leg, p in phase.items():
            front = leg[0] == 'F'
            ph = (t + p) % 1.0
            rest = B[f'foot.{leg}'].matrix_local
            head = rest.to_translation(); d = rest.to_3x3() @ V((0, B[f'foot.{leg}'].length, 0))
            Ap, As = (rad(S['peel'][0]), rad(S['peel'][1])) if front else (rad(S['peel'][2]), rad(S['peel'][3]))
            if ph < duty:
                dx = stride / 2 - stride * ph / duty; dz = 0.0
                late = max(0.0, (ph - (duty - 0.14)) / 0.14); angp = Ap * late * late; pitch = angp
            else:
                u = (ph - duty) / (1 - duty); s3 = u * u * (3 - 2 * u)
                dx = -stride / 2 + stride * s3
                dz = (lift[0] if front else lift[1]) * math.sin(math.pi * u) ** 0.8
                angp = Ap * (1 - u) ** 2; pitch = angp + As * math.sin(math.pi * u) ** 1.2
            off = d - Matrix.Rotation(angp, 3, 'Y') @ d
            if not front: dx -= hind_back
            rot = Matrix.Rotation(pitch, 3, 'Y') @ rest.to_3x3()
            pb[f'foot.{leg}'].matrix = Matrix.Translation(head + V((dx, 0, dz)) + off) @ rot.to_4x4()
            pb[f'foot.{leg}'].keyframe_insert('location', frame=f); pb[f'foot.{leg}'].keyframe_insert('rotation_quaternion', frame=f)
        pb['torso'].location = B['torso'].matrix_local.to_3x3().inverted() @ V((0, 0, S['bob'] * math.cos(2 * w) - S['bob'] * 0.6))
        pb['torso'].keyframe_insert('location', frame=f)
        r1, r2 = S['roll']
        pb['hips'].rotation_quaternion = qaxis(arm, 'hips', (1, 0, 0), rad(r1) * math.sin(w)) @ qaxis(arm, 'hips', (0, 0, 1), rad(r1 + 0.5) * math.sin(w + 0.6))
        pb['chest'].rotation_quaternion = qaxis(arm, 'chest', (1, 0, 0), -rad(r2) * math.sin(w - math.pi / 2)) @ qaxis(arm, 'chest', (0, 0, 1), rad(r2 + 0.5) * math.sin(w - math.pi / 2 + 0.6))
        pb['neck'].rotation_quaternion = qaxis(arm, 'neck', (0, 1, 0), rad(S['nod']) * math.cos(2 * w + 0.5))
        pb['head'].rotation_quaternion = qaxis(arm, 'head', (0, 1, 0), rad(S['nod']) * math.cos(2 * w + 1.0)) @ qaxis(arm, 'head', (0, 0, 1), rad(S['nod']) * math.sin(w))
        for k, s in (('L', 1), ('R', -1)):
            pb[f'ear.{k}'].rotation_quaternion = qaxis(arm, f'ear.{k}', (0, 1, 0), rad(S['ear']) * math.cos(2 * w + 2.0)) @ qaxis(arm, f'ear.{k}', (1, 0, 0), s * rad(S['ear'] * 0.6) * math.cos(2 * w + 2.0))
        for i, (amp, lag) in enumerate(S['tail']):
            q = qaxis(arm, f'tail{i + 1}', (0, 0, 1), happy * rad(amp) * math.sin(S['wag'] * w - lag))
            if i == 0 and S['raise_']: q = q @ qaxis(arm, 'tail1', (0, 1, 0), rad(S['raise_']) * happy)
            pb[f'tail{i + 1}'].rotation_quaternion = q
        for n in ['hips', 'chest', 'neck', 'head', 'ear.L', 'ear.R', 'tail1', 'tail2', 'tail3']:
            pb[n].keyframe_insert('rotation_quaternion', frame=f)
    act = arm.animation_data.action; act.name = 'walk'
    return act

# ------------------------------------------------------------------ border collie, standing
def scaled(P, sx, sy, sz):
    out = []
    for p in P:
        if p[0] == 'E': out.append(('E', V((p[1].x * sx, p[1].y * sy, p[1].z * sz)), V((p[2].x * sx, p[2].y * sy, p[2].z * sz)), p[3]))
        elif p[0] == 'C': out.append(('C', V((p[1].x * sx, p[1].y * sy, p[1].z * sz)), V((p[2].x * sx, p[2].y * sy, p[2].z * sz)), p[3] * (sy + sz) / 2))
        else: out.append(p)
    return out

def collie_joints():
    J = {}
    for n, (h, t, p) in golden_joints().items():
        J[n] = (V((h.x * 0.9, h.y * 0.85, h.z * 0.9)), V((t.x * 0.9, t.y * 0.85, t.z * 0.9)), p)
    J['neck'] = (V((0.18, 0, 0.47)), V((0.32, 0, 0.615)), 'chest')
    J['head'] = (V((0.32, 0, 0.615)), V((0.55, 0, 0.605)), 'neck')
    tp = [V((-0.32, 0, 0.46)), V((-0.41, 0, 0.37)), V((-0.45, 0, 0.25)), V((-0.44, 0, 0.14))]
    for i in range(3): J[f'tail{i + 1}'] = (tp[i], tp[i + 1], 'hips' if i == 0 else f'tail{i}')
    for s, k in ((1, 'L'), (-1, 'R')): J[f'ear.{k}'] = (V((0.32, s * 0.068, 0.71)), V((0.33, s * 0.1, 0.8)), 'head')
    return J

def collie_parts():
    g = golden_parts()
    P = scaled(g[0:3], 0.9, 0.82, 0.9)
    P += [C_((0.18, 0, 0.47), (0.31, 0, 0.6), 0.072), E_((0.22, 0, 0.5), (0.1, 0.09, 0.11))]
    P += [E_((0.36, 0, 0.64), (0.108, 0.095, 0.092)), E_((0.47, 0, 0.61), (0.088, 0.043, 0.04)),
          E_((0.54, 0, 0.604), (0.032, 0.028, 0.026)), E_((0.45, 0, 0.582), (0.07, 0.034, 0.024))]
    legs = [p for p in g[9:9 + 18]]
    for k, p in enumerate(legs):
        if k % 9 == 0: continue                                  # the golden's hanging ears
        P += scaled([p], 0.9, 0.85, 0.9)
    for s in (-1, 1): P.append(K_((0.32, s * 0.068, 0.71), (0.0, s * 0.5, 1.0), 0.045, 0.095, 0.05, (1, s * 0.1, -0.55)))
    P += tail([(-0.32, 0, 0.46), (-0.41, 0, 0.37), (-0.45, 0, 0.25), (-0.44, 0, 0.14), (-0.47, 0, 0.1)], 0.04, 0.026)
    return P

def collie_standing():
    ob = body('collie_std', collie_parts(), voxel=0.0065, smooth=20)
    def white(c, n):
        collar = 0.17 < c.x < 0.31 and c.z > 0.4
        chest = c.x > 0.1 and c.z < 0.52 and n.x > 0.2 and abs(c.y) < 0.09
        muzzle = c.x > 0.44 and c.z < 0.625
        blaze = abs(c.y) < 0.013 and c.x > 0.36 and 0.62 < c.z < 0.73
        legs = (c.x > 0.05 and c.z < 0.24) or c.z < 0.11
        tip = c.x < -0.42 and c.z < 0.2
        return collar or chest or muzzle or blaze or legs or tip
    colour = lambda c, n: '#f2ede4' if white(c, n) else ('#2b2a2f' if n.z < 0.6 else '#232226')
    eye_parts, centres = [], []
    for s in (-1, 1):
        p, c = EY.eye(f'cstd_eye{s}', ob, (0.86, s * 0.18, 0.67), (0.36, s * 0.04, 0.645), 0.017, s, toward=V((1, s * 0.28, 0)),
                      iris=('#5e3c1e', '#3d220d', '#120802', '#1a110a'), coat=lambda p: '#f2ede4' if (abs(p.y) < 0.018 and p.x > 0.36 and 0.62 < p.z < 0.74) else '#29282d')
        eye_parts += p; centres.append(c)
    fo = PS.falloff(centres, 0.016, 0.055)
    def ln(c, n):
        f = 0.55
        if 0.12 < c.x < 0.34 and c.z > 0.38: f = 1.0                                   # ruff
        if c.x > 0.1 and c.z < 0.52 and n.x > 0.2 and abs(c.y) < 0.1: f = 1.0          # chest
        if n.z < -0.4 and c.z > 0.2 and c.x < 0.25: f = 0.9                             # belly
        if c.x < -0.33: f = 1.0                                                          # tail
        if c.z < 0.4 and n.x < -0.3: f = 0.85                                            # leg feathers
        if c.z < 0.38 and n.x > 0.2 and c.x < 0.18: f = 0.22
        if c.x > 0.3 and c.z > 0.57: f = 0.2                                             # head
        if c.z > 0.69 and c.x > 0.26: f = 0.3                                            # ears
        if c.x > 0.44: f = 0.1
        if c.z < 0.05: f = 0.12
        return f * (0.1 + 0.9 * fo(c))
    co = PS.coat(ob, colour, ln, 0.065, comb=(-0.5, 0, -0.5), droop=0.3, tag='_cstd', scale=620)
    loc, n = surface(ob, (1.06, 0, 0.606), (0.53, 0, 0.606))
    nose = PS.dog_nose('cstd_nose', loc, n, 0.0155, 0.8, 1.3, 0.78)
    arm = make_armature('collie', collie_joints())
    skin(arm, ob, co, [(o, 'head') for o in eye_parts + nose])
    relink([ob, co] + eye_parts + nose)
    return arm, ob, co

# ------------------------------------------------------------------ white ragdoll, standing
def cat_joints():
    J = {}
    J['torso'] = (V((-0.01, 0, 0.21)), V((0.04, 0, 0.21)), None)
    J['hips'] = (V((-0.01, 0, 0.215)), V((-0.2, 0, 0.23)), 'torso')
    J['chest'] = (V((-0.01, 0, 0.215)), V((0.13, 0, 0.24)), 'torso')
    J['neck'] = (V((0.13, 0, 0.24)), V((0.21, 0, 0.31)), 'chest')
    J['head'] = (V((0.21, 0, 0.31)), V((0.35, 0, 0.3)), 'neck')
    tp = [V((-0.24, 0, 0.25)), V((-0.29, 0, 0.35)), V((-0.3, 0, 0.46)), V((-0.26, 0, 0.55))]
    for i in range(3): J[f'tail{i + 1}'] = (tp[i], tp[i + 1], 'hips' if i == 0 else f'tail{i}')
    for s, k in ((1, 'L'), (-1, 'R')):
        J[f'ear.{k}'] = (V((0.23, s * 0.055, 0.39)), V((0.245, s * 0.08, 0.45)), 'head')
        J[f'upper.F{k}'] = (V((0.1, s * 0.055, 0.19)), V((0.075, s * 0.055, 0.11)), 'chest')
        J[f'fore.F{k}'] = (V((0.075, s * 0.055, 0.11)), V((0.085, s * 0.052, 0.03)), f'upper.F{k}')
        J[f'paw.F{k}'] = (V((0.085, s * 0.052, 0.03)), V((0.125, s * 0.052, 0.01)), f'fore.F{k}')
        J[f'thigh.H{k}'] = (V((-0.15, s * 0.06, 0.21)), V((-0.1, s * 0.06, 0.12)), 'hips')
        J[f'shin.H{k}'] = (V((-0.1, s * 0.06, 0.12)), V((-0.18, s * 0.055, 0.06)), f'thigh.H{k}')
        J[f'meta.H{k}'] = (V((-0.18, s * 0.055, 0.06)), V((-0.17, s * 0.053, 0.022)), f'shin.H{k}')
        J[f'paw.H{k}'] = (V((-0.17, s * 0.053, 0.022)), V((-0.13, s * 0.053, 0.008)), f'meta.H{k}')
    return J

def cat_parts():
    P = [E_((0.0, 0, 0.21), (0.22, 0.095, 0.09)), E_((0.1, 0, 0.2), (0.1, 0.09, 0.1)), E_((-0.14, 0, 0.22), (0.11, 0.095, 0.09)),
         C_((0.13, 0, 0.24), (0.2, 0, 0.31), 0.06), E_((0.17, 0, 0.25), (0.08, 0.085, 0.09)),
         E_((0.25, 0, 0.33), (0.085, 0.09, 0.08)), E_((0.27, 0, 0.305), (0.065, 0.1, 0.06)), E_((0.33, 0, 0.3), (0.03, 0.04, 0.025))]
    for s in (-1, 1):
        P += [C_((0.1, s * 0.055, 0.19), (0.075, s * 0.055, 0.11), 0.032), C_((0.075, s * 0.055, 0.11), (0.085, s * 0.052, 0.03), 0.024),
              E_((0.1, s * 0.052, 0.015), (0.032, 0.024, 0.016)),
              E_((-0.14, s * 0.065, 0.16), (0.07, 0.045, 0.075)), C_((-0.15, s * 0.06, 0.2), (-0.1, s * 0.06, 0.12), 0.036),
              C_((-0.1, s * 0.06, 0.12), (-0.18, s * 0.055, 0.06), 0.026), C_((-0.18, s * 0.055, 0.06), (-0.17, s * 0.053, 0.022), 0.02),
              E_((-0.145, s * 0.053, 0.013), (0.032, 0.024, 0.014)),
              K_((0.23, s * 0.055, 0.39), (0.05, s * 0.45, 1.0), 0.032, 0.06)]
    P += tail([(-0.24, 0, 0.25), (-0.29, 0, 0.35), (-0.3, 0, 0.46), (-0.26, 0, 0.55)], 0.04, 0.033)
    return P

def cat_standing():
    from pets_toy import ear_cone
    ob = body('cat_std', cat_parts(), voxel=0.0045, smooth=26)
    eye_parts, centres = [], []
    for s in (-1, 1):
        p, c = EY.eye(f'catstd_eye{s}', ob, (0.72, s * 0.2, 0.35), (0.24, s * 0.04, 0.33), 0.0175, s, kind='cat', toward=V((1, s * 0.2, 0)), sink=0.6, band=0.26, rimw=0.18,
                      iris=('#c4e3f8', '#5c9cd8', '#1c4074', '#2b5384'), coat=lambda p: '#d9d0c6')
        eye_parts += p; centres.append(c)
    fo = PS.falloff(centres, 0.013, 0.045)
    def colour(c, n):
        if c.z > 0.37 and c.x > 0.15: return '#e9d6c0'                                 # ear tips
        if n.z > 0.6 and -0.2 < c.x < 0.1: return '#efe3d3'
        return '#f7f3ed'
    def ln(c, n):
        f = 0.72
        if 0.1 < c.x < 0.24 and c.z < 0.32: f = 1.0                                    # ruff and bib
        if n.z < -0.4 and c.z > 0.1: f = 0.95                                           # belly
        if c.x < -0.22: f = 1.7                                                          # plume
        if c.z < 0.2 and n.x < -0.3 and c.x < -0.05: f = 0.9                            # breeches
        if c.z < 0.14 and n.x > 0.2: f = 0.35
        if c.x > 0.2 and c.z > 0.29: f = 0.2                                             # face
        if c.z > 0.38 and c.x > 0.15: f = 0.15                                           # ears
        if c.x > 0.31: f = 0.12
        if c.z < 0.03: f = 0.15
        return f * (0.1 + 0.9 * fo(c))
    co = PS.coat(ob, colour, ln, 0.05, comb=(-0.5, 0, -0.35), droop=0.15, tag='_catstd', scale=760, occ_min=0.75)
    extra = []
    for s in (-1, 1):
        ibm = bmesh.new(); ear_cone(ibm, V((0.242, s * 0.054, 0.395)), V((0.05, s * 0.45, 1.0)), 0.02, 0.045, segs=12)
        extra.append(obj_from_bm(f'catstd_inner{s}', ibm, ML.plain('inner_ear', ML.srgb('#e8b4ae'), 0.6), smooth=True, uv=False))
    loc, n = surface(ob, (0.82, 0, 0.31), (0.32, 0, 0.3))
    extra.append(sphere('catstd_nose', 0.009, loc + n * 0.003, ML.plain('cat_nose2', ML.srgb('#d99a98'), 0.4), scale=(0.8, 1.3, 0.7)))
    arm = make_armature('cat', cat_joints())
    skin(arm, ob, co, [(o, 'head') for o in eye_parts + extra])
    relink([ob, co] + eye_parts + extra)
    return arm, ob, co
