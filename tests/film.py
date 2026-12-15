import sys,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
def film(rows,out,w=210,h=270):
  with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=b.new_page();pg.on('console',lambda m:'stall' in m.text or print(m.text[:600]));pg.on('pageerror',lambda e:print('ERR',str(e)[:500]));pg.goto('http://localhost:8124/gl_t.html');pg.wait_for_function('document.title=="ok"',timeout=90000)
    n=max(len(r[2]) for r in rows);o=Image.new('RGB',(n*w,len(rows)*h))
    for j,(who,name,ts,view) in enumerate(rows):
      for i,t in enumerate(ts):
        im=Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'__m.shot("{who}","{name}",{t},"{view}",{w},{h})').split(',')[1])));ImageDraw.Draw(im).text((5,4),f'{name} {t}',fill='white');o.paste(im,(i*w,j*h))
    o.save(out);b.close()
if __name__=='__main__':
  A=(0,.4,.8,.88,.93,.97,1.0,1.04,1.15,1.4)
  film([('b',k,A,'f') for k in('L','R','D','U')]+[('b','slam',(.3,.7,.88,1.0,1.08,1.15,1.2,1.5,1.9,2.3),'s'),('b','spin',(.4,.78,.88,.96,1.04,1.1,1.16,1.2,1.3,1.6),'f'),('b','kick',(.2,.35,.5,.56,.61,.7,.85,1.0,1.2,1.4),'s')],'f1.png')
  film([('b','parried',(0,.05,.09,.2,.34),'f'),('b','open',(0,.15,.3,1,1.8),'f'),('b','broken',(0,.1,.3,.5,1.3),'f'),('b','roar',(.2,.45,.8,1.5,2.2),'f'),('b','impaled',(0,.07,.7,1.6,2.1),'s'),('p','kill',(.3,.5,.6,1.5,2.6),'s'),('p','die',(.1,.3,.5,.95,1.45),'s')],'f2.png')
  film([('p',k,(.03,.07,.2,.35,.5),'b') for k in('pL','pR','pU','pD','dL','dR','hurt')]+[('p','cast',(.1,.22,.4,.75,1),'b'),('p','salute',(.1,.3,.6,1.5,2),'f')],'f3.png')
