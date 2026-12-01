/* Parque Central · Navidad 2026 · Robi vivo.
   Usa robot-saludo.webp: separa cuerpo, antebrazo y mano, y gira la cabeza (visor, ojos y orejas) hacia la luz del mouse o el dedo.
   Si el equipo no tiene WebGL, deja la imagen quieta en el mismo lugar. */
(function () {
  var W = 720, H = 1110, CX = 415, CY = 204, K = 1.2934;
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function poli(g, p) { g.beginPath(); p.forEach(function (q, i) { i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); }
  var BRAZO = [[0, 250], [177, 250], [177, 398], [206, 476], [197, 512], [181, 556], [80, 556], [0, 450]], MANO = [[0, 250], [177, 250], [177, 396], [165, 418], [132, 446], [94, 454], [0, 430]];

  function preparar(img) {
    var o = cv(W, H), g = o.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(img, 15 - 48 / K, 14 - 292 / K, 1080 / K, 1920 / K);
    var src = g.getImageData(0, 0, W, H), d = src.data, x, y, i;
    var HY = 400;
    /* contorno continuo de la cabeza: radio suave según el ángulo (sin filas ni escalones) */
    function alfa(X, Y) { var xi = Math.floor(X), yi = Math.floor(Y), fx = X - xi, fy = Y - yi; function v(a, b) { return a < 0 || b < 0 || a >= W || b >= H ? 0 : d[(b * W + a) * 4 + 3]; } return (v(xi, yi) * (1 - fx) + v(xi + 1, yi) * fx) * (1 - fy) + (v(xi, yi + 1) * (1 - fx) + v(xi + 1, yi + 1) * fx) * fy; }
    var K2 = 9, NN = K2 * 2 + 1, AA = [], bb = []; for (i = 0; i < NN; i++) { AA.push(new Float64Array(NN)); bb.push(0); }
    function base(t) { var o2 = [1]; for (var q3 = 1; q3 <= K2; q3++) o2.push(Math.cos(q3 * t), Math.sin(q3 * t)); return o2; }
    function dato(t, rr, pe) { var f2 = base(t); for (var a2 = 0; a2 < NN; a2++) { bb[a2] += pe * f2[a2] * rr; for (var b2 = 0; b2 < NN; b2++) AA[a2][b2] += pe * f2[a2] * f2[b2]; } }
    for (i = 0; i < 1440; i++) { var t0 = i / 1440 * Math.PI * 2, ca = Math.cos(t0), sa = Math.sin(t0), rr = 150; while (rr < 300 && alfa(CX + ca * rr, CY + sa * rr) > 127) rr += .25; var ex = CX + ca * rr, ey = CY + sa * rr; if (rr >= 300) continue; if (ca > 0 && ey > 118 && ey < 322) continue; if (ca < 0 && ey > 122 && ey < 300) continue; if (sa > .55 && Math.abs(ca) < .56) continue; dato(t0, rr, 1); }
    for (i = -8; i <= 8; i++) { dato(Math.PI / 2 + i * .03, 187.5 / Math.sqrt(Math.pow(Math.cos(i * .03), 2) + Math.pow(Math.sin(i * .03) * .78, 2)), .5); }
    [[0, 227], [Math.PI, 227], [.08, 227], [-.08, 227], [Math.PI + .08, 227], [Math.PI - .08, 227]].forEach(function (q4) { dato(q4[0], q4[1] / Math.cos(Math.abs(Math.sin(q4[0]))), 2); });
    for (i = 0; i < NN; i++) AA[i][i] += .00004 * Math.pow(Math.ceil(i / 2), 4);
    for (i = 0; i < NN; i++) { for (var i2 = i + 1; i2 < NN; i2++) { var fa = AA[i2][i] / AA[i][i]; for (var j2 = i; j2 < NN; j2++) AA[i2][j2] -= fa * AA[i][j2]; bb[i2] -= fa * bb[i]; } }
    var co2 = new Float64Array(NN); for (i = NN - 1; i >= 0; i--) { var su = bb[i]; for (j2 = i + 1; j2 < NN; j2++) su -= AA[i][j2] * co2[j2]; co2[i] = su / AA[i][i]; }
    function radio(t) { var f2 = base(t), v = 0; for (var q5 = 0; q5 < NN; q5++) v += f2[q5] * co2[q5]; return v; }
    var RT = new Float32Array(2049); for (i = 0; i <= 2048; i++) RT[i] = radio(-Math.PI + i / 2048 * Math.PI * 2);
    var dentro = new Float32Array(W * HY); for (y = 0; y < HY; y++) for (x = 0; x < W; x++) { var dx = x - CX, dy = y - CY; dentro[y * W + x] = RT[Math.round((Math.atan2(dy, dx) + Math.PI) / (Math.PI * 2) * 2048)] - Math.sqrt(dx * dx + dy * dy); }
    var masc = cv(1440, 800), mk = masc.getContext('2d'); mk.scale(2, 2); mk.fillStyle = '#fff'; mk.beginPath(); for (i = 0; i < 720; i++) { t0 = i / 720 * Math.PI * 2; var rq = radio(t0) - .9; mk[i ? 'lineTo' : 'moveTo'](CX + Math.cos(t0) * rq, CY + Math.sin(t0) * rq); } mk.closePath(); mk.fill();
    /* casco limpio: se borra visor y orejas y se rellena con el sombreado de alrededor */
    var q = 3, w = Math.ceil(W / q), h = Math.ceil(HY / q), f = [new Float32Array(w * h), new Float32Array(w * h), new Float32Array(w * h)], fijo = new Uint8Array(w * h);
    function visor(X, Y, e) { return Math.pow(Math.abs(X - 396) / (181 + e), 2.7) + Math.pow(Math.abs(Y - 217) / (130 + e), 2.7); }
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { var X = x * q + 1, Y = y * q + 1; i = (Y * W + X) * 4; var den = dentro[Y * W + X] > 7 && Y < 384, ore = (X > 590 && Y > 112 && Y < 336) || (X < 252 && Y > 104 && Y < 316); var ok = den && !ore && visor(X, Y, 25) > 1 && d[i + 3] > 250; fijo[y * w + x] = ok ? 1 : 0; for (var c = 0; c < 3; c++) f[c][y * w + x] = ok ? d[i + c] : 226; }
    for (var it = 0; it < 320; it++) for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) { i = y * w + x; if (fijo[i]) continue; for (c = 0; c < 3; c++) { var a = f[c], v = (a[i - 1] + a[i + 1] + a[i - w] + a[i + w]) / 4; a[i] += (v - a[i]) * 1.82; } }
    var peq = cv(w, h), pg = peq.getContext('2d'), pd = pg.createImageData(w, h); for (i = 0; i < w * h; i++) { pd.data[i * 4] = f[0][i]; pd.data[i * 4 + 1] = f[1][i]; pd.data[i * 4 + 2] = f[2][i]; pd.data[i * 4 + 3] = 255; } pg.putImageData(pd, 0, 0);
    var casco = cv(W, HY), kg = casco.getContext('2d', { willReadFrequently: true }); kg.imageSmoothingQuality = 'high'; kg.drawImage(peq, 0, 0, w * q, h * q);
    var kd = kg.getImageData(0, 0, W, HY), n = kd.data; function sm(a, b, t) { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); }
    var pat = cv(W, HY), tg = pat.getContext('2d'), td = tg.createImageData(W, HY), p = td.data;
    for (y = 0; y < HY; y++) for (x = 0; x < W; x++) {
      i = (y * W + x) * 4; var ore2 = false, bo = Math.max(Math.min(sm(584, 604, x), sm(104, 124, y), 1 - sm(326, 346, y)), Math.min(1 - sm(240, 262, x), sm(94, 114, y), 1 - sm(308, 328, y))), e1 = Math.pow(visor(x, y, 25), 1 / 2.7), mez = ore2 ? 0 : sm(1, 1.04, e1) * sm(2, 9, dentro[y * W + x]) * (1 - bo) * (d[i + 3] > 250 && y < 386 ? 1 : 0);
      for (c = 0; c < 3; c++) n[i + c] = n[i + c] * (1 - mez) + d[i + c] * mez;
      n[i + 3] = 255;
      /* parche del visor con su borde; los ojos se apagan y se dibujan aparte */
      var oj = Math.min(Math.pow((x - 299) / 72, 2) + Math.pow((y - 216) / 88, 2), Math.pow((x - 476) / 78, 2) + Math.pow((y - 216) / 90, 2)), ap = sm(.72, 1, oj), al = 1 - sm(1.0, 1.055, Math.pow(visor(x, y, 10), 1 / 2.7));
      p[i] = d[i] * ap + 2 * (1 - ap); p[i + 1] = d[i + 1] * ap + 3 * (1 - ap); p[i + 2] = d[i + 2] * ap + 5 * (1 - ap); p[i + 3] = x < 232 && d[i] - d[i + 2] > 45 ? 0 : 255 * al * sm(4, 13, dentro[y * W + x]);
    }
    kg.putImageData(kd, 0, 0); tg.putImageData(td, 0, 0);
    /* cuerpo, antebrazo y mano */
    var cu = cv(W, H), cg = cu.getContext('2d');
    var ng = cg.createLinearGradient(370, 0, 480, 0); ng.addColorStop(0, '#050505'); ng.addColorStop(.3, '#2a2a2b'); ng.addColorStop(1, '#040404'); cg.fillStyle = ng; cg.fillRect(374, 350, 102, 58);
    var lim = cv(W, H), lg = lim.getContext('2d'); lg.drawImage(o, 0, 0); lg.clearRect(178, 0, W, 393); lg.globalCompositeOperation = 'destination-out'; poli(lg, BRAZO); lg.fill();
    cg.fillStyle = '#171717'; cg.beginPath(); cg.arc(203, 515, 25, 0, 7); cg.fill(); cg.drawImage(lim, 0, 0);
    var an = cv(W, H), ag = an.getContext('2d'); ag.save(); poli(ag, BRAZO); ag.clip(); ag.drawImage(o, 0, 0); ag.restore(); ag.globalCompositeOperation = 'destination-out'; poli(ag, MANO); ag.fill(); ag.globalCompositeOperation = 'destination-over'; ag.fillStyle = '#151515'; ag.beginPath(); ag.ellipse(129, 440, 35, 14, -.62, 0, 7); ag.fill();
    var ma = cv(W, H), mg = ma.getContext('2d'); mg.save(); poli(mg, MANO); mg.clip(); mg.drawImage(o, 0, 0); mg.restore();
    return { masc: masc, bordeD: radio(.08), bordeI: radio(Math.PI - .08), casco: casco, parche: pat, cuerpo: cu, ante: an, mano: ma, HY: HY };
  }

  var VS = 'attribute vec2 a;varying vec2 p;void main(){p=vec2((a.x*.5+.5)*720.,(.5-a.y*.5)*400.);gl_Position=vec4(a,0.,1.);}';
  var FS = 'precision highp float;varying vec2 p;uniform sampler2D casco,parche,masc;uniform vec2 giro,mira;uniform float parp;' +
    'float ojo(vec2 s,vec2 c,vec2 r){vec2 q=(s-c-mira)/vec2(r.x,r.y*max(parp,.05));return length(q);}' +
    'void main(){vec4 k=texture2D(casco,p/vec2(720.,400.));float f=giro.x;vec2 cen=vec2(415.+60.*sin(f),217.+62.*sin(giro.y));vec2 esc=vec2(1.+.55*(cos(f)/cos(.32)-1.),1.+.5*(cos(giro.y)-1.));' +
    'vec2 s=vec2(396.,217.)+(p-cen)/esc;vec4 v=texture2D(parche,s/vec2(720.,400.));vec3 col=mix(k.rgb,v.rgb,v.a);float a=v.a;' +
    'float t=clamp(f/.32,-1.4,1.4);vec2 e1=vec2(396.-88.5-t*-8.5-0.,216.),e2=vec2(396.+88.5+t*8.5,216.);' +
    'float d1=ojo(s,e1,vec2(34.75+t*2.75,51.5+t*1.5)),d2=ojo(s,e2,vec2(34.75-t*2.75,51.5-t*1.5));float d=min(d1,d2);float br=exp(-max(d-1.,0.)*4.6)*.55;float dentro=1.-smoothstep(.965,1.02,d);' +
    'col+=vec3(0.,.86,.92)*br*(1.-dentro)*a;col=mix(col,vec3(0.,.985,1.),dentro*a);float al=texture2D(masc,p/vec2(720.,400.)).a;gl_FragColor=vec4(col*al,al);}';
  function pintor(pz) {
    var c = cv(1440, 800), gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true }); if (!gl) return null;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr); gl.useProgram(pr); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    [pz.casco, pz.parche, pz.masc].forEach(function (im, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); }); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); });
    var u = {}; ['casco', 'parche', 'masc', 'giro', 'mira', 'parp'].forEach(function (k) { u[k] = gl.getUniformLocation(pr, k); }); gl.uniform1i(u.casco, 0); gl.uniform1i(u.parche, 1); gl.uniform1i(u.masc, 2);
    return { c: c, tam: function (w) { w = Math.min(1440, Math.max(320, Math.round(w / 2) * 2)); if (c.width !== w) { c.width = w; c.height = Math.round(w * 800 / 1440); } }, pinta: function (yaw, pit, mx, my, pa) { gl.viewport(0, 0, c.width, c.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(u.giro, yaw, pit); gl.uniform2f(u.mira, mx, my); gl.uniform1f(u.parp, pa); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } };
  }

  /* hacia dónde mira: mouse o dedo; si no hay, mira solo */
  function mirada(caja) {
    var m = { x: 0, y: 0, ult: -1e9 }; addEventListener('pointermove', function (e) { var r = caja.getBoundingClientRect(), cx = r.left + r.width * .57, cy = r.top + r.height * .2; m.x = Math.max(-1, Math.min(1, (e.clientX - cx) / (innerWidth * .42))); m.y = Math.max(-1, Math.min(1, (e.clientY - cy) / (innerHeight * .42))); m.ult = performance.now(); }, { passive: true });
    /* si la luz del mouse está encendida, Robi la persigue a ella (igual que en el video) */
    var luz = document.getElementById('luz'), orbe = luz && luz.querySelector('.hero__orbe'), hero = document.getElementById('hero');
    function sigueLuz() { if (!orbe || !luz.classList.contains('activa')) return; var q = /translate3d\(([-\d.]+)px, ?([-\d.]+)px/.exec(orbe.style.transform); if (!q) return; var h = hero.getBoundingClientRect(), r = caja.getBoundingClientRect(); m.x = Math.max(-1, Math.min(1, (h.left + +q[1] - r.left - r.width * .57) / (innerWidth * .42))); m.y = Math.max(-1, Math.min(1, (h.top + +q[2] - r.top - r.height * .2) / (innerHeight * .42))); m.ult = performance.now(); }
    return function (t) { sigueLuz(); if (t - m.ult < 5000) return m; var s = t / 1000; return { x: Math.sin(s * .55) * .55 + Math.sin(s * 1.3) * .12, y: Math.sin(s * .8) * .22 - .05 }; };
  }
  window.navidadRobi = function (caja, listo) {
    var img = new Image(); img.onload = function () {
      var pz, pt = null; try { pz = preparar(img); pt = pintor(pz); } catch (e) { pt = null; } if (!pt) { /* respaldo: imagen quieta */
        [['width', 1080 / K / W], ['height', 1920 / K / H]].forEach(function (q) { img.style.setProperty(q[0], q[1] * 100 + '%', 'important'); });
        img.style.position = 'absolute'; img.style.left = (15 - 48 / K) / W * 100 + '%'; img.style.top = (14 - 292 / K) / H * 100 + '%'; img.style.maxWidth = 'none'; img.alt = '';
        caja.appendChild(img); listo(); return;
      }
      var z = cv(W, H), dpr = 1; z.className = 'nv-lienzo'; caja.appendChild(z); var g = z.getContext('2d'); function mide() { var e = Math.min(2, devicePixelRatio || 1), w = Math.max(2, Math.round(caja.clientWidth * e)); if (z.width !== w) { z.width = w; z.height = Math.round(w * H / W); dpr = w / W; pt.tam(w * 2); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; } } new ResizeObserver(mide).observe(caja); mide();
      var mira = mirada(caja), yaw = 0, pit = 0, gx = 0, gy = 0, sal = 0, salto = -9, prox = 2.5, visto = true, pre = 0;
      new IntersectionObserver(function (e) { visto = e[0].isIntersecting; }).observe(caja);
      caja.addEventListener('click', function () { salto = performance.now() / 1000; sal = salto; }); sal = performance.now() / 1000 + .6;
      function cuadro(ms) {
        requestAnimationFrame(cuadro); if (!visto || document.hidden) return; var dt = Math.min(.05, (ms - pre) / 1000); pre = ms; var t = ms / 1000, m = mira(ms), k = 1 - Math.exp(-dt * 6.5), k2 = 1 - Math.exp(-dt * 13);
        yaw += (m.x * .5 - yaw) * k; pit += (m.y * .36 - pit) * k; gx += (m.x * 17 - gx) * k2; gy += (m.y * 15 - gy) * k2;
        var pa = 1; if (t > prox) { var b = (t - prox) / .17; pa = b < 1 ? Math.abs(b * 2 - 1) : 1; if (b >= 1) prox = t + 2.4 + Math.random() * 3; }
        if (t - sal > 9) sal = t; var s = t - sal, on = s > 0 && s < 2.6 ? Math.sin(Math.PI * Math.min(1, s / 2.6)) : 0, ond = Math.sin(s * 9.5) * on;
        var res = Math.sin(t * 1.9), j = t - salto, sy = 0, es = 1; if (j < .62) { var q = j / .62; sy = -Math.sin(Math.PI * q) * 78; es = 1 + Math.sin(Math.PI * 2 * q) * .035; }
        pt.pinta(yaw, pit, gx, gy, pa);
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, z.width, z.height); g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.save(); g.translate(408, 1066); g.scale(1 + sy / 260, 1); var sg = g.createRadialGradient(0, 0, 10, 0, 0, 260); sg.addColorStop(0, 'rgba(0,0,0,.62)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); g.scale(1, .13); g.fillStyle = sg; g.beginPath(); g.arc(0, 0, 260, 0, 7); g.fill(); g.restore();
        g.translate(408, 1078 + sy); g.scale(1 - res * .0022 + (1 - es) * .6, 1 + res * .0042 + (es - 1)); g.translate(-408, -1078);
        g.drawImage(pz.cuerpo, 0, 0);
        g.save(); g.translate(200, 514); g.rotate((ond * 7 + res * .5) * Math.PI / 180); g.translate(-200, -514); g.drawImage(pz.ante, 0, 0); g.translate(129, 440); g.rotate((ond * 11) * Math.PI / 180); g.translate(-129, -440); g.drawImage(pz.mano, 0, 0); g.restore();
        /* cabeza */
        g.save(); g.translate(425, 392); g.rotate(yaw * .08 + ond * .012); g.translate(-425 + yaw * 20, -392 + pit * 10 + res * 1.2);
        var oy = 222 + pit * 10;
        function sm2(t) { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }
        function oreja(lado, atras) { /* cúpula redondeada pegada al casco, proyectada según el ángulo */
          var sn = -lado * Math.sin(yaw), co = Math.cos(yaw), a = Math.abs(sn), fr = sn > 0 && !atras, c0 = CX, bd = (lado > 0 ? pz.bordeD : pz.bordeI) - .5, r = 74, x0 = c0 + lado * bd * co, wb = Math.max(r * a, .5), wo = Math.sqrt(Math.pow(28 * co, 2) + r * r * a * a * (sn > 0 ? 1 : .3));
          function forma(k) { g.beginPath(); g.ellipse(x0, oy, wo + k, r + k, 0, -Math.PI / 2, Math.PI / 2, lado < 0); g.ellipse(x0, oy, atras ? 34 : wb + k, r + k, 0, Math.PI / 2, Math.PI * 1.5, lado < 0); g.closePath(); }
          if (fr) { g.fillStyle = 'rgba(60,40,28,' + Math.min(.38, a * 1.6) + ')'; forma(Math.min(3, a * 22)); g.fill(); }
          var gr = g.createLinearGradient(0, oy - r, 0, oy + r); gr.addColorStop(0, '#d9730f'); gr.addColorStop(.16, '#f08f2c'); gr.addColorStop(.5, '#e07a17'); gr.addColorStop(1, '#9c4a08'); g.fillStyle = gr; forma(0); g.fill();
          g.save(); forma(0); g.clip(); var gh = g.createLinearGradient(x0 - lado * wb, 0, x0 + lado * wo, 0); gh.addColorStop(0, 'rgba(255,190,120,.0)'); gh.addColorStop(.28, 'rgba(255,196,128,.38)'); gh.addColorStop(.6, 'rgba(255,190,120,0)'); gh.addColorStop(1, 'rgba(90,36,0,.5)'); g.fillStyle = gh; g.fillRect(x0 - 140, oy - 90, 280, 180);
          if (fr) { var xd = c0 + lado * (bd + 25) * co, op = sm2(a / .2); g.globalAlpha = op; g.lineWidth = 2.2; g.strokeStyle = '#fbe9d8'; g.beginPath(); g.ellipse(xd, oy, 52 * a + .6, 52, 0, 0, 7); g.stroke(); var gd = g.createLinearGradient(0, oy - 44, 0, oy + 44); gd.addColorStop(0, '#e6ebf3'); gd.addColorStop(.5, '#bcc5d3'); gd.addColorStop(1, '#9ba5b6'); g.fillStyle = gd; g.beginPath(); g.ellipse(xd, oy, 43 * a + .4, 43, 0, 0, 7); g.fill(); }
          g.restore();
        }
        oreja(-1, true); oreja(1, true);
        g.drawImage(pt.c, 0, 0, 720, 400);
        if (yaw > 0) oreja(-1); else if (yaw < 0) oreja(1);
        g.restore();
      }
      requestAnimationFrame(cuadro); requestAnimationFrame(listo);
    }; img.onerror = listo; img.src = './robot-saludo.webp';
  };
})();
