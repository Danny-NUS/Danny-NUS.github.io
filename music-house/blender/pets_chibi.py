"""Chibi versions of the three pets (the look of the reference the user sent, drawn anew): a head as big as the
rest put together, a small round body, stubby legs, wide-set dot eyes, a little ω mouth, blush, soft flat colour.
Built and exported by pets_cartoon.build with these designs in place of its own."""
import pets_cartoon as PC
from mathutils import Vector as V


def P():
    from pets_toy import E_, C_, K_, tail
    return E_, C_, K_, tail


def legs(E_, C_, fx, fy, hx, hy, r, top, paw):
    out = []
    for s in (-1, 1):
        out += [C_((fx, s * fy, top), (fx + 0.005, s * fy, paw), r), E_((fx + 0.018, s * fy, paw * 0.75), (r * 1.2, r, paw * 0.75)),
                E_((hx, s * hy, top), (r * 1.6, r * 1.3, r * 1.6)), C_((hx - 0.005, s * hy, top), (hx - 0.005, s * hy, paw), r),
                E_((hx + 0.012, s * hy, paw * 0.75), (r * 1.2, r, paw * 0.75))]
    return out


def cat():
    E_, C_, K_, tail = P()
    parts = [E_((0.0, 0, 0.1), (0.1, 0.075, 0.07)), E_((0.045, 0, 0.11), (0.065, 0.07, 0.072)),
             E_((0.06, 0, 0.25), (0.115, 0.132, 0.11)), E_((0.08, 0, 0.215), (0.09, 0.136, 0.075))]
    for s in (-1, 1): parts += [K_((0.045, s * 0.082, 0.325), (-0.05, s * 0.5, 1.0), 0.052, 0.075)]
    parts += legs(E_, C_, 0.055, 0.04, -0.06, 0.048, 0.026, 0.08, 0.026)
    parts += tail([(-0.09, 0, 0.1), (-0.14, 0, 0.12), (-0.165, 0, 0.17), (-0.15, 0, 0.215)], 0.022, 0.025)
    joints = PC.spine((0.1, 0.06, 0.09, 0, 0), head=((0.05, 0.19), (0.17, 0.24)), tail=[(-0.09, 0.1), (-0.14, 0.12), (-0.165, 0.17), (-0.15, 0.22)],
                      ears=((0.045, 0.082, 0.325), (0.03, 0.115, 0.39)), front=(0.055, 0.04, 0.1), hind=(-0.06, 0.048, 0.1), small=True)
    face = dict(eye=dict(out=(0.6, 0.24, 0.245), into=(0.06, 0.068, 0.24), r=0.019, kind='dot'),
                nose=dict(out=(0.6, 0, 0.215), into=(0.06, 0, 0.215), r=0.0075, colour='#d98f8f'), mouth=True)
    G, S, W = '#cbc4bd', '#a99f97', '#fbf8f3'
    masks = [dict(c=(0.16, 0, 0.195), r=(0.085, 0.095, 0.058), col=W, soft=0.12),        # white lower face
             dict(c=(0.1, 0, 0.1), r=(0.05, 0.05, 0.06), col=W, soft=0.14),              # chest
             dict(c=(0.0, 0, 0.0), r=(2.0, 2.0, 0.03), col=W, soft=0.12),                # paws
             dict(c=(0.11, 0.0, 0.335), r=(0.07, 0.009, 0.03), col=S, soft=0.25),         # forehead stripes
             dict(c=(0.105, 0.027, 0.33), r=(0.065, 0.008, 0.028), col=S, soft=0.25),
             dict(c=(0.105, -0.027, 0.33), r=(0.065, 0.008, 0.028), col=S, soft=0.25),
             dict(c=(0.11, 0.135, 0.24), r=(0.04, 0.02, 0.009), col=S, soft=0.3),          # cheek stripes
             dict(c=(0.11, -0.135, 0.24), r=(0.04, 0.02, 0.009), col=S, soft=0.3),
             dict(c=(0.06, 0.088, 0.345), r=(0.02, 0.03, 0.035), col='#f2cfc8', soft=0.3), # inner ears
             dict(c=(0.06, -0.088, 0.345), r=(0.02, 0.03, 0.035), col='#f2cfc8', soft=0.3),
             dict(c=(0.15, 0.09, 0.205), r=(0.02, 0.024, 0.013), col='#f2b6ad', soft=0.95), # blush
             dict(c=(0.15, -0.09, 0.205), r=(0.02, 0.024, 0.013), col='#f2b6ad', soft=0.95)]
    return dict(parts=parts, joints=joints, face=face, masks=masks, base=G, voxel=0.0026)


def golden():
    E_, C_, K_, tail = P()
    parts = [E_((0.0, 0, 0.13), (0.14, 0.095, 0.09)), E_((0.06, 0, 0.14), (0.08, 0.09, 0.092)),
             E_((0.09, 0, 0.31), (0.14, 0.15, 0.13)), E_((0.12, 0, 0.27), (0.1, 0.15, 0.08)), E_((0.21, 0, 0.262), (0.05, 0.06, 0.04))]
    for s in (-1, 1): parts += [E_((0.06, s * 0.15, 0.275), (0.045, 0.03, 0.088), (s * 0.25, 0.1, 0))]
    parts += legs(E_, C_, 0.075, 0.05, -0.08, 0.058, 0.032, 0.1, 0.03)
    parts += tail([(-0.13, 0, 0.15), (-0.185, 0, 0.19), (-0.215, 0, 0.24), (-0.22, 0, 0.27)], 0.028, 0.036)
    parts += [E_((-0.215, 0, 0.27), (0.04, 0.036, 0.042))]
    joints = PC.spine((0.13, 0.07, 0.12, 0, 0), head=((0.07, 0.24), (0.24, 0.27)), tail=[(-0.13, 0.15), (-0.185, 0.19), (-0.215, 0.24), (-0.225, 0.28)],
                      ears=((0.06, 0.14, 0.34), (0.07, 0.17, 0.2)), front=(0.075, 0.05, 0.13), hind=(-0.08, 0.058, 0.13), small=True)
    face = dict(eye=dict(out=(0.8, 0.3, 0.315), into=(0.09, 0.075, 0.31), r=0.022, kind='dot'),
                nose=dict(out=(0.8, 0, 0.275), into=(0.2, 0, 0.272), r=0.016, colour='#4a3024'), mouth=True)
    C = '#f8e4bd'
    masks = [dict(c=(0.21, 0, 0.255), r=(0.07, 0.075, 0.055), col=C, soft=0.12),          # muzzle
             dict(c=(0.11, 0, 0.13), r=(0.05, 0.07, 0.075), col=C, soft=0.14),             # chest
             dict(c=(0.0, 0, 0.0), r=(2.0, 2.0, 0.035), col=C, soft=0.12),                 # paws
             dict(c=(-0.22, 0, 0.27), r=(0.05, 0.05, 0.05), col='#f2c98a', soft=0.4),      # tail tip
             dict(c=(0.06, 0.15, 0.275), r=(0.055, 0.04, 0.1), col='#c27426', soft=0.12),  # ears
             dict(c=(0.06, -0.15, 0.275), r=(0.055, 0.04, 0.1), col='#c27426', soft=0.12),
             dict(c=(0.18, 0.1, 0.27), r=(0.022, 0.026, 0.015), col='#f3a98f', soft=0.95),
             dict(c=(0.18, -0.1, 0.27), r=(0.022, 0.026, 0.015), col='#f3a98f', soft=0.95)]
    return dict(parts=parts, joints=joints, face=face, masks=masks, base='#e9a447', voxel=0.003)


def collie():
    E_, C_, K_, tail = P()
    parts = [E_((0.0, 0, 0.13), (0.135, 0.09, 0.088)), E_((0.06, 0, 0.14), (0.08, 0.088, 0.09)), E_((0.08, 0, 0.19), (0.07, 0.1, 0.07)),
             E_((0.09, 0, 0.31), (0.135, 0.145, 0.125)), E_((0.21, 0, 0.268), (0.055, 0.052, 0.038))]
    for s in (-1, 1): parts += [K_((0.07, s * 0.075, 0.415), (0.0, s * 0.4, 1.0), 0.045, 0.08, 0.03, (1, s * 0.1, -0.3))]
    parts += legs(E_, C_, 0.075, 0.048, -0.08, 0.055, 0.031, 0.1, 0.03)
    parts += tail([(-0.13, 0, 0.15), (-0.18, 0, 0.13), (-0.205, 0, 0.09), (-0.205, 0, 0.055)], 0.027, 0.034)
    joints = PC.spine((0.13, 0.07, 0.12, 0, 0), head=((0.07, 0.24), (0.25, 0.27)), tail=[(-0.13, 0.15), (-0.18, 0.13), (-0.205, 0.09), (-0.205, 0.05)],
                      ears=((0.07, 0.075, 0.415), (0.075, 0.11, 0.49)), front=(0.075, 0.048, 0.13), hind=(-0.08, 0.055, 0.13), small=True)
    face = dict(eye=dict(out=(0.8, 0.3, 0.32), into=(0.09, 0.072, 0.315), r=0.021, kind='dot'),
                nose=dict(out=(0.8, 0, 0.28), into=(0.22, 0, 0.278), r=0.015, colour='#1e1a1c'), mouth=True)
    W = '#f8f5ef'
    masks = [dict(c=(0.0, 0, 0.0), r=(2.0, 2.0, 0.05), col=W, soft=0.12),                 # socks
             dict(c=(0.12, 0, 0.17), r=(0.06, 0.1, 0.09), col=W, soft=0.12),              # chest and collar
             dict(c=(0.21, 0, 0.26), r=(0.07, 0.07, 0.05), col=W, soft=0.12),             # muzzle
             dict(c=(0.19, 0, 0.36), r=(0.11, 0.016, 0.07), col=W, soft=0.14),            # blaze
             dict(c=(-0.205, 0, 0.05), r=(0.035, 0.035, 0.035), col=W, soft=0.14),        # tail tip
             dict(c=(0.075, 0.09, 0.46), r=(0.02, 0.015, 0.035), col='#e0aaa4', soft=0.3), # inner ears
             dict(c=(0.075, -0.09, 0.46), r=(0.02, 0.015, 0.035), col='#e0aaa4', soft=0.3),
             dict(c=(0.2, 0.058, 0.36), r=(0.016, 0.015, 0.011), col='#c98a4a', soft=0.3), # tan brows
             dict(c=(0.2, -0.058, 0.36), r=(0.016, 0.015, 0.011), col='#c98a4a', soft=0.3),
             dict(c=(0.18, 0.1, 0.275), r=(0.022, 0.026, 0.015), col='#f0a597', soft=0.95),
             dict(c=(0.18, -0.1, 0.275), r=(0.022, 0.026, 0.015), col='#f0a597', soft=0.95)]
    return dict(parts=parts, joints=joints, face=face, masks=masks, base='#2f2d34', voxel=0.003)
