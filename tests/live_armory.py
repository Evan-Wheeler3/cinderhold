from playwright.sync_api import sync_playwright
CSP="default-src 'none';script-src 'self' 'unsafe-inline';style-src 'unsafe-inline' https://fonts.googleapis.com;font-src https://fonts.gstatic.com;img-src 'self' data: blob:;connect-src 'self'"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=b.new_page(viewport={'width':390,'height':800});E=[]
    pg.on('console',lambda m:'stall' in m.text or E.append(m.text[:300]));pg.on('pageerror',lambda e:E.append('ERR '+str(e)));pg.route('**/fonts.g*/**',lambda r:r.abort())
    def h(r):x=r.fetch();r.fulfill(response=x,headers={**x.headers,'content-security-policy':CSP})
    pg.route('**/index.html',h);pg.goto('http://localhost:8124/index.html');pg.wait_for_selector('#load',state='detached',timeout=120000);pg.click('[data-t=shield]');pg.click('.it[data-i="16"]');pg.wait_for_timeout(1500);pg.click('[data-p="2"]');pg.click('#rnd');pg.wait_for_timeout(1500);pg.click('[data-t=armor]');pg.click('.it[data-i="4"]');pg.click('[data-t=cape]');pg.click('.it[data-i="13"]');pg.wait_for_timeout(12000);pg.screenshot(path='csp.png');print(E);b.close()
