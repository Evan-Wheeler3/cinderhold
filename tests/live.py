from playwright.sync_api import sync_playwright
CSP="default-src 'none';script-src 'self' 'unsafe-inline';style-src 'unsafe-inline' https://fonts.googleapis.com;font-src https://fonts.gstatic.com;img-src 'self' data: blob:;connect-src 'self'"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=b.new_page(viewport={'width':390,'height':800});E=[]
    pg.on('console',lambda m:'stall' in m.text or E.append(m.text[:300]));pg.on('pageerror',lambda e:E.append('ERR '+str(e)));pg.route('**/fonts.g*/**',lambda r:r.abort())
    def h(r):x=r.fetch();r.fulfill(response=x,headers={**x.headers,'content-security-policy':CSP})
    pg.route('**/index.html',h);pg.goto('http://localhost:8125/index.html');pg.wait_for_selector('#load',state='detached',timeout=120000);pg.click('[data-t=cape]');pg.click('.it[data-i="22"]');pg.click('[data-t=armor]');pg.click('.it[data-i="26"]');pg.wait_for_timeout(2500);pg.screenshot(path='r0.png');pg.click('#go');pg.wait_for_timeout(1500);pg.evaluate('__d.world.u=__d.world.cur.len-.3');[pg.wait_for_timeout(200) for _ in range(100) if pg.evaluate('__d.mode')!='intro'];pg.wait_for_timeout(1000);pg.mouse.click(200,300);pg.wait_for_timeout(3000)
    for i in range(8):pg.mouse.move(260,350);pg.mouse.down();pg.mouse.move(120,350,steps=4);pg.mouse.up();pg.wait_for_timeout(500)
    pg.click('#bL');pg.screenshot(path='r1.png');pg.click('#bPause');pg.wait_for_timeout(500);pg.screenshot(path='r2.png');print(E,pg.evaluate('({n:__d.audio.n,mode:__d.mode,parry:__d.G.parry,log:[...new Set(__d.log)]})'));b.close()
