import sys,json
from playwright.sync_api import sync_playwright
def run(fn,w=390,h=780,s=1):
  with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s)
    pg.on('console',lambda m:'GPU stall' in m.text or 'ERR_' in m.text or print('LOG',m.text[:700]));pg.on('pageerror',lambda e:print('ERR',str(e)[:700]))
    pg.route('**/fonts.g*/**',lambda r:r.abort());pg.goto('http://localhost:8123/index.html');pg.wait_for_function('window.__g&&(__g.mode=="hub")',timeout=90000);pg.evaluate('__g.stop()');pg.wait_for_timeout(300)
    def shot(n):
      pg.evaluate('__g.render()');pg.screenshot(path=n+'.png')
    fn(pg,shot);b.close()
