// Deterministic Canvas 2D editorial artwork & global atlas painter
(function () {
  function hashNoise(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function addPaperGrain(ctx, w, h, alpha) {
    const img = ctx.getImageData(0, 0, w, h);
    const data = img.data;
    const step = Math.round(255 * alpha);
    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        const g = (hashNoise(x, y) - 0.5) * step;
        const idx = (y * w + x) * 4;
        data[idx] = Math.max(0, Math.min(255, data[idx] + g));
        data[idx + 1] = Math.max(0, Math.min(255, data[idx + 1] + g));
        data[idx + 2] = Math.max(0, Math.min(255, data[idx + 2] + g));
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  function drawKnessetHemicycle(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#131D2E');
    bg.addColorStop(1, '#202E45');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h - 22;
    const rows = [32, 44, 56];
    const perRow = [14, 18, 22]; // 54 dots representing balanced 27 vs 27 parity

    for (let r = 0; r < rows.length; r++) {
      const radius = rows[r];
      const count = perRow[r];
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        const angle = Math.PI + t * Math.PI;
        const sx = cx + Math.cos(angle) * radius;
        const sy = cy + Math.sin(angle) * (radius * 0.85);
        const isLeftBloc = i < count / 2;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.1, 0, Math.PI * 2);
        ctx.fillStyle = isLeftBloc ? '#4AB4C4' : '#E04D43';
        ctx.fill();
      }
    }

    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 64);
    ctx.lineTo(cx, cy - 12);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 16px "Liberation Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('27 vs 27', cx, cy + 8);
    ctx.fillStyle = '#B8C7DB';
    ctx.font = 'bold 8.5px "Liberation Sans", sans-serif';
    ctx.fillText('YASHAR · LIKUD TIE', cx, cy + 19);
  }

  function drawWorldAtlas(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    const ocean = ctx.createRadialGradient(w * 0.54, h * 0.44, 24, w * 0.5, h * 0.5, w * 0.88);
    ocean.addColorStop(0, '#1B314E');
    ocean.addColorStop(0.65, '#122238');
    ocean.addColorStop(1, '#0B1525');
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, w, h);

    function px(lon) {
      return ((lon + 135) / 298) * w;
    }
    function py(lat) {
      return ((74 - lat) / 136) * h;
    }

    ctx.strokeStyle = 'rgba(148, 184, 224, 0.12)';
    ctx.lineWidth = 0.75;
    for (let lon = -120; lon <= 150; lon += 30) {
      ctx.beginPath();
      ctx.moveTo(px(lon), 0);
      ctx.lineTo(px(lon), h);
      ctx.stroke();
    }
    for (let lat = -40; lat <= 60; lat += 20) {
      ctx.beginPath();
      ctx.moveTo(0, py(lat));
      ctx.lineTo(w, py(lat));
      ctx.stroke();
    }

    const continents = [
      // North America
      [[-132,58],[-124,49],[-122,38],[-114,31],[-105,20],[-92,15],[-83,10],[-79,9],[-85,15],[-88,21],[-97,26],[-89,30],[-82,25],[-80,31],[-75,36],[-70,42],[-64,45],[-56,51],[-64,60],[-78,62],[-94,68],[-116,69],[-132,68]],
      // Greenland
      [[-52,60],[-42,60],[-20,70],[-26,73],[-52,72]],
      // South America
      [[-79,9],[-73,11],[-62,10],[-50,1],[-35,-6],[-39,-15],[-41,-22],[-48,-28],[-56,-35],[-64,-42],[-68,-54],[-74,-52],[-73,-40],[-71,-30],[-71,-18],[-78,-12],[-81,-5],[-79,2]],
      // Europe
      [[-9,37],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[10,58],[5,61],[14,68],[28,70],[40,66],[52,66],[55,54],[45,46],[38,45],[29,41],[24,38],[18,40],[13,44],[9,44],[4,43],[-4,36]],
      // UK & Ireland
      [[-6,50],[1,52],[-2,58],[-6,57]],
      // Africa
      [[-6,35],[10,37],[25,31],[33,31],[43,12],[51,12],[45,2],[40,-5],[40,-16],[34,-26],[26,-34],[18,-34],[14,-22],[12,-12],[9,4],[2,6],[-8,5],[-17,14],[-16,22],[-10,30]],
      // Madagascar
      [[44,-25],[49,-14],[50,-16],[46,-25]],
      // Asia & Middle East
      [[27,41],[36,37],[35,31],[35,28],[43,13],[56,22],[56,26],[50,29],[57,26],[62,25],[72,20],[77,8],[82,16],[89,22],[97,16],[100,2],[104,2],[104,11],[109,15],[108,21],[121,25],[122,31],[120,38],[127,36],[129,40],[135,44],[141,52],[152,60],[150,69],[120,72],[90,73],[68,69],[56,66],[54,53],[46,45],[40,42]],
      // Japan
      [[130,32],[136,34],[141,38],[144,44],[140,43],[136,37],[131,34]],
      // Sumatra & Java
      [[96,5],[105,-6],[115,-8],[114,-9],[103,-6],[95,4]],
      // Borneo
      [[110,1],[117,6],[118,1],[115,-3],[110,-2]],
      // Australia
      [[114,-22],[122,-17],[132,-12],[142,-11],[150,-22],[153,-28],[149,-37],[140,-38],[132,-32],[122,-34],[115,-34],[114,-26]]
    ];

    for (let c = 0; c < continents.length; c++) {
      const poly = continents[c];
      ctx.beginPath();
      for (let i = 0; i < poly.length; i++) {
        const x = px(poly[i][0]);
        const y = py(poly[i][1]);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      const land = ctx.createLinearGradient(0, 0, 0, h);
      land.addColorStop(0, '#445A71');
      land.addColorStop(1, '#304155');
      ctx.fillStyle = land;
      ctx.fill();
      ctx.strokeStyle = 'rgba(202, 220, 240, 0.42)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }

    // Subtle ocean watermark labels for quick 300px spatial framing
    ctx.fillStyle = 'rgba(176, 200, 224, 0.25)';
    ctx.font = 'bold 9.5px "Liberation Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('N. AMERICA', px(-102), py(46));
    ctx.fillText('S. AMERICA', px(-58), py(-14));
    ctx.fillText('AFRICA', px(18), py(18));
    ctx.fillText('ASIA', px(96), py(48));
    ctx.fillText('AUSTRALIA', px(133), py(-25));

    const regionColor = {
      me: '#E54B3C',
      af: '#E5A135',
      am: '#3CA3B8',
      eu: '#6889E0',
      ap: '#C96AB8'
    };

    // 18 collision-free numbered markers matching every wire card
    const pins = [
      { n: '1', lon: 55.2, lat: 26.2, r: 'me' },  // Hormuz & Doha
      { n: '2', lon: 34.5, lat: 31.5, r: 'me' },  // Gaza & Knesset
      { n: '3', lon: 41.5, lat: 19.5, r: 'me' },  // Riyadh / Yemen Air
      { n: '4', lon: -16.6, lat: 13.4, r: 'af' }, // The Gambia
      { n: '5', lon: 23.5, lat: -2.5, r: 'af' },  // DRC Ebola
      { n: '6', lon: 46.5, lat: 5.5, r: 'af' },   // Horn Somalia/Sudan
      { n: '7', lon: -97.8, lat: 31.1, r: 'am' }, // Fort Hood TX
      { n: '8', lon: -66.9, lat: 10.5, r: 'am' }, // Caracas Venezuela
      { n: '9', lon: -56.2, lat: -34.9, r: 'am' },// Montevideo Mercosur
      { n: '10', lon: 7.0, lat: 51.0, r: 'eu' },  // Cologne Ford / EU
      { n: '11', lon: 13.0, lat: 41.5, r: 'eu' }, // Rome / Zagreb
      { n: '12', lon: 31.0, lat: 50.5, r: 'eu' }, // Kyiv / MI6 600k
      { n: '13', lon: 64.5, lat: 29.8, r: 'ap' }, // Reko Diq Balochistan
      { n: '14', lon: 79.9, lat: 7.2, r: 'ap' },  // Colombo
      { n: '15', lon: 112.6, lat: -8.0, r: 'ap' },// Malang East Java
      { n: '16', lon: 113.0, lat: 28.2, r: 'ap' },// Changsha AI Forum
      { n: '17', lon: 139.7, lat: 35.7, r: 'ap' },// Tokyo Diet
      { n: '18', lon: 150.5, lat: -33.5, r: 'ap' }// Sydney Bondi
    ];

    for (let i = 0; i < pins.length; i++) {
      const p = pins[i];
      const x = px(p.lon);
      const y = py(p.lat);

      const glow = ctx.createRadialGradient(x, y, 2, x, y, 11);
      glow.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 11, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y, 8.0, 0, Math.PI * 2);
      ctx.fillStyle = regionColor[p.r];
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 9.5px "Liberation Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.n, x, y + 0.5);
    }

    addPaperGrain(ctx, w, h, 0.025);
  }

  function drawAfricaGambia(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;

    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#D97B38');
    sky.addColorStop(0.58, '#E9B45D');
    sky.addColorStop(1, '#4C3325');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.25, h * 0.34, 4, w * 0.25, h * 0.34, 48);
    sun.addColorStop(0, 'rgba(255, 244, 194, 0.92)');
    sun.addColorStop(1, 'rgba(255, 190, 92, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#6C422B';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.70);
    ctx.quadraticCurveTo(w * 0.35, h * 0.56, w, h * 0.66);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    const drumX = [w * 0.32, w * 0.54, w * 0.76];
    const drumColors = ['#2A7F62', '#C94436', '#D49A2A'];
    for (let i = 0; i < drumX.length; i++) {
      const dx = drumX[i];
      ctx.fillStyle = 'rgba(20, 12, 8, 0.42)';
      ctx.beginPath();
      ctx.ellipse(dx + 3, h * 0.91, 15, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      const grad = ctx.createLinearGradient(dx - 12, 0, dx + 12, 0);
      grad.addColorStop(0, '#2B221D');
      grad.addColorStop(0.35, drumColors[i]);
      grad.addColorStop(1, '#1E1613');
      ctx.fillStyle = grad;
      ctx.fillRect(dx - 12, h * 0.44, 24, h * 0.47);
      ctx.fillStyle = '#14100E';
      ctx.beginPath();
      ctx.ellipse(dx, h * 0.44, 12, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const marbles = [[w * 0.42, h * 0.22], [w * 0.49, h * 0.29], [w * 0.54, h * 0.37]];
    for (let i = 0; i < marbles.length; i++) {
      const mx = marbles[i][0], my = marbles[i][1];
      const mg = ctx.createRadialGradient(mx - 1.2, my - 1.2, 0.6, mx, my, 4.4);
      mg.addColorStop(0, '#FFFFFF');
      mg.addColorStop(0.45, '#7DE2C6');
      mg.addColorStop(1, '#1A5240');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mx, my, 4.1, 0, Math.PI * 2);
      ctx.fill();
    }
    addPaperGrain(ctx, w, h, 0.04);
  }

  function drawAmericasDusk(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#1B2338');
    bg.addColorStop(0.62, '#43384C');
    bg.addColorStop(0.86, '#A6543D');
    bg.addColorStop(1, '#16171E');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#11131A';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.80);
    ctx.lineTo(w * 0.42, h * 0.74);
    ctx.lineTo(w, h * 0.72);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(244, 198, 122, 0.88)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(26, h * 0.48);
    ctx.lineTo(w - 26, h * 0.48);
    ctx.stroke();

    [26, w - 26].forEach((x, idx) => {
      ctx.beginPath();
      ctx.arc(x, h * 0.48, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = idx === 1 ? '#E05244' : '#F4C67A';
      ctx.fill();
    });

    ctx.fillStyle = '#F7EFE2';
    ctx.font = 'bold 11.5px "Liberation Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('1961', 16, h * 0.33);
    ctx.textAlign = 'right';
    ctx.fillText('2026', w - 16, h * 0.33);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F4C67A';
    ctx.fillText('65-YR GAP', w / 2, h * 0.33);

    addPaperGrain(ctx, w, h, 0.035);
  }

  function drawAsiaRidge(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;

    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#222F3E');
    sky.addColorStop(0.55, '#4A5F70');
    sky.addColorStop(1, '#9E6E47');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#2B3540';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.56);
    ctx.lineTo(w * 0.25, h * 0.36);
    ctx.lineTo(w * 0.46, h * 0.52);
    ctx.lineTo(w * 0.70, h * 0.32);
    ctx.lineTo(w, h * 0.45);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#1C222A';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.68);
    ctx.lineTo(w * 0.36, h * 0.61);
    ctx.lineTo(w * 0.62, h * 0.72);
    ctx.lineTo(w, h * 0.64);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(232, 168, 92, 0.38)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(12, h * 0.76);
    ctx.lineTo(w * 0.42, h * 0.70);
    ctx.lineTo(w * 0.70, h * 0.82);
    ctx.lineTo(w - 10, h * 0.74);
    ctx.stroke();

    ctx.fillStyle = 'rgba(244, 188, 94, 0.2)';
    ctx.beginPath();
    ctx.moveTo(w * 0.64, h * 0.68);
    ctx.lineTo(w * 0.36, h * 0.98);
    ctx.lineTo(w * 0.78, h * 0.98);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(w * 0.64, h * 0.68, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD98E';
    ctx.fill();

    addPaperGrain(ctx, w, h, 0.04);
  }

  function drawEconomyQuantum(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0F222D');
    bg.addColorStop(1, '#193948');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(104, 214, 196, 0.16)';
    ctx.lineWidth = 0.8;
    for (let x = 16; x < w; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x - 18, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 18, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    const x1 = 30, y1 = h * 0.70;
    const x2 = w * 0.48, y2 = h * 0.38;
    const fillGrad = ctx.createLinearGradient(0, y2, 0, h);
    fillGrad.addColorStop(0, 'rgba(72, 207, 173, 0.38)');
    fillGrad.addColorStop(1, 'rgba(72, 207, 173, 0.02)');
    ctx.fillStyle = fillGrad;
    ctx.beginPath();
    ctx.moveTo(x1, h);
    ctx.lineTo(x1, y1);
    ctx.quadraticCurveTo(w * 0.28, h * 0.62, x2, y2);
    ctx.lineTo(x2, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#5FE0BE';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(w * 0.28, h * 0.62, x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x2, y2, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = '#7CEFD1';
    ctx.fill();

    ctx.fillStyle = '#E8F7F3';
    ctx.font = 'bold 11.5px "Liberation Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('2.9%', 12, y1 - 8);
    ctx.fillStyle = '#7CEFD1';
    ctx.font = 'bold 13.5px "Liberation Sans", sans-serif';
    ctx.fillText('3.2% OECD', x2 + 8, y2 + 4);

    addPaperGrain(ctx, w, h, 0.025);
  }

  window.renderBroadsheetArt = function () {
    const mapEl = document.getElementById('atlas-canvas');
    if (mapEl) drawWorldAtlas(mapEl);
    const kEl = document.getElementById('knesset-canvas');
    if (kEl) drawKnessetHemicycle(kEl);
    const aEl = document.getElementById('africa-canvas');
    if (aEl) drawAfricaGambia(aEl);
    const amEl = document.getElementById('americas-canvas');
    if (amEl) drawAmericasDusk(amEl);
    const asEl = document.getElementById('asia-canvas');
    if (asEl) drawAsiaRidge(asEl);
    const ecEl = document.getElementById('economy-canvas');
    if (ecEl) drawEconomyQuantum(ecEl);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.renderBroadsheetArt);
  } else {
    window.renderBroadsheetArt();
  }
})();
