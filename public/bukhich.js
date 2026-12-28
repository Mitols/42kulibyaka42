/* Бухич — мини-версия PUKEY GODDESS SHOT TRICK: только бой в русскую рулетку с алкоголем против mitols. */
(function () {
  'use strict';
  const W = 640, H = 360, DPR = 2;
  const canvas = document.getElementById('bukhich-canvas');
  if (!canvas) return;
  canvas.width = W * DPR;
  canvas.height = H * DPR;
  const ctx = canvas.getContext('2d');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ------------------------------------------------------------ портреты mitols
  const EXPR = ['neutral', 'smirk', 'calm', 'shock', 'happy', 'angry'];
  const IMG = {};
  for (const e of EXPR) {
    const im = new Image();
    im.src = 'media/bukhich/mitols-' + e + '.jpg?v=1';
    IMG[e] = im;
  }
  function imgOk(e) { const im = IMG[e]; return !!(im && im.complete && im.naturalWidth > 0); }

  // ------------------------------------------------------------ звук (WebAudio, тихий)
  let actx = null;
  let soundOn = true;
  function ac() {
    if (!soundOn) return null;
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; } }
    if (actx && actx.state === 'suspended') { try { actx.resume(); } catch (e) { /* ok */ } }
    return actx;
  }
  function tone(freq, dur, type, vol, when, to) {
    const c = ac(); if (!c) return;
    const t0 = c.currentTime + Math.max(0, when || 0);
    const o = c.createOscillator(); const g = c.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(freq, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(Math.max(30, to), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.05, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function noise(dur, vol, hp) {
    const c = ac(); if (!c) return;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) d[i] = (Math.random() * 2 - 1) * Math.max(0, 1 - i / len);
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp || 500;
    const g = c.createGain(); g.gain.value = vol || 0.08;
    src.connect(f); f.connect(g); g.connect(c.destination); src.start();
  }
  const sfx = {
    reload() { tone(240, 0.05, 'square', 0.04); tone(340, 0.05, 'square', 0.04, 0.07); },
    select() { tone(620, 0.05, 'square', 0.04); },
    peek() { tone(880, 0.06, 'triangle', 0.05); tone(1180, 0.06, 'triangle', 0.04, 0.07); },
    gulp() { tone(360, 0.09, 'sine', 0.07, 0, 180); tone(300, 0.09, 'sine', 0.06, 0.12, 150); },
    bang() { noise(0.22, 0.22, 300); tone(140, 0.25, 'sawtooth', 0.12, 0, 45); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.14, 'square', 0.05, i * 0.09)); },
    lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.2, 'sawtooth', 0.06, i * 0.14)); },
    click() { tone(520, 0.04, 'square', 0.04); },
  };

  // ------------------------------------------------------------ состояние
  const GLASS_X = [200, 320, 440];
  const GLASS_BOTTOM = 316;
  const YOU_LIMIT = 10;
  const MITOLS_LIMIT = 5;
  function rollBullets(round) {
    const p = Math.min(0.4, 0.1 + 0.04 * (round - 1));
    let n = 0;
    for (let i = 0; i < 3; i += 1) if (Math.random() < p) n += 1;
    return Math.min(n, 2);
  }
  const S = {
    scene: 'title', // title | play | over
    visible: false, raf: 0, last: 0, now: 0,
    you: { drunk: 0, limit: YOU_LIMIT },
    mitols: { drunk: 0, limit: MITOLS_LIMIT },
    round: 0, bullets: 1, glasses: [], turn: 'you', checked: false, busy: false,
    expr: 'neutral', bubble: null, msg: '', floats: [],
    spin: 0, spinSpeed: 0, cyl: [0, 0, 0, 0, 0, 0],
    shake: 0, flash: 0, reveal: -1, revealT: 0,
    over: null, hover: -1, hoverBtn: '', timers: [],
    hits: { glasses: [], check: null, restart: null, play: null, again: null },
    wins: 0, loses: 0,
  };

  function after(ms, fn) {
    const id = setTimeout(() => {
      S.timers = S.timers.filter((t) => t !== id);
      try { fn(); } catch (e) { console.error('bukhich:', e); }
    }, ms);
    S.timers.push(id);
    return id;
  }
  function clearTimers() { for (const id of S.timers) clearTimeout(id); S.timers = []; }
  function say(text) { S.msg = text; }
  function react(expr, text, ms) {
    S.expr = expr;
    if (text) S.bubble = { text, until: S.now + (ms || 2400) };
  }
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  const ROUND_LINES = ['Ещё по одной?', 'Твой ход.', 'Не тяни.', 'Смелее.', 'Рюмки ждут.'];
  const YOU_DRINK_LINES = ['Пей до дна!', 'Хорошо пошло?', 'Ещё?', 'Ха-ха.'];
  const HE_DRINK_LINES = ['М-м, неплохо.', 'Нормально.', 'Ещё не пробило.', 'Продолжим.'];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // ------------------------------------------------------------ логика партии
  function startGame() {
    clearTimers();
    S.you = { drunk: 0, limit: YOU_LIMIT };
    S.mitols = { drunk: 0, limit: MITOLS_LIMIT };
    S.round = 0; S.over = null; S.floats = []; S.bubble = null; S.expr = 'neutral';
    S.flash = 0; S.shake = 0; S.hover = -1; S.hoverBtn = '';
    S.scene = 'play';
    startRound();
  }

  function startRound() {
    clearTimers();
    S.round += 1;
    S.bullets = rollBullets(S.round);
    const idx = shuffle([0, 1, 2]);
    const bulletsAt = new Set(idx.slice(0, S.bullets));
    S.glasses = [0, 1, 2].map((i) => (bulletsAt.has(i)
      ? { kind: 'bullet', value: 0, taken: false, revealed: false }
      : { kind: 'alcohol', value: Math.random() < 0.25 ? 2 : 1, taken: false, revealed: false }));
    S.turn = 'you'; S.checked = false; S.busy = false; S.reveal = -1;
    S.cyl = [0, 0, 0, 0, 0, 0];
    const ci = shuffle([0, 1, 2, 3, 4, 5]);
    for (let i = 0; i < S.bullets; i += 1) S.cyl[ci[i]] = 1;
    S.spin = 0; S.spinSpeed = 14;
    sfx.reload();
    say(S.bullets
      ? `Раунд ${S.round}. Патронов в рюмках: ${S.bullets}. Твой ход — выбери рюмку.`
      : `Раунд ${S.round}. Патронов нет — только шоты. Твой ход — выбери рюмку.`);
    react(S.round === 1 ? 'calm' : pick(['calm', 'smirk']),
      S.round === 1 ? 'Сыграем в весёлую игру. Твой ход.' : pick(ROUND_LINES), 2300);
    render();
  }

  function chooseGlass(i) {
    if (S.scene !== 'play' || S.turn !== 'you' || S.busy) return;
    const g = S.glasses[i];
    if (!g || g.taken) return;
    sfx.select();
    S.turn = 'busy'; S.busy = true;
    g.revealed = true; S.reveal = i; S.revealT = S.now;
    say('Ты выбираешь рюмку №' + (i + 1) + '…');
    after(480, () => resolveGlass(i, 'you'));
  }

  function checkGlass() {
    if (S.scene !== 'play' || S.turn !== 'you' || S.busy) return;
    if (S.checked) { say('В этом раунде ты уже подсматривал.'); return; }
    const unknown = [0, 1, 2].filter((i) => !S.glasses[i].taken && !S.glasses[i].revealed);
    if (!unknown.length) { say('Подсматривать нечего — всё и так открыто.'); return; }
    const i = unknown[Math.floor(Math.random() * unknown.length)];
    S.glasses[i].revealed = true;
    S.revealT = S.now;
    S.checked = true;
    sfx.peek();
    react('smirk', 'Подсматриваешь? Хитро.', 2000);
    say(`Ты подсматриваешь: в рюмке №${i + 1} — ${S.glasses[i].kind === 'bullet' ? 'патрон!' : 'алкоголь (' + S.glasses[i].value + ').'}`);
  }

  function mitolsTurn() {
    if (S.scene !== 'play') return;
    S.turn = 'mitols'; S.busy = true;
    react('calm', null);
    say('mitols думает…');
    after(950, () => {
      if (S.scene !== 'play') return;
      const free = [0, 1, 2].filter((i) => !S.glasses[i].taken);
      if (!free.length) { startRound(); return; }
      const safe = free.filter((i) => S.glasses[i].revealed && S.glasses[i].kind === 'alcohol');
      let target;
      if (safe.length) target = safe[Math.floor(Math.random() * safe.length)];
      else {
        const unknown = free.filter((i) => !S.glasses[i].revealed);
        const pool = unknown.length ? unknown : free;
        target = pool[Math.floor(Math.random() * pool.length)];
      }
      S.glasses[target].revealed = true;
      S.reveal = target; S.revealT = S.now;
      say('mitols выбирает рюмку №' + (target + 1) + '…');
      after(420, () => resolveGlass(target, 'mitols'));
    });
  }

  function resolveGlass(i, who) {
    if (S.scene !== 'play') return;
    const g = S.glasses[i];
    if (!g || g.taken) return;
    g.taken = true;
    g.revealed = true;
    S.reveal = i; S.revealT = S.now;
    if (g.kind === 'bullet') {
      S.flash = 1; S.shake = 1;
      sfx.bang();
      if (who === 'you') {
        react('smirk', null);
        say('БАХ! Тебе достался патрон…');
        finish(false, 'Ты проиграл', 'Тебе попался патрон. mitols остался доволен — попробуй ещё раз.');
      } else {
        react('shock', '…', 700);
        say('БАХ! Патрон достался mitols!');
        finish(true, 'Ты победил!', 'mitols поймал патрон и выбыл из-за стола.');
      }
      return;
    }
    const val = g.value;
    sfx.gulp();
    S.floats.push({ x: GLASS_X[i], y: 262, text: '+' + val, color: '#ff8fd6', t0: S.now, dur: 1200 });
    if (who === 'you') {
      S.you.drunk += val;
      react('smirk', val > 1 ? 'Ого, двойной шот!' : pick(YOU_DRINK_LINES), 1800);
      say(`Ты выпиваешь ${val > 1 ? 'двойной шот' : 'шот'}. Твоё опьянение: ${S.you.drunk}/${S.you.limit}.`);
      if (S.you.drunk >= S.you.limit) {
        react('happy', 'Ха-ха! Готов!', 5000);
        finish(false, 'Ты упился!', `Опьянение ${S.you.drunk}/${S.you.limit} — ты уже не держишься на ногах. mitols победил.`);
        return;
      }
    } else {
      S.mitols.drunk += val;
      react(val > 1 ? 'shock' : 'happy', val > 1 ? 'Двойной? Ну ладно…' : pick(HE_DRINK_LINES), 1800);
      say(`mitols выпивает ${val > 1 ? 'двойной шот' : 'шот'}. Его опьянение: ${S.mitols.drunk}/${S.mitols.limit}.`);
      if (S.mitols.drunk >= S.mitols.limit) {
        react('shock', 'Я… я перебрал…', 5000);
        finish(true, 'Ты победил!', `mitols упился: ${S.mitols.drunk}/${S.mitols.limit}. Он больше не может пить.`);
        return;
      }
    }
    after(820, () => {
      if (S.scene !== 'play') return;
      if (S.glasses.every((x) => x.taken)) { startRound(); return; }
      if (who === 'you') { mitolsTurn(); return; }
      S.turn = 'you'; S.busy = false;
      say('Твой ход — выбери рюмку.');
    });
  }

  function finish(win, title, text) {
    after(1200, () => {
      if (S.scene !== 'play') return;
      S.scene = 'over';
      S.over = { win, title, text };
      S.busy = false; S.turn = 'none';
      if (win) { S.wins += 1; sfx.win(); } else { S.loses += 1; sfx.lose(); }
    });
  }

  // ------------------------------------------------------------ рисование
  function rr(x, y, w, h, rad) {
    const k = Math.min(rad, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + k, y);
    ctx.lineTo(x + w - k, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + k);
    ctx.lineTo(x + w, y + h - k);
    ctx.quadraticCurveTo(x + w, y + h, x + w - k, y + h);
    ctx.lineTo(x + k, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - k);
    ctx.lineTo(x, y + k);
    ctx.quadraticCurveTo(x, y, x + k, y);
    ctx.closePath();
  }
  function fillRR(x, y, w, h, rad, fill, stroke, lw) {
    rr(x, y, w, h, rad);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
  }
  function txt(text, x, y, font, color, align) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(String(text), x, y);
  }
  function wrapLines(text, maxW, font) {
    ctx.font = font;
    const words = String(text).split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      const t = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
    }
    if (cur) lines.push(cur);
    return lines;
  }
  function bulletIcon(x, y, s, alpha) {
    ctx.save();
    if (alpha != null) ctx.globalAlpha = alpha;
    const w = 9 * s, h = 15 * s;
    ctx.fillStyle = '#e6b64c';
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y + h / 2);
    ctx.lineTo(x - w / 2, y - h / 2 + 4 * s);
    ctx.quadraticCurveTo(x, y - h / 2 - 3 * s, x + w / 2, y - h / 2 + 4 * s);
    ctx.lineTo(x + w / 2, y + h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#b9852c';
    ctx.fillRect(x - w / 2, y + h / 2 - 3 * s, w, 3 * s);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.fillRect(x - w / 2 + 1.5 * s, y - h / 2 + 4 * s, 1.6 * s, h - 8 * s);
    ctx.restore();
  }

  function drawRoom() {
    // фон
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1d0a26');
    g.addColorStop(0.55, '#2a0d33');
    g.addColorStop(1, '#120612');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // свечение за стойкой
    const rg = ctx.createRadialGradient(320, 130, 20, 320, 130, 260);
    rg.addColorStop(0, 'rgba(255,120,200,0.30)');
    rg.addColorStop(0.5, 'rgba(180,60,150,0.12)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, 260);
    // полки с бутылками слева и справа
    const palette = ['#7b2b86', '#c24fa8', '#54278f', '#e07ab8', '#3b1a5c', '#a13b8f', '#6d3fa0'];
    const shelf = (x0, x1, seed) => {
      for (let row = 0; row < 3; row += 1) {
        const plankY = 74 + row * 62;
        // полка
        ctx.fillStyle = '#1a0b20';
        ctx.fillRect(x0, plankY, x1 - x0, 5);
        ctx.fillStyle = 'rgba(255,170,230,0.12)';
        ctx.fillRect(x0, plankY, x1 - x0, 1);
        for (let i = 0; i < Math.floor((x1 - x0 - 8) / 15); i += 1) {
          const bx = x0 + 6 + i * 15 + ((i * 7 + seed) % 3);
          const bh = 30 + ((i * 13 + row * 5 + seed) % 14);
          const bw = 9 + ((i + seed) % 3);
          const col = palette[(i * 3 + row + seed) % palette.length];
          const by = plankY - bh;
          ctx.globalAlpha = 0.85;
          fillRR(bx, by, bw, bh, 2, col);
          ctx.fillRect(bx + 1.5, by + 6, 1.5, bh - 12);
          ctx.fillStyle = 'rgba(255,255,255,0.18)';
          ctx.fillRect(bx + 1, by + 2, 1.5, bh - 6);
          // горлышко
          ctx.fillStyle = col;
          ctx.fillRect(bx + bw / 2 - 2, by - 7, 4, 8);
          ctx.globalAlpha = 1;
        }
      }
    };
    shelf(0, 168, 2);
    shelf(472, 640, 5);
  }

  function drawPortrait(expr, cx, top, w, h) {
    const x = Math.round(cx - w / 2);
    ctx.save();
    rr(x, top, w, h, 14);
    ctx.clip();
    if (imgOk(expr)) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(IMG[expr], x, top, w, h);
    } else {
      ctx.fillStyle = '#3a2038';
      ctx.fillRect(x, top, w, h);
      txt('mitols', cx, top + h / 2, '700 20px "Segoe UI", Arial, sans-serif', '#ffd9e6', 'center');
    }
    // лёгкая тень снизу
    const sh = ctx.createLinearGradient(0, top + h - 40, 0, top + h);
    sh.addColorStop(0, 'rgba(0,0,0,0)');
    sh.addColorStop(1, 'rgba(0,0,0,0.35)');
    ctx.fillStyle = sh;
    ctx.fillRect(x, top + h - 40, w, 40);
    ctx.restore();
    rr(x, top, w, h, 14);
    ctx.strokeStyle = 'rgba(255,190,220,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function drawScoreboard() {
    const px = 472, py = 48, pw = 158, ph = 126;
    fillRR(px, py, pw, ph, 10, 'rgba(16,8,18,0.92)', '#4a2340', 1.5);
    // заголовки
    txt('mitols', px + 44, py + 18, '700 12px "Segoe UI", Arial, sans-serif', '#ffd0df', 'center');
    txt('Ты', px + 116, py + 18, '700 12px "Segoe UI", Arial, sans-serif', '#ffd0df', 'center');
    // числа
    txt(String(S.mitols.drunk), px + 44, py + 58, '900 30px "Segoe UI", Arial, sans-serif', '#ffffff', 'center');
    txt('/' + S.mitols.limit, px + 44, py + 78, '700 15px "Segoe UI", Arial, sans-serif', '#c9a6dc', 'center');
    txt(String(S.you.drunk), px + 116, py + 58, '900 30px "Segoe UI", Arial, sans-serif', '#ffffff', 'center');
    txt('/' + S.you.limit, px + 116, py + 78, '700 15px "Segoe UI", Arial, sans-serif', '#c9a6dc', 'center');
    // полоски опьянения
    const bar = (bx, frac) => {
      fillRR(bx, py + 88, 52, 7, 3, 'rgba(255,255,255,0.12)');
      const fw = Math.round(52 * clamp(frac, 0, 1));
      if (fw > 0) fillRR(bx, py + 88, Math.max(4, fw), 7, 3, frac >= 0.75 ? '#ff5a8f' : '#ff9ad2');
    };
    bar(px + 18, S.mitols.drunk / S.mitols.limit);
    bar(px + 90, S.you.drunk / S.you.limit);
    txt('опьянение', px + pw / 2, py + 114, '600 11px "Segoe UI", Arial, sans-serif', '#a98bbd', 'center');
  }

  function drawLeftInfo() {
    fillRR(10, 14, 180, 204, 12, 'rgba(12,5,18,0.62)', 'rgba(255,170,230,0.12)', 1);
    txt('БУХИЧ', 18, 42, '900 28px "Segoe UI", Arial, sans-serif', '#ffd166');
    ctx.save();
    ctx.globalAlpha = 0.35;
    txt('БУХИЧ', 20, 44, '900 28px "Segoe UI", Arial, sans-serif', '#ff4f95');
    ctx.restore();
    txt('русская рулетка с алкоголем', 19, 58, '600 11px "Segoe UI", Arial, sans-serif', '#e3b3f0');
    txt('Раунд ' + Math.max(1, S.round), 19, 82, '700 14px "Segoe UI", Arial, sans-serif', '#f6dcff');
    const bt = 'Патронов в рюмках: ' + S.bullets;
    txt(bt, 19, 100, '600 12px "Segoe UI", Arial, sans-serif', '#e9c8f5');
    ctx.font = '600 12px "Segoe UI", Arial, sans-serif';
    const tw = ctx.measureText(bt).width;
    for (let i = 0; i < S.bullets; i += 1) bulletIcon(19 + tw + 14 + i * 13, 95, 0.85);
    // барабан револьвера
    const cx = 92, cy = 152, R = 42;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = 'rgba(12,6,14,0.85)';
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#6d3a58'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
    ctx.rotate(S.spin);
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(a) * 24, y = Math.sin(a) * 24;
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fillStyle = S.cyl[i] ? '#2a1c0e' : '#160c1a';
      ctx.fill();
      ctx.strokeStyle = S.cyl[i] ? '#e0b04a' : 'rgba(255,255,255,0.18)';
      ctx.lineWidth = S.cyl[i] ? 2 : 1.2;
      ctx.stroke();
      if (S.cyl[i]) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a + Math.PI / 2);
        bulletIcon(0, 0, 0.8);
        ctx.restore();
      }
    }
    ctx.fillStyle = '#3a2030';
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    txt('барабан', cx, 208, '600 10px "Segoe UI", Arial, sans-serif', '#a98bbd', 'center');
  }

  function drawGlass(i) {
    const g = S.glasses[i];
    const x = GLASS_X[i];
    const top = 258, bot = GLASS_BOTTOM;
    const wTop = 17, wBot = 11;
    S.hits.glasses[i] = { x: x - 26, y: top - 26, w: 52, h: bot - top + 34, idx: i };
    if (!g) return;
    const active = S.scene === 'play' && S.turn === 'you' && !S.busy && !g.taken;
    const hovered = active && S.hover === i;
    const pop = (S.reveal === i && !g.taken) ? 1 + 0.16 * Math.max(0, 1 - (S.now - S.revealT) / 260) : 1;
    ctx.save();
    ctx.translate(x, bot);
    ctx.scale(pop, pop);
    ctx.translate(-x, -bot);
    if (g.taken) {
      // пустое место — контур рюмки
      ctx.globalAlpha = 0.22;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x - wTop, top); ctx.lineTo(x - wBot, bot); ctx.lineTo(x + wBot, bot); ctx.lineTo(x + wTop, top);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.restore();
      return;
    }
    // стекло
    ctx.beginPath();
    ctx.moveTo(x - wTop, top);
    ctx.lineTo(x - wBot, bot);
    ctx.lineTo(x + wBot, bot);
    ctx.lineTo(x + wTop, top);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    // жидкость
    const liqTop = top + 14;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - wTop + 3, liqTop);
    ctx.lineTo(x - wBot + 2, bot - 2);
    ctx.lineTo(x + wBot - 2, bot - 2);
    ctx.lineTo(x + wTop - 3, liqTop);
    ctx.closePath();
    ctx.clip();
    const lg = ctx.createLinearGradient(0, liqTop, 0, bot);
    const isBullet = g.kind === 'bullet' && g.revealed;
    lg.addColorStop(0, isBullet ? '#a11a1a' : '#ff8fd6');
    lg.addColorStop(1, isBullet ? '#5a0d0d' : '#e2469f');
    ctx.fillStyle = lg;
    ctx.fillRect(x - wTop, liqTop, wTop * 2, bot - liqTop);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(x - wTop + 4, liqTop + 2, 3, bot - liqTop - 6);
    ctx.restore();
    // обводка
    ctx.strokeStyle = isBullet ? '#ff6b6b' : 'rgba(255,255,255,0.36)';
    ctx.lineWidth = isBullet ? 2 : 1.5;
    ctx.beginPath();
    ctx.moveTo(x - wTop, top);
    ctx.lineTo(x - wBot, bot);
    ctx.lineTo(x + wBot, bot);
    ctx.lineTo(x + wTop, top);
    ctx.stroke();
    // блик
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillRect(x - wTop + 1, top + 1, wTop * 2 - 2, 1.5);
    //hover
    if (hovered) {
      ctx.strokeStyle = '#ffe08a';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(x, bot + 3, 24, 6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // подсказка над рюмкой
    const ly = top - 6;
    if (!g.revealed) {
      const pulse = 0.75 + 0.25 * Math.sin(S.now / 260 + i);
      ctx.save();
      ctx.globalAlpha = pulse;
      txt('?', x, ly, '900 24px "Segoe UI", Arial, sans-serif', '#ffe9a8', 'center');
      ctx.restore();
    } else if (g.kind === 'bullet') {
      bulletIcon(x, ly - 10, 1.1);
    } else {
      const lbl = '+' + g.value;
      txt(lbl, x, ly, '900 20px "Segoe UI", Arial, sans-serif', g.value > 1 ? '#ffd166' : '#ff9fe0', 'center');
    }
  }

  function drawCounter() {
    const g = ctx.createLinearGradient(0, 242, 0, 264);
    g.addColorStop(0, '#3d2030');
    g.addColorStop(1, '#1b0c15');
    ctx.fillStyle = g;
    ctx.fillRect(0, 242, W, 22);
    ctx.fillStyle = 'rgba(255,190,220,0.22)';
    ctx.fillRect(0, 242, W, 1.5);
    ctx.fillStyle = '#0d0611';
    ctx.fillRect(0, 264, W, 64);
    ctx.save();
    ctx.globalAlpha = 0.5;
    for (let x = 0; x < W; x += 46) {
      ctx.fillStyle = '#160a1c';
      ctx.fillRect(x, 264, 1.5, 64);
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(0, 264, W, 3);
  }

  function drawBubble() {
    if (!S.bubble || S.now > S.bubble.until) return;
    const font = '600 12.5px "Segoe UI", Arial, sans-serif';
    const lines = wrapLines(S.bubble.text, 150, font);
    ctx.font = font;
    let maxW = 0;
    for (const ln of lines) maxW = Math.max(maxW, ctx.measureText(ln).width);
    const bw = Math.min(168, maxW + 18);
    const bh = lines.length * 16 + 12;
    const bx = 240 - bw, by = 78;
    fillRR(bx, by, bw, bh, 10, 'rgba(255,247,252,0.96)', 'rgba(120,50,100,0.4)', 1);
    ctx.fillStyle = 'rgba(255,247,252,0.96)';
    ctx.beginPath();
    ctx.moveTo(bx + bw - 2, by + 14);
    ctx.lineTo(bx + bw + 11, by + 20);
    ctx.lineTo(bx + bw - 2, by + 26);
    ctx.closePath();
    ctx.fill();
    ctx.textAlign = 'left';
    lines.forEach((ln, k) => txt(ln, bx + 9, by + 18 + k * 16, font, '#3a1530'));
  }

  function drawBottomBar() {
    ctx.fillStyle = '#08040c';
    ctx.fillRect(0, 326, W, 34);
    ctx.fillStyle = '#2c1532';
    ctx.fillRect(0, 326, W, 1.5);
    const font = '600 12.5px "Segoe UI", Arial, sans-serif';
    const lines = wrapLines(S.msg || '', 430, font).slice(0, 2);
    lines.forEach((ln, k) => txt(ln, 14, 342 + k * 15, font, '#f2e6f8'));

    // кнопки
    const playTurn = S.scene === 'play' && S.turn === 'you' && !S.busy;
    const checkEnabled = playTurn && !S.checked && S.glasses.some((g) => !g.taken && !g.revealed);
    const btn = (rect, label, enabled, hover, fn) => {
      fillRR(rect.x, rect.y, rect.w, rect.h, 8, hover && enabled ? '#4a2050' : '#2a1430', enabled ? '#8a4a8e' : 'rgba(138,74,142,0.35)', 1.2);
      txt(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 4.5, '700 12px "Segoe UI", Arial, sans-serif', enabled ? '#ffe9f7' : 'rgba(255,233,247,0.35)', 'center');
    };
    const checkR = { x: 456, y: 332, w: 94, h: 22 };
    const restartR = { x: 558, y: 332, w: 70, h: 22 };
    if (S.scene === 'play') {
      btn(checkR, 'Проверить', checkEnabled, S.hoverBtn === 'check');
      btn(restartR, 'Заново', true, S.hoverBtn === 'restart');
      S.hits.check = checkEnabled ? checkR : null;
      S.hits.restart = restartR;
      S.hits.play = null; S.hits.again = null;
    } else {
      S.hits.check = null; S.hits.restart = null;
    }
  }

  function drawTitle() {
    S.hits.glasses = []; S.hits.check = null; S.hits.restart = null; S.hits.again = null;
    txt('БУХИЧ', 320, 108, '900 62px "Segoe UI", Arial, sans-serif', '#ffd166', 'center');
    ctx.save();
    ctx.globalAlpha = 0.4;
    txt('БУХИЧ', 323, 111, '900 62px "Segoe UI", Arial, sans-serif', '#ff3f8e', 'center');
    ctx.restore();
    txt('русская рулетка с алкоголем · бой с mitols', 320, 136, '700 15px "Segoe UI", Arial, sans-serif', '#ecc9f7', 'center');
    // мини-портреты mitols
    drawPortrait('smirk', 240, 152, 78, 96);
    drawPortrait('shock', 400, 152, 78, 96);
    const TIPS = [
      'В каждой рюмке — шот или патрон. Патрон — проигрыш.',
      `Пьёшь шот → растёт опьянение. Ты: предел ${YOU_LIMIT}, mitols: ${MITOLS_LIMIT}.`,
      'Кто превысил предел опьянения или поймал патрон — выбывает.',
    ];
    TIPS.forEach((t, i) => txt(t, 320, 268 + i * 16, '600 11.5px "Segoe UI", Arial, sans-serif', '#c8a7d8', 'center'));
    const r = { x: 246, y: 306, w: 148, h: 38 };
    const hov = S.hoverBtn === 'play';
    fillRR(r.x, r.y, r.w, r.h, 14, hov ? '#ff5a9e' : '#e23c82', '#ffd166', 2);
    txt('ИГРАТЬ', 320, r.y + 25, '900 18px "Segoe UI", Arial, sans-serif', '#ffffff', 'center');
    S.hits.play = r;
    txt('клик по рюмке · 1 2 3 — выбрать · R — подсмотреть · Enter — старт', 320, 356, '600 10px "Segoe UI", Arial, sans-serif', 'rgba(230,200,240,0.55)', 'center');
  }

  function drawOver() {
    S.hits.glasses = []; S.hits.check = null; S.hits.restart = null; S.hits.play = null;
    ctx.fillStyle = 'rgba(6,2,10,0.74)';
    ctx.fillRect(0, 0, W, H);
    const o = S.over || { win: false, title: 'Ты проиграл', text: '' };
    fillRR(120, 52, 400, 250, 18, 'rgba(26,11,32,0.96)', o.win ? 'rgba(255,209,102,0.5)' : 'rgba(255,90,120,0.45)', 2);
    txt(o.title, 320, 104, '900 32px "Segoe UI", Arial, sans-serif', o.win ? '#ffd166' : '#ff7b8f', 'center');
    const lines = wrapLines(o.text, 330, '600 13.5px "Segoe UI", Arial, sans-serif');
    lines.forEach((ln, k) => txt(ln, 320, 138 + k * 18, '600 13.5px "Segoe UI", Arial, sans-serif', '#f0dff7', 'center'));
    txt(`Ты: ${S.you.drunk}/${S.you.limit}   ·   mitols: ${S.mitols.drunk}/${S.mitols.limit}   ·   раунд ${S.round}`, 320, 208, '700 13px "Segoe UI", Arial, sans-serif', '#cbb0da', 'center');
    txt(`Побед: ${S.wins}   Поражений: ${S.loses}`, 320, 228, '600 12px "Segoe UI", Arial, sans-serif', '#9d82ad', 'center');
    const r = { x: 240, y: 244, w: 160, h: 38 };
    const hov = S.hoverBtn === 'again';
    fillRR(r.x, r.y, r.w, r.h, 14, hov ? '#ff5a9e' : '#e23c82', '#ffd166', 2);
    txt('ЕЩЁ РАЗ', 320, r.y + 25, '900 17px "Segoe UI", Arial, sans-serif', '#ffffff', 'center');
    S.hits.again = r;
  }

  function render() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (S.shake > 0) {
      const k = S.shake * 7;
      ctx.translate(Math.round((Math.random() - 0.5) * k), Math.round((Math.random() - 0.5) * k * 0.6));
    }
    drawRoom();
    // портрет mitols (в игре и на финале), на титуле — свой
    if (S.scene !== 'title') {
      drawPortrait(S.expr, 320, 54, 156, 194);
      fillRR(276, 24, 88, 22, 8, 'rgba(14,7,18,0.85)', 'rgba(255,190,220,0.35)', 1);
      txt('mitols', 320, 40, '700 14px "Segoe UI", Arial, sans-serif', '#ffe1ea', 'center');
      drawBubble();
      drawCounter();
      for (let i = 0; i < 3; i += 1) drawGlass(i);
      drawLeftInfo();
      drawScoreboard();
    } else {
      ctx.fillStyle = 'rgba(9,3,14,0.82)';
      ctx.fillRect(0, 0, W, H);
    }
    // всплывающие +1/+2
    for (const f of S.floats) {
      const p = clamp((S.now - f.t0) / f.dur, 0, 1);
      if (p >= 1) continue;
      ctx.save();
      ctx.globalAlpha = 1 - p * p;
      txt(f.text, f.x, f.y - p * 26, '900 22px "Segoe UI", Arial, sans-serif', f.color, 'center');
      ctx.restore();
    }
    if (S.flash > 0) {
      ctx.fillStyle = 'rgba(255,60,60,' + (S.flash * 0.45).toFixed(2) + ')';
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
    if (S.scene === 'title') drawTitle();
    else if (S.scene === 'over') drawOver();
    else drawBottomBar();
    if (S.scene !== 'play') S.hits.glasses = S.scene === 'title' ? [] : S.hits.glasses;
  }

  // ------------------------------------------------------------ цикл и ввод
  function update(dt) {
    S.now += dt * 1000;
    if (S.spinSpeed > 0) {
      S.spin += S.spinSpeed * dt;
      S.spinSpeed = Math.max(0, S.spinSpeed - 26 * dt);
    }
    if (S.shake > 0) S.shake = Math.max(0, S.shake - dt * 2.4);
    if (S.flash > 0) S.flash = Math.max(0, S.flash - dt * 1.6);
    if (S.floats.length) S.floats = S.floats.filter((f) => S.now - f.t0 < f.dur);
    if (S.bubble && S.now > S.bubble.until) S.bubble = null;
  }

  function loop(ts) {
    if (!S.visible) { S.raf = 0; return; }
    const dtRaw = S.last ? (ts - S.last) / 1000 : 0;
    S.last = ts;
    const dt = Math.min(0.05, Math.max(0, dtRaw));
    update(dt);
    render();
    S.raf = requestAnimationFrame(loop);
  }

  function show() {
    S.visible = true;
    S.last = 0;
    if (!S.raf) S.raf = requestAnimationFrame(loop);
  }
  function hide() { S.visible = false; S.hover = -1; S.hoverBtn = ''; }
  function setVisible(v) { if (v) show(); else hide(); }

  function canvasPos(e) {
    const rct = canvas.getBoundingClientRect();
    if (!rct.width || !rct.height) return { x: 0, y: 0 };
    return { x: (e.clientX - rct.left) * W / rct.width, y: (e.clientY - rct.top) * H / rct.height };
  }
  function inRect(x, y, r) {
    return !!r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  }
  function hitButton(x, y) {
    if (S.scene === 'title') return inRect(x, y, S.hits.play) ? 'play' : '';
    if (S.scene === 'over') return inRect(x, y, S.hits.again) ? 'again' : '';
    if (S.scene === 'play') {
      if (inRect(x, y, S.hits.check)) return 'check';
      if (inRect(x, y, S.hits.restart)) return 'restart';
    }
    return '';
  }
  function hitGlass(x, y) {
    if (S.scene !== 'play') return -1;
    for (let i = 0; i < 3; i += 1) if (inRect(x, y, S.hits.glasses[i])) return i;
    return -1;
  }

  canvas.addEventListener('mousemove', (e) => {
    if (!S.visible) return;
    const p = canvasPos(e);
    S.hoverBtn = hitButton(p.x, p.y);
    S.hover = hitGlass(p.x, p.y);
    const active = S.scene === 'title' || S.scene === 'over' || (S.scene === 'play' && S.turn === 'you' && !S.busy);
    canvas.style.cursor = (S.hoverBtn || (S.hover >= 0 && active && !S.glasses[S.hover].taken)) ? 'pointer' : 'default';
  });
  canvas.addEventListener('mouseleave', () => { S.hover = -1; S.hoverBtn = ''; });

  canvas.addEventListener('click', (e) => {
    if (!S.visible) return;
    const p = canvasPos(e);
    if (S.scene === 'title') { sfx.click(); startGame(); return; }
    if (S.scene === 'over') {
      if (inRect(p.x, p.y, S.hits.again) || S.now - (S.overAt || 0) > 0) { sfx.click(); startGame(); }
      return;
    }
    const b = hitButton(p.x, p.y);
    if (b === 'check') { checkGlass(); return; }
    if (b === 'restart') { sfx.click(); startGame(); return; }
    const gi = hitGlass(p.x, p.y);
    if (gi >= 0) chooseGlass(gi);
  });

  window.addEventListener('keydown', (e) => {
    if (!S.visible) return;
    const k = e.key;
    if (S.scene === 'title' || S.scene === 'over') {
      if (k === 'Enter' || k === ' ') { e.preventDefault(); startGame(); }
      return;
    }
    if (k === '1' || k === '2' || k === '3') { e.preventDefault(); chooseGlass(Number(k) - 1); }
    else if (k === 'r' || k === 'R' || k === 'к' || k === 'К') { e.preventDefault(); checkGlass(); }
    else if (k === 'n' || k === 'N') { e.preventDefault(); startGame(); }
  });

  // стартовый кадр (когда вкладка ещё скрыта, но canvas уже есть)
  render();

  window.Bukhich = {
    state: S,
    start: startGame,
    chooseGlass,
    check: checkGlass,
    show, hide, setVisible,
    restart: startGame,
    hits: () => S.hits,
  };
})();
