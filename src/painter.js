// Deterministic Canvas 2D editorial illustrations & light-ground world atlas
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

  function drawBadgeOverlay(ctx, text, x, y, bg, fg) {
    ctx.font = 'bold 9.5px "Liberation Sans", sans-serif';
    const tw = ctx.measureText(text).width;
    ctx.fillStyle = bg || 'rgba(14, 29, 52, 0.88)';
    ctx.fillRect(x, y, tw + 10, 15);
    ctx.fillStyle = fg || '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + 5, y + 8);
  }

  // [1] Hormuz 5 Tankers Claim
  function drawHormuzScene(c) {
    const ctx = c.getContext('2d'), w = c.width, h = c.height;
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, '#1B2840');
    sky.addColorStop(0.65, '#4A3648');
    sky.addColorStop(1, '#B35D38');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Rocky strait headlands
    ctx.fillStyle = '#2B2428';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.6);
    ctx.lineTo(44, h * 0.44);
    ctx.lineTo(74, h * 0.6);
    ctx.lineTo(0, h * 0.6);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w, h * 0.6);
    ctx.lineTo(w - 52, h * 0.46);
    ctx.lineTo(w - 82, h * 0.6);
    ctx.fill();

    const sea = ctx.createLinearGradient(0, h * 0.6, 0, h);
    sea.addColorStop(0, '#162F4A');
    sea.addColorStop(1, '#0C1A2B');
    ctx.fillStyle = sea;
    ctx.fillRect(0, h * 0.6, w, h * 0.4);

    const ships = [[36, 55, 0.72], [80, 52, 0.66], [122, 58, 0.92], [168, 54, 0.8], [206, 56, 0.74]];
    for (let i = 0; i < ships.length; i++) {
      const sx = ships[i][0], sy = ships[i][1], sc = ships[i][2];
      // Smoke plume
      const sm = ctx.createLinearGradient(sx, sy, sx + 14, sy - 38 * sc);
      sm.addColorStop(0, 'rgba(255, 130, 42, 0.85)');
      sm.addColorStop(0.45, 'rgba(42, 38, 44, 0.88)');
      sm.addColorStop(1, 'rgba(30, 30, 38, 0.08)');
      ctx.fillStyle = sm;
      ctx.beginPath();
      ctx.moveTo(sx - 4, sy - 4);
      ctx.quadraticCurveTo(sx + 2, sy - 24 * sc, sx + 16, sy - 36 * sc);
      ctx.lineTo(sx + 26, sy - 34 * sc);
      ctx.quadraticCurveTo(sx + 10, sy - 16 * sc, sx + 6, sy - 4);
      ctx.fill();

      // Fire glow + water reflection
      const gl = ctx.createRadialGradient(sx, sy - 5, 1, sx, sy - 5, 11 * sc);
      gl.addColorStop(0, '#FFE488');
      gl.addColorStop(0.5, '#FF682B');
      gl.addColorStop(1, 'rgba(255, 68, 20, 0)');
      ctx.fillStyle = gl;
      ctx.fillRect(sx - 12, sy - 16, 24, 30);

      // Tanker hull
      ctx.fillStyle = '#151922';
      ctx.beginPath();
      ctx.moveTo(sx - 14 * sc, sy);
      ctx.lineTo(sx + 14 * sc, sy);
      ctx.lineTo(sx + 11 * sc, sy + 5 * sc);
      ctx.lineTo(sx - 11 * sc, sy + 5 * sc);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#EAE6DC';
      ctx.fillRect(sx + 5 * sc, sy - 5 * sc, 5 * sc, 5 * sc);
    }

    drawBadgeOverlay(ctx, '5 SHIPS · IRGC CLAIM', 6, h - 20, 'rgba(176, 36, 30, 0.92)');
    addPaperGrain(ctx, w, h, 0.03);
  }

  // [2] Israel Knesset 27-27 Coalition Deadline
  function drawKnessetScene(c) {
    const ctx = c.getContext('2d'), w = c.width, h = c.height;
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#E3ECF5');
    bg.addColorStop(0.7, '#C4D5E6');
    bg.addColorStop(1, '#9BAAB8');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Knesset facade silhouette left
    ctx.fillStyle = '#DDD0BA';
    ctx.fillRect(14, 24, 92, 42);
    ctx.fillStyle = '#2B3E58';
    for (let x = 22; x < 100; x += 12) {
      ctx.fillRect(x, 28, 6, 36);
    }
    ctx.fillStyle = '#B8A990';
    ctx.fillRect(10, 20, 100, 5);

    // Hemicycle 27 vs 27 seats right (larger inner arc so text never touches dots)
    const cx = 178, cy = 58;
    const rows = [28, 36, 44];
    const perRow = [14, 18, 22];
    for (let r = 0; r < rows.length; r++) {
      const rad = rows[r], cnt = perRow[r];
      for (let i = 0; i < cnt; i++) {
        const a = Math.PI + (i / (cnt - 1)) * Math.PI;
        const sx = cx + Math.cos(a) * rad;
        const sy = cy + Math.sin(a) * rad * 0.86;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = i < cnt / 2 ? '#1E6F9F' : '#C93B30';
        ctx.fill();
      }
    }

    ctx.fillStyle = '#11151D';
    ctx.font = 'bold 12px "Liberation Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('27 - 27', cx, 55);

    drawBadgeOverlay(ctx, 'DEADLINE TONIGHT', 6, h - 20, 'rgba(14, 29, 52, 0.90)');
    addPaperGrain(ctx, w, h, 0.025);
  }

  // [3] Wall Street 23-Hour Trading Launch
  function drawWallStScene(c) {
    const ctx = c.getContext('2d'), w = c.width, h = c.height;
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0D1E2E');
    bg.addColorStop(1, '#163549');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = 'rgba(110, 210, 190, 0.14)';
    ctx.lineWidth = 0.8;
    for (let x = 20; x < w; x += 28) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 16; y < h; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Glowing stock curve + area fill
    const pts = [[12, 62], [44, 55], [76, 58], [108, 44], [142, 47], [176, 30], [212, 24], [234, 18]];
    const grad = ctx.createLinearGradient(0, 18, 0, h);
    grad.addColorStop(0, 'rgba(72, 219, 174, 0.42)');
    grad.addColorStop(1, 'rgba(72, 219, 174, 0.02)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], h);
    for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineTo(pts[pts.length - 1][0], h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#5FE8BC';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
      else ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.stroke();

    // Clean 23/5 clock dial
    ctx.beginPath();
    ctx.arc(46, 30, 17, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.fill();
    ctx.strokeStyle = '#18A87A';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(46, 30, 17, -Math.PI / 2, Math.PI * 1.42);
    ctx.stroke();
    ctx.fillStyle = '#0D1E2E';
    ctx.font = 'bold 10.5px "Liberation Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('23/5', 46, 30);

    drawBadgeOverlay(ctx, 'SUN 9 P.M. ET LAUNCH', 6, h - 20, 'rgba(18, 94, 72, 0.94)');
    addPaperGrain(ctx, w, h, 0.025);
  }

  // [4] The Gambia Glass-Marble Tally
  function drawGambiaScene(c) {
    const ctx = c.getContext('2d'), w = c.width, h = c.height;
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#D47635');
    sky.addColorStop(0.62, '#ECC06A');
    sky.addColorStop(1, '#583A26');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(46, 26, 3, 46, 26, 44);
    sun.addColorStop(0, 'rgba(255, 248, 210, 0.92)');
    sun.addColorStop(1, 'rgba(255, 195, 92, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    // Horizon ridge
    ctx.fillStyle = '#6D4329';
    ctx.beginPath();
    ctx.moveTo(0, 56);
    ctx.quadraticCurveTo(w * 0.4, 46, w, 58);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fill();

    const drums = [92, 140, 188];
    const cols = ['#2A7F62', '#C94436', '#D49A2A'];
    for (let i = 0; i < drums.length; i++) {
      const dx = drums[i];
      ctx.fillStyle = 'rgba(20, 12, 8, 0.42)';
      ctx.beginPath(); ctx.ellipse(dx + 2, 58, 13, 3.0, 0, 0, Math.PI * 2); ctx.fill();
      const grad = ctx.createLinearGradient(dx - 11, 0, dx + 11, 0);
      grad.addColorStop(0, '#2B221D');
      grad.addColorStop(0.38, cols[i]);
      grad.addColorStop(1, '#1E1613');
      ctx.fillStyle = grad;
      ctx.fillRect(dx - 11, 24, 22, 34);
      ctx.fillStyle = '#14100E';
      ctx.beginPath(); ctx.ellipse(dx, 24, 11, 3.4, 0, 0, Math.PI * 2); ctx.fill();
    }

    const marbles = [[112, 10], [128, 15], [140, 20]];
    for (let i = 0; i < marbles.length; i++) {
      const mx = marbles[i][0], my = marbles[i][1];
      const mg = ctx.createRadialGradient(mx - 1.2, my - 1.2, 0.6, mx, my, 4);
      mg.addColorStop(0, '#FFFFFF');
      mg.addColorStop(0.45, '#7DE2C6');
      mg.addColorStop(1, '#1A5240');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(mx, my, 3.8, 0, Math.PI * 2); ctx.fill();
    }

    drawBadgeOverlay(ctx, 'COUNT UNDER WAY', 6, h - 20, 'rgba(28, 102, 74, 0.92)');
    addPaperGrain(ctx, w, h, 0.03);
  }

  // Medium Card Mini-Scenes (241x40)
  function drawMediumScenes() {
    // [5] Gaza Flooded Tents + Strike
    {
      const c = document.getElementById('med-5');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#364659'); g.addColorStop(1, '#667B8E');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#4B6E8C'; ctx.fillRect(0, 29, w, 11);
        for (let x = 22; x < 170; x += 34) {
          ctx.fillStyle = '#D7CFC2';
          ctx.beginPath(); ctx.moveTo(x, 29); ctx.lineTo(x + 14, 15); ctx.lineTo(x + 28, 29); ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = 'rgba(220,238,255,0.45)'; ctx.lineWidth = 1;
        for (let x = 18; x < w; x += 22) { ctx.beginPath(); ctx.moveTo(x, 2); ctx.lineTo(x - 6, 22); ctx.stroke(); }
        drawBadgeOverlay(ctx, 'FLOODS & STRIKE', 140, 12, 'rgba(176,36,30,0.88)');
      }
    }
    // [6] Azores Flash Flood
    {
      const c = document.getElementById('med-6');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#2B3E52'); g.addColorStop(1, '#587894');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#3C5975'; ctx.fillRect(0, 26, w, 14);
        // Azores hillside homes
        for (let x = 16; x < 120; x += 28) {
          ctx.fillStyle = '#F2EFE9'; ctx.fillRect(x, 15, 20, 12);
          ctx.fillStyle = '#B84B39'; ctx.beginPath(); ctx.moveTo(x - 2, 15); ctx.lineTo(x + 10, 7); ctx.lineTo(x + 22, 15); ctx.fill();
        }
        // Tilted car in floodwater
        ctx.save(); ctx.translate(178, 28); ctx.rotate(-0.18);
        ctx.fillStyle = '#C93B30'; ctx.fillRect(-13, -6, 26, 9);
        ctx.restore();
        drawBadgeOverlay(ctx, 'SAO MIGUEL', 6, 4, 'rgba(14,29,52,0.84)');
      }
    }
    // [7] Australia 46C Heatwave
    {
      const c = document.getElementById('med-7');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, '#B54026'); g.addColorStop(0.6, '#E87E31'); g.addColorStop(1, '#F2AF4A');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFF1B8';
        ctx.beginPath(); ctx.arc(44, 20, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#6E2B1C';
        ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(0, 31); ctx.quadraticCurveTo(110, 23, w, 33); ctx.lineTo(w, 40); ctx.fill();
        drawBadgeOverlay(ctx, '46°C INLAND PEAK', 124, 12, 'rgba(120,24,18,0.90)');
      }
    }
    // [8] Northern Cyprus Dual Poll
    {
      const c = document.getElementById('med-8');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, '#233852'); g.addColorStop(1, '#395778');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        // Twin ballot boxes
        [44, 96].forEach((bx, idx) => {
          ctx.fillStyle = '#E6E1D6'; ctx.fillRect(bx - 13, 14, 26, 22);
          ctx.fillStyle = '#182433'; ctx.fillRect(bx - 8, 17, 16, 2.5);
          ctx.fillStyle = idx === 0 ? '#D48A28' : '#3C93B8';
          ctx.fillRect(bx - 5, 8, 10, 9);
        });
        drawBadgeOverlay(ctx, '2 POLLS · 1 DAY', 136, 12, 'rgba(14,29,52,0.88)');
      }
    }
    // [9] Ladakh 8 Councils & Tirupati
    {
      const c = document.getElementById('med-9');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#28405E'); g.addColorStop(1, '#68839E');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D9E4EE';
        ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(36, 12); ctx.lineTo(68, 28); ctx.lineTo(106, 9); ctx.lineTo(144, 40); ctx.fill();
        drawBadgeOverlay(ctx, '8 COUNCILS', 154, 12, 'rgba(14,29,52,0.88)');
      }
    }
    // [10] AI Crypto Flaws & Bitcoin
    {
      const c = document.getElementById('med-10');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        ctx.fillStyle = '#142433'; ctx.fillRect(0, 0, w, h);
        // Lattice grid + open padlock
        ctx.strokeStyle = 'rgba(100, 210, 185, 0.25)'; ctx.lineWidth = 0.8;
        for (let x = 10; x < w; x += 20) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - 10, h); ctx.stroke(); }
        ctx.strokeStyle = '#F2AF4A'; ctx.lineWidth = 2;
        ctx.strokeRect(24, 18, 18, 15);
        ctx.beginPath(); ctx.arc(33, 18, 6, Math.PI, 0); ctx.stroke();
        drawBadgeOverlay(ctx, 'AI -> NSA PQC', 136, 12, 'rgba(18,94,72,0.9)');
      }
    }
    // [11] China Space Test Shiyan-33
    {
      const c = document.getElementById('med-11');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        ctx.fillStyle = '#0D1526'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E04A3F'; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(18, 34); ctx.quadraticCurveTo(75, 10, 126, 20); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#89B8EA'; ctx.fillRect(18, 10, 18, 8);
        ctx.fillStyle = '#F2AF4A'; ctx.beginPath(); ctx.arc(126, 20, 4, 0, Math.PI * 2); ctx.fill();
        drawBadgeOverlay(ctx, 'ORBITAL TEST', 142, 12, 'rgba(176,36,30,0.88)');
      }
    }
    // [12] F1 + Snooker + Chess
    {
      const c = document.getElementById('med-12');
      if (c) {
        const ctx = c.getContext('2d'), w = c.width, h = c.height;
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, '#1B2B42'); g.addColorStop(0.55, '#19543C'); g.addColorStop(1, '#2D2722');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        // Checkered flag + red racing stripe
        for (let r = 0; r < 3; r++) {
          for (let col = 0; col < 5; col++) {
            ctx.fillStyle = (r + col) % 2 === 0 ? '#FFFFFF' : '#11151D';
            ctx.fillRect(14 + col * 6, 8 + r * 6, 6, 6);
          }
        }
        ctx.fillStyle = '#E04A3F'; ctx.fillRect(58, 22, 42, 6);
        drawBadgeOverlay(ctx, 'F1 · SNOOKER · CHESS', 110, 12, 'rgba(14,29,52,0.9)');
      }
    }
  }

  // Light-ground World Atlas + Levant & Gulf Inset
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
      // N America
      [[-132,58],[-124,49],[-122,38],[-114,31],[-105,20],[-92,15],[-83,10],[-79,9],[-85,15],[-88,21],[-97,26],[-89,30],[-82,25],[-80,31],[-75,36],[-70,42],[-64,45],[-56,51],[-64,60],[-78,62],[-94,68],[-116,69],[-132,68]],
      // Greenland
      [[-52,60],[-42,60],[-20,70],[-26,73],[-52,72]],
      // S America
      [[-79,9],[-73,11],[-62,10],[-50,1],[-35,-6],[-39,-15],[-41,-22],[-48,-28],[-56,-35],[-64,-42],[-68,-54],[-74,-52],[-73,-40],[-71,-30],[-71,-18],[-78,-12],[-81,-5],[-79,2]],
      // Europe
      [[-9,37],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[10,58],[5,61],[14,68],[28,70],[40,66],[52,66],[55,54],[45,46],[38,45],[29,41],[24,38],[18,40],[13,44],[9,44],[4,43],[-4,36]],
      // UK
      [[-6,50],[1,52],[-2,58],[-6,57]],
      // Africa
      [[-6,35],[10,37],[25,31],[33,31],[43,12],[51,12],[45,2],[40,-5],[40,-16],[34,-26],[26,-34],[18,-34],[14,-22],[12,-12],[9,4],[2,6],[-8,5],[-17,14],[-16,22],[-10,30]],
      // Madagascar
      [[44,-25],[49,-14],[50,-16],[46,-25]],
      // Asia
      [[27,41],[36,37],[35,31],[35,28],[43,13],[56,22],[56,26],[50,29],[57,26],[62,25],[72,20],[77,8],[82,16],[89,22],[97,16],[100,2],[104,2],[104,11],[109,15],[108,21],[121,25],[122,31],[120,38],[127,36],[129,40],[135,44],[141,52],[152,60],[150,69],[120,72],[90,73],[68,69],[56,66],[54,53],[46,45],[40,42]],
      // Japan
      [[130,32],[136,34],[141,38],[144,44],[140,43],[136,37],[131,34]],
      // Java
      [[96,5],[105,-6],[115,-8],[114,-9],[103,-6],[95,4]],
      // Australia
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
      ctx.fillStyle = '#C9D4BA';
      ctx.fill();
      ctx.strokeStyle = '#7E8F78';
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }

    // Main world pins (avoiding crowded Levant zoom cluster; show crisp pins across world)
    const worldPins = [
      { n: '3', lon: -74.0, lat: 40.7, col: '#1D755C' },  // NYC Wall St
      { n: '4', lon: -16.6, lat: 13.4, col: '#BA7714' },  // Gambia
      { n: '6', lon: -25.6, lat: 37.8, col: '#3D5BB8' },  // Azores
      { n: '7', lon: 139.0, lat: -26.0, col: '#B92B27' }, // Australia
      { n: '9', lon: 77.6, lat: 34.1, col: '#9C428D' },   // Ladakh
      { n: '10', lon: -122.4, lat: 37.8, col: '#1D755C' },// SF AI/Crypto
      { n: '11', lon: 116.4, lat: 39.9, col: '#9C428D' }, // China Space
      { n: '15', lon: 103.8, lat: 1.3, col: '#9C428D' },  // Singapore
      { n: '18', lon: 21.8, lat: 61.5, col: '#3D5BB8' },  // Finland Pori
      { n: '22', lon: -84.4, lat: 33.7, col: '#1F788C' }, // Georgia SEC
      { n: '30', lon: 23.0, lat: -2.0, col: '#BA7714' },  // DRC
      { n: '31', lon: -56.2, lat: -34.9, col: '#1F788C' } // Montevideo
    ];

    function drawPin(x, y, n, col, r) {
      ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, Math.PI * 2);
      ctx.fillStyle = col; ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.1; ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 8px "Liberation Sans", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(n, x, y + 0.5);
    }

    for (let i = 0; i < worldPins.length; i++) {
      const p = worldPins[i];
      drawPin(px(p.lon), py(p.lat), p.n, p.col, 6.5);
    }

    // Highlight box around Levant & Gulf on world map
    const bx1 = px(29), by1 = py(38), bx2 = px(60), by2 = py(21);
    ctx.strokeStyle = '#B92B27';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.strokeRect(bx1, by1, bx2 - bx1, by2 - by1);
    ctx.setLineDash([]);

    // Bottom-left zoomed Middle East & Levant Inset Box
    const ix = 6, iy = 142, iw = 140, ih = 88;
    ctx.fillStyle = 'rgba(248, 244, 236, 0.96)';
    ctx.fillRect(ix, iy, iw, ih);
    ctx.strokeStyle = '#6E7F91';
    ctx.lineWidth = 1;
    ctx.strokeRect(ix, iy, iw, ih);

    // Simplified Levant/Gulf landmass backdrop inside inset
    ctx.fillStyle = '#D5DEC6';
    ctx.fillRect(ix + 1, iy + 1, iw - 2, ih - 2);
    // East Med sea patch
    ctx.fillStyle = '#CBE0F0';
    ctx.beginPath(); ctx.moveTo(ix + 1, iy + 1); ctx.lineTo(ix + 54, iy + 1); ctx.lineTo(ix + 38, iy + 58); ctx.lineTo(ix + 1, iy + 58); ctx.closePath(); ctx.fill();
    // Persian Gulf patch
    ctx.beginPath(); ctx.moveTo(ix + 82, iy + 40); ctx.lineTo(ix + 136, iy + 62); ctx.lineTo(ix + 136, iy + 84); ctx.lineTo(ix + 96, iy + 72); ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#11151D';
    ctx.font = 'bold 7.5px "Liberation Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('LEVANT & GULF INSET', ix + 5, iy + 9);

    drawPin(ix + 24, iy + 22, '8', '#3D5BB8', 6.0);  // N. Cyprus
    drawPin(ix + 44, iy + 32, '14', '#B92B27', 6.0); // Beirut
    drawPin(ix + 38, iy + 48, '5', '#B92B27', 6.0);  // Gaza
    drawPin(ix + 54, iy + 45, '2', '#B92B27', 6.0);  // Israel
    drawPin(ix + 94, iy + 54, '13', '#B92B27', 6.0); // Doha
    drawPin(ix + 120, iy + 52, '1', '#B92B27', 6.0); // Hormuz
    drawPin(ix + 114, iy + 72, '12', '#B92B27', 6.0);// Abu Dhabi
  }

  window.renderBroadsheetV4 = function () {
    const s1 = document.getElementById('lead-1'); if (s1) drawHormuzScene(s1);
    const s2 = document.getElementById('lead-2'); if (s2) drawKnessetScene(s2);
    const s3 = document.getElementById('lead-3'); if (s3) drawWallStScene(s3);
    const s4 = document.getElementById('lead-4'); if (s4) drawGambiaScene(s4);
    drawMediumScenes();
    const mapEl = document.getElementById('where-canvas'); if (mapEl) drawWhereAtlas(mapEl);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.renderBroadsheetV4);
  } else {
    window.renderBroadsheetV4();
  }
})();
