/* ════════════════════════════════════════════════════════════════════════
   學院導覽（2.5D）
   ────────────────────────────────────────────────────────────────────────
   鏡頭系統沿用舊版形象網站（希恩絲學院形象網站.html）的做法，算法照搬：
     ‧一條時間軸 T（秒）。鏡頭狀態＝[位置 xyz, 注視點 xyz, 視角, 需容納的寬度, 橫向偏移, 直向偏移]
     ‧兩個狀態之間用五次緩動 s5；停留時慢慢推近，不會完全靜止
     ‧畫面上的鏡頭用指數平滑追時間軸（Ts += (T−Ts)·(1−e^(−k·dt))），拖動、跳站都是滑過去的
     ‧「需容納的寬度」：視窗變窄時鏡頭自動後退，主體不會被切掉
     ‧鏡頭偏移（改投影矩陣）：主體讓到畫面一側，另一側放文字；直式螢幕改成主體在上、文字在下
     ‧滑鼠微視差：鏡頭沿自己的左右、上下軸微幅平移
   世界換成現在官網的手繪風格：
     ‧一塊兩面的地圖板放在木頭舞台上，外框跟官網地圖兩側的木框同一套顏色。
       正面是官網的鳥瞰圖，背面是室內平面圖，開場把它翻過來
     ‧每棟建築的室內場景圖做成布景板，從板面升上來；小希的立繪站在旁邊
   文字不另外寫：每一站的名稱、用途、一句介紹直接取 data/site.js 與 data/rooms.js 現有的三語內容。
   要調整：布景位置改 STOPS；每一站停多久、鏡頭角度改 buildTimeline。
   沒有 WebGL2 的瀏覽器改用平面版（在官網地圖上逐棟拉近），文字與操作相同。
   ════════════════════════════════════════════════════════════════════════ */
(function () {
'use strict';
const PI = Math.PI, RAD = PI / 180;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const s5 = t => t * t * t * (t * (6 * t - 15) + 10);
const ramp = (a, b, T) => clamp((T - a) / (b - a));
const backOut = t => { const c = 1.70158; t = clamp(t); return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

/* 世界：地圖板 150×100（x 東、z 南、y 上），平面圖 1536×1024 像素對到整張板子 */
const BW = 150, BD = 100, PW = 1536, PH = 1024;
const HT = .7, TOP = HT * 2;                    // 地圖板厚度的一半、板面高度
let FR = 5.86, PLANK = 6.91;                    // 木框寬度、地板木條寬度（start 時依官網地圖的尺寸換算，跟官網的木框對齊）
const BT = .22;                                  // 布景板厚度的一半
const wx = px => (px / PW - .5) * BW, wz = py => (py / PH - .5) * BD;

/* 每一站的布景位置。單位：c、base 是平面圖上的像素；w 是布景板寬度（世界單位，地圖板寬 150）
   c＝建築中心（名牌位置）；base＝布景板立在哪一條橫線上（y）；side＝文字在哪一側（l＝文字左、布景右）；az＝鏡頭偏左或偏右幾度
   rooms＝這一棟有好幾個房間（本館）：兩塊雙面布景板，依序是 左板正面／右板正面／右板背面／左板背面 */
const STOPS = {
  vault:   { c: [702, 186],  base: 112, w: 31, gap: 2.6, side: 'l', az: -9, rooms: ['vault', 'admission', 'discipline', 'news'] },
  library: { c: [188, 225],  base: 124, w: 40, side: 'r', az: 13 },
  canteen: { c: [1290, 235], base: 146, w: 42, side: 'l', az: -13 },
  club:    { c: [215, 690],  base: 598, w: 40, side: 'r', az: 13 },
  events:  { c: [720, 735],  base: 652, w: 42, side: 'l', az: -11 },
  lounge:  { c: [1275, 712], base: 610, w: 42, side: 'r', az: 12 }
};
const NAVY = [0.133, 0.161, 0.353], CREAM = [0.984, 0.965, 0.933], HAZE = [0.83, 0.90, 0.985], EDGE = [0.30, 0.20, 0.11];
const HAZE_N = [0.09, 0.13, 0.25], EDGE_N = [0.15, 0.10, 0.05];   // 夜間版霧色／板緣色

// 測試用的網址參數：?softgl=1＝沒有顯示卡的機器也照樣跑 3D（平常這種機器會自動改用平面版）；?tour2d=1＝強制看平面版
const SOFT_OK = /[?&]softgl=1/.test(location.search), FORCE_FLAT = /[?&]tour2d=1/.test(location.search);
let A = null;          // 主程式給的工具（設定、語言、素材載入、地圖視窗…）
let S = null;          // 這一次導覽的狀態
let G = null;          // WebGL（建立一次，之後重複使用）
let DOM = null;        // 疊在畫面上的文字與按鈕

/* ───────────────────────── 文字 ───────────────────────── */
const ui = k => A.ui(k);
const esc = s => A.esc(s == null ? '' : s);
function roomInfo(rid) {           // 一個房間的名稱、用途、一句介紹、場景圖、女僕
  const rd = A.roomData(rid) || {}, b = A.find(rd.building || rid), lb = A.loc(b);
  const sc = rd.scene || b.scene || null;
  return { id: rid, b, en: b.en || '', name: A.T(rd.name) || lb.name, role: A.T(rd.role) || lb.role, lead: A.T(rd.lead) || lb.lead,
    src: sc ? ((window.SiteAssets && SiteAssets.nightPath) ? SiteAssets.nightPath(sc.srcLarge || sc.src) : (sc.srcLarge || sc.src)) : '', ar: sc ? sc.width / sc.height : 16 / 9, chars: rd.chars || [] };
}
function buildingInfo(bid) { const b = A.find(bid), lb = A.loc(b); return { id: bid, b, en: b.en || '', name: lb.name, role: lb.role, lead: lb.lead }; }

/* ───────────────────────── 矩陣 ───────────────────────── */
function persp(fov, aspect, n, f) { const t = 1 / Math.tan(fov * PI / 360), m = new Float32Array(16); m[0] = t / aspect; m[5] = t; m[10] = (f + n) / (n - f); m[11] = -1; m[14] = 2 * f * n / (n - f); return m; }
function look(e, c) {
  let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2], l = Math.hypot(zx, zy, zz) || 1; zx /= l; zy /= l; zz /= l;
  let xx = zz, xz = -zx; l = Math.hypot(xx, xz) || 1; xx /= l; xz /= l;               // 右＝上(0,1,0) × z
  const yx = zy * xz, yy = zz * xx - zx * xz, yz = -zy * xx;
  const m = new Float32Array(16);
  m[0] = xx; m[1] = yx; m[2] = zx; m[4] = 0; m[5] = yy; m[6] = zy; m[8] = xz; m[9] = yz; m[10] = zz;
  m[12] = -(xx * e[0] + xz * e[2]); m[13] = -(yx * e[0] + yy * e[1] + yz * e[2]); m[14] = -(zx * e[0] + zy * e[1] + zz * e[2]); m[15] = 1;
  return { m, right: [xx, 0, xz], up: [yx, yy, yz] };
}
function mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; }
const IDENT = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

/* ───────────────────────── WebGL ───────────────────────── */
const VS = `#version 300 es
layout(location=0) in vec3 aPos; layout(location=1) in vec2 aUv;
uniform mat4 uVP; out vec2 vUv; out vec3 vW;
void main(){ vUv=aUv; vW=aPos; gl_Position=uVP*vec4(aPos,1.0); }`;
const FS = `#version 300 es
precision highp float;
in vec2 vUv; in vec3 vW; out vec4 o;
uniform sampler2D uTex;
uniform int uMode;                 // 0 貼圖 1 地面貼圖（離焦距越遠越糊）2 純色 3 橢圓陰影 4 木頭地板 5 天空 6 方形柔邊陰影
uniform vec4 uCol;
uniform float uAlpha, uBlur, uFocus, uFocusR, uFogD, uShade;
uniform vec3 uCam, uFog;
uniform float uNight;
uniform vec2 uSoft;
uniform float uFar;
vec4 soft(float k){                // 柔焦：不需要時只取一點；需要時五點取樣，比單純降解析度平滑
  vec2 dx=dFdx(vUv), dy=dFdy(vUv);
  if(k<0.03) return textureGrad(uTex,vUv,dx,dy);
  float s=exp2(k*3.2), r=(s-1.0)*0.6; vec2 gx=dx*s, gy=dy*s, ox=dx*r, oy=dy*r;
  return textureGrad(uTex,vUv,gx,gy)*0.28+(textureGrad(uTex,vUv+ox*0.92+oy*0.38,gx,gy)+textureGrad(uTex,vUv-ox*0.38+oy*0.92,gx,gy)+textureGrad(uTex,vUv-ox*0.92-oy*0.38,gx,gy)+textureGrad(uTex,vUv+ox*0.38-oy*0.92,gx,gy))*0.18;
}
void main(){
  if(uMode==5){ float h=vUv.y; vec3 c; if(uNight>0.5){ c=mix(uFog, vec3(0.05,0.09,0.20), smoothstep(0.0,0.10,h)); c=mix(c, vec3(0.015,0.03,0.08), smoothstep(0.08,0.42,h)); } else { c=mix(uFog, vec3(0.63,0.78,0.99), smoothstep(0.0,0.10,h)); c=mix(c, vec3(0.41,0.66,1.0), smoothstep(0.08,0.42,h)); } o=vec4(c,1.0); return; }
  float d=distance(vW,uCam); vec4 c;
  float k=clamp(uBlur*smoothstep(0.0,1.0,abs(d-uFocus)/uFocusR),0.0,1.0);
  if(uMode==2){ c=vec4(uCol.rgb*uCol.a,uCol.a); }
  else if(uMode==3){ float r=length(vUv-0.5)*2.0; float a=uCol.a*smoothstep(1.0,0.15,r); c=vec4(uCol.rgb*a,a); }
  else if(uMode==6){ vec2 q=abs(vUv-0.5)*2.0; float a=uCol.a*(1.0-smoothstep(1.0-uSoft.x,1.0,q.x))*(1.0-smoothstep(1.0-uSoft.y,1.0,q.y)); c=vec4(uCol.rgb*a,a); }
  else if(uMode==4){ c=soft(k*0.8); float r=length(vW.xz)/260.0; c.rgb*=mix(1.0,0.74,smoothstep(0.3,1.0,r)*uFar); c.rgb=mix(c.rgb,uFog,smoothstep(300.0,900.0,d)*uFar); }
  else if(uMode==1){ c=soft(k); }
  else { c=texture(uTex,vUv)*uCol; }
  c.rgb*=uShade;
  float f=clamp(1.0-exp(-d*uFogD),0.0,1.0); c.rgb=mix(c.rgb,uFog*c.a,f);
  o=c*uAlpha;
}`;
function glInit() {
  const canvas = DOM.gl, gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !SOFT_OK });
  if (!gl) return null;
  if (!SOFT_OK) {                 // 顯示卡名稱看得出是軟體繪圖的，也走平面版（3D 會一格一格的）
    let rn = String(gl.getParameter(gl.RENDERER) || '');
    if (/^webkit webgl$/i.test(rn)) { const e = gl.getExtension('WEBGL_debug_renderer_info'); if (e) rn = String(gl.getParameter(e.UNMASKED_RENDERER_WEBGL) || ''); }
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(rn)) return null;
  }
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);
  const U = {}; ['uVP', 'uTex', 'uMode', 'uCol', 'uAlpha', 'uBlur', 'uFocus', 'uFocusR', 'uFogD', 'uShade', 'uCam', 'uFog', 'uSoft', 'uFar', 'uNight'].forEach(n => U[n] = gl.getUniformLocation(p, n));
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, 30 * 4, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
  gl.uniform1i(U.uTex, 0); gl.activeTexture(gl.TEXTURE0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);        // 貼圖上傳時已預乘透明度
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.depthFunc(gl.LEQUAL);
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const g = { gl, U, buf, v: new Float32Array(30), aniso, maxAniso: aniso ? Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 0, maxTex: gl.getParameter(gl.MAX_TEXTURE_SIZE), tex: {}, job: {}, lost: false, white: null };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); g.lost = true; });
  canvas.addEventListener('webglcontextrestored', () => { if (G === g) G = null; });
  g.white = texFrom(g, solidCanvas('#ffffff'), false);
  return g;
}
function solidCanvas(c) { const k = document.createElement('canvas'); k.width = k.height = 4; const x = k.getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, 4, 4); return k; }
function texFrom(g, src, repeat, maxSide, an) {
  const gl = g.gl; let w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
  const lim = Math.min(maxSide || 4096, g.maxTex);
  if (Math.max(w, h) > lim) { const k = lim / Math.max(w, h), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height); src = c; w = c.width; h = c.height; }
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const wrap = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  if (g.aniso && an > 1) gl.texParameterf(gl.TEXTURE_2D, g.aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(an, g.maxAniso));
  return { t, w, h };
}
function loadImage(url) { return new Promise((ok, no) => { const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = () => no(new Error('圖片載入失敗')); im.src = url; }); }
function loadTex(key, path, maxSide, an) {         // 透過主程式的素材載入器取圖，做成貼圖；同一張只做一次
  const g = G; if (g.tex[key]) return Promise.resolve(g.tex[key]);
  return g.job[key] || (g.job[key] = A.asset(path).then(loadImage).then(im => { if (g.lost) throw new Error('lost'); return (g.tex[key] = texFrom(g, im, false, maxSide, an)); }).catch(e => { delete g.job[key]; throw e; }));
}
/* 木頭舞台地板：木條寬度、顏色、三色輪替都跟官網地圖兩側的木框（index.html 的 buildFrame）一樣。一張圖＝9 條木條 */
function woodCanvas(night) {
  const c = document.createElement('canvas'); c.width = c.height = 1026; const x = c.getContext('2d'); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const PWD = 114, PL = night ? ['#47331f', '#44301c', '#493622'] : ['#a8794a', '#a17243', '#ae8050'], GR = night ? ['#4e3a25', '#3e2d1a'] : ['#b98a57', '#946a3e'], SM = night ? '#372616' : '#845b35';
  for (let i = 0; i < 9; i++) {
    x.fillStyle = PL[i % 3]; x.fillRect(i * PWD, 0, PWD, 1026);
    for (let k = 0; k < 7; k++) { const gx = i * PWD + 16 + rnd() * (PWD - 36), gy = rnd() * 1026, gh = 110 + rnd() * 330; x.globalAlpha = .7; x.fillStyle = GR[k % 2]; x.fillRect(gx, gy, 3.4, gh); if (gy + gh > 1026) x.fillRect(gx, 0, 3.4, gy + gh - 1026); x.globalAlpha = 1; }
    x.fillStyle = SM; x.fillRect(i * PWD, 0, 4.4, 1026);
  }
  return c;
}
/* 地圖板的木框：由內（貼著地圖）到外的色帶，跟官網的「台口立柱」一樣 */
function frameCanvas(night) {
  const c = document.createElement('canvas'); c.width = 8; c.height = 200; const x = c.getContext('2d'), R = (a, h, f) => { x.fillStyle = f; x.fillRect(0, a, 8, h); };
  if (night) { R(0, 200, '#3d2716'); R(188, 12, '#211607'); R(118, 28, '#4e3a25'); R(54, 30, '#33200f'); R(22, 12, '#9a7a34'); R(0, 14, '#211607'); } else { R(0, 200, '#8f6238'); R(188, 12, '#4d331c'); R(118, 28, '#b98a57'); R(54, 30, '#7a5230'); R(22, 12, '#D2A64A'); R(0, 14, '#4d331c'); }
  return c;
}

/* 畫一個四邊形。P＝四個角的世界座標，uv＝[u0,v0,u1,v1]（依序對到 P0(u0,v0)、P1(u1,v0)、P2(u1,v1)、P3(u0,v1)） */
const UV01 = [0, 0, 1, 1], WHITE = [1, 1, 1, 1];
function quad(P, tex, o) {
  const g = G, gl = g.gl, U = g.U, v = g.v, uv = (o && o.uv) || UV01;
  const put = (i, p, u, w) => { v[i * 5] = p[0]; v[i * 5 + 1] = p[1]; v[i * 5 + 2] = p[2]; v[i * 5 + 3] = u; v[i * 5 + 4] = w; };
  put(0, P[0], uv[0], uv[1]); put(1, P[1], uv[2], uv[1]); put(2, P[2], uv[2], uv[3]); put(3, P[0], uv[0], uv[1]); put(4, P[2], uv[2], uv[3]); put(5, P[3], uv[0], uv[3]);
  gl.bufferSubData(gl.ARRAY_BUFFER, 0, v);
  gl.bindTexture(gl.TEXTURE_2D, (tex || g.white).t);
  gl.uniform1i(U.uMode, (o && o.mode) || 0);
  const c = (o && o.col) || WHITE; gl.uniform4f(U.uCol, c[0], c[1], c[2], c[3] == null ? 1 : c[3]);
  gl.uniform1f(U.uAlpha, o && o.alpha != null ? o.alpha : 1); gl.uniform1f(U.uShade, o && o.shade != null ? o.shade : 1);
  gl.uniform1f(U.uFogD, o && o.fog != null ? o.fog : S.fogD);
  if (o && o.soft) gl.uniform2f(U.uSoft, o.soft[0], o.soft[1]);
  gl.drawArrays(gl.TRIANGLES, 0, 6);
}
const flat = (x0, z0, x1, z1, y) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];       // 平放的矩形
const rgba = (c, a) => [c[0], c[1], c[2], a == null ? 1 : a];

/* ───────────────────────── 時間軸 ───────────────────────── */
// 鏡頭狀態：[px,py,pz, tx,ty,tz, 視角, 需容納寬度, 橫向偏移, 直向偏移]
function orbit(t, az, el, dist, fov, fit, sx, sy) {
  az *= RAD; el *= RAD;
  return [t[0] + dist * Math.sin(az) * Math.cos(el), t[1] + dist * Math.sin(el), t[2] + dist * Math.cos(az) * Math.cos(el), t[0], t[1], t[2], fov, fit || 0, sx || 0, sy || 0];
}
function topDown() {            // 開場與結尾：跟官網地圖畫面一模一樣的正上方視角，交接時不會跳
  const im = A.svg.querySelector('#mapimg'), r = im ? im.getBoundingClientRect() : { left: 0, top: 0, width: innerHeight * 1.5, height: innerHeight };
  const FOV0 = 20, upp = BD / r.height, h = innerHeight * upp / (2 * Math.tan(FOV0 * PI / 360));
  const cx = ((innerWidth / 2 - r.left) / r.width - .5) * BW, cz = ((innerHeight / 2 - r.top) / r.height - .5) * BD;
  return [cx, TOP + h, cz + h * .0012, cx, TOP, cz, FOV0, 0, 0, 0];
}
/* 量版面：上方導覽列、下方操作列、每一張文字卡實際佔到哪裡（依目前的語言與畫面大小），布景板要放進剩下的空位。
   導覽列在手機上會折成兩列、英日文的介紹比較長、手機開著網址列時畫面比較矮，這些都會讓空位變小，所以用量的，不用猜的 */
function measureLayout(order, Q) {
  const W = innerWidth, H = innerHeight, rc = e => (e ? e.getBoundingClientRect() : null);
  const nav = rc(document.querySelector('#nav')), home = rc(document.querySelector('#home')), ctl = rc(DOM.ctl);
  const M = { navB: nav && nav.height ? nav.bottom : 56, navL: nav && nav.width ? nav.left : W * .6, homeB: home && home.height ? home.bottom : 56, ctlT: ctl && ctl.height ? ctl.top : H - 72, capTop: H, l: 0, r: W, ok: false };
  DOM.root.classList.toggle('sheet', !!Q);
  const was = [DOM.cap.className, DOM.cap.innerHTML];
  const probe = (c, side) => { DOM.cap.className = 't-card ' + side; DOM.cap.innerHTML = capHTML(c); const r = DOM.cap.getBoundingClientRect(); if (!r.width) return; M.ok = true; M.capTop = Math.min(M.capTop, r.top); if (side === 'l') M.l = Math.max(M.l, r.right); else M.r = Math.min(M.r, r.left); };
  order.forEach((bid, i) => { const st = STOPS[bid]; if (st.rooms) { probe({ kind: 'stop', bid, no: i + 1 }, st.side); st.rooms.forEach(rid => probe({ kind: 'room', rid, no: i + 1 }, st.side)); } else probe({ kind: 'stop', rid: bid, no: i + 1 }, st.side); });
  DOM.cap.className = was[0]; DOM.cap.innerHTML = was[1];
  if (!M.ok) { M.capTop = H * .58; M.l = W * .36; M.r = W * .64; }           // 量不到（畫面還沒排好）時的預設值
  if (!M.l) M.l = W * .36; if (M.r >= W) M.r = W * .64;
  return M;
}
function buildTimeline() {
  const asp = innerWidth / innerHeight, P = clamp((1.02 - asp) / .34);          // P＝直式程度（0 橫式、1 直式），全景鏡頭用
  const Q = asp < 1 ? 1 : 0;                                                    // 每一站的版面：0＝橫式（文字卡在側邊、布景讓到另一側），1＝直式（布景在上、文字卡在下）。跟文字卡的位置用同一個開關
  const shots = [], boards = [], caps = [], stops = [], sweeps = [];
  let t = 0, cur;
  const add = (dur, b, o) => { shots.push(Object.assign({ t0: t, t1: t + dur, a: cur, b }, o || {})); cur = b; t += dur; };
  const fly = (b, dur) => { const dist = Math.hypot(b[0] - cur[0], b[2] - cur[2]); add(dur, b, { arc: 6 + dist * .16, fovUp: 4 }); };
  const order = ((A.C.tour && A.C.tour.stops) || Object.keys(STOPS)).filter(id => STOPS[id] && A.find(id));
  const FULLW = BW + 2 * FR;

  // 開場：正上方（官網地圖）→ 往後拉、傾斜 → 地圖板翻面 → 平面圖全景
  const S0 = topDown(); cur = S0;
  const F1 = orbit([0, 36, 0], 0, 55, 242, 32, lerp(FULLW / .88, BW * .6, P), 0, 0);                     // 看翻面的位置：拉遠，板子立起來時整塊看得到
  const F2 = orbit([0, 30, 0], lerp(3, 0, P), 53, 236, 32, lerp(FULLW / .9, BW * .6, P), 0, 0);
  const E1 = orbit([0, TOP, lerp(3, 0, P)], lerp(5, 0, P), lerp(49, 56, P), 150, lerp(30, 34, P), lerp(FULLW / .93, BW * .62, P), 0, lerp(.03, .1, P));
  const E1b = orbit([0, TOP, lerp(1, -2, P)], lerp(2, 0, P), lerp(46, 54, P), 144, lerp(30, 34, P), lerp(FULLW / .98, BW * .58, P), 0, lerp(.03, .1, P));
  add(.6, S0);
  add(2.2, F1);
  const flip = [t - 1.1, t + 1.25];
  add(1.3, F2, { lin: true });
  add(1.5, E1);
  caps.push({ id: 'title', t0: 1.2, t1: t + .5, kind: 'title' });
  add(1.1, E1b, { lin: true });

  // 每一站的取景：把布景板放進文字卡、導覽列、操作列以外的空位。回傳 [需容納寬度, 橫向偏移, 直向偏移]
  //   cw、ch＝主體的寬高（世界單位）；frac＝主體最多佔畫面寬度的幾成；maid＝靠文字那一側要留位置給小希
  const M = measureLayout(order, Q), VW = innerWidth, VH = innerHeight;
  const place = (cw, ch, side, frac, maid) => {
    let x0, x1, y0, y1;
    if (Q) { x0 = 6; x1 = VW - 6; y0 = M.navB + 8; y1 = M.capTop - 12; }                       // 直式：導覽列以下、文字卡以上
    else {                                                                                      // 橫式：文字卡的另一側
      if (side === 'l') { x0 = M.l + 18; x1 = VW - 12; if (maid) x0 += (x1 - x0) * .085; } else { x0 = 12; x1 = M.r - 18; if (maid) x1 -= (x1 - x0) * .085; }
      y0 = (x1 > M.navL - 6 ? M.navB : M.homeB) + 8; y1 = M.ctlT - 12;
    }
    if (x1 - x0 < 120) { x0 = 6; x1 = VW - 6; } if (y1 - y0 < 90) y1 = y0 + 90;
    const s = Math.min((x1 - x0) / cw, (y1 - y0) / ch, frac * VW / cw);                          // 每個世界單位畫成幾個像素
    return [VW / s, ((x0 + x1) / 2 - VW / 2) / (VW / 2), (VH / 2 - (y0 + y1) / 2) / (VH / 2)];
  };
  const KMAX = 1.04;                                              // 停留時會慢慢推近到 1.04 倍，空位要先留給推到最近的時候
  order.forEach((bid, si) => {
    const st = STOPS[bid], multi = !!st.rooms, bz = wz(st.base), cx = wx(st.c[0]);
    const el0 = Q ? 25 : 15, el1 = Q ? 22 : 12.5, fov = 34;
    const mk = rid => { const ri = roomInfo(rid); return { rid, key: 'room_' + rid, src: ri.src, ar: ri.ar, ch: ri.chars[0] || null, fade: 0 }; };
    const board = (rid, x, w) => { const f = mk(rid), b = Object.assign(f, { bid, x, z: bz, w, h: w / f.ar, up: [0, 0], down: [1e9, 1e9], flipAt: null, back: null, maidUp: null, r: 0 }); boards.push(b); return b; };
    const tgt = b => [b.x, TOP + (b.h + 1.5) / 2, b.z];           // 注視布景板的正中央（含外框）
    const boxOf = b => [(b.w + 3) * 1.03 * KMAX, (b.h + 2.4) * KMAX];     // 布景板含外框的寬高；斜著看邊緣會大一點，多留 3%
    const view = (tg, az, el, pl, k, fv) => orbit(tg, az, el, 40, fv || fov, pl[0] / k, pl[1], pl[2]);                 // k＝推近的比例（推到 KMAX 時剛好填滿空位）
    stops.push({ id: bid, t: t, tArr: t + 3.0 });
    if (!multi) {
      const b = board(bid, cx, st.w), bx = boxOf(b), pl = place(bx[0], bx[1], st.side, (Q ? .94 : .52) * 1.03, !!b.ch);
      fly(view(tgt(b), st.az, el0, pl, .96), 3.0); sweeps.push(t);
      b.up = [t - 1.0, t - .05]; b.maidUp = [t - .45, t + .3];
      caps.push({ id: bid, t0: t - .15, t1: t + 6.0, kind: 'stop', no: si + 1, rid: bid, side: st.side });
      add(6.5, view(tgt(b), st.az * .5, el1, pl, KMAX, fov - 1), { lin: true });
      b.down = [t + .15, t + .85];
    } else {
      // 本館：兩塊雙面布景板。鏡頭在兩塊之間橫移，中途翻面
      const off = (st.w + st.gap) / 2, L = board(st.rooms[0], cx - off, st.w), R = board(st.rooms[1], cx + off, st.w);
      R.back = mk(st.rooms[2]); L.back = mk(st.rooms[3]);
      const mid = [cx, TOP + (L.h + 1.5) / 2, bz], both = 2 * st.w + st.gap, bx = boxOf(L);
      const plW = place((both + 3) * 1.02 * KMAX, bx[1], st.side, (Q ? .96 : .62) * 1.02, false);       // 兩塊一起看
      const plR = place(bx[0], bx[1], st.side, (Q ? .94 : .52) * 1.03, true);                             // 一次看一塊（四個房間用同一個取景，鏡頭只做橫移）
      const sh = (b, az, k) => view(tgt(b), az, el1 + 1, plR, k);
      fly(view(mid, st.az * .4, el0 + 2, plW, .97), 3.0); sweeps.push(t);
      L.up = [t - 1.0, t - .05]; R.up = [t - .8, t + .15];
      caps.push({ id: bid, t0: t - .15, t1: t + 2.3, kind: 'stop', no: si + 1, bid, side: st.side });
      add(2.5, view(mid, st.az * .2, el0 + 1, plW, 1.03), { lin: true });
      const seg = (b, rid, az0, az1, move, hold) => { add(move, sh(b, az0, .97)); caps.push({ id: bid + ':' + rid, t0: t - .4, t1: t + hold - .3, kind: 'room', no: si + 1, rid, side: st.side }); add(hold, sh(b, az1, 1.04), { lin: true }); };
      seg(L, st.rooms[0], st.az, st.az * .5, 1.3, 3.9);
      R.maidUp = [t + .5, t + 1.2];
      seg(R, st.rooms[1], -st.az * .3, -st.az * .8, 1.5, 3.9);
      R.flipAt = [t - .05, t + .95]; L.flipAt = [t + .25, t + 1.25];
      add(1.0, sh(R, -st.az * .9, 1.0), { lin: true });
      caps.push({ id: bid + ':' + st.rooms[2], t0: t - .3, t1: t + 3.5, kind: 'room', no: si + 1, rid: st.rooms[2], side: st.side });
      add(3.8, sh(R, -st.az * .4, 1.04), { lin: true });
      L.maidUp = [t + .9, t + 1.6]; L.maidBack = true;
      seg(L, st.rooms[3], st.az * .4, st.az, 1.5, 3.9);
      L.down = [t + .15, t + .85]; R.down = [t + .25, t + .95];
    }
  });

  // 結尾：拉回全景停住（顯示結束卡片）；按「回到地圖」才播最後一段：翻回正面、回到正上方，交還給官網地圖
  const E2 = orbit([0, TOP, lerp(2, -1, P)], lerp(-5, 0, P), lerp(48, 55, P), 150, lerp(30, 34, P), lerp(FULLW / .95, BW * .6, P), 0, lerp(.03, .1, P));
  fly(E2, 3.2);
  caps.push({ id: 'end', t0: t - .6, t1: t + 1e6, kind: 'end' });
  const total = t;
  add(.9, F2);
  const unflip = [t - .55, t + 1.3];
  add(1.2, F1, { lin: true });
  add(1.6, S0);
  return { shots, boards, caps, stops, sweeps, flip, unflip, total, tClose: t, S0, P, Q };
}
function camAt(T) {
  const sh = S.tl.shots; let s = sh[sh.length - 1];
  if (T <= sh[0].t0) return sh[0].a.slice();
  for (let i = 0; i < sh.length; i++) if (T < sh[i].t1) { s = sh[i]; break; }
  const u = clamp((T - s.t0) / (s.t1 - s.t0)), e = s.lin ? u * u * (3 - 2 * u) : s5(u), c = s.a.map((v, j) => lerp(v, s.b[j], e));      // 停留時的慢推（lin）起迄速度也是 0，跟前後的飛行接得起來
  if (s.arc) { const k = Math.sin(PI * e); c[1] += s.arc * k; c[6] += (s.fovUp || 0) * k; }
  return c;
}

/* ───────────────────────── 每一格 ───────────────────────── */
function frame(now) {
  if (!S || !SATour.active) return;
  S.raf = requestAnimationFrame(frame);
  if (document.hidden) { S.last = now; return; }
  const raw = Math.max(0, now - S.last), dt = Math.min(.1, raw / 1000); S.last = now; S.time += dt; S.rawMs = Math.min(raw, 500);
  const tl = S.tl;
  // 時間軸：自動前進；使用者滾動或拖動之後先停一下再接著走
  if (S.closing) S.T = Math.min(tl.tClose, S.T + dt);
  else if (S.playing && now > S.holdUntil && S.ready && !S.fading) S.T = Math.min(tl.total, S.T + dt);
  const k = 1 - Math.exp(-dt * 6.5), step = clamp((S.T - S.Ts) * k, -dt * 16, dt * 16);
  S.Ts += step; if (Math.abs(S.T - S.Ts) < .0004) S.Ts = S.T;
  if (S.mode === 'gl') { if (G && !G.lost && !S.giveUp) draw(S.Ts, dt); else { toFlat(); S.capShown = null; } }
  overlay(S.Ts);
  if (S.closing && S.Ts >= tl.tClose - .02) finish();
}
function draw(T, dt) {
  const g = G, gl = g.gl, U = g.U, tl = S.tl, cv = DOM.gl;
  const W = cv.clientWidth || innerWidth, H = cv.clientHeight || innerHeight, asp = W / H;
  const pr = S.pr; if (cv.width !== Math.round(W * pr) || cv.height !== Math.round(H * pr)) { cv.width = Math.round(W * pr); cv.height = Math.round(H * pr); }
  gl.viewport(0, 0, cv.width, cv.height);
  // ---- 鏡頭（照舊站的做法：容納寬度 → 閒置微晃 → 滑鼠視差 → 鏡頭偏移）
  const c = camAt(T), free = ss(.4, 1.5, T) * (1 - ss(tl.tClose - 1.5, tl.tClose - .4, T));        // 開場與交還時不加任何晃動與柔焦，畫面才跟官網地圖對得上
  const fov = c[6];
  let eye = [c[0], c[1], c[2]]; const tgt = [c[3], c[4], c[5]];
  if (c[7] > 0) { const need = c[7] / (2 * Math.tan(fov * PI / 360) * asp), d = Math.hypot(eye[0] - tgt[0], eye[1] - tgt[1], eye[2] - tgt[2]); if (need > d) eye = eye.map((v, i) => tgt[i] + (v - tgt[i]) * need / d); }
  const fd = Math.hypot(eye[0] - tgt[0], eye[1] - tgt[1], eye[2] - tgt[2]);
  if (!A.RM) { eye[0] += Math.sin(S.time * .21) * fd * .0022 * free; eye[1] += Math.cos(S.time * .17) * fd * .0015 * free; }
  let V = look(eye, tgt);
  if (A.FINE && !A.RM) {
    S.parX += (S.px - S.parX) * (1 - Math.exp(-dt * 2.5)); S.parY += (S.py - S.parY) * (1 - Math.exp(-dt * 2.5));
    eye = eye.map((v, i) => v + V.right[i] * S.parX * fd * .014 * free - V.up[i] * S.parY * fd * .009 * free); V = look(eye, tgt);
  }
  const Pm = persp(fov, asp, 1, 4000); Pm[8] = -c[8] * free; Pm[9] = -c[9] * free;
  const VP = mul(Pm, V.m); S.VP = VP; S.eye = eye; S.vw = W; S.vh = H;
  gl.uniformMatrix4fv(U.uVP, false, VP); gl.uniform3f(U.uCam, eye[0], eye[1], eye[2]); const HZ = (S && S.night) ? HAZE_N : HAZE; gl.uniform3f(U.uFog, HZ[0], HZ[1], HZ[2]); gl.uniform1f(U.uNight, (S && S.night) ? 1 : 0);
  S.fogD = lerp(.00016, .0010, ss(70, 25, eye[1])) * free;         // 鏡頭越低，遠處越有霧
  gl.uniform1f(U.uFar, free);
  // ---- 布景板目前升起多少（也決定地面要不要柔焦）
  let rise = 0;
  for (const b of tl.boards) { b.r = backOut(ramp(b.up[0], b.up[1], T)) * (1 - s5(ramp(b.down[0], b.down[1], T))); rise = Math.max(rise, clamp(b.r)); }
  gl.uniform1f(U.uFocus, fd); gl.uniform1f(U.uFocusR, lerp(150, 44, rise)); gl.uniform1f(U.uBlur, lerp(.22, .8, rise) * free);
  // 畫的順序：先畫不透明的（由近到遠：布景板 → 地圖板 → 地板 → 天空），被擋住的地方就不必算；半透明的影子與立繪最後畫
  gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
  // ---- 布景板（厚板，從板面升上來；本館的兩塊會繞直軸翻面）
  const items = [];
  for (const b of tl.boards) {
    if (b.r <= .001) { if (g.tex[b.key]) b.fade = 1; if (b.back && g.tex[b.back.key]) b.back.fade = 1; continue; }
    const y0 = TOP - (b.h + 2.4) * (1 - b.r), tilt = (1 - clamp(b.r)) * 10 * RAD, ct = Math.cos(tilt), st = Math.sin(tilt);
    const ph = b.flipAt ? s5(ramp(b.flipAt[0], b.flipAt[1], T)) * PI : 0, cph = Math.cos(ph), sph = Math.sin(ph);     // 正面的法線＝(−sph, 0, cph)
    b.cph = cph;
    // 板上一點：lx 左右、ly 高度、ln 沿法線（正＝正面那一側）。升起途中微微後仰
    const pt = (lx, ly, ln) => { const n = ln - ly * st; return [b.x + lx * cph - n * sph, y0 + ly * ct, b.z + lx * sph + n * cph]; };
    const rect = (m, ln, lo) => { const hw = b.w / 2 + m, top = b.h + m, bot = lo == null ? -m : lo; return [pt(-hw, top, ln), pt(hw, top, ln), pt(hw, bot, ln), pt(-hw, bot, ln)]; };
    const shade = lerp(.8, 1, Math.abs(cph)), M1 = 1.5, M2 = .9, LO = -4;
    for (const s of [1, -1]) {                                     // 兩面：深藍外框 → 米白襯紙 → 場景圖
      const face = s > 0 ? b : b.back, tx = face && g.tex[face.key];
      quad(rect(M1, s * BT, LO), null, { mode: 2, col: rgba(NAVY), shade });
      if (!face) continue;
      quad(rect(M2, s * (BT + .03), LO), null, { mode: 2, col: rgba(CREAM), shade });
      if (tx) { face.fade = Math.min(1, face.fade + dt * 2.6); quad(rect(0, s * (BT + .06), 0), tx, { mode: 0, shade, alpha: face.fade, uv: s > 0 ? UV01 : [1, 0, 0, 1] }); }
    }
    { const hw = b.w / 2 + M1, top = b.h + M1, col = rgba(NAVY);  // 側面與頂面（看得到厚度，翻面時不會變成一條線）
      quad([pt(-hw, top, BT), pt(-hw, top, -BT), pt(-hw, LO, -BT), pt(-hw, LO, BT)], null, { mode: 2, col, shade: .78 });
      quad([pt(hw, top, BT), pt(hw, top, -BT), pt(hw, LO, -BT), pt(hw, LO, BT)], null, { mode: 2, col, shade: .78 });
      quad([pt(-hw, top, BT), pt(hw, top, BT), pt(hw, top, -BT), pt(-hw, top, -BT)], null, { mode: 2, col, shade: 1.25 }); }
    // 站在旁邊的小希：正面的站一位、背面的站一位（各自的房間有立繪才有）
    const side = -sph * (eye[0] - b.x) + cph * (eye[2] - b.z) > 0 ? b : b.back;
    if (side && side.ch && b.maidUp && (side === b ? !b.maidBack : b.maidBack)) {
      const ch = side.ch, mt = g.tex['maid_' + ch.src];
      const m = s5(ramp(b.maidUp[0], b.maidUp[1], T)) * (1 - s5(ramp(b.down[0] - .15, b.down[0] + .25, T))) * (b.flipAt && !b.maidBack ? 1 - s5(ramp(b.flipAt[0] - .55, b.flipAt[0] - .15, T)) : 1);   // 小希改淡入淡出閃現，不再立牌翻起
      if (mt && m > .01) {
        const inn = STOPS[b.bid].side === 'l' ? -1 : 1, mh = b.h * .8, mw = mh * (ch.ar || .52);        // 站在靠文字的那一側，不會被畫面邊緣切掉
        items.push({ tex: mt, g: [b.x + inn * (b.w * .5 - mw * (tl.Q ? .4 : .08)), TOP, b.z + 4.4], mw, mh, m });
      }
    }
  }
  // ---- 地圖板（厚板）：繞東西向中軸翻面，靠鏡頭的南緣抬起、往北翻過去；開場翻到背面（平面圖），結尾翻回來
  const f = s5(ramp(tl.flip[0], tl.flip[1], T)) * (1 - s5(ramp(tl.unflip[0], tl.unflip[1], T)));
  const th = f * PI, cs = Math.cos(th), sn = Math.sin(th), X = BW / 2, Z = BD / 2, XO = X + FR, ZO = Z + FR;
  const cy = HT * Math.abs(cs) + (ZO + .4) * sn;
  const p = (x, yl, zl) => [x, cy + yl * cs + zl * sn, zl * cs - yl * sn];
  for (const s of [1, -1]) {                                       // 兩面：s＝1 正面（鳥瞰圖），s＝−1 背面（平面圖）
    const y = s * HT, zz = s * Z;                                  // 背面翻過來之後，平面圖的北邊要在世界的北邊，所以南北對調
    quad([p(-X, y, -zz), p(X, y, -zz), p(X, y, zz), p(-X, y, zz)], s > 0 ? g.tex.map : g.tex.plan, { mode: 1 });
    const fr = g.tex.frame, sd = lerp(1, .93, sn);
    quad([p(-X, y, -Z), p(X, y, -Z), p(XO, y, -ZO), p(-XO, y, -ZO)], fr, { mode: 1, shade: sd });
    quad([p(-X, y, Z), p(X, y, Z), p(XO, y, ZO), p(-XO, y, ZO)], fr, { mode: 1, shade: sd });
    quad([p(-X, y, -Z), p(-X, y, Z), p(-XO, y, ZO), p(-XO, y, -ZO)], fr, { mode: 1, shade: sd });
    quad([p(X, y, -Z), p(X, y, Z), p(XO, y, ZO), p(XO, y, -ZO)], fr, { mode: 1, shade: sd });
  }
  quad([p(-XO, HT, ZO), p(XO, HT, ZO), p(XO, -HT, ZO), p(-XO, -HT, ZO)], null, { mode: 2, col: rgba((S && S.night) ? EDGE_N : EDGE), shade: 1.05 });      // 四個側面
  quad([p(-XO, HT, -ZO), p(XO, HT, -ZO), p(XO, -HT, -ZO), p(-XO, -HT, -ZO)], null, { mode: 2, col: rgba((S && S.night) ? EDGE_N : EDGE), shade: 1.05 });
  quad([p(-XO, HT, -ZO), p(-XO, HT, ZO), p(-XO, -HT, ZO), p(-XO, -HT, -ZO)], null, { mode: 2, col: rgba((S && S.night) ? EDGE_N : EDGE), shade: .85 });
  quad([p(XO, HT, -ZO), p(XO, HT, ZO), p(XO, -HT, ZO), p(XO, -HT, -ZO)], null, { mode: 2, col: rgba((S && S.night) ? EDGE_N : EDGE), shade: .85 });
  // ---- 舞台地板。地板比板面低一點，從正上方看會縮小一點點；花紋先放大 ff 倍，開場時木條的接縫才會跟官網木框落在同一條線上
  const ff = 1 + TOP / (tl.S0[1] - TOP);
  { const TILE = PLANK * 9, e0 = BW / 2 + FR, u0 = -e0 / TILE, u1 = (1400 / ff - e0) / TILE, v1 = 1400 / TILE;      // 左右對稱
    quad(flat(0, -1400, 1400, 1400, 0), g.tex.wood, { mode: 4, uv: [u0, -v1, u1, v1] });
    quad(flat(-1400, -1400, 0, 1400, 0), g.tex.wood, { mode: 4, uv: [u1, -v1, u0, v1] }); }
  // ---- 天空（依仰角上色，跟著鏡頭走）：畫在最遠處，只補沒被擋住的地方
  gl.depthMask(false);
  { const dy = tgt[1] - eye[1], pitch = Math.asin(dy / Math.hypot(eye[0] - tgt[0], dy, eye[2] - tgt[2])), ty = Math.tan(fov * PI / 360);
    const top = (pitch + Math.atan(ty * (1 + Pm[9]))) / (PI / 2), bot = (pitch - Math.atan(ty * (1 - Pm[9]))) / (PI / 2);
    gl.uniformMatrix4fv(U.uVP, false, IDENT); quad([[-1, 1, 1], [1, 1, 1], [1, -1, 1], [-1, -1, 1]], null, { mode: 5, uv: [0, top, 1, bot] }); gl.uniformMatrix4fv(U.uVP, false, VP); }
  // ---- 以下都是半透明：不寫深度，照順序疊上去
  if (free < .999) { const k = BD / A.C.map.height * ff, a = 1 - free, e0 = (BW / 2 + FR) * ff, T1 = -BD / 2 * ff, B1 = BD / 2 * ff, c1 = S.night ? [.30, .22, .135, 1] : [.541, .373, .220, 1], c2 = S.night ? [.21, .155, .095, 1] : [.420, .290, .169, 1];     // 官網木框的上緣飾板、踢腳板：開場時畫在同樣位置，鏡頭一動就淡掉
    for (const sd of [-1, 1]) { const x0 = sd < 0 ? -1400 : e0, x1 = sd < 0 ? -e0 : 1400;
      quad(flat(x0, T1, x1, T1 + 150 * k, .01), null, { mode: 2, col: c1, alpha: a }); quad(flat(x0, T1 + 138 * k, x1, T1 + 150 * k, .012), null, { mode: 2, col: c2, alpha: a });
      quad(flat(x0, B1 - 200 * k, x1, B1, .01), null, { mode: 2, col: c1, alpha: a }); quad(flat(x0, B1 - 200 * k, x1, B1 - 188 * k, .012), null, { mode: 2, col: c2, alpha: a }); } }
  { const ez = ZO * Math.abs(cs) + HT * sn, hg = cy - HT, a = lerp(.46, .26, sn) * free;                     // 地圖板落在地板上的影子
    quad(flat(-XO - 5 - hg * .06, -ez - 5 - hg * .06, XO + 7 + hg * .1, ez + 8 + hg * .16, .03), null, { mode: 6, col: [.15, .09, .04, a], soft: [(16 + hg * .5) / (2 * XO + 12), (16 + hg * .5) / (2 * ez + 13)] }); }
  for (const s of [1, -1]) {                                       // 木框落在圖上的影子（官網地圖兩側也有）
    const y = s * (HT + .03), q = 26 / 200 * FR, col = rgba(NAVY, .16);
    quad([p(-X, y, -Z), p(-X, y, Z), p(-X + q, y, Z - q), p(-X + q, y, -Z + q)], null, { mode: 2, col });
    quad([p(X, y, -Z), p(X, y, Z), p(X - q, y, Z - q), p(X - q, y, -Z + q)], null, { mode: 2, col });
    quad([p(-X, y, -Z), p(X, y, -Z), p(X - q, y, -Z + q), p(-X + q, y, -Z + q)], null, { mode: 2, col, alpha: free });
    quad([p(-X, y, Z), p(X, y, Z), p(X - q, y, Z - q), p(-X + q, y, Z - q)], null, { mode: 2, col, alpha: free });
  }
  for (const b of tl.boards) if (b.r > .01) {                      // 布景板貼在板面上的影子
    const hw = (b.w * .5 + 1.2) * lerp(.25, 1, Math.abs(b.cph == null ? 1 : b.cph)) + 1.6;
    quad(flat(b.x - hw, b.z - 2.2, b.x + hw + 1.2, b.z + 5.2, TOP + .05), null, { mode: 6, col: [.1, .08, .2, .46 * clamp(b.r)], soft: [3.2 / hw, .8] });
  }
  items.forEach(it => it.d = Math.hypot(it.g[0] - eye[0], it.g[1] - eye[1], it.g[2] - eye[2])); items.sort((a, b) => b.d - a.d);     // 立繪由遠到近
  for (const it of items) {
    const rx = V.right[0], rz = V.right[2], l = Math.hypot(rx, rz) || 1, ux = rx / l, uz = rz / l, hw = it.mw / 2, hh = it.mh, y = it.g[1];
    quad(flat(it.g[0] - hw * 1.15, it.g[2] - 1.5, it.g[0] + hw * 1.15, it.g[2] + 2.1, y + .08), null, { mode: 3, col: [.1, .08, .2, .4 * clamp(it.m)] });
    quad([[it.g[0] - ux * hw, y + hh, it.g[2] - uz * hw], [it.g[0] + ux * hw, y + hh, it.g[2] + uz * hw], [it.g[0] + ux * hw, y, it.g[2] + uz * hw], [it.g[0] - ux * hw, y, it.g[2] - uz * hw]], it.tex, { mode: 0, alpha: clamp(it.m) });
  }
  gl.depthMask(true);
  S.flipAmt = f; S.rise = rise;
  // 太慢就降解析度（照舊站的做法）；降到底還是很慢就改用平面版
  S.accMs += S.rawMs || 0; S.accN++;
  if (S.accN >= 45 && !SOFT_OK) {
    const avg = S.accMs / S.accN; S.accMs = S.accN = 0;
    if (S.frames > 40 && avg > 24 && S.pr > .75) { S.pr = Math.max(.75, S.pr * .82); S.slow = 0; }
    else if (avg > 70) { if (++S.slow >= 2) S.giveUp = true; } else S.slow = 0;
  }
  S.frames++;
}
function project(p) { const m = S.VP, x = m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], y = m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]; return w <= 0.01 ? null : [(x / w * .5 + .5) * S.vw, (-y / w * .5 + .5) * S.vh, w]; }

/* ───────────────────────── 疊在上面的文字與操作 ───────────────────────── */
const CSS = `
#tour{position:fixed;inset:0;z-index:28;opacity:0;overflow:hidden;background:#a8794a;touch-action:none;user-select:none;-webkit-user-select:none}
#tour[hidden]{display:none}
#tour canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#tourFx{pointer-events:none}
.t-vig{position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse 120% 105% at 50% 46%,transparent 58%,rgba(34,41,90,.3) 100%)}
.t-sweep{position:absolute;top:-4vh;bottom:-4vh;left:0;width:2px;pointer-events:none;opacity:0;background:linear-gradient(to bottom,transparent,#F9E6B8 18%,#F9E6B8 82%,transparent);box-shadow:0 0 22px 4px rgba(249,230,184,.55)}
.t-lab{position:absolute;left:0;top:0;padding:3px 12px;border:2px solid #22295a;border-radius:8px;background:#FBF6EE;color:#2B3158;font:700 15px/1.4 var(--serif);white-space:nowrap;box-shadow:0 3px 0 #22295a;pointer-events:none;opacity:0;will-change:transform,opacity}
/* 文字卡：沿用官網的紙卡樣式 */
.t-card{position:absolute;box-sizing:border-box;padding:20px 24px 22px;border:2px solid #22295a;border-radius:16px;background:#FBF6EEf5;box-shadow:0 5px 0 #22295a,0 18px 44px #1c235044;color:#2B3158;opacity:0;visibility:hidden;transition:opacity .28s,visibility 0s .28s}
.t-card.is-in{opacity:1;visibility:visible;transition:opacity .35s,visibility 0s}
.t-card .t-k{margin:0;font:600 12px/1.3 var(--en);letter-spacing:.28em;color:#34417A}
.t-card h2{margin:10px 0 0;font:700 clamp(30px,3.5vw,46px)/1.16 var(--serif);letter-spacing:.08em;color:#2B3158}
.t-card .t-ln{display:block;overflow:hidden;padding-bottom:.06em}.t-card .t-ln>i{display:block;font-style:normal;transform:translateY(108%);transition:transform .7s cubic-bezier(.16,1,.3,1) .08s}
.t-card.is-in .t-ln>i{transform:none}
.t-card .t-rv{opacity:0;transform:translateY(10px);transition:opacity .5s ease,transform .6s cubic-bezier(.16,1,.3,1);transition-delay:calc(var(--d,0)*1ms)}
.t-card.is-in .t-rv{opacity:1;transform:none}
.t-card .t-r{display:inline-block;margin:12px 0 0;padding:2px 12px;border:1.5px solid #22295a;border-radius:999px;background:#fff;font:700 13px/1.6 var(--sans);letter-spacing:.04em}
.t-card .t-l{margin:12px 0 0;font:500 clamp(16px,1.3vw,18.5px)/1.75 var(--serif)}
.t-card .btn{margin-top:16px;min-height:42px;font-size:15px}
.t-card .t-rule{display:flex;align-items:center;gap:12px;margin:12px 0 0;color:#D2A64A}
.t-card .t-rule::before,.t-card .t-rule::after{content:"";height:1.5px;flex:1;background:#D2A64A}
.t-card .t-rule svg{width:14px;height:14px;flex:none}
#tCap{width:min(31vw,max(410px,min(26vw,540px)));top:50%;transform:translateY(-46%)}
#tCap.l{left:max(4vw,26px)}#tCap.r{right:max(4vw,26px)}
#tTitle,#tEnd{left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translateX(-50%);width:max-content;max-width:min(600px,calc(100vw - 32px));text-align:center}
#tTitle{display:flex;align-items:center;gap:16px;text-align:left;padding:14px 26px 16px 18px}
#tTitle img{width:66px;height:auto;flex:none;mix-blend-mode:multiply;display:block}
#tTitle h2{margin-top:5px;font-size:clamp(24px,2.5vw,32px)}#tTitle .t-l{margin-top:5px;font-size:15px;line-height:1.6}
#tEnd{width:min(540px,calc(100vw - 32px))}
#tEnd .t-acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px}#tEnd .btn{margin-top:0}
/* 操作列 */
.t-ctl{position:absolute;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:10px;width:min(720px,calc(100vw - 170px));box-sizing:border-box;padding:8px 18px 8px 10px;border:2px solid #22295a;border-radius:999px;background:#FBF6EEf5;box-shadow:0 4px 0 #22295a}
.t-ctl button{flex:none;width:40px;height:40px;display:grid;place-items:center;border:2px solid #22295a;border-radius:50%;background:#fff;color:#2B3158;box-shadow:0 2px 0 #22295a;padding:0;cursor:pointer}
.t-ctl button:active{transform:translateY(2px);box-shadow:none}
.t-ctl button.quiet:focus-visible{outline:none}
.t-ctl button#tPlay{background:#34417A;color:#fff}
.t-ctl svg{width:16px;height:16px;fill:currentColor}
.t-now{flex:none;min-width:8.6em;font:700 13px/1.2 var(--sans);color:#34417A;white-space:nowrap}
.t-rail{position:relative;flex:1;height:40px;cursor:pointer;touch-action:none}
.t-rail::before{content:"";position:absolute;left:0;right:0;top:50%;height:3px;margin-top:-1.5px;border-radius:2px;background:#22295a2e}
.t-rail i{position:absolute;left:0;top:50%;height:3px;margin-top:-1.5px;border-radius:2px;background:#34417A;width:0}
.t-rail b{position:absolute;top:50%;width:12px;height:12px;box-sizing:border-box;margin:-6px 0 0 -6px;border:2px solid #22295a;border-radius:50%;background:#fff}
.t-rail b.on{background:#D2A64A}
.t-rail s{position:absolute;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;color:#D2A64A;text-decoration:none;filter:drop-shadow(0 1px 0 #22295a)}
.t-rail s svg{width:22px;height:22px}
.t-hint,.t-load{position:absolute;left:50%;transform:translateX(-50%);padding:6px 16px;border-radius:999px;background:#2B3158e0;color:#fff;font-size:13px;letter-spacing:.06em;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .4s}
.t-hint{top:76px}.t-load{top:50%;margin-top:-16px}
.t-hint.on,.t-load.on{opacity:1}
.t-fade{position:absolute;inset:0;background:#131A3A;opacity:0;pointer-events:none;z-index:60}
.t-flat{position:absolute;left:50%;top:86px;transform:translateX(-50%);width:min(520px,calc(100vw - 32px));border:2px solid #22295a;border-radius:12px;box-shadow:0 5px 0 #22295a;overflow:hidden;background:#e8d9c3;aspect-ratio:16/9;opacity:0;transition:opacity .4s}
.t-flat img{width:100%;height:100%;object-fit:cover;display:block}.t-flat.on{opacity:1}
#tour.flat{background:transparent;pointer-events:none}#tour.flat>*{pointer-events:auto}#tour.flat .t-vig,#tour.flat .t-sweep,#tour.flat .t-labs,#tour.flat .t-hint,#tour.flat .t-load{pointer-events:none}
#tour.sheet #tCap,#tour.flat #tCap{top:auto;bottom:calc(88px + env(safe-area-inset-bottom));left:50%;right:auto;transform:translateX(-50%);width:min(560px,calc(100vw - 24px))}
@media (max-width:820px){
  #tCap{padding:14px 16px 16px}#tour.sheet #tCap,#tour.flat #tCap{bottom:calc(84px + env(safe-area-inset-bottom))}
  .t-card h2{font-size:clamp(26px,7.4vw,34px);margin-top:8px}.t-card .t-l{font-size:15px;line-height:1.65;margin-top:8px}.t-card .t-r{margin-top:8px}.t-card .btn{margin-top:12px;min-height:40px}
  #tTitle,#tEnd{bottom:calc(84px + env(safe-area-inset-bottom))}#tTitle{left:12px;right:12px;transform:none;width:auto;max-width:none;padding:12px 16px 14px 12px;gap:12px}#tTitle img{width:54px}#tEnd{padding:16px 16px 18px}
  .t-ctl{left:12px;right:76px;width:auto;transform:none;gap:6px;padding:6px 16px 6px 7px}.t-now{display:none}
  .t-ctl button{width:36px;height:36px}.t-rail{height:36px}.t-rail b{width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-width:1.5px}.t-rail s,.t-rail s svg{width:18px;height:18px}.t-rail s{margin:-9px 0 0 -9px}
  body[data-state=tour] #bgmBtn{bottom:calc(17px + env(safe-area-inset-bottom))}
  .t-lab{font-size:13px;padding:2px 9px}
}
/* 矮的直式畫面（手機開著網址列）：文字卡收緊，空間留給布景板 */
@media (max-height:720px){
  #tour.sheet #tCap{padding:12px 14px 14px;width:calc(100vw - 16px)}
  #tour.sheet #tCap h2{margin-top:6px;font-size:24px}#tour.sheet #tCap .t-r{margin-top:6px;font-size:12px}
  #tour.sheet #tCap .t-l{margin-top:6px;font-size:14px;line-height:1.55}#tour.sheet #tCap .btn{margin-top:10px;min-height:36px;font-size:14px}
}
@media (max-height:600px){#tour.sheet #tCap .t-k{display:none}#tour.sheet #tCap h2{margin-top:0;font-size:22px}}
/* 橫拿的手機 */
@media (max-height:520px){#tCap{top:auto;bottom:80px;transform:none;padding:12px 16px;width:min(40vw,330px)}.t-card h2{font-size:23px;margin-top:6px}.t-card .t-r{margin-top:6px}.t-card .t-l{font-size:14px;line-height:1.5;margin-top:6px}.t-card .btn{margin-top:10px;min-height:36px}#tTitle,#tEnd{bottom:74px}}
@media (max-height:420px){#tCap .t-k{display:none}#tCap h2{margin-top:0;font-size:21px}#tCap .t-l{font-size:13.5px}#tCap .btn{margin-top:8px;min-height:34px;font-size:14px}}
`;
const ICON = {
  prev: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h2v12H3zM14 2v12L6 8z"/></svg>', next: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11 2h2v12h-2zM2 2v12l8-6z"/></svg>',
  play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2v12l10-6z"/></svg>', pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1c.7 6.6 4.3 10.3 11 11-6.7.7-10.3 4.4-11 11-.7-6.6-4.3-10.3-11-11C7.7 11.3 11.3 7.6 12 1Z"/></svg>'
};
function buildDOM() {
  if (DOM) return;
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const el = document.createElement('div'); el.id = 'tour'; el.hidden = true; el.setAttribute('role', 'region');
  el.innerHTML = `<canvas id="tourGl" aria-hidden="true"></canvas><canvas id="tourFx" aria-hidden="true"></canvas><div class="t-vig"></div><div class="t-sweep"></div>
    <div class="t-labs" aria-hidden="true"></div><div class="t-flat" aria-hidden="true"><img alt=""></div>
    <div class="t-card" id="tTitle"></div><div class="t-card" id="tCap" aria-live="polite"></div><div class="t-card" id="tEnd"></div>
    <div class="t-hint"></div><div class="t-load"></div><div class="t-fade"></div>
    <div class="t-ctl"><button id="tPrev" type="button">${ICON.prev}</button><button id="tPlay" type="button"></button><button id="tNext" type="button">${ICON.next}</button><span class="t-now"></span><div class="t-rail" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"><i></i><s>${ICON.star}</s></div></div>`;
  document.body.append(el);
  const q = s => el.querySelector(s);
  DOM = { root: el, gl: q('#tourGl'), fx: q('#tourFx'), vig: q('.t-vig'), sweep: q('.t-sweep'), labs: q('.t-labs'), title: q('#tTitle'), cap: q('#tCap'), end: q('#tEnd'), hint: q('.t-hint'), load: q('.t-load'), ctl: q('.t-ctl'), prev: q('#tPrev'), play: q('#tPlay'), next: q('#tNext'), now: q('.t-now'), rail: q('.t-rail'), bar: q('.t-rail i'), star: q('.t-rail s'), flat: q('.t-flat'), flatImg: q('.t-flat img'), fade: q('.t-fade'), labEls: {}, dots: [] };
  DOM.prev.addEventListener('click', () => jump(-1)); DOM.next.addEventListener('click', () => jump(1));
  DOM.play.addEventListener('click', () => { if (!S || S.closing) return; if (S.T >= S.tl.total - .05) { restart(); return; } S.playing = !S.playing; S.holdUntil = 0; syncCtl(); });
  DOM.rail.addEventListener('pointerdown', e => { if (!S || S.closing) return; const r = DOM.rail.getBoundingClientRect(), set = ev => { if (S.fading) return; seek(clamp((ev.clientX - r.left) / r.width) * S.tl.total, true); }; const t0 = clamp((e.clientX - r.left) / r.width) * S.tl.total; if (Math.abs(t0 - S.T) > 3) fadeSeek(t0); else set(e); const up = () => { removeEventListener('pointermove', set); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); }; addEventListener('pointermove', set); addEventListener('pointerup', up); addEventListener('pointercancel', up); e.preventDefault(); });
  DOM.rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.stopPropagation(); e.preventDefault(); seek(S.T + (e.key === 'ArrowRight' ? 3 : -3), true); } });
  el.addEventListener('click', e => { const a = e.target.closest('[data-tour]'); if (!a) return; if (a.dataset.tour === 'again') restart(); else if (a.dataset.tour === 'close') close(); });
  // 滾輪、觸控拖動：自己控制前進後退
  el.addEventListener('wheel', e => { if (!S || S.closing) return; e.preventDefault(); const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY; seek(S.T + clamp(d, -240, 240) * .009, true); }, { passive: false });
  let drag = null;
  el.addEventListener('pointerdown', e => { if (!S || e.target.closest('button,.t-ctl,.t-card')) return; drag = { x: e.clientX, y: e.clientY, T: S.T, moved: false }; });
  addEventListener('pointermove', e => { if (S && e.pointerType === 'mouse') { S.px = e.clientX / innerWidth * 2 - 1; S.py = e.clientY / innerHeight * 2 - 1; } if (!drag || !S || S.closing || e.pointerType === 'mouse') return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 8) drag.moved = true; if (drag.moved) seek(drag.T - (Math.abs(dx) > Math.abs(dy) ? dx : dy) * .035, true); });
  addEventListener('pointerup', () => { drag = null; }); addEventListener('pointercancel', () => { drag = null; });
  addEventListener('keydown', e => {
    if (DOM.play.classList.contains('quiet')) DOM.play.classList.remove('quiet');
    if (!S || !SATour.active || S.closing || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); jump(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); jump(-1); }
    else if (e.key === ' ' && !(e.target.closest && e.target.closest('button,a,input'))) { e.preventDefault(); DOM.play.click(); }
    else if (e.key === 'Home') { e.preventDefault(); fadeSeek(0); }
  });
  addEventListener('resize', () => { if (S && SATour.active) { clearTimeout(S.rz); S.rz = setTimeout(relayout, 140); } });
}
function seek(T, user) { if (!S || S.closing) return; S.T = clamp(T, 0, S.tl.total); if (user) { S.holdUntil = performance.now() + 1500; S.touched = true; hint(false); } }
function fadeSeek(T) {           // 跳到另一個時間點：快速淡出→跳過去→淡入，不快轉／倒帶
  if (!S || S.closing || S.fading) return;
  T = clamp(T, 0, S.tl.total);
  if (Math.abs(T - S.T) < .01) return;
  S.fading = true; S.touched = true; hint(false);
  A.gsap.to(DOM.fade, { opacity: 1, duration: .25, ease: 'power1.in', onComplete() {
    if (!S) return;
    S.T = S.Ts = T; S.capShown = null; S.capTok++; S.holdUntil = performance.now() + 500; syncCtl();
    A.gsap.to(DOM.fade, { opacity: 0, duration: .45, ease: 'power1.out', onComplete() { if (S) S.fading = false; } });
  } });
}
function jump(dir) {             // 上一站／下一站
  if (!S || S.closing) return;
  const tl = S.tl; let i = -1; tl.stops.forEach((s, k) => { if (S.T >= s.tArr - .6) i = k; });
  const n = dir > 0 ? i + 1 : (i >= 0 && S.T > tl.stops[i].tArr + 2.2 ? i : i - 1);
  fadeSeek(n >= tl.stops.length ? tl.total : (n < 0 ? 0 : tl.stops[n].tArr - .25));
}
function restart() {             // 再看一次：淡出、回到開頭、淡入（底下就是官網地圖，跟開頭的畫面一樣）
  if (!S || S.fading) return; S.fading = true; S.closing = false;
  A.gsap.to(DOM.root, { opacity: 0, duration: .32, ease: 'power1.in', onComplete() { if (!S) return; S.T = S.Ts = 0; S.playing = true; S.holdUntil = 0; S.capShown = null; S.capTok++; [DOM.title, DOM.cap, DOM.end].forEach(e => e.classList.remove('is-in')); syncCtl(); S.fading = false; A.gsap.to(DOM.root, { opacity: 1, duration: .45, ease: 'power1.out' }); } });
}
function close() { if (!S || S.closing) return; S.closing = true; S.T = Math.max(S.T, S.tl.total); DOM.end.classList.remove('is-in'); hint(false); }
function hint(on) { DOM.hint.classList.toggle('on', !!on); }
function syncCtl() {
  const atEnd = S.T >= S.tl.total - .05, playing = S.playing && !atEnd;
  DOM.play.innerHTML = playing ? ICON.pause : ICON.play; DOM.play.setAttribute('aria-label', playing ? ui('tourPause') : (atEnd ? ui('tourAgain') : ui('tourPlay')));
  DOM.prev.setAttribute('aria-label', ui('tourPrev')); DOM.next.setAttribute('aria-label', ui('tourNext')); DOM.rail.setAttribute('aria-label', ui('navTour'));
}
function renderStatic() {             // 跟語言有關、不隨時間變的部分
  const tl = S.tl;
  DOM.root.setAttribute('aria-label', ui('navTour')); DOM.root.classList.toggle('sheet', !!tl.Q);
  DOM.title.innerHTML = `<img alt="" ${S.crest ? 'src="' + S.crest + '"' : ''}><div><p class="t-k t-rv">GUIDED TOUR</p><h2><span class="t-ln"><i>${esc(ui('tourH1'))}</i></span></h2><p class="t-l t-rv" style="--d:200">${esc(ui('tourSub'))}</p></div>`;
  DOM.end.innerHTML = `<p class="t-k t-rv">GUIDED TOUR</p><h2><span class="t-ln"><i>${esc(ui('tourEndH'))}</i></span></h2><div class="t-rule t-rv" style="--d:100">${ICON.star}</div><p class="t-l t-rv" style="--d:160">${esc(ui('tourEndP'))}</p><div class="t-acts t-rv" style="--d:300"><button class="btn" data-tour="close" type="button">${esc(ui('navMap'))}</button><button class="btn ghost" data-tour="again" type="button">${esc(ui('tourAgain'))}</button></div>`;
  DOM.hint.textContent = ui('tourHint'); DOM.load.textContent = ui('tourLoading');
  DOM.labs.innerHTML = ''; DOM.labEls = {};
  tl.stops.forEach(s => { const d = document.createElement('div'); d.className = 't-lab'; d.textContent = s.label = buildingInfo(s.id).name; DOM.labs.append(d); DOM.labEls[s.id] = d; });
  DOM.rail.querySelectorAll('b').forEach(b => b.remove()); DOM.dots = tl.stops.map(s => { const b = document.createElement('b'); b.style.left = (s.tArr / tl.total * 100) + '%'; DOM.rail.insertBefore(b, DOM.star); return b; });
  S.capShown = null; S.capTok++; S.ctlState = ''; DOM.now.textContent = ''; syncCtl();
}
function capHTML(c) {
  const no = String(c.no).padStart(2, '0');
  if (c.kind === 'stop' && !c.rid) {          // 有好幾個房間的那一棟（本館）：先報棟名與裡面有哪些房間
    const bi = buildingInfo(c.bid);
    return `<p class="t-k t-rv">STOP ${no} — ${esc(bi.en)}</p><h2><span class="t-ln"><i>${esc(bi.name)}</i></span></h2><p class="t-l t-rv" style="--d:140">${esc(bi.role)}</p>`;
  }
  const ri = roomInfo(c.rid), bi = buildingInfo(ri.b.id);
  const sub = c.kind === 'room' ? `${esc(bi.name)}・${esc(ri.role)}` : esc(ri.role);
  return `<p class="t-k t-rv">STOP ${no} — ${esc(bi.en)}</p><h2><span class="t-ln"><i>${esc(ri.name)}</i></span></h2><p class="t-r t-rv" style="--d:60">${sub}</p><p class="t-l t-rv" style="--d:180">${esc(ri.lead)}</p><button class="btn t-rv" style="--d:300" data-go="${esc(c.rid)}" type="button">${esc(ui('tourEnter'))} →</button>`;
}
function overlay(T) {
  const tl = S.tl;
  // 文字卡：時間到了換內容
  let want = null; for (const c of tl.caps) if (T >= c.t0 && T < c.t1) want = c;
  if (want && want.kind === 'end' && (S.closing || S.fading)) want = null;
  const key = want ? want.id : null;
  if (key !== S.capShown) {
    S.capShown = key; const tok = ++S.capTok;
    [DOM.title, DOM.cap, DOM.end].forEach(e => e.classList.remove('is-in'));
    if (want) {
      const el = want.kind === 'title' ? DOM.title : want.kind === 'end' ? DOM.end : DOM.cap;
      const show = () => { if (!S || tok !== S.capTok) return; if (el === DOM.cap) { el.className = 't-card ' + want.side; el.innerHTML = capHTML(want); } void el.offsetWidth; el.classList.add('is-in'); if (S.mode === 'flat') flatCue(want); };
      if (el === DOM.cap && DOM.cap.innerHTML) setTimeout(show, 260); else show();
    } else if (S.mode === 'flat') flatCue(null);
  }
  // 掃過畫面的金線：每到一站出現一次（舊站的章節轉場）
  let sw = 0, sxp = 0; for (const t of tl.sweeps) { const d = T - t + .3; if (Math.abs(d) < .45) { sw = 1 - Math.abs(d) / .45; sxp = (d / .45 * .5 + .5) * innerWidth; } }
  if (A.RM || S.mode !== 'gl') sw = 0;
  DOM.sweep.style.opacity = sw.toFixed(3); if (sw) DOM.sweep.style.transform = `translate3d(${sxp.toFixed(1)}px,0,0)`;
  // 進度
  const p = clamp(T / tl.total); DOM.bar.style.width = (p * 100) + '%'; DOM.star.style.left = (p * 100) + '%';
  let cur = -1; tl.stops.forEach((s, i) => { const on = T >= s.tArr - .5; if (on) cur = i; if (DOM.dots[i] && DOM.dots[i].classList.contains('on') !== on) DOM.dots[i].classList.toggle('on', on); });
  const nowTxt = cur >= 0 ? `${String(cur + 1).padStart(2, '0')}／${String(tl.stops.length).padStart(2, '0')}　${tl.stops[cur].label}` : ui('navTour');
  if (DOM.now.textContent !== nowTxt) DOM.now.textContent = nowTxt;
  const st = (S.playing && T < tl.total - .05) + ':' + (T >= tl.total - .05); if (st !== S.ctlState) { S.ctlState = st; syncCtl(); }
  DOM.rail.setAttribute('aria-valuenow', Math.round(p * 100));
  if (S.mode !== 'gl' || !S.VP) return;
  // 邊角壓暗：離開正上方視角之後才出現
  const free = ss(.4, 1.5, T) * (1 - ss(tl.tClose - 1.5, tl.tClose - .4, T)); DOM.vig.style.opacity = free.toFixed(3);
  // 建築名牌：看平面圖全景、飛行時顯示，停在某一站時收起
  const vis = S.flipAmt > .98 ? (1 - clamp(S.rise * 1.6)) * ss(tl.flip[1], tl.flip[1] + .5, T) * (1 - ss(tl.total + .1, tl.total + .5, T)) : 0;
  tl.stops.forEach(s => { const el = DOM.labEls[s.id], sp = STOPS[s.id]; if (!el) return; const q = vis > .01 ? project([wx(sp.c[0]), TOP + 3, wz(sp.c[1])]) : null;
    if (!q) { if (el.style.opacity !== '0') el.style.opacity = '0'; return; }
    el.style.opacity = (vis * ss(430, 310, q[2])).toFixed(3); el.style.transform = `translate3d(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px,0) translate(-50%,-50%)`; });
  petals();
}
/* 前景：少量櫻花瓣（跟大門畫面同一套顏色） */
function petals() {
  const c = DOM.fx; if (A.RM) { if (c.width) c.width = 0; return; }
  const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
  if (!S.pet) { const COLS = ['#F4B3C8', '#F9CADB', '#FCE0EA', '#F29FBB']; S.pet = Array.from({ length: innerWidth <= 820 ? 6 : 11 }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, r: 5 + Math.random() * 5, vy: 14 + Math.random() * 18, vx: 8 + Math.random() * 12, a: Math.random() * 6.28, va: (.3 + Math.random() * .7) * (i % 2 ? 1 : -1), t: Math.random() * 6.28, c: COLS[i % 4] })); }
  const dt = clamp(S.time - (S.petT == null ? S.time : S.petT), 0, .1), show = clamp(S.flipAmt || 0); S.petT = S.time; if (show < .01) return;      // 用實際經過的時間，不同更新率的螢幕飄落速度才會一樣
  for (const p of S.pet) {
    p.t += dt; p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.t * 1.3) * 14) * dt; p.a += p.va * dt;
    if (p.y > h + 20 || p.x > w + 30) { p.x = (Math.random() * 1.2 - .15) * w; p.y = -20 - Math.random() * 60; }
    x.save(); x.globalAlpha = show * .9; x.translate(p.x, p.y); x.rotate(p.a); x.scale(1, .55 + .45 * Math.cos(p.t * 1.7)); x.fillStyle = p.c; x.beginPath(); x.moveTo(0, -p.r); x.bezierCurveTo(p.r * .9, -p.r * .6, p.r * .7, p.r * .7, 0, p.r); x.bezierCurveTo(-p.r * .7, p.r * .7, -p.r * .9, -p.r * .6, 0, -p.r); x.fill(); x.restore();
  }
}

/* ───────────────────────── 平面版（沒有 WebGL2 時）───────────────────────── */
function toFlat() {
  S.mode = 'flat'; DOM.root.classList.add('flat'); DOM.root.style.background = '';   // 平面版要透出後面的官網地圖，不能蓋住 DOM.gl.style.display = 'none'; DOM.fx.style.display = 'none'; DOM.vig.style.opacity = '0'; DOM.sweep.style.opacity = '0';
  Object.values(DOM.labEls).forEach(e => e.style.opacity = '0'); S.flatAt = null;
}
function flatCue(c) {            // 在官網地圖上拉近到那一棟，並把場景圖放在上方
  const stop = c && (c.kind === 'stop' || c.kind === 'room'), id = stop ? (c.bid || roomInfo(c.rid).b.id) : null;
  if (id !== S.flatAt) { S.flatAt = id; const b = id && A.find(id); if (S.flatTw) S.flatTw.kill(); S.flatTw = A.tweenVB(b && b._box ? A.fitBox(b._box, 2.1) : A.FULL(), 1.3, 'power2.inOut'); }
  const src = stop ? roomInfo(c.rid || STOPS[c.bid].rooms[0]).src : '';
  if (src) A.asset(src).then(u => { if (S && S.capShown === c.id) { DOM.flatImg.src = u; DOM.flat.classList.add('on'); } }).catch(() => {}); else DOM.flat.classList.remove('on');
}

/* ───────────────────────── 開始／結束 ───────────────────────── */
function relayout() { if (!S) return; const T = S.T; S.tl = buildTimeline(); S.T = Math.min(T, S.closing ? S.tl.tClose : S.tl.total); S.Ts = Math.min(S.Ts, S.tl.tClose); S.flatAt = undefined; renderStatic(); }
function loadBoards() {            // 布景板與立繪的貼圖：依出場順序在背景載入
  const small = innerWidth * (devicePixelRatio || 1) < 1500, cap = small ? 1024 : 2048, list = [], seen = {};
  const push = f => { if (!f) return; if (!seen[f.key]) { seen[f.key] = 1; list.push([f.key, f.src, cap]); } if (f.ch && !seen[f.ch.src]) { seen[f.ch.src] = 1; list.push(['maid_' + f.ch.src, f.ch.src, small ? 640 : 1100]); } };
  S.tl.boards.forEach(b => { push(b); push(b.back); });
  const g = G; let i = 0; (function next() { if (!S || G !== g || g.lost || i >= list.length) return; const [k, p, m] = list[i++]; loadTex(k, p, m).catch(() => {}).then(next); })();
}
function start(api) {
  A = api; if (SATour.active) return; SATour.active = true;
  buildDOM();
  FR = 200 / A.C.map.width * BW; PLANK = 236 / A.C.map.width * BW;
  S = { T: 0, Ts: 0, time: 0, last: performance.now(), playing: true, holdUntil: 0, closing: false, fading: false, ready: false, touched: false, done: false, mode: 'gl', px: 0, py: 0, parX: 0, parY: 0, pr: Math.min(devicePixelRatio || 1, 2), accMs: 0, accN: 0, rawMs: 0, frames: 0, slow: 0, giveUp: false, capTok: 0, capShown: null, ctlState: '', flipAmt: 0, rise: 0, fogD: .0003, pet: null, petT: null, crest: '', VP: null };
  DOM.root.hidden = false; DOM.root.style.opacity = '0'; DOM.root.classList.remove('flat'); DOM.gl.style.display = ''; DOM.fx.style.display = '';      // 先讓版面排好（還是透明的），才量得到文字卡的大小
  S.night = !!(window.SiteAssets && SiteAssets.isNight && SiteAssets.isNight());
  DOM.root.style.background = S.night ? '#0a1730' : '';
  S.tl = buildTimeline();
  if (document.fonts && document.fonts.status !== 'loaded') { const me = S; document.fonts.ready.then(() => { if (S === me && SATour.active) relayout(); }); }      // 字體晚到的話，字卡大小會變，再量一次
  [DOM.title, DOM.cap, DOM.end].forEach(e => e.classList.remove('is-in')); DOM.cap.innerHTML = '';
  renderStatic(); DOM.load.classList.add('on'); DOM.ctl.style.visibility = 'hidden';
  A.asset('assets/img/crest-emblem.webp').then(u => { if (S) { S.crest = u; const im = DOM.title.querySelector('img'); if (im) im.src = u; } }).catch(() => {});
  const begin = () => {
    if (!S) return;
    DOM.load.classList.remove('on'); DOM.ctl.style.visibility = '';
    S.ready = true; S.last = performance.now(); S.raf = requestAnimationFrame(frame);
    try { DOM.play.classList.add('quiet'); DOM.play.focus({ preventScroll: true }); } catch (e) {}          // 鍵盤焦點移到播放鍵：空白鍵＝暫停／繼續。外框等真的按了鍵盤才顯示
    A.gsap.to(DOM.root, { opacity: 1, duration: S.mode === 'gl' ? .55 : .3, ease: 'power1.out' });
    setTimeout(() => { if (S && !S.closing && !S.touched && S.T < S.tl.total - 8) { hint(true); setTimeout(() => hint(false), 5000); } }, 7200);
  };
  let ok = false;
  try { if (!FORCE_FLAT) { if (!G || G.lost) G = glInit(); ok = !!G; } } catch (e) { G = null; }
  if (!ok) { toFlat(); begin(); return; }
  const small = innerWidth * (devicePixelRatio || 1) < 1500, AN = small ? 2 : 4;
  if (!G.tex.wood || G.woodNight !== S.night) { G.tex.wood = texFrom(G, woodCanvas(S.night), true, 0, AN); G.tex.frame = texFrom(G, frameCanvas(S.night), false, 0, AN); G.woodNight = S.night; }
  const im = A.svg.querySelector('#mapimg'), href = im && (im.getAttribute('href') || im.getAttributeNS('http://www.w3.org/1999/xlink', 'href'));
  // 鳥瞰圖直接用官網地圖已經載好的那一張，不另外下載
  Promise.all([loadTex('map', href || A.C.map.src, small ? 2048 : 4096, AN), loadTex('plan', (window.SiteAssets&&SiteAssets.nightPath)?SiteAssets.nightPath('assets/img/plan.webp'):'assets/img/plan.webp', 2048, AN)])
    .then(() => { if (!S || !SATour.active) return; draw(0, 0); begin(); loadBoards(); })
    .catch(() => { if (!S || !SATour.active) return; toFlat(); begin(); });
}
function finish() {                 // 播完最後一段：畫面已經跟官網地圖對齊，淡出後交還
  if (!S || S.done) return; S.done = true; cancelAnimationFrame(S.raf);
  A.gsap.to(DOM.root, { opacity: 0, duration: .5, ease: 'power1.inOut', onComplete() { cleanup(); A.done(); } });
}
function cleanup() { if (S) { cancelAnimationFrame(S.raf); clearTimeout(S.rz); if (S.flatTw) S.flatTw.kill(); } S = null; SATour.active = false; if (DOM) { if (A) A.gsap.killTweensOf(DOM.root); DOM.root.hidden = true; hint(false); DOM.flat.classList.remove('on'); } }
function stop(cb) {                 // 主程式要離開導覽（導覽列的「回到地圖」、Esc、直接點進某一棟）
  if (!SATour.active || !S) { cleanup(); cb && cb(); return; }
  const flat = S.mode === 'flat'; cancelAnimationFrame(S.raf); A.gsap.killTweensOf(DOM.root);
  A.gsap.to(DOM.root, { opacity: 0, duration: .35, ease: 'power1.in', onComplete() { cleanup(); if (flat) A.setVB(A.FULL()); cb && cb(); } });
}
function setLang() { if (S) relayout(); }

const SATour = window.SATour = { active: false, start, stop, setLang, _dbg: () => ({ S, G, DOM }) };
})();
