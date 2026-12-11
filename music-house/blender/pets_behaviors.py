"""Quiet, one-shot house-pet behaviours for the shared quadruped rig.

These functions key the supplied armature's current action at 24 fps. Every
transform is keyed, including neutral first/last poses, so glTF crossfades do
not inherit a leg or spine offset from another behaviour. Distances scale
from the rig's standing height. The IK targets keep supporting paws planted.
"""
import math

import bpy
from mathutils import Matrix, Quaternion, Vector

import pets_rig as PR

FPS = 24


def _smooth(a, b, t):
    u = min(1.0, max(0.0, (t - a) / (b - a)))
    return u * u * (3.0 - 2.0 * u)


def _envelope(t, rise=0.22, fall=0.78):
    return _smooth(0.0, rise, t) * (1.0 - _smooth(fall, 1.0, t))


def _reset(arm):
    for bone in arm.pose.bones:
        bone.rotation_mode = 'QUATERNION'
        bone.location = (0, 0, 0)
        bone.rotation_quaternion = (1, 0, 0, 0)
        bone.scale = (1, 1, 1)


def _rotate(arm, name, pitch=0.0, yaw=0.0, roll=0.0):
    """Degrees about the original Blender world axes; +X is the muzzle."""
    q = Quaternion((1, 0, 0, 0))
    for axis, degrees in (((0, 1, 0), pitch), ((0, 0, 1), yaw), ((1, 0, 0), roll)):
        if degrees:
            q = q @ PR.qaxis(arm, name, axis, math.radians(degrees))
    arm.pose.bones[name].rotation_quaternion = q


def _translate(arm, name, xyz):
    arm.pose.bones[name].location = arm.data.bones[name].matrix_local.to_3x3().inverted() @ Vector(xyz)


def _foot(arm, name, offset, pitch=0.0):
    rest = arm.data.bones[name].matrix_local
    rotation = Matrix.Rotation(math.radians(pitch), 3, 'Y') @ rest.to_3x3()
    arm.pose.bones[name].matrix = Matrix.Translation(rest.to_translation() + Vector(offset)) @ rotation.to_4x4()


def _key(arm, frame):
    for bone in arm.pose.bones:
        for prop in ('location', 'rotation_quaternion', 'scale'):
            bone.keyframe_insert(prop, frame=frame)


def _finish(arm, frames):
    action = arm.animation_data.action
    # Dense sampled poses interpolate cleanly without Bezier overshoot at a
    # planted foot or a lifted paw's turnaround.
    for curve in action.fcurves:
        for point in curve.keyframe_points:
            point.interpolation = 'LINEAR'
    _reset(arm)
    bpy.context.view_layer.update()
    return frames / FPS


def sniff(arm, pet, T=108):
    """Lower the nose, investigate a small patch, then look up again (4.5 s)."""
    cat = pet == 'cat'
    height = arm.data.bones['torso'].head_local.z
    for f in range(T + 1):
        t = f / T
        e = _envelope(t, 0.25, 0.77)
        explore = _smooth(0.25, 0.35, t) * (1.0 - _smooth(0.68, 0.78, t))
        sweep = math.sin((t - 0.29) * math.pi * 4.3) * explore
        _reset(arm)
        _translate(arm, 'torso', (height * 0.025 * e, 0, -height * 0.095 * e))
        _rotate(arm, 'chest', pitch=(12 if cat else 15) * e)
        _rotate(arm, 'neck', pitch=(30 if cat else 43) * e, yaw=4.0 * sweep)
        _rotate(arm, 'head', pitch=(34 if cat else 28) * e + 1.5 * math.sin(t * math.pi * 15) * explore, yaw=7.0 * sweep)
        _rotate(arm, 'ear.L', pitch=-3.0 * e, roll=2.5 * sweep)
        _rotate(arm, 'ear.R', pitch=-2.0 * e, roll=-1.5 * sweep)
        for i in range(1, 4):
            _rotate(arm, f'tail{i}', yaw=(1.5 + i) * math.sin(t * math.pi * 2.6 - i * 0.5) * e,
                    pitch=(-3.0 if cat else 2.0) * i * e)
        _key(arm, f)
    return _finish(arm, T)


def stretch(arm, pet, T=156):
    """Ease the forepaws forward into a long bow, hold, and rise (6.5 s)."""
    cat = pet == 'cat'
    height = arm.data.bones['torso'].head_local.z
    for f in range(T + 1):
        t = f / T
        body = _envelope(t, 0.3, 0.68)
        paws = _envelope(t, 0.24, 0.80)
        breath = math.sin(t * math.pi * 5.0) * body * 0.5
        _reset(arm)
        _translate(arm, 'torso', (-height * 0.08 * body, 0, -height * 0.12 * body))
        _rotate(arm, 'torso', pitch=12.0 * body)
        _rotate(arm, 'chest', pitch=(16.0 + breath) * body)
        _rotate(arm, 'neck', pitch=(12 if cat else 27) * body)
        _rotate(arm, 'head', pitch=(0 if cat else 12) * body, roll=1.2 * body)
        _rotate(arm, 'hips', pitch=2.5 * body)
        # Feet move only while entering/leaving the pose. Once stretched they
        # remain at a fixed ground contact through the held breath.
        for side in ('L', 'R'):
            _foot(arm, f'foot.F{side}', (height * 0.25 * paws, 0, 0), pitch=0.0)
        _rotate(arm, 'ear.L', pitch=-4.0 * body)
        _rotate(arm, 'ear.R', pitch=-3.0 * body)
        for i in range(1, 4):
            _rotate(arm, f'tail{i}', pitch=(-5.0 if cat else -2.5) * i * body,
                    yaw=(2.0 + i) * math.sin(t * math.pi * 2.0 - i * 0.45) * body)
        _key(arm, f)
    return _finish(arm, T)


def groom(arm, pet='cat', T=180):
    """Lift a front paw, lick it three times and wipe the cheek (7.5 s).

    The cat tips its muzzle toward the paw instead of overextending the short
    foreleg to its standing head height. An optional ``tongue`` bone extends
    18 mm along its local +Y on each lick; older rigs work without it.
    """
    if pet != 'cat':
        raise ValueError('The paw-grooming action is designed for the cat rig.')
    base = arm.data.bones['foot.FL'].head_local
    height = arm.data.bones['torso'].head_local.z
    factor = height / 0.21
    for f in range(T + 1):
        t = f / T
        e = _envelope(t, 0.20, 0.83)
        lift = _smooth(0.07, 0.23, t) * (1.0 - _smooth(0.82, 0.97, t))
        wiping = _smooth(0.57, 0.65, t) * (1.0 - _smooth(0.80, 0.87, t))
        lick = sum(math.exp(-((t - beat) / 0.018) ** 2) for beat in (0.30, 0.405, 0.51))
        wipe = math.sin(math.pi * min(1.0, max(0.0, (t - 0.63) / 0.18))) ** 2
        _reset(arm)
        _translate(arm, 'torso', (-0.012 * factor * e, -0.009 * factor * e, -0.004 * factor * e))
        _rotate(arm, 'chest', pitch=-2.0 * e, yaw=3.0 * e, roll=2.0 * e)
        _rotate(arm, 'neck', pitch=(18.0 - 6.0 * wiping) * e, yaw=5.0 * e)
        _rotate(arm, 'head', pitch=(35.0 - 14.0 * wiping) * e + 4.0 * lick,
                yaw=(7.0 + 3.0 * wiping) * e, roll=-4.0 * wiping)
        target = Vector((0.240 - 0.004 * lick - 0.020 * wiping,
                         0.052 + 0.055 * wiping,
                         0.150 + 0.075 * wiping + 0.015 * wipe * wiping)) * factor
        _foot(arm, 'foot.FL', (target - base) * lift, pitch=(-25.0 - 24.0 * wiping) * lift)
        _rotate(arm, 'ear.L', pitch=-3.5 * e, roll=2.5 * wiping)
        _rotate(arm, 'ear.R', pitch=-1.0 * e)
        for i in range(1, 4):
            _rotate(arm, f'tail{i}', yaw=(4.0 + i * 2) * math.sin(t * math.pi * 1.4 - i * 0.45) * e,
                    pitch=-3.0 * i * e)
        tongue = arm.pose.bones.get('tongue')
        if tongue:
            tongue.location.y = 0.018 * factor * lick
            tongue.scale.y = 1.0 + 0.15 * lick
        _key(arm, f)
    return _finish(arm, T)
