"""Bake the new gestures on the original chibi skeleton, without changing its mesh.

From repository root:
  blender --background --factory-startup --python music-house/blender/pets_chibi_actions.py -- /tmp/chibi-actions
  cd music-house/app && node restore-chibi-actions.mjs /tmp/chibi-actions

Only the animation data from these intermediate GLBs is transplanted. The shipped
*_chibi_actions.glb files retain the original *_chibi.glb mesh, rig, face, materials,
walk and idle. The source models are never overwritten.
"""
from pathlib import Path
import sys, math, os, json
sys.path.insert(0, str(Path(__file__).resolve().parent))
if '--' not in sys.argv: sys.argv += ['--', '/tmp/chibi-actions']
import bpy, bmesh
from mathutils import Vector
import pets_chibi as PCH
import pets_rig as PR
import pets_web as PW
import pets_behaviors as B
from pets_toy import body

OUT = Path(sys.argv[sys.argv.index('--') + 1]); OUT.mkdir(parents=True, exist_ok=True)
FPS = 24


def call(arm, pet, T=48):
    for f in range(T + 1):
        t=f/T; B._reset(arm)
        env=math.exp(-((f-9)/(7 if pet=='cat' else 4.0))**2)
        envelope=math.sin(math.pi*t)**2
        for name,deg in [('chest',-1.0),('neck',-7.5),('head',-3.0)]: B._rotate(arm,name,pitch=deg*env)
        for i in range(1,4):
            B._rotate(arm,f'tail{i}',yaw=(6+i*3 if pet!='cat' else 2+i)*math.sin(t*math.pi*3-(i-1)*.6)*envelope)
        B._key(arm,f)
    return B._finish(arm,T)


def sniff(arm, pet, T=108):
    """The large head lowers carefully; the tiny supporting feet stay planted."""
    for f in range(T+1):
        t=f/T; e=B._envelope(t,.25,.77)
        look=B._smooth(.25,.35,t)*(1-B._smooth(.68,.78,t))
        sweep=math.sin((t-.29)*math.pi*4.3)*look
        B._reset(arm)
        B._translate(arm,'torso',(.002*e,0,-.006*e))
        B._rotate(arm,'chest',pitch=5*e)
        B._rotate(arm,'neck',pitch=15*e,yaw=3*sweep)
        B._rotate(arm,'head',pitch=(32 if pet=='cat' else 30)*e+1.0*math.sin(t*math.pi*15)*look,yaw=6*sweep)
        B._rotate(arm,'ear.L',pitch=-2*e,roll=2*sweep)
        B._rotate(arm,'ear.R',pitch=-1*e,roll=-1.5*sweep)
        for i in range(1,4): B._rotate(arm,f'tail{i}',yaw=(1+i)*math.sin(t*math.pi*2.6-i*.5)*e)
        B._key(arm,f)
    return B._finish(arm,T)


def stretch(arm, pet, T=156):
    for f in range(T+1):
        t=f/T;e=B._envelope(t,.3,.68);paws=B._envelope(t,.24,.80)
        B._reset(arm)
        B._translate(arm,'torso',(-.007*e,0,-.009*e))
        B._rotate(arm,'torso',pitch=7*e)
        B._rotate(arm,'chest',pitch=9*e)
        B._rotate(arm,'neck',pitch=6*e)
        B._rotate(arm,'head',pitch=-2*e,roll=1.0*e)
        B._rotate(arm,'hips',pitch=2*e)
        for side in ('L','R'): B._foot(arm,f'foot.F{side}',(.023*paws,0,0),pitch=0)
        B._rotate(arm,'ear.L',pitch=-3*e);B._rotate(arm,'ear.R',pitch=-2*e)
        for i in range(1,4): B._rotate(arm,f'tail{i}',pitch=-2*i*e,yaw=(2+i)*math.sin(t*math.pi*2-i*.45)*e)
        B._key(arm,f)
    return B._finish(arm,T)


def groom(arm, pet='cat', T=180):
    base=arm.data.bones['foot.FL'].head_local
    for f in range(T+1):
        t=f/T;e=B._envelope(t,.20,.83)
        lift=B._smooth(.07,.23,t)*(1-B._smooth(.82,.97,t))
        wiping=B._smooth(.57,.65,t)*(1-B._smooth(.80,.87,t))
        lick=sum(math.exp(-((t-beat)/.018)**2) for beat in (.30,.405,.51))
        wipe=math.sin(math.pi*min(1,max(0,(t-.63)/.18)))**2
        B._reset(arm)
        B._translate(arm,'torso',(-.003*e,-.003*e,-.003*e))
        B._rotate(arm,'chest',pitch=-1*e,yaw=3*e,roll=2*e)
        B._rotate(arm,'neck',pitch=(10-4*wiping)*e,yaw=5*e)
        B._rotate(arm,'head',pitch=(34-9*wiping)*e+3.5*lick,yaw=(12+8*wiping)*e,roll=-3*wiping)
        # Toe tip meets the lowered muzzle; wiping stays outside the wide cheek.
        target=Vector((.112-.003*lick-.012*wiping,.040+.026*wiping,.116+.023*wiping+.006*wipe*wiping))
        B._foot(arm,'foot.FL',(target-base)*lift,pitch=(-28-16*wiping)*lift)
        B._rotate(arm,'ear.L',pitch=-2.5*e,roll=2*wiping);B._rotate(arm,'ear.R',pitch=-1*e)
        for i in range(1,4): B._rotate(arm,f'tail{i}',yaw=(3+i)*math.sin(t*math.pi*1.4-i*.45)*e,pitch=-2*i*e)
        B._key(arm,f)
    return B._finish(arm,T)


def build(pet):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    design={'cat':PCH.cat,'golden':PCH.golden,'collie':PCH.collie}[pet]()
    # The body is only an authoring reference and forces Blender to export a skin.
    reference=body(pet+'_authoring_reference',design['parts'],voxel=design['voxel'],smooth=16)
    arm=PR.make_armature(pet,design['joints']);PR.skin(arm,reference)
    names=['call','sniff','stretch']+(['groom'] if pet=='cat' else [])
    for name in names:
        B._reset(arm);PW.new_action(arm,f'{pet}_{name}');globals()[name](arm,pet)
        action=arm.animation_data.action;action.name=f'{pet}_{name}'
        track=arm.animation_data.nla_tracks.new();track.name=action.name;track.strips.new(action.name,0,action);track.mute=True
    arm.animation_data.action=None;B._reset(arm)
    bpy.context.scene.render.fps=FPS;bpy.context.scene.frame_set(0)
    bpy.ops.object.select_all(action='DESELECT');arm.select_set(True);reference.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(OUT/f'{pet}_gestures.glb'),export_format='GLB',use_selection=True,
        export_animations=True,export_animation_mode='ACTIONS',export_skins=True,export_force_sampling=True,
        export_optimize_animation_size=True,export_cameras=False,export_lights=False,export_apply=False,export_yup=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(OUT/f'{pet}_gestures.blend'))
    print(pet,'new actions',names)

if __name__=='__main__':
    pets=sys.argv[sys.argv.index('--')+2:] or ['golden','collie','cat']
    for pet in pets: build(pet)
