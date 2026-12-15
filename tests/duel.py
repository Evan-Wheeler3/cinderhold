from playwright.sync_api import sync_playwright
def run(fn,w=390,h=800,s=1):
  with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=s);pg.set_default_timeout(60000)
    pg.on('console',lambda m:'stall' in m.text or 'ERR_' in m.text or print('LOG',m.text[:900]));pg.on('pageerror',lambda e:print('ERR',str(e)[:700]));pg.route('**/fonts.g*/**',lambda r:r.abort());pg.goto('http://localhost:8125/index.html');pg.wait_for_function('window.__d&&__d.mode=="menu"');pg.evaluate('__d.stop()');pg.wait_for_timeout(300)
    def shot(n):pg.evaluate('__d.render()');pg.screenshot(path=n)
    fn(pg,shot);b.close()
