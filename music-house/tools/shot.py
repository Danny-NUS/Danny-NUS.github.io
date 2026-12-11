import sys, json, time
from playwright.sync_api import sync_playwright
url = 'http://127.0.0.1:4175/'
steps = json.loads(sys.argv[1]) if len(sys.argv) > 1 else []
W, H = int(sys.argv[2]) if len(sys.argv) > 2 else 1440, int(sys.argv[3]) if len(sys.argv) > 3 else 900
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True, args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': W, 'height': H}); pg.set_default_timeout(240000)
    logs = []
    pg.on('console', lambda m: logs.append(f'{m.type}: {m.text}'))
    pg.on('pageerror', lambda e: logs.append(f'pageerror: {e}'))
    t = time.time(); pg.goto(url, wait_until='load')
    try: pg.wait_for_selector('#loading.done', state='attached', timeout=240000)
    except Exception as e: logs.append(f'wait: {e}')
    print('loaded in', round(time.time() - t, 1), 's')
    for st in steps:
        kind = st[0]
        if kind == 'wait': pg.wait_for_timeout(st[1])
        elif kind == 'click': pg.click(st[1])
        elif kind == 'eval': print('eval', pg.evaluate(st[1]))
        elif kind == 'shot': pg.screenshot(path=st[1]); print('shot', st[1])
        elif kind == 'hash': pg.evaluate(f"location.hash = '{st[1]}'")
    for l in logs[:30]: print(l)
    b.close()
