# The armor detail layers with scans in place of the drawn leather, cloth and wood (Poly Haven, CC0).
# Reads pub/d/tex.webp (10 layers of 512, top to bottom), writes pub/d/tex2.webp in the same format:
# R,G the normal's slope, B a height whose average matches the layer it replaces.
import io, json, urllib.request
from PIL import Image, ImageStat

N = 512
SWAP = {4: 'brown_leather', 5: 'rough_linen', 6: 'fine_grained_wood'}


def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'cinderhold-gen'})) as r:
        return r.read()


def img(files, key, mode):
    f = files.get(key, {}).get('1k', {}).get('jpg') or files.get(key, {}).get('1k', {}).get('png')
    return f and Image.open(io.BytesIO(get(f['url']))).convert(mode).resize((N, N), Image.LANCZOS)


src = Image.open('pub/d/tex.webp').convert('RGB')
out = src.copy()
for i, name in SWAP.items():
    old = src.crop((0, i * N, N, (i + 1) * N))
    want = ImageStat.Stat(old).mean[2]
    files = json.loads(get('https://api.polyhaven.com/files/' + name))
    n = img(files, 'nor_gl', 'RGB')
    h = img(files, 'Displacement', 'L') or img(files, 'Diffuse', 'L')
    m = ImageStat.Stat(h).mean[0]
    sd = ImageStat.Stat(h).stddev[0] or 1
    b = h.point(lambda v: max(0, min(255, int(want + (v - m) * 42 / sd))))
    r, g, _ = n.split()
    out.paste(Image.merge('RGB', (r, g, b)), (0, i * N))
    print(name, 'into layer', i)
out.save('pub/d/tex2.webp', quality=90, method=4)
print('wrote pub/d/tex2.webp')
