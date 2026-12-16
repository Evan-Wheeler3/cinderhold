# Packs Poly Haven (CC0) texture sets into the two layered atlases the world material reads.
#   env_a.webp: per layer, albedo RGB + roughness in alpha
#   env_n.webp: per layer, normal X/Y (OpenGL), ambient occlusion, height
# Layers are stacked top to bottom in slot order. Run: python3 gen/pbr.py  (needs network and Pillow)
import io, json, sys, urllib.request
from PIL import Image

N = int(sys.argv[1]) if len(sys.argv) > 1 else 1024
# slot order matches the set-piece slots in src/world.js:
# 0 iron, 1 floor stone, 2 wood, 3 cloth/wax, 4 dark stone, 5 wall stone, 6 earth/bone
SETS = ['rusty_metal_02', 'rock_tile_floor', 'old_planks_02', 'rough_linen', 'rock_wall_08', 'medieval_blocks_03', 'rock_ground']
OUT = 'pub/d/'


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'cinderhold-gen'})) as r:
        return r.read()


def img(files, key, mode):
    f = files.get(key, {}).get('1k', {}).get('jpg') or files.get(key, {}).get('1k', {}).get('png')
    if not f:
        return None
    return Image.open(io.BytesIO(get(f['url']))).convert(mode).resize((N, N), Image.LANCZOS)


A = Image.new('RGBA', (N, N * len(SETS)))
B = Image.new('RGBA', (N, N * len(SETS)))
for i, s in enumerate(SETS):
    files = json.loads(get('https://api.polyhaven.com/files/' + s))
    d = img(files, 'Diffuse', 'RGB')
    r = img(files, 'Rough', 'L') or Image.new('L', (N, N), 200)
    n = img(files, 'nor_gl', 'RGB')
    ao = img(files, 'AO', 'L') or Image.new('L', (N, N), 255)
    h = img(files, 'Displacement', 'L') or Image.new('L', (N, N), 128)
    # alpha is kept at 40 or above: browsers premultiply on decode, and low alpha would eat the colour
    lift = lambda im: im.point(lambda v: 40 + v * 215 // 255)
    r, h = lift(r), lift(h)
    a = d.copy()
    a.putalpha(r)
    nr, ng, _ = n.split()
    A.paste(a, (0, i * N))
    B.paste(Image.merge('RGBA', (nr, ng, ao, h)), (0, i * N))
    print(s, 'ok')
A.save(OUT + 'env_a.webp', quality=88, method=4)
B.save(OUT + 'env_n.webp', quality=92, method=4)
print('wrote', OUT + 'env_a.webp', OUT + 'env_n.webp')
