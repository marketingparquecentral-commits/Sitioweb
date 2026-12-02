/* Parque Central · Navidad 2026 · fondo dibujado con código (SVG): frente del centro comercial, árbol, luces y letrero.
   El texto del letrero está en LETRERO. */
(function () {
  var sem = 5; function az(a, b) { sem = (sem * 16807) % 2147483647; return a + (b - a) * (sem / 2147483647); }
  var LETRERO = ['Tecnoferia', '2026'];   /* primera línea en arco; segunda, debajo */
  var f1 = function (n) { return n.toFixed(1); }, FU = 'font-family="Schibsted Grotesk,Arial,sans-serif"';
  /* ───────── LOGO REAL de Parque Central ─────────
     Símbolo: geometría del favicon del sitio. Nombre: letras calcadas del logo del portafolio. Caja 187 × 206. */
  var NOMBRE = "M10.11 29.78V0.14H24.93C30.2 0.14 32.69 4.02 32.69 8.87C32.69 15.1 28.12 18.56 20.36 19.67L19.39 14.68C23.69 13.71 26.73 12.33 26.73 9.28C26.73 6.79 25.21 5.4 22.3 5.4H15.93V29.78ZM42.66 0.14H49.31L61.78 29.78H55.82L52.36 22.16H42.8L44.46 17.31H50.14L45.99 6.79L36.57 29.78H30.61ZM65.38 29.78V0.14H79.65C85.19 0.14 88.1 3.46 88.1 7.9C88.1 12.05 85.88 14.82 81.45 17.31L90.04 29.78H82.97L74.25 17.04V14.54C78.96 13.57 82 12.33 82 8.73C82 6.51 80.62 5.4 78.26 5.4H71.34V29.78ZM121.48 15.24C121.48 19.25 120.51 23.13 118.57 25.9L124.39 27.43L120.51 30.89L103.47 30.2C96.55 29.78 91.56 23.41 91.56 15.24C91.56 6.23 97.93 0 106.52 0C115.39 0 121.48 6.23 121.48 15.24ZM106.38 4.99C100.7 4.99 97.38 9.28 97.38 15.1C97.38 21.19 100.7 25.35 106.38 25.35C112.06 25.35 115.39 21.19 115.39 15.1C115.39 9.28 112.06 4.99 106.38 4.99ZM126.33 0.14H131.87V17.87C131.87 22.86 134.64 25.21 138.93 25.21C143.37 25.21 146 22.86 146 17.87V0.14H151.68V18.56C151.68 26.18 146.83 30.2 138.93 30.2C131.04 30.2 126.33 26.18 126.33 18.56ZM157.63 0.14H178.27V4.99H163.45V12.33H177.44V17.59H163.45V24.93H178.55V29.78H157.63ZM24.79 36.01V41.42C22.3 40.17 18.98 39.75 15.51 39.75C9.28 39.75 5.82 43.91 5.82 50.01C5.82 56.38 9.28 59.98 15.51 59.98C18.98 59.98 22.3 59.56 24.79 58.59V63.58C22.3 64.69 18.98 65.1 15.79 65.1C5.96 65.1 0 59.15 0 50.01C0 40.59 5.96 34.77 14.54 34.77C18.7 34.77 22.3 35.18 24.79 36.01ZM29.78 35.18H50.14V40.03H35.32V47.1H49.31V52.22H35.32V59.98H50.42V64.83H29.78ZM55.27 64.83V35.18H61.23L76.05 55.55V35.18H81.59V64.83H76.05L60.81 43.77V64.83ZM84.63 35.18H107.35V39.89H98.9V64.83H93.08V39.89H84.63ZM109.98 64.83V35.18H125.36C130.35 35.18 132.84 38.37 132.84 42.8C132.84 47.23 130.35 50.01 126.05 52.08L135.47 64.83H127.99L119.13 51.67V49.31C124.11 48.2 126.88 46.68 126.88 43.22C126.88 41.14 125.64 39.89 123.28 39.89H115.8V64.83ZM147.11 35.18H153.48L166.22 64.83H160.27L156.66 56.65H147.25L149.05 51.81H154.45L150.29 41.83L140.73 64.83H134.78ZM169.55 35.18H175.36V59.98H187V64.83H169.55Z";
  function lema(x, y, w) { /* SOLUCIONES EN TECNOLOGIA: letra fina geométrica como la del aviso */
    var F = { S: [5.6, 'M5.2 1.500C4.500 .4 3.400 0 2.700 0C1.200 0 .4 1.100 .4 2.400C.4 5.400 5.500 4.300 5.500 7.400C5.500 9 4.300 10 2.800 10C1.400 10 .4 9.200 0 7.900'], O: [10, 'M5 0A5 5 0 1 1 4.990 0Z'], L: [4.6, 'M0 0V10H4.600'], U: [6.6, 'M0 0V6.700A3.300 3.300 0 0 0 6.600 6.700V0'], C: [8.2, 'M8.200 1.800A5 5 0 1 0 8.200 8.200'], I: [0, 'M0 0V10'], N: [7.4, 'M0 10V0L7.400 10V0'], E: [5, 'M5 0H0V10H5M0 5H4.600'], T: [6, 'M0 0H6M3 0V10'], G: [9.2, 'M8.600 1.900A5 5 0 1 0 9.700 5.600H5.600'], A: [8, 'M0 10L4 0L8 10M1.500 6.700H6.500'], ' ': [3.2, ''] };
    var t = 'SOLUCIONES EN TECNOLOGIA', g = 3.4, n = 0, r = '', i; for (i = 0; i < t.length; i++) n += F[t[i]][0] + (i < t.length - 1 ? g : 0); var q = 0;
    for (i = 0; i < t.length; i++) { if (F[t[i]][1]) r += '<path d="' + F[t[i]][1] + '" transform="translate(' + f1(q) + ' 0)"/>'; q += F[t[i]][0] + g; }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (w / n).toFixed(4) + ' ' + (w / n).toFixed(4) + ')" fill="none" stroke="#3a3e47" stroke-width="1.500" stroke-linecap="square">' + r + '</g>';
  }
  function logo(x, y, w) {
    var k = w / 187, q, h = '<g transform="translate(' + x + ' ' + y + ') scale(' + k.toFixed(4) + ')">';
    /* símbolo, con el canto que se ve en la foto */
    var gota = 'M138 1008V266Q138 146 258 146H1000A862.500 862.500 0 1 1 138 1008Z';
    h += '<g transform="translate(43.500 0) scale(.05797) translate(-137 -146)"><path d="' + gota + '" transform="translate(44 70)" fill="#000" opacity=".28"/>'; for (q = 4; q > 0; q--) h += '<path d="' + gota + '" transform="translate(' + q * 7 + ' ' + q * 11 + ')" fill="#a53a1c"/>';
    h += '<path d="' + gota + '" fill="#e4633c"/><circle cx="1000" cy="1008" r="640" fill="#e3e6ec"/><circle cx="1013" cy="1019" r="479" fill="#e4633c"/><circle cx="1013" cy="1019" r="271" fill="#e3e6ec"/><rect x="1260" y="996" width="260" height="70" fill="#e3e6ec"/><path d="M534 1019H734V1640H534Z" fill="#e4633c"/><path d="M534 1440H734V1690H534Z" fill="#e4633c"/></g>';
    /* nombre con volumen */
    h += '<path fill-rule="evenodd" d="' + NOMBRE + '" transform="translate(1.800 113.400)" fill="#000" opacity=".26"/>'; for (q = 3; q > 0; q--) h += '<path fill-rule="evenodd" d="' + NOMBRE + '" transform="translate(' + f1(q * .42) + ' ' + f1(110 + q * .72) + ')" fill="#15171c"/>';
    return h + '<path fill-rule="evenodd" d="' + NOMBRE + '" transform="translate(0 110)" fill="#3b3f49"/>' + lema(1, 184, 185) + '</g>';
  }
  function rect(x, y, w, h, c, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '" ' + (e || '') + '/>'; }
  function arbol() {
    var h = '', V = ['#0e4a29', '#14603a', '#1b7546', '#0b3b21'], niv = 9, i, j;
    h += '<ellipse cx="0" cy="4" rx="170" ry="16" fill="#000" opacity=".5"/>' + rect(-16, -34, 32, 36, '#4a2b16');
    for (i = 0; i < niv; i++) { var t = i / (niv - 1), y = -24 - t * 470, w = 160 * (1 - t * .86), al = 128 - t * 52, n = Math.max(3, Math.round(w / 13)), d = 'M0 ' + f1(y - al) + ' L' + f1(-w) + ' ' + f1(y - 12); for (j = 0; j < n; j++) { var x = -w + 2 * w * (j + 1) / n; d += ' L' + f1(x - w / n) + ' ' + f1(y + 13 + 8 * Math.sin(Math.PI * (j + .5) / n)) + ' L' + f1(x) + ' ' + f1(y - 6 + 12 * Math.sin(Math.PI * (j + 1) / n)); } h += '<path d="' + d + 'Z" fill="' + V[i % 2] + '"/>'; h += '<g>'; for (j = 0; j < 46 - i * 4; j++) { var a = az(-1, 1) * w * .88, b = y - az(2, al * .62) * (1 - Math.abs(a) / w); h += '<path d="M' + f1(a) + ' ' + f1(b) + 'l' + f1(a / w * 12 + az(-4, 4)) + ' ' + f1(az(8, 16)) + '" stroke="' + V[2 + (j % 2 ? 0 : 1)] + '" stroke-width="2.4" stroke-linecap="round"/>'; } h += '</g>'; }
    var C = [['#f2c14a', '#a9740d'], ['#e0222c', '#8c0c14'], ['#27a85b', '#0c5a2c'], ['#f5821f', '#a64d05']];
    for (i = 0; i < 40; i++) { t = Math.pow((i + .5) / 40, 1.12); y = -40 - t * 480; w = 138 * (1 - t * .9); var x2 = w * Math.sin(i * 2.4) * .95, r = (13 - t * 6) * az(.8, 1.15); h += '<g>'; if (i % 3 === 0) { var pc = i % 2 ? '#c9141f' : '#f0dfae', pd = i % 2 ? '#8d0a13' : '#c9ae6a', p = ''; for (j = 0; j < 7; j++) p += '<path d="M0 0Q7 -9 0 -23Q-7 -9 0 0Z" fill="' + (j % 2 ? pc : pd) + '" transform="rotate(' + f1(j * 51.4) + ')"/>'; h += '<g transform="translate(' + f1(x2) + ' ' + f1(y) + ') scale(' + f1(1.15 - t * .5) + ')">' + p + '<circle r="3.5" fill="#f2c14a"/></g>'; } else { var c = C[i % 4]; h += '<circle cx="' + f1(x2) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + c[0] + '"/><path d="M' + f1(x2 - r * .2) + ' ' + f1(y + r) + 'a' + f1(r) + ' ' + f1(r) + ' 0 0 0 ' + f1(r * 1.1) + ' ' + f1(-r * 1.4) + ' ' + f1(r * 1.1) + ' ' + f1(r * 1.1) + ' 0 0 1 ' + f1(-r * 1.1) + ' ' + f1(r * 1.4) + 'z" fill="' + c[1] + '" opacity=".7"/><circle cx="' + f1(x2 - r * .35) + '" cy="' + f1(y - r * .38) + '" r="' + f1(r * .24) + '" fill="#fff" opacity=".85"/>'; } h += '</g>'; }
    h += '<g>'; for (i = 0; i < 60; i++) { t = az(0, 1) * az(.4, 1); y = -34 - t * 500; w = 140 * (1 - t * .92); h += '<circle class="nv-titila" style="animation-delay:-' + f1(az(0, 4)) + 's" cx="' + f1(az(-w, w)) + '" cy="' + f1(y) + '" r="7" fill="url(#f-b)"/>'; } h += '</g>';
    return h + '<circle cy="-588" r="52" fill="url(#f-b)" opacity=".75"/><path d="M0 -626l10 26 28 2-22 17 8 27-24-15-24 15 8-27-22-17 28-2z" fill="#ffd469" stroke="#d79a1e" stroke-width="2"/>';
  }
  /* ───────── LETRERO ESCRITO de la Tecnoferia (caja 320 × 240): letras con volumen sobre la pared, luz cálida desde abajo ───────── */
  function cartel(k) {
    var h, u = function (n) { return 'url(#' + k + n + ')'; };
    var sp = function (o, c, a) { return '<stop offset="' + o + '" stop-color="' + c + '" stop-opacity="' + (a == null ? 1 : a) + '"/>'; };
    h = '<defs><radialGradient id="' + k + 'g">' + sp(0, '#ffc27a', .62) + sp(.55, '#ff9a3c', .18) + sp(1, '#ff9a3c', 0) + '</radialGradient><linearGradient id="' + k + 'l" x1="0" y1="1" x2="0" y2="0">' + sp(0, '#ffdca6', .6) + sp(.5, '#ffb866', .16) + sp(1, '#ffb866', 0) + '</linearGradient>' +
      '<linearGradient id="' + k + 'o" x1="0" y1="0" x2="0" y2="1">' + sp(0, '#ffa04a') + sp(1, '#f5750f') + '</linearGradient><linearGradient id="' + k + 'c" x1="0" y1="0" x2="0" y2="1">' + sp(0, '#ffffff') + sp(1, '#ffe9c4') + '</linearGradient><linearGradient id="' + k + 'p" x1="0" y1="0" x2="0" y2="1">' + sp(0, '#17110f') + sp(1, '#2c1b10') + '</linearGradient>' +
      '<filter id="' + k + 's" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3"/></filter></defs>';
    /* una palabra: sombra, canto, borde y cara. o = {cara, canto, hondo, borde, gb (grosor del borde), arco} */
    function L(t, y, z, w, o) {
      var r = '', q, at = o.arco ? 'font-size="' + z + '"' : 'x="' + (o.x || 160) + '" font-size="' + z + '"' + (w ? ' textLength="' + w + '" lengthAdjust="spacingAndGlyphs"' : ' letter-spacing="3"');
      function T(dy, e) { return o.arco ? '<g transform="translate(0 ' + dy + ')"><text ' + at + ' ' + e + '><textPath href="#' + k + 'arc" startOffset="50%" textLength="' + w + '" lengthAdjust="spacingAndGlyphs">' + t + '</textPath></text></g>' : '<text ' + at + ' y="' + (y + dy) + '" ' + e + '>' + t + '</text>'; }
      function S(c, g) { return 'fill="' + c + '" stroke="' + c + '" stroke-width="' + g + '" stroke-linejoin="round"'; }
      var g = o.gb;
      r += '<g opacity=".6" filter="' + u('s') + '">' + T(o.hondo + 5, S('#000', g)) + '</g>';
      for (q = o.hondo; q > 0; q--) r += T(q, S(o.canto, g));
      return r + T(0, S(o.borde, o.gb)) + T(0, 'fill="' + o.cara + '"');
    }
    var G = '<g ' + FU + ' font-weight="800" text-anchor="middle">', t1 = LETRERO[0], t2 = LETRERO[1];
    function focos(y, n, x0, x1) { var r = '', d = (x1 - x0) / (n - 1), q; for (q = 0; q < n; q++) { var x = x0 + q * d; r += '<path class="nv-luz" d="M' + x + ' ' + (y - 6) + 'L' + (x - 34) + ' ' + (y - 190) + 'H' + (x + 34) + 'Z" fill="' + u('l') + '" opacity=".42"/>'; } return r; }
    function riel(y, n, x0, x1) { var r = '<rect x="' + (x0 - 22) + '" y="' + y + '" width="' + (x1 - x0 + 44) + '" height="9" rx="3" fill="#1d1613"/>', d = (x1 - x0) / (n - 1), q; for (q = 0; q < n; q++) { var x = x0 + q * d; r += '<path d="M' + (x - 8) + ' ' + y + 'l3-9h10l3 9z" fill="#3a2d26"/><ellipse cx="' + x + '" cy="' + (y - 9) + '" rx="6" ry="2.400" fill="#fff3d6"/>'; } return r; }
    h += '<ellipse class="nv-luz" cx="160" cy="196" rx="235" ry="140" fill="' + u('g') + '"/>';
    h = h.replace('</defs>', '<path id="' + k + 'arc" d="M8 122Q160 40 312 122"/></defs>');
    var NA = u('o'), CR = '#fff3df', CA = '#8a3a0c', B = function (x) { return Object.assign({ cara: NA, canto: CA, hondo: 7, borde: CR, gb: 9 }, x); };
    h += focos(224, 5, 40, 280) + G + L(t1, 0, 56, 300, B({ gb: 10, arco: 1 })) + L(t2, 190, 84, 0, B({ gb: 12, hondo: 8 })) + '</g>' + riel(226, 5, 40, 280);
    return h;
  }
  function fondo() {
    var i, j, x, y, h = '<defs><linearGradient id="f-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a18"/><stop offset=".6" stop-color="#1a1c34"/><stop offset="1" stop-color="#3a2a2c"/></linearGradient><linearGradient id="f-p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2683c"/><stop offset="1" stop-color="#b8431f"/></linearGradient><linearGradient id="f-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9d6d6"/><stop offset="1" stop-color="#a9a9b2"/></linearGradient><linearGradient id="f-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9b3ae"/><stop offset="1" stop-color="#8f8b8c"/></linearGradient><linearGradient id="f-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf8a"/><stop offset="1" stop-color="#a86628"/></linearGradient><linearGradient id="f-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3a42"/><stop offset="1" stop-color="#131318"/></linearGradient><radialGradient id="f-b"><stop offset="0" stop-color="#fffbe6"/><stop offset=".22" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".5" stop-color="#ffa63a" stop-opacity=".32"/><stop offset="1" stop-color="#ff9a2a" stop-opacity="0"/></radialGradient><radialGradient id="f-l"><stop offset="0" stop-color="#ffdca6" stop-opacity=".55"/><stop offset="1" stop-color="#ffc070" stop-opacity="0"/></radialGradient></defs>';
    h += rect(-600, -300, 2640, 1200, 'url(#f-c)'); h += '<g>'; for (i = 0; i < 60; i++) h += '<circle cx="' + f1(az(-200, 1640)) + '" cy="' + f1(az(-60, 150)) + '" r="' + f1(az(.6, 1.6)) + '" fill="#fff" opacity="' + f1(az(.2, .8)) + '"/>'; h += '</g>';
    /* muro de piedra y letrero */
    h += rect(-600, 84, 1080, 520, '#4c4744'); h += '<g>'; for (y = 86; y < 600;) { var H = az(9, 16); for (x = -600 + az(-40, 0); x < 478;) { var L = az(26, 86), l = az(92, 130) | 0; h += rect(f1(x), f1(y), f1(Math.min(L, 479 - x) - 1.6), f1(H - 1.6), 'rgb(' + (l + 6) + ',' + l + ',' + (l - 6) + ')'); x += L; } y += H; } h += '</g>';
    h += rect(-600, 84, 1080, 520, '#1a1426', 'opacity=".36"') + '<g class="nv-muro"><ellipse cx="184" cy="220" rx="260" ry="210" fill="url(#f-l)"/>';
    h += rect(70, 102, 240, 246, '#1b1718', 'opacity=".55" rx="2"') + '<defs><linearGradient id="f-w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dcdfe6"/><stop offset="1" stop-color="#c3c7d0"/></linearGradient></defs>' + rect(64, 96, 240, 246, 'url(#f-w)', 'rx="2"') + '<path d="M64 145H304M64 194H304M64 243H304M64 292H304" stroke="#8f96a3" stroke-width="1.300" opacity=".75"/><path d="M184 96V342" stroke="#8f96a3" stroke-width="1" opacity=".5"/><path d="M64 96H304" stroke="#f4f6fa" stroke-width="2"/>' + '<g class="nv-logo" transform="translate(-.600 6.300)">' + logo(86, 112, 196) + '</g></g>';
    /* interior del pórtico */
    h += rect(540, 60, 650, 500, 'url(#f-m)') + '<path d="M540 108H1190L1150 158H580Z" fill="#8e2f16"/><ellipse cx="860" cy="170" rx="330" ry="150" fill="url(#f-l)"/>'; [660, 840, 1020].forEach(function (a) { h += '<path d="M' + a + ' 124h70l-6 14h-58z" fill="#fff1cf"/>'; });
    h += rect(556, 150, 96, 410, 'url(#f-g)') + rect(662, 158, 84, 402, 'url(#f-g)') + rect(652, 150, 10, 410, '#77757c') + rect(746, 158, 8, 402, '#77757c'); h += '<g>'; for (i = 1; i < 6; i++) h += '<path d="M556 ' + (150 + i * 66) + 'H652M662 ' + (156 + i * 66) + 'H746" stroke="#86868e" stroke-width="1.5"/>'; [230, 306].forEach(function (b) { h += '<path d="M754 ' + b + 'H1190" stroke="#8b8788" stroke-width="1.3"/>'; }); h += '</g>';
    /* pantalla y puertas */
    for (i = 0; i < 136; i++) az(0, 1);   /* conserva el resto del dibujo */
    h += '<g class="nv-pant">' + '<g transform="translate(888 155) scale(.85)">' + cartel('p') + '</g>' + '</g>';
    h += rect(772, 368, 400, 192, '#2c1d12') + rect(776, 372, 392, 188, 'url(#f-d)'); for (i = 0; i < 168; i++) az(0, 1); /* conserva el resto del dibujo igual */
    h += '<ellipse cx="972" cy="430" rx="210" ry="120" fill="url(#f-l)"/>' + rect(776, 528, 392, 32, '#5c3518', 'opacity=".28"') + '<g fill="#fff" opacity=".1"><path d="M800 372h34L776 506V428Z"/><path d="M930 372h26L878 552V494Z"/><path d="M1052 372h40L980 552V538Z"/><path d="M1150 372h18v26L1076 560V540Z"/></g>';
    [776, 874, 972, 1070, 1164].forEach(function (a) { h += rect(a, 368, 6, 192, '#25211f'); }); h += rect(772, 364, 400, 8, '#25211f');
    /* pórtico naranja */
    h += rect(1174, 40, 18, 520, '#7c2810') + rect(538, 100, 16, 460, '#7c2810') + rect(454, 22, 92, 560, 'url(#f-p)') + rect(1186, 22, 96, 560, 'url(#f-p)') + rect(454, 22, 828, 88, '#d9592f') + rect(454, 22, 828, 9, '#f08a5c') + rect(546, 104, 640, 8, '#a23a1a'); h += '<g>'; for (i = 1; i < 6; i++) h += '<path d="M454 ' + (110 + i * 80) + 'H546M1186 ' + (110 + i * 80) + 'H1282" stroke="#8f3214" stroke-width="2"/>'; [660, 865, 1070].forEach(function (a) { h += '<path d="M' + a + ' 31V104" stroke="#b5461f" stroke-width="2"/>'; }); h += '</g>';
    /* derecha: edificio bajo */
    h += rect(1282, 190, 800, 400, '#26232f') + rect(1282, 186, 800, 8, '#3a3543'); h += '<g>'; for (i = 0; i < 6; i++) h += rect(1306 + i * 66, 250, 40, 54, '#3b3340') ; h += '</g>';
    /* jardineras, gradas, plazoleta */
    h += rect(-600, 566, 1060, 60, '#6b6463'); h += '<g>'; for (i = 0; i < 150; i++) { x = az(-200, 450); h += '<path d="M' + f1(x) + ' 580q' + f1(az(-12, 12)) + ' -18 ' + f1(az(-16, 16)) + ' ' + f1(az(-44, -22)) + '" stroke="' + ['#3d6b2a', '#56853a', '#2c5020'][i % 3] + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>'; } h += '</g>';
    h += rect(-600, 620, 2640, 600, 'url(#f-s)'); h += '<g>'; for (i = 0; i < 7; i++) h += '<path d="M-600 ' + (640 + i * i * 4 + i * 14) + 'H2040" stroke="#fff" stroke-opacity=".05"/>'; for (i = -14; i <= 14; i++) h += '<path d="M' + (720 + i * 70) + ' 620L' + (720 + i * 170) + ' 900" stroke="#fff" stroke-opacity=".05"/>'; h += '</g>';
    for (i = 0; i < 6; i++) h += rect(548 - i * 14, 556 + i * 15, 640 + i * 28, 15, ['#5a5860', '#4f4d55', '#46444c', '#3e3c44', '#37353c', '#302e35'][i]) + rect(548 - i * 14, 556 + i * 15, 640 + i * 28, 3, '#a5a3aa');
    h += '<ellipse cx="970" cy="600" rx="250" ry="60" fill="url(#f-l)" opacity=".6"/>';
    function bar(x1, x2) { var r = ''; [0, 24, 48].forEach(function (k) { r += '<path d="M' + x1 + ' ' + (500 + k) + 'L' + x2 + ' ' + (590 + k) + '" stroke="#cfd4da" stroke-width="4.5" stroke-linecap="round"/>'; }); return r + '<path d="M' + x1 + ' 498V566M' + x2 + ' 588V662" stroke="#e6e9ed" stroke-width="5.5" stroke-linecap="round"/>'; }
    h += '<g>'; h += bar(1150, 1186) + '<g stroke="#cfd4da" stroke-width="4" stroke-linecap="round"><path d="M-300 552H446M-300 574H446M-300 596H446"/><path d="M20 546V624M150 546V624M280 546V624M440 546V624"/></g>'; h += '</g>';
    /* luces en abanico */
    h += '<g>' + rect(1364, -10, 13, 650, '#b98350') + rect(1364, -10, 4, 650, '#d9a671') + '</g>'; var P = [1370, 196];
    [[-60, 12], [60, -60], [230, -20], [400, -90], [560, -30], [720, -90], [880, -40], [1040, -90], [1200, -60], [1370, -90], [1540, -40], [1640, 60]].forEach(function (e) { h += '<g class="nv-cuerda">'; var mx = (P[0] + e[0]) / 2, my = (P[1] + e[1]) / 2 + Math.abs(P[0] - e[0]) * .07 + 12; h += '<path d="M' + P[0] + ' ' + P[1] + 'Q' + mx + ' ' + my + ' ' + e[0] + ' ' + e[1] + '" stroke="#6b4a2c" stroke-width="1.6" fill="none"/>'; var n = Math.round(Math.hypot(P[0] - e[0], P[1] - e[1]) / 43); for (j = 1; j <= n; j++) { var t = j / n, u = 1 - t; h += '<circle class="' + (j % 4 === 0 ? 'nv-titila' : '') + '" style="animation-delay:-' + f1(az(0, 4)) + 's" cx="' + f1(u * u * P[0] + 2 * u * t * mx + t * t * e[0]) + '" cy="' + f1(u * u * P[1] + 2 * u * t * my + t * t * e[1] + 6) + '" r="15" fill="url(#f-b)"/>'; } h += '</g>'; });
    var letrero = '<svg class="nv-letrero" viewBox="0 0 320 246" aria-hidden="true">' + cartel('q') + '</svg>'; return '<svg class="nv-fondo" viewBox="0 0 1440 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + h + '</svg><svg class="nv-arbol" viewBox="-190 -660 380 690" aria-hidden="true">' + arbol() + '</svg>' + letrero;
  }
  /* ───────── CELULAR: fondo simplificado, solo se ve en pantallas angostas (caja 375 × 760, anclado abajo) ───────── */
  function movil() {
    var h = '<defs><linearGradient id="m-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070914"/><stop offset=".55" stop-color="#15121f"/><stop offset="1" stop-color="#2b1a12"/></linearGradient><radialGradient id="m-g"><stop offset="0" stop-color="#ffb866" stop-opacity=".5"/><stop offset=".45" stop-color="#ff8a2a" stop-opacity=".16"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient><radialGradient id="m-b"><stop offset="0" stop-color="#fffbe6"/><stop offset=".25" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".55" stop-color="#ffa63a" stop-opacity=".3"/><stop offset="1" stop-color="#ff9a2a" stop-opacity="0"/></radialGradient><linearGradient id="m-p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2683c"/><stop offset="1" stop-color="#b8431f"/></linearGradient><linearGradient id="m-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2730"/><stop offset="1" stop-color="#0e0d12"/></linearGradient></defs>', i;
    h += rect(-200, -100, 775, 960, 'url(#m-c)');
    for (i = 0; i < 26; i++) h += '<circle cx="' + f1(az(0, 375)) + '" cy="' + f1(az(0, 260)) + '" r="' + f1(az(.5, 1.3)) + '" fill="#fff" opacity="' + f1(az(.15, .6)) + '"/>';
    function guirnalda(x0, y0, x1, y1, caida, n) { var mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + caida, r = '<path d="M' + x0 + ' ' + y0 + 'Q' + mx + ' ' + my + ' ' + x1 + ' ' + y1 + '" stroke="#5a3e26" stroke-width="1.4" fill="none"/>', j; for (j = 1; j < n; j++) { var t = j / n, u = 1 - t; r += '<circle class="nv-titila" style="animation-delay:-' + f1(az(0, 4)) + 's" cx="' + f1(u * u * x0 + 2 * u * t * mx + t * t * x1) + '" cy="' + f1(u * u * y0 + 2 * u * t * my + t * t * y1 + 4) + '" r="11" fill="url(#m-b)"/>'; } return r; }
    /* noche, resplandor detrás de Robi y una guirnalda */
    h += '<ellipse cx="205" cy="470" rx="250" ry="290" fill="url(#m-g)"/>' + guirnalda(-20, 40, 395, 60, 70, 15);
    h += rect(-200, 640, 775, 220, 'url(#m-s)') + '<path d="M-200 640H575" stroke="#fff" stroke-opacity=".08"/>';

    return '<svg class="nv-movil" viewBox="0 0 375 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + h + '</svg>';
  }
  window.navidadFondo = function (hero) {
    var d = document.createElement('div'); d.className = 'nv'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = movil() + fondo() + '<div class="nv-robi"></div>'; hero.insertBefore(d, hero.firstChild);
    /* el letrero y las guirnaldas van en sus propias capas, para que la noche no los apague */
    var f = d.querySelector('.nv-fondo'), pn = f.querySelector('.nv-pant'), f2 = f.cloneNode(false); f2.setAttribute('class', 'nv-fondo nv-fondo2'); f2.appendChild(pn); f.parentNode.insertBefore(f2, f.nextSibling);
    var lu = f.cloneNode(false); lu.setAttribute('class', 'nv-fondo nv-fondo3'); f.querySelectorAll('.nv-cuerda').forEach(function (n) { lu.appendChild(n); }); f2.parentNode.insertBefore(lu, f2);
    /* Noche: una capa oscura detrás (fondo) y otra suave encima (todo). Con la luz encendida, cada capa abre un hueco que la sigue. */
    var ar0 = d.querySelector('.nv-arbol'), f2b = d.querySelector('.nv-fondo3') || ar0, huecos = [], capas = [];
    function capa(c, antes) { [['nv-osc', capas], ['nv-hueco', huecos]].forEach(function (q) { var n = document.createElement('div'); n.className = q[0] + ' ' + c; antes ? d.insertBefore(n, antes) : d.appendChild(n); q[1].push(n); }); }
    capa('nv-o1', f2b); capa('nv-o2', null);
    var luz = document.getElementById('luz'), orbe = luz && luz.querySelector('.hero__orbe');
    if (orbe) {
      var sig = function () { huecos.forEach(function (n) { n.style.transform = orbe.style.transform; }); }; new MutationObserver(sig).observe(orbe, { attributes: true, attributeFilter: ['style'] }); sig();
      var est = function () { d.classList.toggle('con-luz', luz.classList.contains('activa')); }; new MutationObserver(est).observe(luz, { attributes: true, attributeFilter: ['class'] }); est();
    }
    /* El aviso de Parque Central se centra solo en la pared visible (entre el borde de la ventana y el árbol) y se achica si no cabe */
    var muro = d.querySelector('.nv-muro'), arb = d.querySelector('.nv-arbol');
    function centrar() {
      if (innerWidth <= 860) { muro.removeAttribute('transform'); return; }
      var e = Math.max(hero.clientWidth / 1440, hero.clientHeight / 780), x0 = 720 - hero.clientWidth / 2 / e, A = arb.getBoundingClientRect(), H = hero.getBoundingClientRect(), k = A.height / 690;
      var z = 1, x1 = 454, q; for (q = 0; q < 5; q++) { var yb = 219 + 123 * z + (hero.clientHeight / e - 780) / 2, t = (-24 - ((yb * e + H.top - A.top) / k - 660)) / 470, ancho = (t > 1 ? 28 : 160 * (1 - .86 * t)) * k; x1 = Math.min(x0 + (A.left - H.left + 190 * k - ancho) / e, 454); z = Math.max(.55, Math.min(1, (x1 - x0 - 40) / 240)); }
      muro.setAttribute('transform', 'translate(' + ((x0 + x1) / 2).toFixed(1) + ' 219) scale(' + z.toFixed(3) + ') translate(-184 -219)');
    }
    new ResizeObserver(centrar).observe(hero); centrar();
    return d.querySelector('.nv-robi');
  };
})();
