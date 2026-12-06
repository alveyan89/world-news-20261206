// Deterministic Canvas 2D editorial artwork & collision-free world atlas
(function () {
  function drawBadgeOverlay(ctx, text, x, y, bg, fg) {
    ctx.font = 'bold 9px "Liberation Sans", sans-serif';
    const tw = ctx.measureText(text).width;
    ctx.fillStyle = bg || 'rgba(14, 29, 52, 0.90)';
    ctx.fillRect(x, y, tw + 10, 14);
    ctx.fillStyle = fg || '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + 5, y + 7.5);
  }

  // [1] Hormuz 5 Tankers Claim (241x78)
  function drawHormuzScene(c) {
    const ctx = c.getContext('2d'), w = c.width, h = c.height;
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, '#1B2840');
    sky.addColorStop(0.65, '#4A3648');
    sky.addColorStop(1, '#B35D38');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#2B2428';
    ctx.beginPath(); ctx.moveTo(0, h * 0.6); ctx.lineTo(42, h * 0.44); ctx.lineTo(72, h * 0.6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w, h * 0.6); ctx.lineTo(w - 48, h * 0.45); ctx.lineTo(w - 78, h * 0.6); ctx.closePath(); ctx.fill();

    const sea = ctx.createLinearGradient(0, h * 0.6, 0, h);
    sea.addColorStop(0, '#162F4A');
    sea.addColorStop(1, '#0C1A2B');
    ctx.fillStyle = sea;
    ctx.fillRect(0, h * 0.6, w, h * 0.4);

    const ships = [[36, 54, 0.72], [80, 51, 0.66], [122, 56, 0.90], [168, 53, 0.78], [206, 55, 0.72]];
    for (let i = 0; i < ships.length; i++) {
      const sx = ships[i][0], sy = ships[i][1], sc = ships[i][2];
      const sm = ctx.createLinearGradient(sx, sy, sx + 14, sy - 36 * sc);
      sm.addColorStop(0, 'rgba(255, 130, 42, 0.85)');
      sm.addColorStop(0.45, 'rgba(42, 38, 44, 0.88)');
      sm.addColorStop(1, 'rgba(30, 30, 38, 0.08)');
      ctx.fillStyle = sm;
      ctx.beginPath();
      ctx.moveTo(sx - 4, sy - 4);
      ctx.quadraticCurveTo(sx + 2, sy - 22 * sc, sx + 16, sy - 34 * sc);
      ctx.lineTo(sx + 25, sy - 32 * sc);
      ctx.quadraticCurveTo(sx + 10, sy - 15 * sc, sx + 6, sy - 4);
      ctx.fill();

      const gl = ctx.createRadialGradient(sx, sy - 5, 1, sx, sy - 5, 10 * sc);
      gl.addColorStop(0, '#FFE488');
      gl.addColorStop(0.5, '#FF682B');
      gl.addColorStop(1, 'rgba(255, 68, 20, 0)');
      ctx.fillStyle = gl;
      ctx.fillRect(sx - 11, sy - 15, 22, 26);

      ctx.fillStyle = '#151922';
      ctx.beginPath();
      ctx.moveTo(sx - 13 * sc, sy); ctx.lineTo(sx + 13 * sc, sy);
      ctx.lineTo(sx + 10 * sc, sy + 5 * sc); ctx.lineTo(sx - 10 * sc, sy + 5 * sc);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#EAE6DC';
      ctx.fillRect(sx + 5 * sc, sy - 5 * sc, 4.5 * sc, 5 * sc);
    }
    drawBadgeOverlay(ctx, '5 SHIPS · IRGC CLAIM', 6, h - 19, 'rgba(176, 36, 30, 0.94)');
  }

  // [2] Israel Knesset 27-27 Deadline (241x78)
  function drawKnessetScene(c) {
    const ctx = c.getContext('2d'), w = c.width, h = c.height;
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#E3ECF5');
    bg.addColorStop(0.7, '#C4D5E6');
    bg.addColorStop(1, '#9BAAB8');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#DDD0BA';
    ctx.fillRect(14, 22, 90, 40);
    ctx.fillStyle = '#2B3E58';
    for (let x = 22; x < 98; x += 12) ctx.fillRect(x, 26, 6, 34);
    ctx.fillStyle = '#B8A990';
    ctx.fillRect(10, 18, 98, 5);

    const cx = 178, cy = 56;
    const rows = [28, 36, 44], perRow = [14, 18, 22];
    for (let r = 0; r < rows.length; r++) {
      const rad = rows[r], cnt = perRow[r];
      for (let i = 0; i < cnt; i++) {
        const a = Math.PI + (i / (cnt - 1)) * Math.PI;
        const sx = cx + Math.cos(a) * rad, sy = cy + Math.sin(a) * rad * 0.86;
        ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = i < cnt / 2 ? '#1E6F9F' : '#C93B30'; ctx.fill();
      }
    }
    ctx.fillStyle = '#11151D';
    ctx.font = 'bold 12px "Liberation Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('27 - 27', cx, 53);

    drawBadgeOverlay(ctx, 'DEADLINE TONIGHT', 6, h - 19, 'rgba(14, 29, 52, 0.92)');
  }

  // [3] Wall Street 23/5 Trading Launch (241x78)
  function drawWallStScene(c) {
    const ctx = c.getContext('2d'), w = c.width, h = c.height;
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0D1E2E'); bg.addColorStop(1, '#163549');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(110, 210, 190, 0.14)'; ctx.lineWidth = 0.8;
    for (let x = 20; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 16; y < h; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    const pts = [[12, 60], [44, 53], [76, 56], [108, 42], [142, 45], [176, 28], [212, 22], [234, 16]];
    const grad = ctx.createLinearGradient(0, 16, 0, h);
    grad.addColorStop(0, 'rgba(72, 219, 174, 0.42)');
    grad.addColorStop(1, 'rgba(72, 219, 174, 0.02)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.moveTo(pts[0][0], h);
    for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineTo(pts[pts.length - 1][0], h); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = '#5FE8BC'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]); else ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.stroke();

    ctx.beginPath(); ctx.arc(46, 28, 16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'; ctx.fill();
    ctx.strokeStyle = '#18A87A'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(46, 28, 16, -Math.PI / 2, Math.PI * 1.42); ctx.stroke();
    ctx.fillStyle = '#0D1E2E'; ctx.font = 'bold 10px "Liberation Sans", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('23/5', 46, 28.5);

    drawBadgeOverlay(ctx, 'SUN 9 P.M. ET LAUNCH', 6, h - 19, 'rgba(18, 94, 72, 0.94)');
  }

  // [4] Gambia Glass Marble Count (241x78)
  function drawGambiaScene(c) {
    const ctx = c.getContext('2d'), w = c.width, h = c.height;
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#D47635'); sky.addColorStop(0.62, '#ECC06A'); sky.addColorStop(1, '#583A26');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(44, 24, 3, 44, 24, 42);
    sun.addColorStop(0, 'rgba(255, 248, 210, 0.92)'); sun.addColorStop(1, 'rgba(255, 195, 92, 0)');
    ctx.fillStyle = sun; ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#6D4329';
    ctx.beginPath(); ctx.moveTo(0, 56); ctx.quadraticCurveTo(w * 0.4, 46, w, 58); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();

    const drums = [92, 140, 188], cols = ['#2A7F62', '#C94436', '#D49A2A'];
    for (let i = 0; i < drums.length; i++) {
      const dx = drums[i];
      ctx.fillStyle = 'rgba(20, 12, 8, 0.42)';
      ctx.beginPath(); ctx.ellipse(dx + 2, 57, 13, 3.0, 0, 0, Math.PI * 2); ctx.fill();
      const grad = ctx.createLinearGradient(dx - 11, 0, dx + 11, 0);
      grad.addColorStop(0, '#2B221D'); grad.addColorStop(0.38, cols[i]); grad.addColorStop(1, '#1E1613');
      ctx.fillStyle = grad; ctx.fillRect(dx - 11, 24, 22, 33);
      ctx.fillStyle = '#14100E';
      ctx.beginPath(); ctx.ellipse(dx, 24, 11, 3.4, 0, 0, Math.PI * 2); ctx.fill();
    }

    const marbles = [[112, 10], [128, 15], [140, 20]];
    for (let i = 0; i < marbles.length; i++) {
      const mx = marbles[i][0], my = marbles[i][1];
      const mg = ctx.createRadialGradient(mx - 1.2, my - 1.2, 0.6, mx, my, 4);
      mg.addColorStop(0, '#FFFFFF'); mg.addColorStop(0.45, '#7DE2C6'); mg.addColorStop(1, '#1A5240');
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 3.8, 0, Math.PI * 2); ctx.fill();
    }
    drawBadgeOverlay(ctx, 'EARLY RETURNS IN', 6, h - 19, 'rgba(28, 102, 74, 0.92)');
  }

  // Horizontal-Split Medium Card Square-ish Artwork (66x82)
  function drawMediumScenes() {
    // [5] Gaza Flooded Tents + Al-Daraj Strike
    {
      const c = document.getElementById('med-5');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#2E3D50'); g.addColorStop(1, '#58718A');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#3F6380'; ctx.fillRect(0, 56, w, 26);
        [[10, 56], [34, 56]].forEach((t) => {
          ctx.fillStyle = '#E0D9CE';
          ctx.beginPath(); ctx.moveTo(t[0], t[1]); ctx.lineTo(t[0] + 12, t[1] - 18); ctx.lineTo(t[0] + 24, t[1]); ctx.closePath(); ctx.fill();
        });
        ctx.strokeStyle = 'rgba(218, 236, 255, 0.55)'; ctx.lineWidth = 1;
        for (let x = 10; x < w; x += 14) { ctx.beginPath(); ctx.moveTo(x, 6); ctx.lineTo(x - 6, 32); ctx.stroke(); }
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 8.5px "Liberation Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('GAZA TENTS', w / 2, 73);
      }
    }
    // [6] Azores Sao Miguel Flash Floods
    {
      const c = document.getElementById('med-6');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#23364B'); g.addColorStop(1, '#4C7192');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#345370'; ctx.fillRect(0, 52, w, 30);
        // White Azorean houses + red roofs
        [[10, 32], [35, 28]].forEach((hm) => {
          ctx.fillStyle = '#F3EFE7'; ctx.fillRect(hm[0], hm[1], 20, 16);
          ctx.fillStyle = '#B84B39';
          ctx.beginPath(); ctx.moveTo(hm[0] - 2, hm[1]); ctx.lineTo(hm[0] + 10, hm[1] - 8); ctx.lineTo(hm[0] + 22, hm[1]); ctx.fill();
        });
        ctx.save(); ctx.translate(36, 56); ctx.rotate(-0.18);
        ctx.fillStyle = '#C93B30'; ctx.fillRect(-13, -5, 26, 8);
        ctx.restore();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 8.2px "Liberation Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('AZORES FLOOD', w / 2, 74);
      }
    }
    // [7] Australia 46C Heatwave
    {
      const c = document.getElementById('med-7');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#B54026'); g.addColorStop(0.55, '#E87E31'); g.addColorStop(1, '#F2AF4A');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFF1B8';
        ctx.beginPath(); ctx.arc(w / 2, 30, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#6E2B1C';
        ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, 58); ctx.quadraticCurveTo(33, 49, w, 60); ctx.lineTo(w, h); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 12px "Liberation Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('46°C', w / 2, 72);
      }
    }
    // [8] Northern Cyprus Dual Poll 227,642
    {
      const c = document.getElementById('med-8');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#1D334D'); g.addColorStop(1, '#315175');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        [20, 46].forEach((bx, idx) => {
          ctx.fillStyle = '#EAE4D8'; ctx.fillRect(bx - 9, 32, 18, 22);
          ctx.fillStyle = '#182433'; ctx.fillRect(bx - 6, 35, 12, 2.5);
          ctx.fillStyle = idx === 0 ? '#D48A28' : '#409BC2';
          ctx.fillRect(bx - 4, 22, 8, 12);
        });
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 8.5px "Liberation Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('227,642', w / 2, 71);
      }
    }
    // [9] Ladakh 8 Councils Snowy Peaks
    {
      const c = document.getElementById('med-9');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#223A58'); g.addColorStop(1, '#5F7E9C');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#DCE6F0';
        ctx.beginPath(); ctx.moveTo(0, 62); ctx.lineTo(18, 26); ctx.lineTo(36, 44); ctx.lineTo(52, 20); ctx.lineTo(w, 58); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
        ctx.fillStyle = '#142233'; ctx.fillRect(0, 62, w, 20);
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 9.5px "Liberation Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('8 COUNCILS', w / 2, 74);
      }
    }
    // [10] AI Crypto Flaws & Bitcoin
    {
      const c = document.getElementById('med-10');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        ctx.fillStyle = '#122230'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(100, 210, 185, 0.22)'; ctx.lineWidth = 0.8;
        for (let x = 8; x < w; x += 14) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - 10, h); ctx.stroke(); }
        ctx.strokeStyle = '#F2AF4A'; ctx.lineWidth = 2.2;
        ctx.strokeRect(21, 28, 24, 20);
        ctx.beginPath(); ctx.arc(33, 28, 8, Math.PI, 0); ctx.stroke();
        ctx.fillStyle = '#7CEFD1'; ctx.font = 'bold 9px "Liberation Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('NSA PQC', w / 2, 74);
      }
    }
    // [11] China Space Test Shiyan-33
    {
      const c = document.getElementById('med-11');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        ctx.fillStyle = '#0D1526'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E04A3F'; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(10, 64); ctx.quadraticCurveTo(32, 34, 52, 24); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#89B8EA'; ctx.fillRect(10, 18, 16, 8);
        ctx.fillStyle = '#F2AF4A'; ctx.beginPath(); ctx.arc(52, 24, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#DCE5F2'; ctx.font = 'bold 8.5px "Liberation Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('SHIYAN-33', w / 2, 74);
      }
    }
    // [12] F1 Hadjar Pole & UK Snooker Final
    {
      const c = document.getElementById('med-12');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#1B2B42'); g.addColorStop(1, '#19543C');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        for (let r = 0; r < 3; r++) {
          for (let col = 0; col < 6; col++) {
            ctx.fillStyle = (r + col) % 2 === 0 ? '#FFFFFF' : '#11151D';
            ctx.fillRect(14 + col * 6.5, 14 + r * 6.5, 6.5, 6.5);
          }
        }
        ctx.fillStyle = '#E04A3F'; ctx.fillRect(14, 42, 38, 7);
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 9px "Liberation Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('P1 · FINAL', w / 2, 69);
      }
    }
  }

  // Light-ground World Atlas + Levant & Gulf Inset (328x238)
  function drawWhereAtlas(c) {
    const ctx = c.getContext('2d'), w = c.width, h = c.height;
    ctx.fillStyle = '#D8E6F2';
    ctx.fillRect(0, 0, w, h);

    function px(lon) { return ((lon + 135) / 302) * w; }
    function py(lat) { return ((74 - lat) / 138) * h; }

    ctx.strokeStyle = 'rgba(88, 120, 152, 0.16)';
    ctx.lineWidth = 0.6;
    for (let lon = -120; lon <= 150; lon += 30) {
      ctx.beginPath(); ctx.moveTo(px(lon), 0); ctx.lineTo(px(lon), h); ctx.stroke();
    }
    for (let lat = -40; lat <= 60; lat += 20) {
      ctx.beginPath(); ctx.moveTo(0, py(lat)); ctx.lineTo(w, py(lat)); ctx.stroke();
    }

    const continents = [
      [[-132,58],[-124,49],[-122,38],[-114,31],[-105,20],[-92,15],[-83,10],[-79,9],[-85,15],[-88,21],[-97,26],[-89,30],[-82,25],[-80,31],[-75,36],[-70,42],[-64,45],[-56,51],[-64,60],[-78,62],[-94,68],[-116,69],[-132,68]],
      [[-52,60],[-42,60],[-20,70],[-26,73],[-52,72]],
      [[-79,9],[-73,11],[-62,10],[-50,1],[-35,-6],[-39,-15],[-41,-22],[-48,-28],[-56,-35],[-64,-42],[-68,-54],[-74,-52],[-73,-40],[-71,-30],[-71,-18],[-78,-12],[-81,-5],[-79,2]],
      [[-9,37],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[10,58],[5,61],[14,68],[28,70],[40,66],[52,66],[55,54],[45,46],[38,45],[29,41],[24,38],[18,40],[13,44],[9,44],[4,43],[-4,36]],
      [[-6,50],[1,52],[-2,58],[-6,57]],
      [[-6,35],[10,37],[25,31],[33,31],[43,12],[51,12],[45,2],[40,-5],[40,-16],[34,-26],[26,-34],[18,-34],[14,-22],[12,-12],[9,4],[2,6],[-8,5],[-17,14],[-16,22],[-10,30]],
      [[44,-25],[49,-14],[50,-16],[46,-25]],
      [[27,41],[36,37],[35,31],[35,28],[43,13],[56,22],[56,26],[50,29],[57,26],[62,25],[72,20],[77,8],[82,16],[89,22],[97,16],[100,2],[104,2],[104,11],[109,15],[108,21],[121,25],[122,31],[120,38],[127,36],[129,40],[135,44],[141,52],[152,60],[150,69],[120,72],[90,73],[68,69],[56,66],[54,53],[46,45],[40,42]],
      [[130,32],[136,34],[141,38],[144,44],[140,43],[136,37],[131,34]],
      [[96,5],[105,-6],[115,-8],[114,-9],[103,-6],[95,4]],
      [[114,-22],[122,-17],[132,-12],[142,-11],[150,-22],[153,-28],[149,-37],[140,-38],[132,-32],[122,-34],[115,-34],[114,-26]]
    ];

    for (let i = 0; i < continents.length; i++) {
      const poly = continents[i];
      ctx.beginPath();
      for (let j = 0; j < poly.length; j++) {
        const x = px(poly[j][0]), y = py(poly[j][1]);
        if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = '#C9D4BA'; ctx.fill();
      ctx.strokeStyle = '#7E8F78'; ctx.lineWidth = 0.7; ctx.stroke();
    }

    function drawPin(x, y, n, col, r) {
      ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, Math.PI * 2);
      ctx.fillStyle = col; ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.1; ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 8px "Liberation Sans", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(n, x, y + 0.5);
    }

    const worldPins = [
      { n: '3', lon: -74.0, lat: 40.7, col: '#1D755C' },  // NYC Wall St
      { n: '4', lon: -16.6, lat: 13.4, col: '#BA7714' },  // Gambia
      { n: '6', lon: -25.6, lat: 37.8, col: '#27539E' },  // Azores
      { n: '7', lon: 139.0, lat: -26.0, col: '#B92B27' }, // Australia
      { n: '9', lon: 77.6, lat: 34.1, col: '#6D3A8C' },   // Ladakh
      { n: '10', lon: -122.4, lat: 37.8, col: '#1D755C' },// SF AI/Crypto
      { n: '11', lon: 116.4, lat: 39.9, col: '#6D3A8C' }, // China Space
      { n: '15', lon: 8.9, lat: 9.6, col: '#BA7714' },    // Nigeria Plateau
      { n: '16', lon: 25.0, lat: 12.0, col: '#BA7714' },  // Sudan Nyala
      { n: '17', lon: 103.8, lat: 1.3, col: '#6D3A8C' },  // Singapore
      { n: '20', lon: 21.8, lat: 61.5, col: '#27539E' },  // Finland Pori
      { n: '24', lon: -84.4, lat: 33.7, col: '#1F788C' }, // Georgia SEC
      { n: '26', lon: -0.4, lat: 39.5, col: '#27539E' },  // Valencia Marathon
      { n: '28', lon: 23.0, lat: -3.5, col: '#BA7714' }   // DRC Ebola
    ];

    for (let i = 0; i < worldPins.length; i++) {
      const p = worldPins[i];
      drawPin(px(p.lon), py(p.lat), p.n, p.col, 6.4);
    }

    // Highlight box around Levant & Gulf
    const bx1 = px(29), by1 = py(38), bx2 = px(60), by2 = py(21);
    ctx.strokeStyle = '#B92B27'; ctx.lineWidth = 1; ctx.setLineDash([2, 2]);
    ctx.strokeRect(bx1, by1, bx2 - bx1, by2 - by1);
    ctx.setLineDash([]);

    // Bottom-left spacious Levant & Gulf Zoom Inset
    const ix = 6, iy = 144, iw = 144, ih = 88;
    ctx.fillStyle = 'rgba(248, 244, 236, 0.97)'; ctx.fillRect(ix, iy, iw, ih);
    ctx.strokeStyle = '#6E7F91'; ctx.lineWidth = 1; ctx.strokeRect(ix, iy, iw, ih);

    ctx.fillStyle = '#D5DEC6'; ctx.fillRect(ix + 1, iy + 1, iw - 2, ih - 2);
    ctx.fillStyle = '#CBE0F0';
    ctx.beginPath(); ctx.moveTo(ix + 1, iy + 1); ctx.lineTo(ix + 54, iy + 1); ctx.lineTo(ix + 38, iy + 60); ctx.lineTo(ix + 1, iy + 60); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(ix + 84, iy + 40); ctx.lineTo(ix + 142, iy + 62); ctx.lineTo(ix + 142, iy + 86); ctx.lineTo(ix + 98, iy + 74); ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#11151D'; ctx.font = 'bold 7.5px "Liberation Sans", sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('LEVANT & GULF INSET', ix + 5, iy + 9);
    ctx.fillStyle = 'rgba(46, 82, 114, 0.52)'; ctx.font = 'italic 6.5px "Liberation Sans", sans-serif';
    ctx.fillText('MED.', ix + 6, iy + 40);
    ctx.fillText('GULF', ix + 104, iy + 63);

    drawPin(ix + 22, iy + 23, '8', '#27539E', 6.0);  // N. Cyprus
    drawPin(ix + 46, iy + 32, '14', '#B92B27', 6.0); // Beirut
    drawPin(ix + 36, iy + 50, '5', '#B92B27', 6.0);  // Gaza
    drawPin(ix + 56, iy + 48, '2', '#B92B27', 6.0);  // Israel
    drawPin(ix + 94, iy + 54, '13', '#B92B27', 6.0); // Doha
    drawPin(ix + 124, iy + 52, '1', '#B92B27', 6.0); // Hormuz
    drawPin(ix + 116, iy + 74, '12', '#B92B27', 6.0);// Abu Dhabi
  }

  window.renderBroadsheetV5 = function () {
    const s1 = document.getElementById('lead-1'); if (s1) drawHormuzScene(s1);
    const s2 = document.getElementById('lead-2'); if (s2) drawKnessetScene(s2);
    const s3 = document.getElementById('lead-3'); if (s3) drawWallStScene(s3);
    const s4 = document.getElementById('lead-4'); if (s4) drawGambiaScene(s4);
    drawMediumScenes();
    const mapEl = document.getElementById('where-canvas'); if (mapEl) drawWhereAtlas(mapEl);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.renderBroadsheetV5);
  } else {
    window.renderBroadsheetV5();
  }
})();
