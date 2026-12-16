import * as T from 'three';
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
let tex;
export async function loadTex(src = 'd/tex.webp') {
  const im = new Image();
  im.src = src;
  await im.decode();
  const N = 512,
    c = document.createElement('canvas');
  c.width = c.height = N;
  const x = c.getContext('2d', { willReadFrequently: true }),
    L = 10,
    d = new Uint8Array(N * N * 4 * L);
  for (let i = 0; i < L; i++) {
    x.drawImage(im, 0, -i * N);
    d.set(x.getImageData(0, 0, N, N).data, i * N * N * 4);
  }
  tex = new T.DataArrayTexture(d, N, N, L);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
const b64 = s => {
  const b = atob(s),
    u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return u;
};
export async function unpack(j) {
  const buf = await new Response(
    new Blob([b64(j.z)]).stream().pipeThrough(new DecompressionStream('gzip')),
  ).arrayBuffer();
  const n = j.nv;
  let o = 0;
  const p = new Uint16Array(buf, o, n * 3);
  o += n * 6;
  const q = new Int16Array(buf, o, n * 2);
  o += n * 4;
  const big = n >= 65536,
    ix = big ? new Uint32Array(buf.slice(o, o + j.nt * 12)) : new Uint16Array(buf, o, j.nt * 3);
  o += j.nt * (big ? 12 : 6);
  const nr = new Int8Array(buf, o, n * 3);
  o += n * 3;
  const ax = new Uint8Array(buf, o, n * 4);
  o += n * 4;
  const P = new Float32Array(n * 3),
    U = new Float32Array(n * 2);
  for (let i = 0; i < n * 3; i++) P[i] = j.lo[i % 3] + (p[i] / 65535) * j.sc;
  for (let i = 0; i < n * 2; i++) U[i] = (q[i] / 32767) * j.ul;
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(P, 3));
  const N4 = new Int8Array(n * 4);
  for (let i = 0; i < n; i++) {
    N4[i * 4] = nr[i * 3];
    N4[i * 4 + 1] = nr[i * 3 + 1];
    N4[i * 4 + 2] = nr[i * 3 + 2];
  }
  g.setAttribute('normal', new T.InterleavedBufferAttribute(new T.InterleavedBuffer(N4, 4), 3, 0, true));
  g.setAttribute('duv', new T.BufferAttribute(U, 2));
  const A = new Float32Array(n * 4);
  for (let i = 0; i < n * 4; i++) A[i] = i % 4 < 2 ? ax[i] / 255 : ax[i];
  g.setAttribute('aux', new T.BufferAttribute(A, 4));
  if (j.sk) {
    g.setAttribute('skinIndex', new T.BufferAttribute(new Uint8Array(buf, o, n * 4), 4));
    o += n * 4;
    g.setAttribute('skinWeight', new T.BufferAttribute(new Uint8Array(buf, o, n * 4), 4, true));
  }
  g.setIndex(new T.BufferAttribute(ix, 1));
  return g;
}
// material slots: plate trim leather cloth mail extra black glow
const MET = [1, 1, 0, 0, 1, 0, 0, 0],
  RGH = [0.44, 0.36, 0.72, 0.95, 0.6, 0.62, 0.95, 0.5],
  SCL = [3.1, 3.4, 5.5, 9, 8.6, 5, 3, 1];
export const shared = { t: { value: 0 }, glow: { value: 1 } };
export function forge(j, o = {}) {
  const lay = [j.ham ? 1 : 0, j.eng ? 2 : 0, 4, 5, 3, o.ex ?? (j.wood ? 6 : 7), 0, 0],
    scl = [...SCL];
  if (j.eng) scl[1] = 9;
  if (j.wood) scl[5] = 2.6;
  if (o.ex === 8) scl[5] = 5;
  const c = [...j.c];
  while (c.length < 8) c.push(c.length === 6 ? '#050505' : '#ffffff');
  const cols = c.map(h => new T.Color(h));
  cols[7].multiplyScalar(2.1);
  const m = new T.MeshStandardMaterial({ side: T.DoubleSide });
  const u = {
    uT: { value: tex },
    uC: { value: cols },
    uM: { value: MET },
    uR: { value: o.skin ? RGH.map((v, i) => (i === 6 ? 0.18 : 0.6)) : RGH },
    uS: { value: scl },
    uB: { value: o.bump || [j.ham ? 0.08 : 0.2, j.eng ? 0.55 : 0.25, 0.5, 0.42, 0.8, 0.45, 0.2, 0] },
    uL: { value: lay },
    uRust: { value: j.rust || 0 },
    uGr: { value: j.grime || 0 },
    uBl: { value: 0 },
    uPulse: shared.glow,
  };
  m.userData.u = u;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec2 duv;attribute vec4 aux;varying vec2 vD;varying vec4 vA;',
      )
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=duv;vA=aux;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
precision highp sampler2DArray;uniform sampler2DArray uT;uniform vec3 uC[8];uniform float uB[8],uM[8],uR[8],uS[8],uL[8],uRust,uGr,uBl,uPulse;varying vec2 vD;varying vec4 vA;float gM,gR;vec3 gN;`,
      )
      .replace(
        '#include <color_fragment>',
        `int k=int(vA.z+.5);vec2 q=vD*uS[k];vec3 d=texture(uT,vec3(q,uL[k])).rgb;vec3 w1=texture(uT,vec3(vD*1.7+.31,0.)).rgb;vec3 w2=texture(uT,vec3(vD*.83+vec2(.6,.13),8.)).rgb;gN=d;
float ao=vA.x,cav=1.-ao;float met=uM[k];vec3 c=uC[k]*mix(.62,1.22,d.b);
float edge=vA.y*smoothstep(.25,.6,w1.b+.15);c=mix(c,c*1.7+.10*met,edge*(met>.5?.75:.25));
float gr=clamp((cav*1.25+w2.b*.55-.42)*1.5,0.,1.)*uGr;c=mix(c,vec3(.018,.014,.011),gr*.86);
float ru=met>.5?smoothstep(1.02-uRust*.42,1.20-uRust*.42,w1.b*.62+w2.b*.55+cav*.30):0.;vec3 rc=mix(vec3(.16,.055,.022),vec3(.30,.12,.045),d.b);c=mix(c,rc*(.55+.5*w2.b),ru*.9);
float far=smoothstep(.25,.95,max(length(dFdx(q)),length(dFdy(q)))*16.);if(k==4)c*=mix(.8,.42,far);gM=met*(1.-.85*ru)*(1.-.55*gr);gR=clamp(uR[k]+(.5-d.b)*.34+(k==0?.10*w2.b:0.)+gr*.28+ru*.42-edge*.10+(w2.b-.5)*.18,.12,1.);if(k==4)gR=mix(gR,.86,far);if(uBl>.001){vec3 b1=texture(uT,vec3(vD*.37+vec2(.13,.71),8.)).rgb;vec3 b2=texture(uT,vec3(vD*1.15+vec2(.4,.2),0.)).rgb;float b=b1.b*.75+w2.b*.35+b2.b*.22+cav*.15;float th=mix(1.12,.52,uBl);float bl=smoothstep(th,th+.07,b);c=mix(c,mix(vec3(.095,.004,.003),vec3(.028,.002,.002),smoothstep(th+.05,th+.3,b)),bl*.96);gM*=1.-bl;gR=mix(gR,.30+.28*b2.b,bl);}
if(k==7)c=vec3(0.);diffuseColor.rgb=c;`,
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gM;')
      .replace(
        '#include <normal_fragment_maps>',
        `{vec2 p=q;vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(p),s1=dFdy(p);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 tg=q1p*s0.x+q0p*s1.x,bt=q1p*s0.y+q0p*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=gN*2.-1.;n.xy*=uB[k];vec3 nn=tg*n.x*sc+bt*n.y*sc+normal*max(n.z,.3);float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}`,
      )
      .replace(
        '#include <aomap_fragment>',
        '{float o=mix(.10,1.,pow(vA.x,1.35));reflectedLight.indirectDiffuse*=o;reflectedLight.indirectSpecular*=o*(.35+.65*vA.x);reflectedLight.directSpecular*=mix(.35,1.,vA.x);reflectedLight.directDiffuse*=mix(.55,1.,vA.x);}',
      )
      .replace(
        '#include <opaque_fragment>',
        'if(!(dot(outgoingLight,vec3(1.))<400.))outgoingLight=vec3(.02);\n#include <opaque_fragment>',
      )
      .replace('#include <emissivemap_fragment>', 'if(k==7)totalEmissiveRadiance+=uC[7]*uPulse;');
  };
  m.customProgramCacheKey = () => 'forge';
  return m;
}
export const glowTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d'),
    g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, '#fff');
  g.addColorStop(0.25, 'rgba(255,255,255,.5)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
})();
