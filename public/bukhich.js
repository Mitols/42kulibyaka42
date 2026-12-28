(function () {
  'use strict';
  const canvas = document.getElementById('bukhich-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const W = 1280;
  const H = 720;
  let DPR = 1;

  function fitCanvas() {
    DPR = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
    const cw = Math.round(W * DPR);
    const chh = Math.round(H * DPR);
    if (canvas.width !== cw || canvas.height !== chh) {
      canvas.width = cw;
      canvas.height = chh;
    }
  }
  fitCanvas();

  // ------------------------------------------------------------ ассеты
  const IMG = {};
  const EXPRS = ['neutral', 'smirk', 'calm', 'shock', 'happy', 'angry'];
  function loadImg(key, src) {
    const im = new Image();
    im.onload = () => { render(); };
    im.src = src;
    IMG[key] = im;
  }
  loadImg('bg', 'media/bukhich/bar-bg.jpg?v=2');
  EXPRS.forEach((e) => loadImg('m_' + e, 'media/bukhich/mitols-' + e + '.webp?v=2'));
  function ready(k) {
    const im = IMG[k];
    return !!(im && im.complete && im.naturalWidth > 0);
  }

  // ------------------------------------------------------------ звук
  let AC = null;
  function ac() {
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
    } catch (e) { AC = null; }
    return AC;
  }
  function tone(freq, dur, type, vol, delay, slideTo) {
    const a = ac();
    if (!a) return;
    const t0 = a.currentTime + (delay || 0);
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.08, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function noise(dur, vol, cutoff) {
    const a = ac();
    if (!a) return;
    const n = Math.floor(a.sampleRate * dur);
    const buf = a.createBuffer(1, n, a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = a.createBufferSource();
    src.buffer = buf;
    const f = a.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = cutoff || 1200;
    const g = a.createGain();
    g.gain.value = vol || 0.12;
    src.connect(f); f.connect(g); g.connect(a.destination);
    src.start();
  }
  const sfx = {
    click() { tone(560, 0.05, 'square', 0.035); },
    select() { tone(680, 0.06, 'square', 0.04); },
    peek() { tone(880, 0.06, 'triangle', 0.05); tone(1180, 0.07, 'triangle', 0.04, 0.07); },
    reload() { noise(0.08, 0.05, 2500); tone(260, 0.05, 'square', 0.03, 0.02); tone(340, 0.05, 'square', 0.03, 0.09); },
    gulp() { tone(320, 0.1, 'sine', 0.08, 0, 190); tone(260, 0.1, 'sine', 0.06, 0.12, 160); },
    puke() {
      noise(0.5, 0.16, 900);
      tone(220, 0.4, 'sawtooth', 0.07, 0, 90);
      tone(180, 0.3, 'sawtooth', 0.06, 0.25, 70);
    },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.15, 'square', 0.045, i * 0.1)); },
    lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.22, 'sawtooth', 0.06, i * 0.15)); },
  };

  // ------------------------------------------------------------ константы сцены
  const COUNTER_Y = 534;
  const TRAY = { x: 412, y: 508, w: 456, h: 84 };
  const GLASS_X = [548, 640, 732];
  const GLASS_BOTTOM = 574;
  const GLASS_H = 104;
  const CHAR = { cx: 640, top: 4, h: 566 };

  const YOU_LIMIT = 15;
  const MITOLS_BASE = 6;
  const MAX_ROUND = 3;
  const HAND_LIMIT = 3;
  const REROLL_COST = 20;
  const WIN_COINS = 16;
  const START_COINS = 100;

  // ------------------------------------------------------------ карты
  const CARDS = {
    check: {
      name: 'Проверка', kind: 'Карта-трюк', req: 1,
      text: 'Поджигает рюмки и показывает, что в них налито.',
    },
    twohands: {
      name: 'Две руки', kind: 'Хмельной трюк', req: 2,
      text: 'Выбрать и выпить две рюмки. Третья достанется mitols. Сразу начинается фаза выбора рюмок.',
    },
    cool: {
      name: 'Охлаждение', kind: 'Хмельной трюк', req: 2,
      text: 'Опьянение −8. Но твой предел становится на 1 меньше и не восстанавливается до конца боя.',
    },
    bless: {
      name: 'Благословение демона', kind: 'Хмельной трюк', req: 10,
      text: 'Усиливает выбранную рюмку: её крепость ×2. Выбери рюмку после розыгрыша.',
    },
    kiss: {
      name: 'Рвотный поцелуй', kind: 'Хмельной трюк', req: 2,
      text: 'Весь прирост твоего опьянения за этот ход переходит к mitols.',
    },
    reset: {
      name: 'Сброс-шот', kind: 'Хмельной трюк', req: 2,
      text: 'Заменяет карты в руке на случайные.',
    },
    liver: {
      name: 'Печень демона', kind: 'Пассивная карта', req: 0, passive: true,
      text: 'Пока лежит в руке: каждая твоя рюмка даёт на 1 опьянения меньше.',
    },
  };
  const DRAW_POOL = [['check', 30], ['twohands', 16], ['cool', 12], ['kiss', 10], ['reset', 10], ['bless', 8], ['liver', 14]];

  const DRINKS = {
    hellmot: { title: 'Хеллмот', value: 1, top: '#ffb3e2', bottom: '#ff5fb8', surf: '#ffd9f0' },
    tequila: { title: 'Хеллтекила', value: 5, top: '#ff6f8e', bottom: '#c2153c', surf: '#ffb3c0' },
  };

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function easeOut(t) { return 1 - Math.pow(1 - clamp(t, 0, 1), 2); }
  function easeIn(t) { const k = clamp(t, 0, 1); return k * k; }

  // ------------------------------------------------------------ состояние
  const S = {
    scene: 'title', // title | play | over
    phase: 'cards', // cards | choose2 | aim | anim | puke | over
    visible: false, raf: 0, last: 0, now: 0,
    level: 1, round: 1, turn: 1, coins: START_COINS,
    you: { drunk: 0, limit: YOU_LIMIT },
    mitols: { drunk: 0, limit: MITOLS_BASE },
    glasses: [],
    hand: [], sel: -1,
    hover: -1, hoverCard: -1, hoverBtn: '',
    twoHands: false, pickCount: 0, aimCard: false,
    kiss: false, gainTurn: 0,
    rerollFree: true,
    busy: false,
    expr: 'calm', dialog: '',
    floats: [], shake: 0, flash: 0, puke: null,
    over: null, overAt: 0, wins: 0, loses: 0,
    timers: [],
    hits: { glasses: [null, null, null], cards: [], reroll: null, play: null, start: null, again: null },
  };

  const hit = (x, y, r) => !!r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;

  function after(ms, fn) {
    const id = setTimeout(() => {
      S.timers = S.timers.filter((t) => t !== id);
      try { fn(); } catch (e) { console.error('bukhich:', e); }
    }, ms);
    S.timers.push(id);
    return id;
  }
  function clearTimers() { for (const id of S.timers) clearTimeout(id); S.timers = []; }
  function say(text) { S.dialog = text || ''; }
  function react(expr) { if (expr) S.expr = expr; }
  function float(text, x, y, color) {
    S.floats.push({ text, x, y, color, t0: S.now, dur: 1300 });
  }

  // ------------------------------------------------------------ логика боя
  function liverCount() { return S.hand.filter((c) => c === 'liver').length; }
  function drawCard() {
    const total = DRAW_POOL.reduce((s, p) => s + p[1], 0);
    let r = Math.random() * total;
    for (const [id, w] of DRAW_POOL) { r -= w; if (r <= 0) return id; }
    return 'check';
  }
  function makeGlass(value) {
    return {
      kind: value >= 5 ? 'tequila' : 'hellmot', value,
      taken: false, revealed: false, boost: 1,
      anim: 0, animWho: '', pop: 0, seed: Math.random(),
    };
  }
  function rollSet() {
    const r = Math.random();
    let vals;
    if (r < 0.05) vals = [5, 5, 5];
    else if (r < 0.5) vals = [1, 1, 1];
    else vals = shuffle([5, 1, 1]);
    return vals.map(makeGlass);
  }
  function drinkName(g) {
    return DRINKS[g.kind].title + (g.boost > 1 ? ' ×' + g.boost : '');
  }

  function newRound() {
    S.mitols.limit = MITOLS_BASE * S.round;
    S.you.drunk = 0;
    S.mitols.drunk = 0;
    S.turn = 1;
    S.expr = 'calm';
    newTurn(true);
    const lines = {
      1: 'Ну что, сыграем? Ты выбираешь первым, хорошо?',
      2: '…Но ты ведь не думаешь, что на этом всё кончилось… да?',
      3: 'Ты шаг за шагом… прямиком в ад. Последняя партия.',
    };
    say(lines[S.round] || lines[3]);
  }

  function newTurn(first) {
    S.glasses = rollSet();
    S.twoHands = false; S.pickCount = 0; S.aimCard = false;
    S.kiss = false; S.gainTurn = 0;
    S.sel = -1; S.rerollFree = true; S.busy = false; S.phase = 'cards';
    S.hover = -1; S.hoverCard = -1;
    if (!first) {
      const n = Math.max(0, HAND_LIMIT - S.hand.length);
      for (let i = 0; i < n; i += 1) S.hand.push(drawCard());
      S.expr = pick(['calm', 'smirk', 'neutral']);
      say(pick(['Твой ход.', 'Ещё по одной?', 'Не тяни.', 'Смелее.', 'Рюмки ждут.']));
    }
  }

  function startGame() {
    clearTimers();
    S.coins = START_COINS;
    S.round = 1; S.turn = 1;
    S.you = { drunk: 0, limit: YOU_LIMIT };
    S.mitols = { drunk: 0, limit: MITOLS_BASE };
    S.hand = []; S.over = null; S.floats = []; S.puke = null;
    S.shake = 0; S.flash = 0; S.sel = -1; S.gainTurn = 0;
    S.scene = 'play';
    newRound();
    sfx.click();
  }

  function selectCard(i) {
    if (S.scene !== 'play' || S.busy || S.phase !== 'cards') return;
    if (i === S.sel) { playCard(i); return; }
    if (!S.hand[i]) return;
    S.sel = i;
    sfx.click();
  }

  function playCard(i) {
    if (S.scene !== 'play' || S.phase !== 'cards' || S.busy) return;
    const id = S.hand[i];
    if (!id) return;
    const def = CARDS[id];
    if (def.passive) { say('Пассивная карта: работает, пока лежит в руке.'); return; }
    if (S.you.drunk < def.req) {
      say(`Недостаточно опьянения: для «${def.name}» нужно ${def.req}, а у тебя ${S.you.drunk}.`);
      return;
    }
    S.hand.splice(i, 1);
    S.sel = -1;
    sfx.click();
    if (id === 'check') {
      for (const g of S.glasses) { if (!g.taken) { g.revealed = true; g.pop = 1; } }
      sfx.peek();
      react('smirk');
      say('Проверка: теперь видно, что налито в каждой рюмке.');
    } else if (id === 'twohands') {
      S.twoHands = true; S.phase = 'choose2'; S.pickCount = 0;
      react('smirk');
      say('Две руки: выбери первую рюмку — вторая тоже достанется тебе.');
    } else if (id === 'cool') {
      S.you.drunk = Math.max(0, S.you.drunk - 8);
      S.you.limit = Math.max(5, S.you.limit - 1);
      sfx.gulp();
      react('shock');
      float('−8', 1180, 160, '#8fe9ff');
      say(`Охлаждение: опьянение −8 (теперь ${S.you.drunk}/${S.you.limit}).`);
    } else if (id === 'bless') {
      S.phase = 'aim'; S.aimCard = true;
      say('Благословение демона: выбери рюмку — её крепость удвоится.');
    } else if (id === 'kiss') {
      S.kiss = true;
      react('shock');
      say('Рвотный поцелуй: весь твой прирост опьянения за этот ход уйдёт mitols.');
    } else if (id === 'reset') {
      S.hand = [];
      for (let k = 0; k < HAND_LIMIT; k += 1) S.hand.push(drawCard());
      sfx.reload();
      say('Сброс-шот: карты в руке заменены.');
    }
  }

  function blessGlass(i) {
    const g = S.glasses[i];
    if (!g || g.taken) return;
    g.boost = g.boost * 2;
    g.revealed = true;
    g.pop = 1;
    S.aimCard = false;
    S.phase = 'cards';
    sfx.peek();
    react('happy');
    say(`Благословение: рюмка №${i + 1} теперь крепости ${g.value * g.boost}.`);
  }

  function chooseGlass(i) {
    if (S.scene !== 'play' || S.busy) return;
    const g = S.glasses[i];
    if (S.phase === 'aim') {
      if (!g || g.taken) return;
      blessGlass(i);
      return;
    }
    if (S.phase !== 'cards' && S.phase !== 'choose2') return;
    if (!g || g.taken) return;
    S.busy = true;
    S.phase = 'anim';
    S.sel = -1;
    sfx.select();
    takeGlass(i, 'you', () => {
      if (S.scene !== 'play') return;
      if (S.twoHands && S.pickCount < 2) {
        S.busy = false;
        S.phase = 'choose2';
        say('Две руки: выбери вторую рюмку.');
        return;
      }
      const rest = [0, 1, 2].filter((k) => !S.glasses[k].taken);
      drinkMitols(rest, () => endTurn());
    });
  }

  function takeGlass(i, who, cb) {
    const g = S.glasses[i];
    if (!g || g.taken) { if (cb) cb(); return; }
    g.taken = true;
    g.revealed = true;
    g.anim = 0;
    g.animWho = who;
    const raw = g.value * g.boost;
    after(520, () => {
      if (S.scene !== 'play') return;
      if (who === 'you') {
        S.pickCount += 1;
        const gain = Math.max(0, raw - liverCount());
        if (S.kiss) {
          S.mitols.drunk += gain;
          float('+' + gain, 1090, 160, '#ff7ab8');
          say(`Рвотный поцелуй: +${gain} опьянения переходит к mitols (${S.mitols.drunk}/${S.mitols.limit}).`);
        } else {
          S.you.drunk += gain;
          S.gainTurn += gain;
          float('+' + gain, 1180, 168, '#8fe9ff');
          say(`Ты выпиваешь ${drinkName(g)} (+${gain}). Твоё опьянение: ${S.you.drunk}/${S.you.limit}.`);
          react(raw >= 5 || g.boost > 1 ? 'smirk' : 'calm');
        }
        sfx.gulp();
        S.flash = Math.min(0.55, 0.12 + gain * 0.035);
      } else {
        S.mitols.drunk += raw;
        float('+' + raw, 1090, 160, '#ff7ab8');
        say(`mitols выпивает ${drinkName(g)} (+${raw}). Его опьянение: ${S.mitols.drunk}/${S.mitols.limit}.`);
        react(raw >= 5 ? 'shock' : 'happy');
        sfx.gulp();
      }
      after(430, () => { if (S.scene === 'play' && cb) cb(); });
    });
  }

  function drinkMitols(list, cb) {
    if (!list.length) { after(380, cb); return; }
    takeGlass(list[0], 'mitols', () => drinkMitols(list.slice(1), cb));
  }

  function endTurn() {
    if (S.scene !== 'play') return;
    const youOver = S.you.drunk >= S.you.limit;
    const mOver = S.mitols.drunk >= S.mitols.limit;
    if (mOver && youOver) {
      const md = S.mitols.drunk - S.mitols.limit;
      const yd = S.you.drunk - S.you.limit;
      if (md >= yd) startPuke('mitols'); else startPuke('you');
    } else if (mOver) startPuke('mitols');
    else if (youOver) startPuke('you');
    else {
      S.turn += 1;
      S.busy = false;
      newTurn(false);
    }
  }

  function startPuke(who) {
    S.phase = 'puke';
    S.busy = true;
    S.puke = { who, t: 0 };
    S.shake = 1;
    S.dialog = who === 'mitols' ? 'mitols: Уэ… уэ… кажется, меня…' : 'Ты: Уэ… кажется, я перебрал…';
    if (who === 'mitols') react('shock');
    sfx.puke();
    after(1600, () => {
      S.puke = null;
      if (who === 'mitols') {
        S.coins += WIN_COINS;
        float('+' + WIN_COINS, 60, 92, '#ffd166');
        if (S.round < MAX_ROUND) {
          S.round += 1;
          newRound();
        } else {
          finish(true, S.mitols.drunk - S.mitols.limit >= 10);
        }
      } else {
        finish(false, S.you.drunk - S.you.limit >= 10);
      }
    });
  }

  function finish(win, overkill) {
    S.scene = 'over';
    S.phase = 'over';
    S.busy = false;
    S.overAt = S.now;
    if (win) S.wins += 1; else S.loses += 1;
    S.over = {
      win: !!win,
      overkill: !!overkill,
      title: win ? 'Ты победил!' : 'Ты проиграл',
      text: win
        ? 'mitols не выдержал третью партию и выбыл из-за стола.'
        : 'Ты перебрал и выбыл из-за стола. mitols остался доволен.',
    };
    S.expr = win ? 'angry' : 'happy';
    if (win) sfx.win(); else sfx.lose();
  }

  function reroll() {
    if (S.scene !== 'play' || S.busy) return;
    if (S.phase !== 'cards' && S.phase !== 'choose2') return;
    if (!S.rerollFree) {
      if (S.coins < REROLL_COST) { say('Не хватает монет на замену рюмок.'); return; }
      S.coins -= REROLL_COST;
    }
    S.rerollFree = false;
    S.glasses = rollSet();
    S.twoHands = false; S.pickCount = 0; S.aimCard = false;
    S.phase = 'cards';
    S.hover = -1;
    sfx.reload();
    say('Замена: на подносе новые рюмки.');
  }

  // ------------------------------------------------------------ рисование: утилиты
  function rr(x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }
  function fillRR(x, y, w, h, r, fill, stroke, lw) {
    rr(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
  }
  function txt(s, x, y, font, color, align, stroke, lw) {
    ctx.font = font;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
    if (stroke) {
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineWidth = lw || 4;
      ctx.strokeStyle = stroke;
      ctx.strokeText(s, x, y);
      ctx.restore();
      ctx.font = font;
      ctx.textAlign = align || 'left';
    }
    ctx.fillStyle = color;
    ctx.fillText(s, x, y);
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
  const F = (size, weight) => (weight || 600) + ' ' + size + 'px "Segoe UI", "Roboto", Arial, sans-serif';
  const FI = (size, weight) => (weight || 600) + ' ' + size + 'px "Segoe UI", "Roboto", Arial, sans-serif';

  // ------------------------------------------------------------ рисование: сцена
  function redrawBgRegion(x, y, w, h) {
    if (!ready('bg')) return;
    const sx = IMG.bg.naturalWidth / W;
    const sy = IMG.bg.naturalHeight / H;
    ctx.drawImage(IMG.bg, x * sx, y * sy, w * sx, h * sy, x, y, w, h);
  }

  function drawChar() {
    let key = 'm_' + (S.expr || 'calm');
    if (!ready(key)) key = 'm_neutral';
    if (!ready(key)) return;
    const im = IMG[key];
    const h = CHAR.h;
    const w = Math.round(h * im.naturalWidth / im.naturalHeight);
    let x = Math.round(CHAR.cx - w / 2);
    let y = CHAR.top + Math.round(Math.sin(S.now / 700) * 2);
    ctx.save();
    if (S.puke && S.puke.who === 'mitols') {
      const k = Math.max(0, 1 - S.puke.t * 0.7);
      x += Math.round(Math.sin(S.puke.t * 46) * 6 * k);
      y += Math.round(Math.cos(S.puke.t * 38) * 4 * k);
      ctx.translate(CHAR.cx, 420);
      ctx.rotate(Math.sin(S.puke.t * 16) * 0.02 * k);
      ctx.translate(-CHAR.cx, -420);
    }
    ctx.drawImage(im, x, y, w, h);
    ctx.restore();
    if (S.puke) drawPukeFx();
  }

  function drawPukeFx() {
    const t = S.puke.t;
    ctx.save();
    for (let i = 0; i < 22; i += 1) {
      const ph = (t * 1.5 + i * 0.137) % 1;
      const sx = 640 + Math.sin(i * 12.9898) * 46;
      const sy = 402;
      const px = sx + Math.sin(i * 3.1 + t * 9) * 26 * ph + (i - 11) * 5 * ph;
      const py = sy + ph * 190;
      const r = (4 + (i % 4) * 2) * (1 - ph * 0.5);
      ctx.globalAlpha = (1 - ph) * 0.8;
      ctx.fillStyle = i % 3 === 0 ? '#fff6fb' : '#ffc7df';
      ctx.beginPath();
      ctx.ellipse(px, py, r, r * 1.35, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function drawGlass(i) {
    const g = S.glasses[i];
    const hx = GLASS_X[i];
    if (!g) { S.hits.glasses[i] = null; return; }
    if (g.taken && g.anim >= 1) { S.hits.glasses[i] = null; return; }
    const anim = g.taken ? clamp(g.anim, 0, 1) : 0;
    const dx = g.taken && g.animWho === 'mitols' ? 70 * easeOut(anim) : 0;
    const lift = g.taken ? (g.animWho === 'you' ? -40 : -16) * easeOut(anim) : 0;
    const alpha = g.taken ? 1 - easeIn(anim) : 1;
    const active = !g.taken && (S.phase === 'cards' || S.phase === 'choose2' || S.phase === 'aim') && !S.busy;
    const hovered = active && S.hover === i;
    const pop = 1 + 0.14 * g.pop;
    const scale = (hovered ? 1.07 : 1) * pop;
    const dr = DRINKS[g.kind];

    S.hits.glasses[i] = active ? { x: hx - 34, y: GLASS_BOTTOM - GLASS_H - 12, w: 68, h: GLASS_H + 26, idx: i } : null;

    ctx.save();
    ctx.globalAlpha = alpha;

    // тень на подносе
    ctx.save();
    ctx.translate(hx, GLASS_BOTTOM + 3);
    ctx.scale(1, 0.3);
    const sh = ctx.createRadialGradient(0, 0, 2, 0, 0, 40);
    sh.addColorStop(0, 'rgba(0,0,0,0.62)');
    sh.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sh;
    ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    if (hovered) {
      // подсветка-ореол
      const hl = ctx.createRadialGradient(hx, GLASS_BOTTOM - GLASS_H / 2, 6, hx, GLASS_BOTTOM - GLASS_H / 2, 76);
      hl.addColorStop(0, 'rgba(255,120,210,0.42)');
      hl.addColorStop(1, 'rgba(255,120,210,0)');
      ctx.fillStyle = hl;
      ctx.fillRect(hx - 82, GLASS_BOTTOM - GLASS_H - 30, 164, GLASS_H + 60);
    }

    ctx.translate(hx + dx, GLASS_BOTTOM + lift - GLASS_H);
    ctx.scale(scale, scale);

    const h = GLASS_H;
    const H2 = h - 6; // высота корпуса
    const topY = 10;
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(-28, topY);
      ctx.lineTo(-19, H2 - 10);
      ctx.quadraticCurveTo(-18, H2 - 2, -9, H2 - 1);
      ctx.lineTo(9, H2 - 1);
      ctx.quadraticCurveTo(18, H2 - 2, 19, H2 - 10);
      ctx.lineTo(28, topY);
      ctx.closePath();
    };

    // стекло
    body();
    const gg = ctx.createLinearGradient(-28, 0, 28, 0);
    gg.addColorStop(0, 'rgba(255,255,255,0.26)');
    gg.addColorStop(0.18, 'rgba(255,255,255,0.07)');
    gg.addColorStop(0.5, 'rgba(255,255,255,0.13)');
    gg.addColorStop(0.82, 'rgba(255,255,255,0.04)');
    gg.addColorStop(1, 'rgba(255,255,255,0.22)');
    ctx.fillStyle = gg;
    ctx.fill();

    // жидкость
    const liqY = 26;
    ctx.save();
    body();
    ctx.clip();
    const lg = ctx.createLinearGradient(0, liqY, 0, H2);
    lg.addColorStop(0, dr.top);
    lg.addColorStop(1, dr.bottom);
    ctx.fillStyle = lg;
    ctx.shadowColor = dr.top;
    ctx.shadowBlur = 14;
    ctx.fillRect(-30, liqY, 60, H2 - liqY);
    ctx.shadowBlur = 0;
    // поверхность жидкости
    ctx.fillStyle = dr.surf;
    ctx.beginPath();
    ctx.ellipse(0, liqY, 25, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.ellipse(-7, liqY, 9, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
    // пузырьки
    const bub = [[-10, 0.32], [6, 0.5], [-2, 0.7], [12, 0.26], [-14, 0.62]];
    for (let k = 0; k < bub.length; k += 1) {
      const bx = bub[k][0] + Math.sin(g.seed * 40 + k * 2) * 3;
      const by = liqY + 8 + bub[k][1] * (H2 - liqY - 18);
      ctx.fillStyle = 'rgba(255,255,255,0.42)';
      ctx.beginPath();
      ctx.arc(bx, by, 1.7 + (k % 2), 0, Math.PI * 2);
      ctx.fill();
    }
    // блик-полоса
    const sg = ctx.createLinearGradient(0, 18, 0, H2 - 10);
    sg.addColorStop(0, 'rgba(255,255,255,0.7)');
    sg.addColorStop(1, 'rgba(255,255,255,0.08)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(-21, 20);
    ctx.lineTo(-16, 20);
    ctx.lineTo(-11, H2 - 14);
    ctx.lineTo(-15, H2 - 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // толстое дно
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, H2 - 4, 17, 4.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.42)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // контур
    body();
    ctx.strokeStyle = 'rgba(255,255,255,0.62)';
    ctx.lineWidth = 1.7;
    ctx.stroke();

    // горлышко (обод)
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, topY, 28, 7.2, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, topY, 24, 5.2, 0, 0, Math.PI * 2);
    ctx.stroke();

    // блик на ободе
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, topY, 26, Math.PI * 1.1, Math.PI * 1.35);
    ctx.stroke();

    // бейдж усиления
    if (g.boost > 1) {
      fillRR(-27, -14, 34, 16, 5, 'rgba(60,36,8,0.92)', '#ffd166', 1.2);
      txt('×' + g.boost, -10, -2, F(12, 800), '#ffe28a', 'center');
    }
    ctx.restore();
  }

  function drawLabels() {
    for (let i = 0; i < 3; i += 1) {
      const g = S.glasses[i];
      if (!g) continue;
      if (g.taken && g.anim > 0.3) continue;
      const x = GLASS_X[i];
      const active = (S.phase === 'cards' || S.phase === 'choose2' || S.phase === 'aim') && !S.busy;
      const hovered = active && S.hover === i;
      const y = 452 - (hovered ? 4 : 0);
      if (g.revealed) {
        const v = g.value * g.boost;
        txt(String(v), x, y, '900 36px "Segoe UI", Arial, sans-serif', g.boost > 1 ? '#ffe27a' : '#fff6cf', 'center', '#2a0d18', 7);
        if (g.boost > 1) txt('×' + g.boost, x + 30, y - 18, '900 16px "Segoe UI", Arial, sans-serif', '#ffe27a', 'center', '#2a0d18', 4);
      } else {
        txt('?', x, y, '900 38px "Segoe UI", Arial, sans-serif', '#8fe9ff', 'center', '#0b2233', 7);
        ctx.save();
        ctx.strokeStyle = 'rgba(143,233,255,0.85)';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(x - 17, y - 26, 12, Math.PI * 1.18, Math.PI * 1.62); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + 17, y - 26, 12, Math.PI * 1.38, Math.PI * 1.82); ctx.stroke();
        ctx.restore();
      }
    }
  }

  function drawImp(x, y, r) {
    ctx.save();
    ctx.fillStyle = '#a3122a';
    ctx.beginPath();
    ctx.moveTo(x - r * 0.78, y - r * 0.34);
    ctx.quadraticCurveTo(x - r * 1.08, y - r * 1.2, x - r * 0.36, y - r * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + r * 0.78, y - r * 0.34);
    ctx.quadraticCurveTo(x + r * 1.08, y - r * 1.2, x + r * 0.36, y - r * 0.86);
    ctx.closePath();
    ctx.fill();
    const gr = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.15, x, y, r);
    gr.addColorStop(0, '#ff7b6f');
    gr.addColorStop(0.6, '#e8303f');
    gr.addColorStop(1, '#8f0f22');
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(x - r * 0.36, y - r * 0.12, r * 0.22, r * 0.16, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + r * 0.36, y - r * 0.12, r * 0.22, r * 0.16, 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1a0608';
    ctx.beginPath(); ctx.arc(x - r * 0.32, y - r * 0.1, r * 0.09, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.32, y - r * 0.1, r * 0.09, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a0910';
    ctx.lineWidth = Math.max(1.4, r * 0.12);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - r * 0.42, y + r * 0.38);
    ctx.quadraticCurveTo(x, y + r * 0.74, x + r * 0.42, y + r * 0.38);
    ctx.stroke();
    ctx.restore();
  }

  function drawTopHud() {
    // монеты
    let g1 = ctx.createLinearGradient(0, 0, 250, 0);
    g1.addColorStop(0, 'rgba(8,3,12,0.72)');
    g1.addColorStop(1, 'rgba(8,3,12,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 14, 250, 56);
    drawImp(44, 44, 19);
    txt(String(S.coins), 72, 53, F(26, 800), '#fff2f8', 'left', 'rgba(10,3,10,0.85)', 5);

    // уровень / раунд / ход
    const g2 = ctx.createLinearGradient(W, 0, W - 280, 0);
    g2.addColorStop(0, 'rgba(8,3,12,0.66)');
    g2.addColorStop(1, 'rgba(8,3,12,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(W - 280, 16, 280, 72);
    txt('Уровень ' + S.level + '  ·  Раунд ' + S.round, W - 24, 44, F(17, 700), '#ffb3da', 'right', 'rgba(10,3,12,0.8)', 4);
    txt('Ход ' + S.turn, W - 24, 74, F(17, 700), '#fff0f8', 'right', 'rgba(10,3,12,0.8)', 4);
  }

  function drawScoreboard() {
    const bx = 1036, by = 96, bw = 226, bh = 150;
    fillRR(bx, by, bw, bh, 12, 'rgba(14,7,18,0.86)', 'rgba(255,150,210,0.42)', 1.5);
    fillRR(bx + 5, by + 5, bw - 10, bh - 10, 8, null, 'rgba(255,150,210,0.16)', 1);
    const col = (cx, name, obj, color) => {
      txt(name, cx, by + 28, F(16, 700), color, 'center');
      txt(String(obj.drunk), cx, by + 74, F(34, 900), '#ffffff', 'center', 'rgba(10,3,12,0.8)', 5);
      txt('/' + obj.limit, cx, by + 99, F(17, 700), '#d4b2e0', 'center');
      const bwid = 78, bx2 = cx - bwid / 2, by2 = by + 113;
      fillRR(bx2, by2, bwid, 9, 4.5, 'rgba(255,255,255,0.14)');
      const frac = clamp(obj.drunk / obj.limit, 0, 1);
      if (frac > 0) fillRR(bx2, by2, Math.max(6, bwid * frac), 9, 4.5, frac >= 0.8 ? '#ff4d6d' : '#ff8ccb');
    };
    col(bx + 58, 'mitols', S.mitols, '#ffb5d6');
    col(bx + bw - 58, 'Ты', S.you, '#9fe4ff');
  }

  function drawDialog() {
    if (!S.dialog) return;
    const font = 'italic 600 19px "Segoe UI", "Roboto", Arial, sans-serif';
    const lines = wrapLines(S.dialog, 640, font).slice(0, 2);
    const bh = 30 + lines.length * 24;
    const g = ctx.createLinearGradient(260, 0, 1020, 0);
    g.addColorStop(0, 'rgba(10,4,14,0)');
    g.addColorStop(0.08, 'rgba(10,4,14,0.74)');
    g.addColorStop(0.92, 'rgba(10,4,14,0.74)');
    g.addColorStop(1, 'rgba(10,4,14,0)');
    ctx.fillStyle = g;
    ctx.fillRect(250, 10, 780, bh);
    lines.forEach((ln, k) => {
      txt(ln, 640, 34 + k * 24, font, '#fff3fb', 'center', 'rgba(8,2,10,0.85)', 4);
    });
  }

  function drawReroll() {
    const r = { x: 40, y: 638, w: 214, h: 58 };
    const can = S.scene === 'play' && (S.phase === 'cards' || S.phase === 'choose2') && !S.busy && (S.rerollFree || S.coins >= REROLL_COST);
    S.hits.reroll = { ...r, active: can };
    const hov = S.hoverBtn === 'reroll' && can;
    ctx.save();
    ctx.globalAlpha = can ? 1 : 0.5;
    const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    g.addColorStop(0, hov ? '#ff5c92' : '#f0285f');
    g.addColorStop(1, hov ? '#d81f55' : '#ab1140');
    fillRR(r.x, r.y, r.w, r.h, 10, g, '#ff9cc4', 1.6);
    txt('Замена', r.x + 16, r.y + 27, F(20, 800), '#fff', 'left', 'rgba(90,10,40,0.6)', 3);
    if (S.rerollFree) txt('бесплатно', r.x + 16, r.y + 47, F(13, 600), '#ffe0ec', 'left');
    else {
      drawImp(r.x + 24, r.y + 43, 9);
      txt(String(REROLL_COST), r.x + 40, r.y + 48, F(15, 700), '#fff', 'left');
    }
    ctx.restore();
  }

  function drawPlayBtn() {
    const r = { x: 1026, y: 638, w: 214, h: 58 };
    const sel = S.sel >= 0 ? S.hand[S.sel] : '';
    const def = sel ? CARDS[sel] : null;
    const can = !!def && !def.passive && S.you.drunk >= def.req && S.phase === 'cards' && !S.busy;
    S.hits.play = { ...r, active: can };
    const hov = S.hoverBtn === 'play' && can;
    const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    g.addColorStop(0, can ? (hov ? '#8a4ae6' : '#6a34bc') : 'rgba(40,22,44,0.85)');
    g.addColorStop(1, can ? (hov ? '#5b2aa8' : '#40207c') : 'rgba(26,14,30,0.85)');
    fillRR(r.x, r.y, r.w, r.h, 10, g, can ? '#d3a6ff' : 'rgba(150,110,160,0.35)', 1.6);
    txt('Сыграть', r.x + r.w / 2, r.y + 36, F(20, 800), can ? '#fff' : 'rgba(255,240,250,0.38)', 'center');
  }

  function drawCardFace(id, cx, cy, idx, selected, hovered) {
    const def = CARDS[id];
    const w = 110, h = 138;
    const playable = def.passive || S.you.drunk >= def.req;
    const x = cx - w / 2;
    const y = cy - h / 2 - (selected ? 26 : hovered ? 14 : 0);
    S.hits.cards[idx] = { x, y, w, h, idx };
    ctx.save();
    if (selected) { ctx.shadowColor = 'rgba(255,160,235,0.8)'; ctx.shadowBlur = 22; }
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#41162a');
    g.addColorStop(0.55, '#2a0d1c');
    g.addColorStop(1, '#180710');
    fillRR(x, y, w, h, 12, g, selected ? '#ffd166' : playable ? '#e8b46a' : '#7c5a4a', selected ? 2.4 : 1.8);
    ctx.shadowBlur = 0;
    fillRR(x + 5, y + 5, w - 10, h - 10, 8, null, 'rgba(255,190,130,0.26)', 1);
    // название
    const nfont = F(13, 800);
    const nls = wrapLines(def.name, w - 22, nfont).slice(0, 2);
    nls.forEach((ln, k) => {
      txt(ln, cx, y + 24 + k * 14, nfont, playable ? '#ffe6c9' : '#b08c84', 'center');
    });
    const dy = y + 30 + nls.length * 14;
    ctx.strokeStyle = 'rgba(255,200,150,0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 16, dy);
    ctx.lineTo(x + w - 16, dy);
    ctx.stroke();
    // описание
    const dfont = F(10.5, 600);
    const dls = wrapLines(def.text, w - 24, dfont).slice(0, 4);
    dls.forEach((ln, k) => {
      txt(ln, x + 12, dy + 15 + k * 12.5, dfont, playable ? '#d9b3c2' : '#8d727c', 'left');
    });
    // требование
    if (def.passive) {
      txt('пассивная', cx, y + h - 12, F(11, 800), '#ffd166', 'center');
    } else {
      const ok = S.you.drunk >= def.req;
      txt('Опьянение: ' + def.req, cx, y + h - 12, F(11, 800), ok ? '#9fe8a0' : '#ff8a9a', 'center');
    }
    ctx.restore();
  }

  function drawHand() {
    S.hits.cards = [];
    const n = S.hand.length;
    const step = 124;
    const start = 640 - (n - 1) * step / 2;
    for (let i = 0; i < n; i += 1) {
      drawCardFace(S.hand[i], start + i * step, 650, i, S.sel === i, S.hoverCard === i && S.sel !== i);
    }
  }

  function drawCardDetail() {
    if (S.phase !== 'cards' || S.sel < 0 || S.sel >= S.hand.length) return;
    const def = CARDS[S.hand[S.sel]];
    const px = 884, py = 432, pw = 374, ph = 156;
    fillRR(px, py, pw, ph, 12, 'rgba(20,9,22,0.93)', 'rgba(255,170,220,0.45)', 1.5);
    fillRR(px + 5, py + 5, pw - 10, ph - 10, 8, null, 'rgba(255,170,220,0.14)', 1);
    txt(def.name, px + 16, py + 30, F(18, 800), '#ffe6c9', 'left', 'rgba(10,3,12,0.7)', 3);
    txt(def.kind, px + pw - 16, py + 30, F(12, 600), '#c59bd0', 'right');
    const dfont = F(13.5, 600);
    const lines = wrapLines(def.text, pw - 32, dfont).slice(0, 4);
    lines.forEach((ln, k) => {
      txt(ln, px + 16, py + 54 + k * 18, dfont, '#f0dbe8', 'left');
    });
    if (def.passive) {
      txt('Пассивная карта — лежит в руке и помогает сама', px + 16, py + ph - 16, F(13, 700), '#ffd166', 'left');
    } else {
      const ok = S.you.drunk >= def.req;
      txt('Требуемый уровень опьянения: ' + def.req, px + 16, py + ph - 16, F(13, 700), ok ? '#9fe8a0' : '#ff8a9a', 'left');
    }
  }

  function drawFloats() {
    for (const f of S.floats) {
      const p = clamp((S.now - f.t0) / f.dur, 0, 1);
      if (p >= 1) continue;
      ctx.save();
      ctx.globalAlpha = 1 - p * p;
      txt(f.text, f.x, f.y - p * 30, F(26, 900), f.color, 'center', 'rgba(10,3,12,0.8)', 5);
      ctx.restore();
    }
  }

  // ------------------------------------------------------------ титул и финал
  function drawTitle() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(8,3,12,0.25)');
    g.addColorStop(0.55, 'rgba(8,3,12,0.45)');
    g.addColorStop(1, 'rgba(8,3,12,0.86)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // заголовок
    ctx.save();
    ctx.textAlign = 'center';
    const tf = '900 108px "Arial Black", Impact, "Segoe UI", sans-serif';
    ctx.font = tf;
    ctx.lineJoin = 'round';
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#2a0a1e';
    ctx.strokeText('БУХИЧ', 640, 132);
    const tg = ctx.createLinearGradient(0, 44, 0, 140);
    tg.addColorStop(0, '#fff2b0');
    tg.addColorStop(0.5, '#ffb0d8');
    tg.addColorStop(1, '#ff4f9c');
    ctx.fillStyle = tg;
    ctx.fillText('БУХИЧ', 640, 132);
    ctx.restore();
    txt('русская рулетка с алкоголем · бой с mitols', 640, 178, F(22, 700), '#ffe0f0', 'center', 'rgba(10,3,12,0.85)', 5);

    // правила
    const rules = [
      'На подносе три рюмки: Хеллмот (+1) и Хеллтекила (+5).',
      'Ты выбираешь рюмку — остальные достаются mitols.',
      'Кто превысит свой предел опьянения — тот выбывает. Раундов: 3.',
      'До выбора рюмки разыгрывай карты-трюки — им нужно опьянение.',
    ];
    fillRR(310, 432, 660, 132, 14, 'rgba(14,6,18,0.78)', 'rgba(255,150,210,0.35)', 1.5);
    rules.forEach((t, i) => txt(t, 640, 462 + i * 26, F(16.5, 600), '#f3dcf0', 'center'));

    // кнопка
    const r = { x: 520, y: 592, w: 240, h: 62 };
    S.hits.start = r;
    const hov = S.hoverBtn === 'start';
    const bg = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    bg.addColorStop(0, hov ? '#ff77ae' : '#ee4a8d');
    bg.addColorStop(1, hov ? '#d62d70' : '#a81c58');
    fillRR(r.x, r.y, r.w, r.h, 16, bg, '#ffd166', 2.4);
    txt('ИГРАТЬ', 640, r.y + 42, '900 28px "Segoe UI", Arial, sans-serif', '#fff', 'center', 'rgba(90,10,40,0.65)', 4);
    txt('1 2 3 — выбрать рюмку · Z — замена · X — сыграть карту · F — во весь экран', 640, 698, F(13, 600), 'rgba(255,225,240,0.6)', 'center');
  }

  function drawOver() {
    ctx.fillStyle = 'rgba(6,2,10,0.72)';
    ctx.fillRect(0, 0, W, H);
    const o = S.over || { win: false, title: 'Ты проиграл', text: '' };
    const px = 330, py = 104, pw = 620, ph = 500;
    const g = ctx.createLinearGradient(0, py, 0, py + ph);
    g.addColorStop(0, 'rgba(34,14,34,0.97)');
    g.addColorStop(1, 'rgba(16,6,18,0.97)');
    fillRR(px, py, pw, ph, 20, g, o.win ? 'rgba(255,209,102,0.6)' : 'rgba(255,90,120,0.55)', 2.4);
    fillRR(px + 8, py + 8, pw - 16, ph - 16, 14, null, o.win ? 'rgba(255,209,102,0.2)' : 'rgba(255,90,120,0.18)', 1.2);
    txt(o.title, 640, py + 72, F(48, 900), o.win ? '#ffd166' : '#ff7b8f', 'center', 'rgba(10,3,12,0.8)', 6);
    if (o.overkill) {
      fillRR(510, py + 92, 260, 32, 16, 'rgba(255,120,60,0.18)', 'rgba(255,170,90,0.7)', 1.5);
      txt('ОВЕРКИЛЛ!', 640, py + 115, F(18, 900), '#ffb35c', 'center');
    }
    const lines = wrapLines(o.text || '', 500, F(18, 600));
    lines.forEach((ln, k) => txt(ln, 640, py + 160 + k * 26, F(18, 600), '#f0dff7', 'center'));
    txt('Раундов пройдено: ' + (o.win ? MAX_ROUND : Math.max(0, S.round - 1)) + ' из ' + MAX_ROUND, 640, py + 232, F(18, 700), '#d9bce6', 'center');
    txt(`mitols: ${S.mitols.drunk}/${S.mitols.limit}   ·   Ты: ${S.you.drunk}/${S.you.limit}`, 640, py + 264, F(18, 700), '#d9bce6', 'center');
    txt(`Монет: ${S.coins}   ·   Побед: ${S.wins}   ·   Поражений: ${S.loses}`, 640, py + 296, F(16, 600), '#a98bbd', 'center');
    const r = { x: 500, y: py + 372, w: 280, h: 62 };
    S.hits.again = r;
    const hov = S.hoverBtn === 'again';
    const bg = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    bg.addColorStop(0, hov ? '#ff77ae' : '#ee4a8d');
    bg.addColorStop(1, hov ? '#d62d70' : '#a81c58');
    fillRR(r.x, r.y, r.w, r.h, 16, bg, '#ffd166', 2.4);
    txt('ЕЩЁ РАЗ', 640, r.y + 40, F(24, 900), '#fff', 'center', 'rgba(90,10,40,0.65)', 4);
  }

  // ------------------------------------------------------------ рендер
  function render() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (S.shake > 0) {
      const k = S.shake * 8;
      ctx.translate(Math.round((Math.random() - 0.5) * k), Math.round((Math.random() - 0.5) * k * 0.6));
    }
    // фон
    if (ready('bg')) ctx.drawImage(IMG.bg, 0, 0, W, H);
    else { ctx.fillStyle = '#150818'; ctx.fillRect(0, 0, W, H); }

    if (S.scene === 'title') {
      S.hits.glasses = [null, null, null];
      S.hits.cards = [];
      S.hits.reroll = null; S.hits.play = null; S.hits.again = null;
      drawChar();
      redrawBgRegion(0, COUNTER_Y, W, H - COUNTER_Y);
      drawTitle();
      ctx.restore();
      return;
    }

    drawChar();
    redrawBgRegion(0, COUNTER_Y, W, H - COUNTER_Y);
    redrawBgRegion(TRAY.x, TRAY.y, TRAY.w, TRAY.h);

    if (S.scene === 'play') {
      for (let i = 0; i < 3; i += 1) drawGlass(i);
      drawLabels();
    } else {
      S.hits.glasses = [null, null, null];
    }

    // вспышка
    if (S.flash > 0) {
      ctx.fillStyle = 'rgba(255,110,190,' + (S.flash * 0.5).toFixed(3) + ')';
      ctx.fillRect(0, 0, W, H);
    }
    drawFloats();
    drawTopHud();
    drawScoreboard();
    drawDialog();
    if (S.scene === 'play') {
      drawReroll();
      drawPlayBtn();
      drawCardDetail();
      drawHand();
    } else {
      S.hits.cards = [];
      S.hits.reroll = null; S.hits.play = null;
    }
    ctx.restore();
    if (S.scene === 'over') drawOver();
  }

  // ------------------------------------------------------------ цикл
  function update(dt) {
    S.now += dt * 1000;
    if (S.shake > 0) S.shake = Math.max(0, S.shake - dt * 2.2);
    if (S.flash > 0) S.flash = Math.max(0, S.flash - dt * 1.8);
    if (S.floats.length) S.floats = S.floats.filter((f) => S.now - f.t0 < f.dur);
    if (S.puke) S.puke.t += dt;
    for (const g of S.glasses) {
      if (!g) continue;
      if (g.taken && g.anim < 1) g.anim = Math.min(1, g.anim + dt * 1.9);
      if (g.pop > 0) g.pop = Math.max(0, g.pop - dt * 3);
    }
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
    fitCanvas();
    S.visible = true;
    S.last = 0;
    if (!S.raf) S.raf = requestAnimationFrame(loop);
  }
  function hide() {
    S.visible = false;
    S.hover = -1; S.hoverCard = -1; S.hoverBtn = '';
    if (wrap && document.fullscreenElement === wrap) {
      try { document.exitFullscreen(); } catch (e) { /* ignore */ }
    }
  }
  function setVisible(v) { if (v) show(); else hide(); }

  // ------------------------------------------------------------ ввод
  function cpos(e) {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return { x: -1, y: -1 };
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }

  function updateHover(p) {
    S.hover = -1;
    S.hoverCard = -1;
    S.hoverBtn = '';
    if (S.scene === 'title') {
      if (hit(p.x, p.y, S.hits.start)) S.hoverBtn = 'start';
    } else if (S.scene === 'over') {
      if (hit(p.x, p.y, S.hits.again)) S.hoverBtn = 'again';
    } else if (S.scene === 'play') {
      if (hit(p.x, p.y, S.hits.reroll) && S.hits.reroll.active) S.hoverBtn = 'reroll';
      else if (hit(p.x, p.y, S.hits.play) && S.hits.play.active) S.hoverBtn = 'play';
      for (const r of S.hits.cards) if (hit(p.x, p.y, r)) S.hoverCard = r.idx;
      if (S.hoverBtn === '' && S.hoverCard < 0) {
        for (let i = 0; i < 3; i += 1) if (hit(p.x, p.y, S.hits.glasses[i])) S.hover = i;
      }
    }
    const active = S.hover >= 0 || S.hoverCard >= 0 || S.hoverBtn;
    canvas.style.cursor = active ? 'pointer' : 'default';
  }

  canvas.addEventListener('mousemove', (e) => {
    if (!S.visible) return;
    updateHover(cpos(e));
  });
  canvas.addEventListener('mouseleave', () => {
    S.hover = -1; S.hoverCard = -1; S.hoverBtn = '';
  });

  canvas.addEventListener('click', (e) => {
    if (!S.visible) return;
    const p = cpos(e);
    if (S.scene === 'title') {
      if (hit(p.x, p.y, S.hits.start)) startGame();
      return;
    }
    if (S.scene === 'over') {
      if (hit(p.x, p.y, S.hits.again)) startGame();
      return;
    }
    if (S.busy) return;
    if (hit(p.x, p.y, S.hits.reroll) && S.hits.reroll.active) { reroll(); return; }
    if (hit(p.x, p.y, S.hits.play) && S.hits.play.active) { if (S.sel >= 0) playCard(S.sel); return; }
    for (const r of S.hits.cards) {
      if (hit(p.x, p.y, r)) { selectCard(r.idx); return; }
    }
    for (let i = 0; i < 3; i += 1) {
      if (hit(p.x, p.y, S.hits.glasses[i])) { chooseGlass(i); return; }
    }
    if (S.sel >= 0) S.sel = -1;
  });

  window.addEventListener('keydown', (e) => {
    if (!S.visible) return;
    const k = e.key;
    if (S.scene === 'title') {
      if (k === 'Enter' || k === ' ') { e.preventDefault(); startGame(); }
      return;
    }
    if (S.scene === 'over') {
      if ((k === 'Enter' || k === ' ') && S.now - S.overAt > 350) { e.preventDefault(); startGame(); }
      return;
    }
    if (k === '1' || k === '2' || k === '3') {
      e.preventDefault();
      chooseGlass(Number(k) - 1);
    } else if (k === 'z' || k === 'Z' || k === 'я' || k === 'Я') {
      e.preventDefault();
      reroll();
    } else if (k === 'x' || k === 'X' || k === 'ч' || k === 'Ч') {
      e.preventDefault();
      if (S.sel >= 0) playCard(S.sel);
    } else if (k === 'ArrowLeft' || k === 'ArrowRight') {
      if (S.hand.length && S.phase === 'cards') {
        e.preventDefault();
        const d = k === 'ArrowLeft' ? -1 : 1;
        S.sel = S.sel < 0 ? 0 : (S.sel + d + S.hand.length) % S.hand.length;
      }
    } else if (k === 'Escape' && S.sel >= 0) {
      S.sel = -1;
    } else if (k === 'f' || k === 'F' || k === 'а' || k === 'А') {
      toggleFs();
    }
  });

  // ------------------------------------------------------------ полный экран
  let wrap = null;
  try { wrap = canvas.closest('.bukhich-wrap'); } catch (e) { wrap = null; }
  const fsBtn = document.getElementById('bukhich-full');
  function setFsLabel() {
    if (!fsBtn) return;
    const on = wrap && document.fullscreenElement === wrap;
    fsBtn.textContent = on ? 'Свернуть (F)' : 'Во весь экран (F)';
  }
  function toggleFs() {
    if (!wrap) return;
    if (document.fullscreenElement === wrap) {
      try { document.exitFullscreen(); } catch (e) { /* ignore */ }
    } else if (wrap.requestFullscreen) {
      wrap.requestFullscreen().catch(() => {});
    }
  }
  if (fsBtn) fsBtn.addEventListener('click', (e) => { e.preventDefault(); toggleFs(); });
  document.addEventListener('fullscreenchange', () => { setFsLabel(); setTimeout(() => { fitCanvas(); render(); }, 60); });
  setFsLabel();

  window.addEventListener('resize', () => { if (S.visible) { fitCanvas(); render(); } });

  // ------------------------------------------------------------ API
  render();

  window.Bukhich = {
    state: S,
    start: startGame,
    chooseGlass,
    playCard,
    selectCard,
    reroll,
    show, hide, setVisible,
    restart: startGame,
    toggleFullscreen: toggleFs,
    hits: () => S.hits,
  };
})();
