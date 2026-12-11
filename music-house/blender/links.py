"""Where the homepage lives in the house: the objects that open each part of the site, and their hotspot positions
(three.js coordinates, a little above each object, where the brass dot will float)."""
import math, random
import bpy, bmesh
from mathutils import Vector, Matrix
import matlib_bpy as ML
from common import *
from rooms import emissive, image_mat, face_uv
import luxe as LX

H, MZ, WX, FZ = 7.2, 3.6, 3.625, -6.8
srgb, plain = ML.srgb, ML.plain
V = Vector

# id, room, title (en), title (zh), object (zh), homepage target, hotspot position
HOTSPOTS = [
    ('hello',    'foyer',   'Hello',            '简介',       '墙上的名字',     'Hero: one-line intro, Publications and CV buttons', (1.75, 1.85, -11.95)),
    ('news',     'foyer',   'News',             '新闻',       '凹槽墙上的布告板', '#news', (3.28, 2.15, -5.6)),
    ('contact',  'foyer',   'Contact',          '联系',       '台面上的老电话',   'Email, Scholar, GitHub, LinkedIn, X, WeChat', (2.55, 1.15, -11.74)),
    ('fullpage', 'foyer',   'Text version',     '文字版主页', '大门',           'The plain page below the house', (0.12, 1.6, -1.25)),
    ('papers',   'great',   'Publications',     '论文',       '唱片箱和黑胶机',   '#publications: each paper is a record; play it on the turntable', (6.72, 0.95, -11.45)),
    ('piano',    'great',   'Piano',            '钢琴',       '三角钢琴',        'Play it; "Play my papers"; Jingle Bells in December', (9.0, 1.55, -9.3)),
    ('window',   'great',   'Window',           '窗外',       '落地窗',          'Walk to the glass: snowy skyline, day / night', (6.0, 2.6, -11.9)),
    ('stage',    'stage',   'On stage',         '舞台演出',   '舞台上的麦克风',   '#about .stage: performance recordings', (11.02, 1.95, -2.08)),
    ('motion',   'stage',   'Human animation',  '人体动作生成', '谱架',          'Demos: co-speech gesture, pianist motion', (10.55, 1.6, -1.75)),
    ('music',    'stage',   'Music',            '音乐',       '吉他',           'External: the music site', (11.95, 1.45, -2.62)),
    ('voice',    'control', 'Voice',            '语音合成',   '调音台和屏幕',     'Demos: expressive, controllable and affective TTS', (16.6, 1.55, -9.6)),
    ('honours',  'control', 'Honours',          '荣誉',       '墙上的金唱片',     '#honours', (15.15, 2.1, -11.75)),
    ('singing',  'booth',   'Singing',          '歌声合成',   '录音间的麦克风',   'Demos: CoMelSinger, SinTechSVS, SPSinger', (19.9, 1.85, -9.62)),
    ('code',     'kitchen', 'Code & data',      '代码与数据', '岛台上的食谱',     'GitHub: open-source recipes', (17.75, 1.35, -3.65)),
    ('about',    'library', 'About',            '关于',       '书桌和相框',       '#about: bio, advisor, education', (17.75, MZ + 1.2, -8.55)),
    ('cv',       'library', 'CV',               '简历',       '桌上的皮质文件夹', 'CV (PDF)', (17.2, MZ + 1.0, -8.3)),
    ('teaching', 'library', 'Teaching',         '教学',       '画架上的小黑板',   '#teaching', (15.45, MZ + 1.95, -7.4)),
    ('service',  'library', 'Service',          '学术服务',   '地球仪',          '#service: reviewing and community', (15.15, MZ + 1.25, -3.35)),
    ('audio',    'archive', 'Audio',            '音频编解码', '开盘录音机',       'Demos: AnyBand, CodecFlow (bandwidth knob)', (20.3, MZ + 1.6, -11.45)),
    ('blog',     'archive', 'Blog',             '博客',       '档案室门口的打字机', 'Blog: posts, newest first', (19.75, MZ + 1.2, -2.42)),
    ('career',   'archive', 'Experience',       '经历',       '古董麦克风陈列柜', 'Internships and education: Tencent, THUNLP, NUS', (21.5, MZ + 1.6, -3.6)),
]
# small surprises: not in the menu, found by clicking around
EASTER = [
    ('harp',  'great', '竖琴：刮奏后弹德彪西《第一阿拉伯风格曲》', (10.0, 1.95, -11.0)),
    ('fire',  'great', '壁炉：火声、灯光调暗', (WX + 0.8, 1.3, FZ)),
    ('tree',  'great', '圣诞树：星星闪、唱机换一首颂歌', (12.05, 5.2, -10.25)),
    ('ginger', 'kitchen', '姜饼屋：节日问候', (18.1, 1.25, -3.25)),
]

def record_crate(G, x, z):
    """A walnut crate of records with brass corners and four brass-tabbed dividers (Voice, Music & Audio, Human Animation, Affective)."""
    w, d, h = 0.46, 0.38, 0.34
    for s in (-1, 1):
        tbox(f'crate_side{s}', 0.018, h, d, x + s * (w / 2 - 0.009), 0.0, z, G['WAL'], bevel=0.004)
    tbox('crate_back', w, h, 0.018, x, 0.0, z - d / 2 + 0.009, G['WAL'], bevel=0.004)
    tbox('crate_front', w, h * 0.55, 0.018, x, 0.0, z + d / 2 - 0.009, G['WAL'], bevel=0.004)
    tbox('crate_floor', w, 0.018, d, x, 0.0, z, G['WAL'])
    for sx in (-1, 1):
        for sz in (-1, 1): tbox(f'crate_corner{sx}{sz}', 0.03, h, 0.03, x + sx * (w / 2 - 0.012), 0.0, z + sz * (d / 2 - 0.012), G['BRASS'], bevel=0.004)
    rr = random.Random(5); cols = ['#e8e1d4', '#7a2a30', '#2f4a3e', '#d9b77a', '#2a2a2c', '#a8676a', '#5c3e2b', '#9aa58f', '#c98f5f', '#2e3a4d']
    bm = bmesh.new(); mats = []
    for k in range(34):
        zz = z + d / 2 - 0.05 - k * 0.0085
        tilt = math.radians(-14 + rr.uniform(-3, 3))
        m = Matrix.Translation(T(x, 0.03 + 0.155, zz)) @ Matrix.Rotation(tilt, 4, 'X') @ Matrix.Diagonal((0.31, 0.004, 0.31, 1))
        res = bmesh.ops.create_cube(bm, size=1.0, matrix=m)
        mi = rr.randrange(len(cols))
        for f in {f for v in res['verts'] for f in v.link_faces}: f.material_index = mi
    ob = obj_from_bm('crate_records', bm, None, uv=False)
    for i, c in enumerate(cols): ob.data.materials.append(plain(f'sleeve_{i}', srgb(c), 0.7))
    for k in range(4):
        zz = z + d / 2 - 0.08 - k * 0.075
        tbox(f'crate_div{k}', 0.32, 0.33, 0.003, x, 0.02, zz, G['WALD'])
        tbox(f'crate_tab{k}', 0.06, 0.03, 0.004, x - 0.12 + k * 0.08, 0.35, zz, G['BRASS'], bevel=0.003)
    # one record pulled out, leaning on the console
    rec = tbox('crate_pulled', 0.31, 0.31, 0.004, x + 0.32, 0.0, z + 0.1, plain('sleeve_pulled', srgb('#b8402f'), 0.7))
    bpy.context.view_layer.update()
    rec.matrix_world = Matrix.Translation(T(x + 0.32, 0.0, z + 0.1)) @ Matrix.Rotation(math.radians(-12), 4, 'X') @ Matrix.Translation(-T(x + 0.32, 0.0, z + 0.1)) @ rec.matrix_world
    cylinder('crate_pulled_disc', 0.145, 0.145, 0.003, T(x + 0.32, 0.17, z + 0.135), G['VINYL'], 48, axis='Y').rotation_euler = (math.radians(90 - 12), 0, 0)

def telephone(G, x, y, z):
    """A brass-and-black rotary telephone: the contact card."""
    cuboid('phone_body', (0.2, 0.16, 0.07), T(x, y + 0.035, z), G['MBLACK'], 0.03)
    cylinder('phone_dial', 0.05, 0.05, 0.008, T(x, y + 0.074, z + 0.02), G['BRASS'], 32)
    for k in range(10):
        a = k / 10 * 2 * math.pi * 0.8 + 0.6
        cylinder(f'phone_hole{k}', 0.007, 0.007, 0.01, T(x + math.cos(a) * 0.036, y + 0.076, z + 0.02 + math.sin(a) * 0.036), G['MBLACK'], 10)
    cylinder('phone_hub', 0.016, 0.016, 0.012, T(x, y + 0.078, z + 0.02), G['IVORY'], 20)
    for s in (-1, 1): cuboid(f'phone_cradle{s}', (0.02, 0.03, 0.03), T(x + s * 0.07, y + 0.085, z - 0.035), G['BRASS'], 0.006)
    tube('phone_handset', [T(x - 0.1, y + 0.11, z - 0.035), T(x - 0.05, y + 0.125, z - 0.035), T(x + 0.05, y + 0.125, z - 0.035), T(x + 0.1, y + 0.11, z - 0.035)], 0.018, G['MBLACK'], res=6)
    for s in (-1, 1): sphere(f'phone_cup{s}', 0.03, T(x + s * 0.1, y + 0.105, z - 0.035), G['MBLACK'], scale=(1, 1, 0.6))
    tube('phone_cord', [T(x + 0.08, y + 0.03, z + 0.06), T(x + 0.14, y + 0.0, z + 0.1), T(x + 0.2, y + 0.0, z + 0.04)], 0.005, G['MBLACK'], res=6)

def chalkboard_tex():
    from PIL import Image, ImageDraw, ImageFont, ImageFilter
    W_, H_ = 700, 900; im = Image.new('RGB', (W_, H_), '#2c3530'); d = ImageDraw.Draw(im); rr = random.Random(2)
    for k in range(400):
        x, y = rr.uniform(0, W_), rr.uniform(0, H_); d.line([(x, y), (x + rr.uniform(-40, 40), y + rr.uniform(-6, 6))], fill='#36403a', width=2)
    try: f1 = ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/dmsans/DMSans[opsz,wght].ttf', 92)
    except Exception: f1 = ImageFont.load_default()
    try: f2 = ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/dmsans/DMSans[opsz,wght].ttf', 40)
    except Exception: f2 = f1
    d.text((60, 70), 'Teaching', font=f1, fill='#ece8dd')
    d.line([(60, 190), (520, 196)], fill='#d9c7a0', width=5)
    for k, line in enumerate(('speech synthesis', 'audio signal processing', 'music & AI', 'office hours: Thu')):
        d.text((70, 250 + k * 90), '·  ' + line, font=f2, fill='#e4e0d6')
    d.text((420, 720), '♪', font=f1, fill='#e8c9a0')
    im = im.filter(ImageFilter.GaussianBlur(0.8)); p = '/tmp/chalk.png'; im.save(p); return p

def easel(G, x, y0, z, yaw):
    parts = []
    for s in (-1, 1): parts.append(tube(f'easel_leg{s}', [T(s * 0.32, 0.0, 0.12), T(s * 0.08, 1.6, 0.0)], 0.014, G['WAL'], res=1))
    parts.append(tube('easel_back', [T(0, 0.0, -0.45), T(0, 1.5, -0.02)], 0.012, G['WAL'], res=1))
    parts.append(tbox('easel_ledge', 0.8, 0.03, 0.06, 0, 0.55, 0.1, G['WAL'], bevel=0.005))
    parts.append(tbox('easel_board_frame', 0.76, 0.96, 0.03, 0, 0.58, 0.07, G['WAL'], bevel=0.008))
    b = tbox('easel_board', 0.7, 0.9, 0.006, 0, 0.61, 0.088, image_mat('chalk', chalkboard_tex(), 0.9)); face_uv(b, 'z', (0.7, 0.9)); parts.append(b)
    for k in range(3): parts.append(cylinder(f'chalk{k}', 0.006, 0.006, 0.07, T(-0.2 + k * 0.05, 0.585, 0.12), G['IVORY'], 8, axis='X'))
    bpy.context.view_layer.update()
    Mw = Matrix.Translation(T(x, y0, z)) @ Matrix.Rotation(yaw, 4, 'Z')
    for p in parts:
        p.matrix_world = Mw @ p.matrix_world

def portrait_tex():
    from PIL import Image, ImageDraw, ImageFilter
    W_, H_ = 400, 500; im = Image.new('RGB', (W_, H_), '#d9c3a2'); d = ImageDraw.Draw(im)
    d.ellipse([130, 90, 270, 250], fill='#b98a66'); d.ellipse([60, 250, 340, 560], fill='#3a4a42')
    im = im.filter(ImageFilter.GaussianBlur(10)); p = '/tmp/portrait.png'; im.save(p); return p

def typed_page_tex():
    from PIL import Image, ImageDraw, ImageFont
    im = Image.new('RGB', (420, 560), '#f6f1e6'); d = ImageDraw.Draw(im)
    try: f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 16)
    except Exception: f = ImageFont.load_default()
    lines = ['Notes from the music house', '', 'Dec 2026', '', 'On teaching a model to sing', 'with a smile in its voice,', 'and why the phrase ending', 'matters more than the', 'first note...']
    for k, t in enumerate(lines): d.text((36, 40 + k * 26), t, font=f, fill='#2a2622')
    p = '/tmp/typed.png'; im.save(p); return p

def typewriter(G, x, y0, z, yaw):
    """A vintage typewriter, keys toward the writer: lacquered body, four rows of round keys, a platen with a typed sheet."""
    BODY = plain('typewriter_green', srgb('#21392e'), 0.35); parts = []
    parts.append(cuboid('tw_base', (0.34, 0.3, 0.06), V((0, 0, 0.03)), BODY, 0.02))
    parts.append(cuboid('tw_housing', (0.32, 0.12, 0.07), V((0, 0.08, 0.09)), BODY, 0.025))
    for r in range(4):
        n = 10 if r < 3 else 9
        for k in range(n):
            xx = (k - (n - 1) / 2) * 0.027 + (0.008 if r % 2 else 0); yy = -0.13 + r * 0.03; zz = 0.07 + r * 0.012
            parts.append(cylinder(f'tw_key{r}_{k}', 0.0105, 0.0105, 0.006, V((xx, yy, zz)), G['IVORY'], 12))
            parts.append(cylinder(f'tw_rim{r}_{k}', 0.012, 0.012, 0.004, V((xx, yy, zz - 0.004)), G['CHROME'], 12))
            parts.append(cylinder(f'tw_stem{r}_{k}', 0.002, 0.002, 0.03, V((xx, yy + 0.01, zz - 0.02)), G['CHROME'], 4))
    parts.append(cuboid('tw_space', (0.16, 0.014, 0.008), V((0, -0.16, 0.066)), G['IVORY'], 0.004))
    parts.append(cylinder('tw_platen', 0.022, 0.022, 0.38, V((0, 0.13, 0.15)), G['MBLACK'], 24, axis='X'))
    for s in (-1, 1): parts.append(cylinder(f'tw_knob{s}', 0.02, 0.02, 0.02, V((s * 0.2, 0.13, 0.15)), G['CHROME'], 20, axis='X'))
    parts.append(tube('tw_lever', [V((-0.19, 0.11, 0.17)), V((-0.24, 0.07, 0.2)), V((-0.25, 0.02, 0.2))], 0.004, G['CHROME'], res=6))
    for s in (-1, 1): parts.append(cylinder(f'tw_spool{s}', 0.025, 0.025, 0.008, V((s * 0.1, 0.06, 0.13)), G['CHROME'], 20))
    pg = tbox('tw_paper', 0.2, 0.26, 0.002, 0, 0, 0, image_mat('typed', typed_page_tex(), 0.9)); face_uv(pg, 'z', (0.2, 0.26))
    bpy.context.view_layer.update(); pg.matrix_world = Matrix.Translation(V((0, 0.16, 0.27))) @ Matrix.Rotation(-0.2, 4, 'X') @ Matrix.Translation(-pg.matrix_world.translation) @ pg.matrix_world
    parts.append(pg)
    bpy.context.view_layer.update()
    Mw = Matrix.Translation(T(x, y0, z)) @ Matrix.Rotation(yaw, 4, 'Z')
    for p in parts: p.matrix_world = Mw @ p.matrix_world

def writing_nook(G):
    """The blog: a walnut writing table at the archive's open end, looking out over the great room."""
    y0 = MZ; x, z = 19.75, -2.4
    tbox('wn_top', 1.1, 0.04, 0.6, x, y0 + 0.72, z, G['WAL'], bevel=0.006)
    for dx in (-0.5, 0.5):
        for dz in (-0.24, 0.24): tube(f'wn_leg{dx}{dz}', [T(x + dx, y0, z + dz), T(x + dx, y0 + 0.72, z + dz)], 0.014, G['BRASS'], res=2)
    tbox('wn_drawer', 0.5, 0.08, 0.5, x, y0 + 0.64, z, G['WAL'], bevel=0.004)
    typewriter(G, x - 0.05, y0 + 0.74, z + 0.02, 0.0)
    for k in range(6): tbox(f'wn_page{k}', 0.21, 0.004, 0.297, x + 0.38, y0 + 0.762 + k * 0.004, z - 0.05, G['PAPER']).rotation_euler = (0, 0, math.radians(k * 3 - 6))
    # a little felt letterboard so the desk reads as the blog
    from rooms import text
    tbox('wn_board', 0.24, 0.17, 0.015, x - 0.4, y0 + 0.74, z - 0.2, plain('felt_black', srgb('#2b2724'), 0.9), bevel=0.003).rotation_euler = (math.radians(-12), 0, 0)
    tbox('wn_board_frame', 0.26, 0.19, 0.012, x - 0.4, y0 + 0.73, z - 0.207, G['WAL'], bevel=0.003).rotation_euler = (math.radians(-12), 0, 0)
    t1 = text('wn_board_t1', 'BLOG', T(x - 0.4, y0 + 0.855, z - 0.19), 0.045, plain('felt_letters', srgb('#f1ece2'), 0.6), extrude=0.002)
    t2 = text('wn_board_t2', 'new post', T(x - 0.4, y0 + 0.8, z - 0.18), 0.028, plain('felt_letters', srgb('#f1ece2'), 0.6), extrude=0.002)
    for t in (t1, t2): t.rotation_euler = (math.pi / 2 - math.radians(12), 0, 0)
    cylinder('wn_mug', 0.04, 0.036, 0.09, T(x - 0.42, y0 + 0.805, z - 0.1), G['SAGE'], 24)
    cylinder('wn_lamp_base', 0.07, 0.07, 0.02, T(x + 0.42, y0 + 0.77, z - 0.2), G['BRASS'], 28)
    tube('wn_lamp_arm', [T(x + 0.42, y0 + 0.77, z - 0.2), T(x + 0.4, y0 + 1.15, z - 0.18), T(x + 0.25, y0 + 1.22, z - 0.05)], 0.006, G['BRASS'], res=5)
    sh = cylinder('wn_lamp_shade', 0.045, 0.08, 0.09, T(x + 0.23, y0 + 1.18, z - 0.03), G['BRASS'], 28, cap=False); sh.modifiers.new('t', 'SOLIDIFY').thickness = 0.003
    light('wn_lamp_l', 'POINT', T(x + 0.23, y0 + 1.15, z - 0.03), 12, kelvin(2700), size=0.03)
    __import__('rooms').office_chair('wn_chair', x, z + 0.62, math.pi / 2, G, mat_=G['COGNAC'], y0=y0)

def build(G_):
    G = LX.mats()
    record_crate(G, 6.72, -11.45)
    writing_nook(G)
    LX.kill_exact('fy_orb')
    telephone(G, 2.52, 0.87, -11.74)
    # library desk: a framed portrait (the real photo goes in on the web) and a cognac leather CV folio
    tbox('portrait_frame', 0.2, 0.26, 0.02, 17.85, MZ + 0.77, -8.7, G['BRASS'], bevel=0.004).rotation_euler = (math.radians(-12), 0, math.radians(-15))
    p = tbox('portrait', 0.17, 0.22, 0.004, 17.85, MZ + 0.79, -8.687, image_mat('portrait', portrait_tex(), 0.7))
    face_uv(p, 'z', (0.17, 0.22)); p.rotation_euler = (math.radians(-12), 0, math.radians(-15))
    tbox('cv_folio', 0.3, 0.02, 0.23, 17.2, MZ + 0.765, -8.25, G['COGNAC'], bevel=0.006)
    tbox('cv_folio_corner', 0.04, 0.022, 0.04, 17.33, MZ + 0.765, -8.15, G['BRASS'])
    RM_text = __import__('rooms').text
    RM_text('cv_folio_mark', 'CV', T(17.2, MZ + 0.786, -8.25), 0.05, G['BRASS'], rot=(0, 0, 0), extrude=0.001)
    easel(G, 15.45, MZ, -7.45, math.radians(25))
    # the stack of manuscripts under review beside the globe, with a red pen
    for k in range(5): tbox(f'ms_page{k}', 0.21, 0.006, 0.297, 15.45, MZ + 0.53 + k * 0.007, -4.82, G['PAPER']).rotation_euler = (0, math.radians(k * 4 - 8), 0)
    tube('ms_pen', [T(15.38, MZ + 0.57, -4.75), T(15.52, MZ + 0.57, -4.9)], 0.004, G['LABELRED'], res=1)
    LX.kill_exact('side_book', 'side_cup')
    # kitchen: the cookbook on a brass stand
    tube('cb_stand', [T(17.65, 0.945, -3.6), T(17.75, 1.2, -3.72), T(17.85, 0.945, -3.6)], 0.006, G['BRASS'], res=4)
    cb = tbox('cookbook', 0.34, 0.24, 0.02, 17.75, 0.97, -3.64, G['COGNAC'], bevel=0.006); cb.rotation_euler = (math.radians(-18), 0, 0)
    pg = tbox('cookbook_pages', 0.32, 0.22, 0.004, 17.75, 0.98, -3.625, G['PAPER']); pg.rotation_euler = (math.radians(-18), 0, 0)
    # a few more pinned notes on the news board
    rr = random.Random(9)
    for k in range(6):
        zz = -5.6 + rr.uniform(-0.48, 0.48); yy = rr.uniform(1.3, 1.9); w = rr.uniform(0.12, 0.2); h = w * rr.uniform(0.6, 1.2)
        c = tbox(f'card_x{k}', 0.004, h, w, 3.286, yy - h / 2, zz, plain(f'card_x{k % 3}', srgb(['#faf7f0', '#f1e3c8', '#e3d0b3'][k % 3]), 0.85))
        c.rotation_euler = (rr.uniform(-0.07, 0.07), 0, 0)
        sphere(f'pin_x{k}', 0.008, T(3.281, yy + h / 2 - 0.02, zz), G['BRASS'])
    tbox('news_plaque', 0.006, 0.05, 0.22, 3.296, 2.07, -5.6, G['BRASS'])
