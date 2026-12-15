import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=b.new_page(viewport={'width':1400,'height':800})
    pg.on('console',lambda m:print(m.text[:400]));pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8123/t.html');pg.wait_for_function('window.done',timeout=60000);pg.screenshot(path='t.png')
