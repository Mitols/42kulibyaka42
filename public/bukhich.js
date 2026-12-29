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
  function loadImg(key, src) {
    const im = new Image();
    im.onload = () => { render(); };
    im.src = src;
    IMG[key] = im;
  }
  loadImg('bg', 'media/bukhich/bar-bg.jpg?v=3');
  loadImg('mitols', 'media/bukhich/mitols.webp?v=5');
  loadImg('tray', 'media/bukhich/tray.png?v=1');
  loadImg('coin', 'media/bukhich/coin.png?v=1');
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
    coin() { tone(1100, 0.05, 'triangle', 0.05); tone(1480, 0.09, 'triangle', 0.045, 0.06); },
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
  const COUNTER_Y = 505;          // задний край стойки: ниже персонаж скрыт стойкой
  const GLASS_X = [550, 640, 730];
  const GLASS_BOTTOM = 556;
  const GLASS_H = 104;
  const CHAR = { cx: 640, top: 8, h: 960 };

  const YOU_LIMIT = 16;
  const MITOLS_LIMIT = 42;
  const HAND_LIMIT = 3;
  const REROLL_COST = 20;
  const WIN_COINS = 16;
  const START_COINS = 100;

  // ------------------------------------------------------------ карты
  const CARDS = {
    check: {
      name: 'Проверка', kind: 'Карта-трюк', req: 1,
      text: 'Поджигает выбранную рюмку и показывает, что в ней налито. Ты сам выбираешь рюмку.',
    },
    cool: {
      name: 'Охлаждение', kind: 'Хмельной трюк', req: 2,
      text: 'Опьянение −8. Но твой предел становится на 1 меньше и не восстанавливается до конца боя.',
    },
    ray: {
      name: 'Рай и ад', kind: 'Хмельной трюк', req: 2,
      text: 'Подбрасывает монетку и превращает выбранную рюмку в Воду (−3) или Хеллспиритус (+9).',
    },
  };
  const DRAW_POOL = [['check', 45], ['cool', 30], ['ray', 25]];

  const DRINK_NAMES = { hellmot: 'Хеллмот', tequila: 'Хеллтекила', water: 'Вода', spirit: 'Хеллспиритус' };
  // бутылки на подносе: имя, крепость и цвета бутылки/подписи
  const BOTTLES = {
    hellmot: { name: 'Хеллмот', value: 1, color: '#ff9ecf', hi: '#ff6b9e', lo: '#8e0f36' },
    tequila: { name: 'Хеллтекила', value: 5, color: '#c9a2ff', hi: '#9a63ff', lo: '#43207e' },
    spirit: { name: 'Хеллспиритус', value: 9, color: '#ffe08a', hi: '#ffb347', lo: '#8a5312' },
  };
  // наборы из трёх бутылок для подноса (веса). Из них же состоят три рюмки — перемешанные местами
  const TRAY_POOL = [
    [['hellmot', 'hellmot', 'hellmot'], 40],
    [['tequila', 'hellmot', 'hellmot'], 36],
    [['spirit', 'hellmot', 'hellmot'], 9],
    [['spirit', 'hellmot', 'tequila'], 11],
    [['tequila', 'tequila', 'hellmot'], 5],
    [['tequila', 'tequila', 'tequila'], 4],
    [['spirit', 'tequila', 'tequila'], 2],
    [['spirit', 'spirit', 'hellmot'], 1],
  ];
  // все рюмки выглядят одинаково (как в оригинале) — розовый напиток
  const GLASS_COLORS = { top: '#ffb0dc', bottom: '#ff4fae', surf: '#ffd6ee' };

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
  function signed(n) { return n >= 0 ? '+' + n : '−' + Math.abs(n); }

  // ------------------------------------------------------------ состояние
  const S = {
    scene: 'title', // title | play | over
    phase: 'cards', // tray | cards | aim | anim | puke | over
    visible: false, raf: 0, last: 0, now: 0,
    level: 1, round: 1, turn: 1, coins: START_COINS,
    you: { drunk: 0, limit: YOU_LIMIT },
    mitols: { drunk: 0, limit: MITOLS_LIMIT },
    glasses: [],
    bottles: [], trayT: 1, trayPulse: 0, lastReward: 0,
    hand: [], sel: -1,
    hover: -1, hoverCard: -1, hoverBtn: '',
    aimCard: false,
    rerollFree: true,
    busy: false,
    dialog: '',
    expr: 'grin', exprUntil: 0,
    musicOn: true,
    floats: [], shake: 0, flash: 0, puke: null,
    over: null, overAt: 0, wins: 0, loses: 0,
    timers: [],
    hits: { glasses: [null, null, null], cards: [], reroll: null, play: null, start: null, again: null, music: null },
  };

  try { if (localStorage.getItem('kulebaka_bukhich_music') === '0') S.musicOn = false; } catch (e) { /* ignore */ }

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
  function react() { /* лицо mitols — исходный арт, без нарисованных эмоций */ }
  function float(text, x, y, color) {
    S.floats.push({ text, x, y, color, t0: S.now, dur: 1300 });
  }

  // ------------------------------------------------------------ логика боя
  function drawCard() {
    const total = DRAW_POOL.reduce((s, p) => s + p[1], 0);
    let r = Math.random() * total;
    for (const [id, w] of DRAW_POOL) { r -= w; if (r <= 0) return id; }
    return 'check';
  }
  function makeGlass(kind) {
    return {
      kind, value: BOTTLES[kind].value,
      taken: false, revealed: false, boost: 1,
      anim: 0, animWho: '', pop: 0, seed: Math.random(),
    };
  }
  // случайный набор из трёх бутылок для подноса
  function rollTray() {
    const total = TRAY_POOL.reduce((s, p) => s + p[1], 0);
    let r = Math.random() * total;
    for (const [set, w] of TRAY_POOL) {
      r -= w;
      if (r <= 0) return set.slice();
    }
    return TRAY_POOL[0][0].slice();
  }
  // рюмки = бутылки с подноса, перемешанные местами
  function rollSet() {
    S.bottles = rollTray();
    S.trayT = 0;
    S.trayPulse = 1;
    return shuffle(S.bottles.slice()).map(makeGlass);
  }
  function drinkName(g) {
    return DRINK_NAMES[g.kind] + (g.boost > 1 ? ' ×' + g.boost : '');
  }
  // суммарная крепость набора, который стоит на столе
  function tableSum(bottles) {
    const list = bottles || S.bottles || [];
    return list.reduce((s, k) => s + (BOTTLES[k] ? BOTTLES[k].value : 0), 0);
  }
  // монеты за стол: 1+1+1=3 → 10, 1+1+5=7 → 25, 5+5+1=11 → 39, дальше по той же прямой
  function tablePayout(bottles) {
    const sum = tableSum(bottles);
    if (!sum) return 0;
    return Math.round((29 * sum - 7) / 8);
  }
  function tableLine(bottles) {
    const vals = (bottles || []).map((k) => (BOTTLES[k] ? BOTTLES[k].value : 0));
    return vals.join(' + ') + ' = ' + tableSum(bottles);
  }

  function startGame() {
    clearTimers();
    S.coins = START_COINS;
    S.round = 1; S.turn = 1;
    S.you = { drunk: 0, limit: YOU_LIMIT };
    S.mitols = { drunk: 0, limit: MITOLS_LIMIT };
    S.hand = [drawCard()];
    S.over = null; S.floats = []; S.puke = null;
    S.shake = 0; S.flash = 0; S.sel = -1;
    S.expr = 'grin'; S.exprUntil = 0; S.lastReward = 0;
    S.scene = 'play';
    newTurn(true);
    say('Смотри, что на подносе: можно заменить или жать «Играть».');
    sfx.click();
  }

  function newTurn(first) {
    S.glasses = rollSet();
    S.aimCard = false;
    S.sel = -1; S.rerollFree = true; S.busy = false;
    S.hover = -1; S.hoverCard = -1;
    S.phase = 'tray';
    S.trayT = 0;
    if (!first) {
      const base = pick(['Твой ход.', 'Ещё по одной?', 'Не тяни.', 'Смелее.', 'Рюмки ждут.']);
      say(S.lastReward ? base + ' За стол +' + S.lastReward + ' монет.' : base);
      S.lastReward = 0;
    }
  }

  // после подноса с бутылками — на стол ставят рюмки
  function toCards() {
    if (S.scene !== 'play' || S.phase !== 'tray') return;
    S.phase = 'cards';
    S.trayT = 0; S.trayPulse = 0;
    S.hover = -1; S.hoverCard = -1;
    for (const g of S.glasses) if (g) g.pop = 0.7;
    sfx.select();
    say('Рюмки на столе. Разыграй карту или жми «Играть».');
  }

  // из фазы карт — в выбор рюмки
  function toChoose() {
    if (S.scene !== 'play' || S.phase !== 'cards' || S.busy) return;
    S.phase = 'choose';
    S.hover = -1; S.hoverCard = -1;
    sfx.click();
    say('Выбери рюмку — вторую выпьет mitols.');
  }

  // карта разыгрывается сразу по клику
  function playCard(i) {
    if (S.scene !== 'play' || S.phase !== 'cards' || S.busy) return;
    const id = S.hand[i];
    if (!id) return;
    const def = CARDS[id];
    if (!def) return;
    if (S.you.drunk < def.req) {
      say(`Недостаточно опьянения: для «${def.name}» нужно ${def.req}, а у тебя ${S.you.drunk}.`);
      return;
    }
    if (id === 'check') {
      const hidden = [];
      S.glasses.forEach((g, k) => { if (g && !g.taken && !g.revealed) hidden.push(k); });
      if (!hidden.length) { say('Все рюмки и так открыты — «Проверка» пока не нужна.'); return; }
      S.phase = 'aim'; S.aimCard = 'check';
      sfx.peek();
      say('Проверка: выбери рюмку, которую хочешь проверить.');
      return;
    }
    S.hand.splice(i, 1);
    sfx.click();
    if (id === 'cool') {
      S.you.drunk = Math.max(0, S.you.drunk - 8);
      S.you.limit = Math.max(5, S.you.limit - 1);
      sfx.gulp();
      react('shock', 1700);
      float('−8', 1180, 150, '#8fe9ff');
      say(`Охлаждение: опьянение −8 (теперь ${S.you.drunk}/${S.you.limit}).`);
    } else if (id === 'ray') {
      S.phase = 'aim'; S.aimCard = 'ray';
      sfx.coin();
      react('shock', 2000);
      say('Рай и ад: подбрось монетку — выбери рюмку для превращения.');
    }
  }

  function checkGlass(i) {
    const g = S.glasses[i];
    if (!g || g.taken) return;
    if (g.revealed) { say('Эта рюмка уже открыта — выбери другую.'); return; }
    const ci = S.hand.indexOf('check');
    if (ci >= 0) S.hand.splice(ci, 1);
    g.revealed = true;
    g.pop = 1;
    S.aimCard = false;
    S.phase = 'cards';
    sfx.peek();
    react('angry', 1700);
    say(`Проверка: в рюмке №${i + 1} — ${drinkName(g)} (${signed(g.value)}).`);
  }

  function rayGlass(i) {
    const g = S.glasses[i];
    if (!g || g.taken) return;
    const spirit = Math.random() < 0.5;
    if (spirit) { g.kind = 'spirit'; g.value = 9; } else { g.kind = 'water'; g.value = -3; }
    g.revealed = true;
    g.pop = 1;
    S.aimCard = false;
    S.phase = 'cards';
    sfx.peek();
    react(spirit ? 'angry' : 'happy', 1900);
    say(spirit ? `Рай и ад: орёл! В рюмке №${i + 1} теперь Хеллспиритус (+9).` : `Рай и ад: решка. В рюмке №${i + 1} теперь Вода (−3).`);
  }

  function chooseGlass(i) {
    if (S.scene !== 'play' || S.busy) return;
    const g = S.glasses[i];
    if (S.phase === 'aim') {
      if (!g || g.taken) return;
      if (S.aimCard === 'check') checkGlass(i); else rayGlass(i);
      return;
    }
    if (S.phase !== 'choose') return;
    if (!g || g.taken) return;
    S.busy = true;
    S.phase = 'anim';
    S.sel = -1;
    sfx.select();
    takeGlass(i, 'you', () => {
      if (S.scene !== 'play') return;
      const rest = [0, 1, 2].filter((k) => !S.glasses[k].taken);
      if (!rest.length) { endTurn(); return; }
      // mitols пьёт ровно одну рюмку: если есть открытая слабая — берёт её, иначе случайную
      const safe = rest.filter((k) => S.glasses[k].revealed && S.glasses[k].value <= 3);
      let mIdx;
      if (safe.length) {
        safe.sort((a, b) => S.glasses[a].value - S.glasses[b].value);
        mIdx = safe[0];
      } else {
        mIdx = rest[Math.floor(Math.random() * rest.length)];
      }
      // третья рюмка убирается со стола
      for (const k of rest) {
        if (k === mIdx) continue;
        S.glasses[k].taken = true;
        S.glasses[k].anim = 1;
      }
      drinkMitols([mIdx], () => endTurn());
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
        S.you.drunk = Math.max(0, S.you.drunk + raw);
        float(signed(raw), 1185, 205, raw >= 0 ? '#8fe9ff' : '#9fe8a0');
        say(`Ты выпиваешь ${drinkName(g)} (${signed(raw)}). Твоё опьянение: ${S.you.drunk}/${S.you.limit}.`);
        sfx.gulp();
        S.flash = Math.min(0.55, 0.1 + Math.abs(raw) * 0.035);
        // каждый выпитый стакан добавляет карту (рука растёт с 1 до 3)
        if (S.hand.length < HAND_LIMIT) S.hand.push(drawCard());
        if (raw < 0) react('angry', 1800);
        else if (raw >= 5) react('happy', 2000);
        else react('grin', 1500);
      } else {
        S.mitols.drunk = Math.max(0, S.mitols.drunk + raw);
        float(signed(raw), 1085, 165, raw >= 0 ? '#ff7ab8' : '#9fe8a0');
        say(`mitols выпивает ${drinkName(g)} (${signed(raw)}). Его опьянение: ${S.mitols.drunk}/${S.mitols.limit}.`);
        sfx.gulp();
        if (raw < 0) react('angry', 1800);
        else if (raw >= 5) react('shock', 1900);
        else react('happy', 1600);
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
    const reward = tablePayout(S.bottles);
    if (reward > 0) {
      S.coins += reward;
      S.lastReward = reward;
      float('+' + reward, 112, 100, '#ffe08a');
      sfx.coin();
    }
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
    sfx.puke();
    after(1600, () => {
      S.puke = null;
      if (who === 'mitols') {
        S.coins += WIN_COINS;
        float('+' + WIN_COINS, 60, 92, '#ffd166');
        finish(true, S.mitols.drunk - S.mitols.limit >= 10);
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
        ? 'mitols перебрал и выбыл из-за стола.'
        : 'Ты перебрал и выбыл из-за стола. mitols остался доволен.',
    };
    if (win) sfx.win(); else sfx.lose();
  }

  function reroll() {
    if (S.scene !== 'play' || S.busy) return;
    if (S.phase !== 'cards' && S.phase !== 'tray') return;
    if (!S.rerollFree) {
      if (S.coins < REROLL_COST) { say('Не хватает монет на замену бутылок.'); return; }
      S.coins -= REROLL_COST;
    }
    S.rerollFree = false;
    S.glasses = rollSet();
    S.aimCard = false;
    S.phase = 'tray';
    S.hover = -1;
    sfx.reload();
    say('Замена: на подносе новые бутылки.');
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
  const FS = (size, weight) => (weight || 600) + ' ' + size + 'px Georgia, "Times New Roman", serif';

  // ------------------------------------------------------------ рисование: сцена
  function redrawBgRegion(x, y, w, h) {
    if (!ready('bg')) return;
    const sx = IMG.bg.naturalWidth / W;
    const sy = IMG.bg.naturalHeight / H;
    ctx.drawImage(IMG.bg, x * sx, y * sy, w * sx, h * sy, x, y, w, h);
  }

  function drawChar() {
    if (!ready('mitols')) return;
    const im = IMG.mitols;
    const h = CHAR.h;
    const w = Math.round(h * im.naturalWidth / im.naturalHeight);
    let x = Math.round(CHAR.cx - w / 2);
    let y = CHAR.top + Math.round(Math.sin(S.now / 800) * 2);
    ctx.save();
    if (S.puke && S.puke.who === 'mitols') {
      const k = Math.max(0, 1 - S.puke.t * 0.7);
      x += Math.round(Math.sin(S.puke.t * 46) * 7 * k);
      y += Math.round(Math.cos(S.puke.t * 38) * 4 * k);
      ctx.translate(CHAR.cx, 470);
      ctx.rotate(Math.sin(S.puke.t * 16) * 0.012 * k);
      ctx.translate(-CHAR.cx, -470);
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
      const sx = 640 + Math.sin(i * 12.9898) * 34;
      const sy = 178;
      const px = sx + Math.sin(i * 3.1 + t * 9) * 22 * ph + (i - 11) * 4 * ph;
      const py = sy + ph * 230;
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

  function drawTray() {
    const cx = 640, ft = 512, fb = 568, ftw = 168, fbw = 212;
    ctx.save();
    // тень под подносом
    ctx.beginPath();
    ctx.ellipse(cx, fb + 1, 236, 11, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fill();
    const path = (y0, y1, w0, w1) => {
      ctx.beginPath();
      ctx.moveTo(cx - w0, y0);
      ctx.lineTo(cx + w0, y0);
      ctx.lineTo(cx + w1, y1);
      ctx.lineTo(cx - w1, y1);
      ctx.closePath();
    };
    // внешняя кромка подноса
    path(ft, fb, ftw, fbw);
    const g1 = ctx.createLinearGradient(0, ft, 0, fb);
    g1.addColorStop(0, '#9c7b88');
    g1.addColorStop(0.3, '#5a434e');
    g1.addColorStop(1, '#23161d');
    ctx.fillStyle = g1;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,215,230,0.55)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // внутренняя поверхность
    const it = ft + 6, ib = fb - 6, itw = ftw - 16, ibw = fbw - 18;
    path(it, ib, itw, ibw);
    const g2 = ctx.createLinearGradient(0, it, 0, ib);
    g2.addColorStop(0, 'rgba(255,150,205,0.28)');
    g2.addColorStop(0.45, 'rgba(52,28,40,0.92)');
    g2.addColorStop(1, 'rgba(16,8,14,0.96)');
    ctx.fillStyle = g2;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,200,225,0.32)';
    ctx.lineWidth = 1;
    ctx.stroke();
    // блик по дальнему краю
    ctx.strokeStyle = 'rgba(255,235,245,0.75)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - ftw + 12, ft + 1);
    ctx.lineTo(cx + ftw - 12, ft + 1);
    ctx.stroke();
    ctx.restore();
  }

  // ------------------------------------------------------------ поднос с бутылками (выезжает сверху)
  const TRAY_SCALE = 1.08;            // масштаб картинки подноса (доска ~430px)
  const TRAY_BOARD_TOP = 236;         // верхняя грань доски, на которой стоят бутылки
  const TRAY_SRC_BOARD_TOP = 176;     // где доска начинается на картинке (480×320)
  const TRAY_SRC_BOARD_BOTTOM = 276;  // где доска заканчивается на картинке
  const TRAY_CHAIN_SLICE = 96;        // верхние строки картинки — только цепи
  const TRAY_BOARD_BOTTOM = Math.round(TRAY_BOARD_TOP + (TRAY_SRC_BOARD_BOTTOM - TRAY_SRC_BOARD_TOP) * TRAY_SCALE);
  const TRAY_OFF = 460;               // на сколько пикселей поднос спрятан над экраном
  const BOTTLE_X = [488, 640, 792];
  const BOTTLE_SCALE = 1.3;

  function drawBottle(kind, cx, baseY, glow, scale) {
    const b = BOTTLES[kind];
    if (!b) return;
    ctx.save();
    ctx.translate(cx, baseY);
    if (scale && scale !== 1) ctx.scale(scale, scale);
    // тень на полке
    ctx.save();
    ctx.scale(1, 0.28);
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    const shape = () => {
      ctx.beginPath();
      if (kind === 'spirit') {
        // высокий узкий золотой флакон
        ctx.moveTo(-8, 0);
        ctx.lineTo(-8, -36);
        ctx.quadraticCurveTo(-8, -44, -4, -48);
        ctx.lineTo(-4, -62);
        ctx.lineTo(-5.5, -66);
        ctx.lineTo(5.5, -66);
        ctx.lineTo(4, -62);
        ctx.lineTo(4, -48);
        ctx.quadraticCurveTo(8, -44, 8, -36);
        ctx.lineTo(8, 0);
      } else if (kind === 'tequila') {
        // фиолетовая витая бутылка
        ctx.moveTo(-12, 0);
        ctx.lineTo(-12, -30);
        ctx.quadraticCurveTo(-12, -38, -5, -44);
        ctx.lineTo(-5, -54);
        ctx.lineTo(5, -54);
        ctx.lineTo(5, -44);
        ctx.quadraticCurveTo(12, -38, 12, -30);
        ctx.lineTo(12, 0);
      } else {
        // пузатая красная бутылка Хеллмота
        ctx.moveTo(-14, 0);
        ctx.lineTo(-14, -30);
        ctx.quadraticCurveTo(-14, -40, -5, -46);
        ctx.lineTo(-5, -54);
        ctx.lineTo(5, -54);
        ctx.lineTo(5, -46);
        ctx.quadraticCurveTo(14, -40, 14, -30);
        ctx.lineTo(14, 0);
      }
      ctx.closePath();
    };

    shape();
    const g = ctx.createLinearGradient(-14, 0, 14, 0);
    g.addColorStop(0, b.lo);
    g.addColorStop(0.4, b.hi);
    g.addColorStop(0.62, b.color);
    g.addColorStop(1, b.lo);
    ctx.fillStyle = g;
    if (glow > 0) { ctx.shadowColor = b.color; ctx.shadowBlur = 18 * glow; }
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.save();
    shape();
    ctx.clip();
    if (kind === 'tequila') {
      // витые диагональные полосы
      ctx.strokeStyle = 'rgba(255,235,250,0.42)';
      ctx.lineWidth = 2.4;
      for (let k = -2; k <= 2; k += 1) {
        ctx.beginPath();
        ctx.moveTo(-16, -6 + k * 12);
        ctx.quadraticCurveTo(0, -12 + k * 12, 16, -20 + k * 12);
        ctx.stroke();
      }
    } else {
      // вертикальный блик стекла
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.beginPath();
      ctx.moveTo(-6, -4); ctx.lineTo(-2, -4); ctx.lineTo(-2, -44); ctx.lineTo(-6, -40);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    shape();
    ctx.strokeStyle = 'rgba(255,240,250,0.55)';
    ctx.lineWidth = 1.3;
    ctx.stroke();

    if (kind === 'hellmot') {
      // круглая эмблема с оскалом
      ctx.fillStyle = 'rgba(40,8,18,0.85)';
      ctx.beginPath(); ctx.arc(0, -22, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffd8a6'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, -22, 7.5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ffe6cf';
      ctx.beginPath(); ctx.arc(-2.6, -23, 1.5, 0, Math.PI * 2); ctx.arc(2.6, -23, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffe6cf'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(0, -20, 3.6, 0.2, Math.PI - 0.2); ctx.stroke();
    } else if (kind === 'spirit') {
      // золотой ромб-клеймо
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.moveTo(0, -30); ctx.lineTo(4, -24); ctx.lineTo(0, -18); ctx.lineTo(-4, -24);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(120,70,10,0.6)'; ctx.lineWidth = 1; ctx.stroke();
    } else {
      // золотая крышка-ромб и кайма на плечиках
      const cg = ctx.createLinearGradient(0, -68, 0, -52);
      cg.addColorStop(0, '#fff0b0'); cg.addColorStop(1, '#c98a1e');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.moveTo(0, -68); ctx.lineTo(7, -60); ctx.lineTo(4, -52); ctx.lineTo(-4, -52); ctx.lineTo(-7, -60);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(90,50,10,0.7)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,224,150,0.7)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-11, -32); ctx.quadraticCurveTo(0, -27, 11, -32); ctx.stroke();
    }

    // кольцо на горлышке
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.1;
    const ringY = kind === 'spirit' ? -60 : -50;
    ctx.beginPath(); ctx.moveTo(-5, ringY); ctx.lineTo(5, ringY); ctx.stroke();
    ctx.restore();
  }

  function drawBottleLabel(kind, cx, y) {
    const b = BOTTLES[kind];
    if (!b) return;
    const ns = b.name;
    const vs = '(' + b.value + ')';
    const f1 = F(11.5, 700), f2 = F(12.5, 900);
    ctx.font = f1;
    const w1 = ctx.measureText(ns + ' ').width;
    ctx.font = f2;
    const w2 = ctx.measureText(vs).width;
    const x0 = cx - (w1 + w2) / 2;
    txt(ns, x0, y, f1, '#fff3fb', 'left', 'rgba(10,3,14,0.92)', 3.5);
    txt(vs, x0 + w1, y, f2, b.color, 'left', 'rgba(10,3,14,0.92)', 3.5);
  }

  // сам поднос на цепях: цепи тянем до самого верха экрана, доска — из картинки
  function drawHangingTray(off) {
    const s = TRAY_SCALE;
    if (ready('tray')) {
      const im = IMG.tray;
      const dw = Math.round(im.naturalWidth * s);
      const dh = Math.round(im.naturalHeight * s);
      const dx = Math.round(640 - dw / 2);
      const dy = Math.round(TRAY_BOARD_TOP - TRAY_SRC_BOARD_TOP * s) + off;
      const sliceH = TRAY_CHAIN_SLICE;
      const sh = Math.max(8, Math.round(sliceH * s));
      for (let ty = dy - sh; ty > -sh; ty -= sh) {
        ctx.drawImage(im, 0, 0, im.naturalWidth, sliceH, dx, ty, dw, sh);
      }
      ctx.drawImage(im, dx, dy, dw, dh);
    } else {
      const bw = 436;
      const bh = TRAY_BOARD_BOTTOM - TRAY_BOARD_TOP;
      fillRR(640 - bw / 2, TRAY_BOARD_TOP + off, bw, bh, 10, '#5a3a34', 'rgba(255,220,200,0.35)', 2);
    }
  }

  function drawBottleTray() {
    if (!S.bottles || !S.bottles.length) return;
    const t = easeOut(clamp(S.trayT, 0, 1));
    const off = Math.round(-TRAY_OFF * (1 - t));
    const pulse = clamp(S.trayPulse || 0, 0, 1);
    ctx.save();
    drawHangingTray(off);

    // бутылки стоят на доске
    const baseY = TRAY_BOARD_TOP + 10 + off;
    for (let i = 0; i < S.bottles.length && i < 3; i += 1) {
      const kind = S.bottles[i];
      const b = BOTTLES[kind];
      if (!b) continue;
      const bx = BOTTLE_X[i];
      if (pulse > 0) {
        const gl = ctx.createRadialGradient(bx, baseY - 44, 4, bx, baseY - 44, 68);
        gl.addColorStop(0, 'rgba(255,255,255,' + (0.3 * pulse).toFixed(3) + ')');
        gl.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gl;
        ctx.fillRect(bx - 72, baseY - 120, 144, 132);
      }
      drawBottle(kind, bx, baseY, pulse, BOTTLE_SCALE);
      drawBottleLabel(kind, bx, TRAY_BOARD_BOTTOM + 24 + off);
    }

    ctx.restore();
  }

  // нижняя панель «Бонус за челлендж» на экране подноса: сколько монет дадут после «Играть»
  function drawBonusPanel() {
    if (!S.bottles || !S.bottles.length) return;
    const px = 356, py = 574, pw = 568, ph = 126;
    const reward = tablePayout(S.bottles);
    const sum = tableSum(S.bottles);
    const bonus = reward - sum;
    const g = ctx.createLinearGradient(0, py, 0, py + ph);
    g.addColorStop(0, 'rgba(28,12,24,0.94)');
    g.addColorStop(1, 'rgba(12,5,12,0.95)');
    fillRR(px, py, pw, ph, 16, g, 'rgba(255,170,220,0.45)', 1.6);
    fillRR(px + 6, py + 6, pw - 12, ph - 12, 12, null, 'rgba(255,190,230,0.14)', 1);
    // розовая лента-заголовок
    const rw = 252, rh = 28, rx = 640 - rw / 2, ry = py - 14;
    const rg = ctx.createLinearGradient(0, ry, 0, ry + rh);
    rg.addColorStop(0, '#ff5c9a');
    rg.addColorStop(1, '#d41460');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(rx - 16, ry + 5); ctx.lineTo(rx, ry + 5); ctx.lineTo(rx, ry + rh - 5); ctx.lineTo(rx - 16, ry + rh - 5); ctx.lineTo(rx - 7, ry + rh / 2); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(rx + rw + 16, ry + 5); ctx.lineTo(rx + rw, ry + 5); ctx.lineTo(rx + rw, ry + rh - 5); ctx.lineTo(rx + rw + 16, ry + rh - 5); ctx.lineTo(rx + rw + 7, ry + rh / 2); ctx.closePath(); ctx.fill();
    fillRR(rx, ry, rw, rh, 3, rg);
    txt('Бонус за челлендж', 640, ry + 20, F(15, 800), '#ffffff', 'center', 'rgba(120,10,60,0.6)', 3);
    // расшифровка
    const vals = S.bottles.map((k) => (BOTTLES[k] ? BOTTLES[k].value : 0));
    txt('Базовые очки: ' + vals.join(' + ') + ' = ' + sum, px + 26, py + 48, F(17, 700), '#fff3fb', 'left', 'rgba(10,3,12,0.8)', 3);
    txt('Надбавка за крепость: +' + bonus, px + 26, py + 73, F(17, 700), '#fff3fb', 'left', 'rgba(10,3,12,0.8)', 3);
    txt('выплатят после нажатия «Играть»', px + 26, py + 102, F(12.5, 600), 'rgba(255,225,240,0.6)', 'left');
    // итог с иконкой монеты
    drawOrb(px + pw - 114, py + 62, 20);
    txt('+' + reward, px + pw - 86, py + 76, F(36, 900), '#ffffff', 'left', 'rgba(10,3,12,0.85)', 5);
  }

  function drawGlass(i) {
    const g = S.glasses[i];
    const hx = GLASS_X[i];
    if (!g) { S.hits.glasses[i] = null; return; }
    if (g.taken && g.anim >= 1) { S.hits.glasses[i] = null; return; }
    const anim = g.taken ? clamp(g.anim, 0, 1) : 0;
    const dx = g.taken && g.animWho === 'mitols' ? 60 * easeOut(anim) : 0;
    const lift = g.taken ? (g.animWho === 'you' ? -40 : -14) * easeOut(anim) : 0;
    const alpha = g.taken ? 1 - easeIn(anim) : 1;
    const active = !g.taken && (S.phase === 'choose' || S.phase === 'aim') && !S.busy;
    const hovered = active && S.hover === i;
    const pop = 1 + 0.14 * g.pop;
    const scale = (hovered ? 1.07 : 1) * pop;

    S.hits.glasses[i] = active ? { x: hx - 34, y: GLASS_BOTTOM - GLASS_H - 12, w: 68, h: GLASS_H + 26, idx: i } : null;

    ctx.save();
    ctx.globalAlpha = alpha;

    // тень на подносе
    ctx.save();
    ctx.translate(hx, GLASS_BOTTOM + 3);
    ctx.scale(1, 0.3);
    const sh = ctx.createRadialGradient(0, 0, 2, 0, 0, 38);
    sh.addColorStop(0, 'rgba(0,0,0,0.62)');
    sh.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sh;
    ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    if (hovered) {
      const hl = ctx.createRadialGradient(hx, GLASS_BOTTOM - GLASS_H / 2, 6, hx, GLASS_BOTTOM - GLASS_H / 2, 74);
      hl.addColorStop(0, 'rgba(255,120,210,0.4)');
      hl.addColorStop(1, 'rgba(255,120,210,0)');
      ctx.fillStyle = hl;
      ctx.fillRect(hx - 80, GLASS_BOTTOM - GLASS_H - 28, 160, GLASS_H + 56);
    }

    ctx.translate(hx + dx, GLASS_BOTTOM + lift - GLASS_H);
    ctx.scale(scale, scale);

    const h = GLASS_H;
    const H2 = h - 6;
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
    gg.addColorStop(0, 'rgba(255,255,255,0.3)');
    gg.addColorStop(0.18, 'rgba(255,255,255,0.08)');
    gg.addColorStop(0.5, 'rgba(255,255,255,0.15)');
    gg.addColorStop(0.82, 'rgba(255,255,255,0.05)');
    gg.addColorStop(1, 'rgba(255,255,255,0.26)');
    ctx.fillStyle = gg;
    ctx.fill();

    // жидкость
    const liqY = 26;
    ctx.save();
    body();
    ctx.clip();
    const lg = ctx.createLinearGradient(0, liqY, 0, H2);
    lg.addColorStop(0, GLASS_COLORS.top);
    lg.addColorStop(1, GLASS_COLORS.bottom);
    ctx.fillStyle = lg;
    ctx.shadowColor = GLASS_COLORS.top;
    ctx.shadowBlur = 14;
    ctx.fillRect(-30, liqY, 60, H2 - liqY);
    ctx.shadowBlur = 0;
    // поверхность жидкости
    ctx.fillStyle = GLASS_COLORS.surf;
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

    // обод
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

    ctx.restore();
  }

  function drawLabels() {
    for (let i = 0; i < 3; i += 1) {
      const g = S.glasses[i];
      if (!g) continue;
      if (g.taken && g.anim > 0.3) continue;
      const x = GLASS_X[i];
      const active = (S.phase === 'choose' || S.phase === 'aim') && !S.busy;
      const hovered = active && S.hover === i;
      const y = 434 - (hovered ? 4 : 0);
      if (g.revealed) {
        const v = g.value * g.boost;
        const label = v < 0 ? '−' + Math.abs(v) : String(v);
        txt(label, x, y, '900 36px "Segoe UI", Arial, sans-serif', '#fff6cf', 'center', '#2a0d18', 7);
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

  // валюта — иконка монеты (чёрный шар с фиолетовыми языками и белой улыбкой)
  function drawOrb(x, y, r) {
    if (ready('coin')) {
      const im = IMG.coin;
      const hb = r * 2.16;
      const wb = hb * im.naturalWidth / im.naturalHeight;
      ctx.drawImage(im, x - wb / 2, y - hb / 2, wb, hb);
      return;
    }
    ctx.save();
    const g = ctx.createRadialGradient(x - r * 0.32, y - r * 0.36, r * 0.12, x, y, r * 1.05);
    g.addColorStop(0, '#3c3542');
    g.addColorStop(0.45, '#151016');
    g.addColorStop(1, '#000000');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, r * 0.97, 0, Math.PI * 2); ctx.clip();
    // тёмно-фиолетовые языки
    ctx.fillStyle = '#27123b';
    ctx.beginPath();
    ctx.moveTo(x - r * 0.58, y + r * 0.2);
    ctx.lineTo(x - r * 0.44, y - r * 0.1);
    ctx.lineTo(x - r * 0.34, y + r * 0.08);
    ctx.lineTo(x - r * 0.2, y - r * 0.24);
    ctx.lineTo(x - r * 0.06, y + r * 0.1);
    ctx.lineTo(x + r * 0.04, y + r * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + r * 0.08, y + r * 0.3);
    ctx.lineTo(x + r * 0.16, y - r * 0.06);
    ctx.lineTo(x + r * 0.27, y + r * 0.1);
    ctx.lineTo(x + r * 0.42, y - r * 0.18);
    ctx.lineTo(x + r * 0.58, y + r * 0.2);
    ctx.closePath();
    ctx.fill();
    // белая улыбка с зубчиками
    ctx.fillStyle = '#e9e9e9';
    ctx.beginPath();
    ctx.moveTo(x - r * 0.66, y + r * 0.4);
    ctx.quadraticCurveTo(x, y + r * 1.12, x + r * 0.66, y + r * 0.4);
    ctx.lineTo(x + r * 0.52, y + r * 0.42);
    ctx.lineTo(x + r * 0.32, y + r * 0.5);
    ctx.lineTo(x + r * 0.24, y + r * 0.36);
    ctx.lineTo(x + r * 0.06, y + r * 0.54);
    ctx.lineTo(x - r * 0.04, y + r * 0.36);
    ctx.lineTo(x - r * 0.22, y + r * 0.55);
    ctx.lineTo(x - r * 0.32, y + r * 0.42);
    ctx.lineTo(x - r * 0.5, y + r * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = Math.max(1.2, r * 0.05);
    ctx.beginPath(); ctx.arc(x, y, r * 0.98, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function drawMusicBtn() {
    const cx = 304, cy = 43, r = 19;
    S.hits.music = { x: cx - r, y: cy - r, w: r * 2, h: r * 2 };
    const hov = S.hoverBtn === 'music';
    const on = S.musicOn;
    fillRR(cx - r, cy - r, r * 2, r * 2, r,
      on ? (hov ? 'rgba(255,120,190,0.45)' : 'rgba(255,110,180,0.25)') : (hov ? 'rgba(80,58,80,0.65)' : 'rgba(30,20,30,0.65)'),
      on ? 'rgba(255,170,215,0.85)' : 'rgba(160,130,150,0.5)', 1.5);
    txt('♪', cx, cy + 8, F(22, 800), on ? '#ffe3f2' : 'rgba(220,190,210,0.45)', 'center');
    if (!on) {
      ctx.strokeStyle = 'rgba(255,140,170,0.85)';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 10, cy + 10); ctx.lineTo(cx + 10, cy - 10); ctx.stroke();
    }
  }

  function drawTopHud() {
    // счёт валюты: тёмная полоса с рваными краями, белое число, чёрный шар с «?»
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.lineTo(34, 16); ctx.lineTo(58, 19); ctx.lineTo(86, 15); ctx.lineTo(118, 18); ctx.lineTo(152, 14); ctx.lineTo(196, 17);
    ctx.lineTo(200, 40);
    ctx.lineTo(200, 68);
    ctx.lineTo(168, 71); ctx.lineTo(136, 68); ctx.lineTo(98, 72); ctx.lineTo(60, 69); ctx.lineTo(28, 72); ctx.lineTo(0, 68);
    ctx.closePath();
    ctx.fillStyle = 'rgba(9,7,11,0.78)';
    ctx.fill();
    ctx.restore();
    txt(String(S.coins), 112, 57, FS(40, 700), '#fffdf8', 'center', 'rgba(8,4,10,0.85)', 5);
    drawOrb(226, 43, 25);
    drawMusicBtn();

    // уровень / раунд / ход
    const g2 = ctx.createLinearGradient(W, 0, W - 280, 0);
    g2.addColorStop(0, 'rgba(8,3,12,0.66)');
    g2.addColorStop(1, 'rgba(8,3,12,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(W - 280, 16, 280, 66);
    txt('Уровень ' + S.level + '  ·  Раунд ' + S.round, W - 24, 42, F(17, 700), '#ffb3da', 'right', 'rgba(10,3,12,0.8)', 4);
    txt('Ход ' + S.turn, W - 24, 70, F(17, 700), '#fff0f8', 'right', 'rgba(10,3,12,0.8)', 4);
  }

  // доска счёта в стиле оригинала: тёмная рама, два столбца, крупные цифры
  function drawScoreboard() {
    const bx = 1040, by = 98, bw = 222, bh = 168;
    ctx.save();
    // деревянная рама
    const frame = ctx.createLinearGradient(0, by - 10, 0, by + bh + 10);
    frame.addColorStop(0, '#4a3438');
    frame.addColorStop(0.5, '#2a1c20');
    frame.addColorStop(1, '#170e11');
    fillRR(bx - 12, by - 12, bw + 24, bh + 24, 12, frame, 'rgba(255,190,130,0.35)', 2);
    fillRR(bx - 6, by - 6, bw + 12, bh + 12, 8, null, 'rgba(255,220,190,0.16)', 1.2);
    // чёрное табло
    const panel = ctx.createLinearGradient(0, by, 0, by + bh);
    panel.addColorStop(0, '#0e0a0c');
    panel.addColorStop(1, '#050405');
    fillRR(bx, by, bw, bh, 5, panel, 'rgba(255,220,200,0.16)', 1.2);
    // индикаторные полоски по бокам (розовая и зелёная)
    fillRR(bx - 9, by + 104, 6, 46, 3, '#d6459b');
    fillRR(bx + bw + 3, by + 104, 6, 46, 3, '#57c24a');
    // центральный разделитель
    const dg = ctx.createLinearGradient(0, by + 14, 0, by + bh - 14);
    dg.addColorStop(0, 'rgba(245,235,225,0.05)');
    dg.addColorStop(0.5, 'rgba(245,235,225,0.6)');
    dg.addColorStop(1, 'rgba(245,235,225,0.05)');
    ctx.fillStyle = dg;
    ctx.fillRect(bx + bw / 2 - 1, by + 14, 2, bh - 28);

    const col = (cx, name, obj) => {
      txt(name, cx, by + 30, FS(18, 700), '#f6efe4', 'center');
      txt(String(obj.drunk), cx, by + 88, FS(48, 700), '#fffdf8', 'center');
      // разделитель с ромбиком
      ctx.strokeStyle = 'rgba(240,230,220,0.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(cx - 36, by + 102); ctx.lineTo(cx + 36, by + 102); ctx.stroke();
      ctx.fillStyle = 'rgba(240,230,220,0.75)';
      ctx.beginPath();
      ctx.moveTo(cx, by + 96); ctx.lineTo(cx + 6, by + 102); ctx.lineTo(cx, by + 108); ctx.lineTo(cx - 6, by + 102);
      ctx.closePath(); ctx.fill();
      txt(String(obj.limit), cx, by + 136, FS(26, 700), '#f6efe4', 'center');
    };
    col(bx + 58, 'mitols', S.mitols);
    col(bx + bw - 58, 'Ты', S.you);

    // слот для карты под табло
    const sy = by + bh + 16;
    const slot = ctx.createLinearGradient(0, sy, 0, sy + 58);
    slot.addColorStop(0, '#191214');
    slot.addColorStop(1, '#0b0708');
    fillRR(bx - 12, sy, bw + 24, 58, 10, slot, 'rgba(255,190,130,0.28)', 1.5);
    ctx.save();
    ctx.translate(bx + 46, sy + 29);
    ctx.rotate(-0.16);
    fillRR(-18, -23, 36, 46, 4, '#efe4cc', '#2c211d', 1.6);
    fillRR(-13, -18, 26, 36, 2, null, 'rgba(90,60,50,0.45)', 1);
    // рисунок на карте: рожица беса
    ctx.fillStyle = '#d43c4e';
    ctx.beginPath(); ctx.arc(0, 2, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a1316';
    ctx.beginPath(); ctx.arc(-3, 1, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(3, 1, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    txt('карты-трюки', bx + bw - 22, sy + 34, F(12, 600), 'rgba(255,225,235,0.45)', 'right');
    ctx.restore();
  }

  function drawDialog() {
    if (!S.dialog) return;
    const font = 'italic 600 19px "Segoe UI", "Roboto", Arial, sans-serif';
    const lines = wrapLines(S.dialog, 600, font).slice(0, 2);
    const bh = 30 + lines.length * 24;
    const cx = 652;
    const g = ctx.createLinearGradient(348, 0, 1010, 0);
    g.addColorStop(0, 'rgba(10,4,14,0)');
    g.addColorStop(0.08, 'rgba(10,4,14,0.74)');
    g.addColorStop(0.92, 'rgba(10,4,14,0.74)');
    g.addColorStop(1, 'rgba(10,4,14,0)');
    ctx.fillStyle = g;
    ctx.fillRect(340, 10, 680, bh);
    lines.forEach((ln, k) => {
      txt(ln, cx, 34 + k * 24, font, '#fff3fb', 'center', 'rgba(8,2,10,0.85)', 4);
    });
  }

  // «Замена» — розовая кисть-лента с белой надписью, валютой и ценой
  function drawReroll() {
    const r = { x: 40, y: 598, w: 268, h: 114 };
    const can = S.scene === 'play' && (S.phase === 'cards' || S.phase === 'tray') && !S.busy && (S.rerollFree || S.coins >= REROLL_COST);
    S.hits.reroll = { ...r, active: can };
    const hov = S.hoverBtn === 'reroll' && can;
    ctx.save();
    ctx.globalAlpha = can ? 1 : 0.55;
    const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    g.addColorStop(0, hov ? '#ff5c9a' : '#ff2f78');
    g.addColorStop(1, hov ? '#e81a68' : '#d41460');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(r.x, r.y + 4);
    ctx.lineTo(r.x + 236, r.y);
    ctx.lineTo(r.x + 254, r.y + 10);
    ctx.lineTo(r.x + 240, r.y + 22);
    ctx.lineTo(r.x + 262, r.y + 34);
    ctx.lineTo(r.x + 244, r.y + 46);
    ctx.lineTo(r.x + 258, r.y + 60);
    ctx.lineTo(r.x + 240, r.y + 72);
    ctx.lineTo(r.x + 262, r.y + 86);
    ctx.lineTo(r.x + 244, r.y + 96);
    ctx.lineTo(r.x + 252, r.y + 108);
    ctx.lineTo(r.x, r.y + r.h);
    ctx.closePath();
    ctx.fill();
    txt('Замена', r.x + 132, r.y + 46, '900 30px "Segoe UI", Arial, sans-serif', '#ffffff', 'center', 'rgba(150,10,70,0.55)', 4);
    const cost = S.rerollFree ? '0' : String(REROLL_COST);
    drawOrb(r.x + 96, r.y + 82, 18);
    txt(cost, r.x + 150, r.y + 92, '900 30px "Segoe UI", Arial, sans-serif', '#241018', 'center', 'rgba(255,255,255,0.4)', 3);
    ctx.restore();
  }

  // «Играть» — тёмная пилюля с белой надписью
  function drawPlayBtn() {
    const r = { x: 1016, y: 624, w: 244, h: 78 };
    const can = (S.phase === 'cards' || S.phase === 'tray') && !S.busy;
    S.hits.play = { ...r, active: can };
    const hov = S.hoverBtn === 'play' && can;
    fillRR(r.x, r.y, r.w, r.h, 39, can ? (hov ? '#2c2532' : '#17131a') : 'rgba(23,19,26,0.62)', can ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.04)', 1.5);
    txt('Играть', r.x + r.w / 2, r.y + 48, '800 28px "Segoe UI", Arial, sans-serif', can ? '#ffffff' : 'rgba(255,255,255,0.35)', 'center');
  }

  function drawCardFace(id, cx, cy, idx, hovered, active) {
    const def = CARDS[id];
    const w = 110, h = 138;
    const playable = S.you.drunk >= def.req;
    const x = cx - w / 2;
    const y = cy - h / 2 - (hovered ? 14 : 0);
    S.hits.cards[idx] = active ? { x, y, w, h, idx } : { x, y, w, h, idx, off: true };
    ctx.save();
    if (!active) ctx.globalAlpha = 0.55;
    if (hovered) { ctx.shadowColor = 'rgba(255,160,235,0.8)'; ctx.shadowBlur = 22; }
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#41162a');
    g.addColorStop(0.55, '#2a0d1c');
    g.addColorStop(1, '#180710');
    fillRR(x, y, w, h, 12, g, hovered ? '#ffd166' : playable ? '#e8b46a' : '#7c5a4a', hovered ? 2.4 : 1.8);
    ctx.shadowBlur = 0;
    fillRR(x + 5, y + 5, w - 10, h - 10, 8, null, 'rgba(255,190,130,0.26)', 1);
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
    const dfont = F(10.5, 600);
    const dls = wrapLines(def.text, w - 24, dfont).slice(0, 4);
    dls.forEach((ln, k) => {
      txt(ln, x + 12, dy + 15 + k * 12.5, dfont, playable ? '#d9b3c2' : '#8d727c', 'left');
    });
    txt('Нужно опьянение: ' + def.req, cx, y + h - 12, F(11, 800), playable ? '#9fe8a0' : '#ff8a9a', 'center');
    ctx.restore();
  }

  function drawHand() {
    S.hits.cards = [];
    const n = S.hand.length;
    if (!n) return;
    const step = 124;
    const start = 640 - (n - 1) * step / 2;
    const active = S.phase === 'cards' && !S.busy;
    for (let i = 0; i < n; i += 1) {
      drawCardFace(S.hand[i], start + i * step, 634, i, active && S.hoverCard === i, active);
    }
  }

  function drawCardDetail() {
    if (S.phase !== 'cards' || S.hoverCard < 0 || S.hoverCard >= S.hand.length) return;
    const def = CARDS[S.hand[S.hoverCard]];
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
    const ok = S.you.drunk >= def.req;
    txt('Нужно опьянение: ' + def.req + ' (не тратится)', px + 16, py + ph - 16, F(13, 700), ok ? '#9fe8a0' : '#ff8a9a', 'left');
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
    g.addColorStop(1, 'rgba(8,3,12,0.88)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '900 108px "Arial Black", Impact, "Segoe UI", sans-serif';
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

    const rules = [
      'Сначала на подносе три бутылки — это содержимое рюмок (перемешаны); внизу — бонус за стол.',
      'Хеллмот (+1), Хеллтекила (+5), Хеллспиритус (+9). «Замена» меняет бутылки, «Играть» — к рюмкам.',
      `Предел опьянения: у тебя ${YOU_LIMIT}, у mitols — ${MITOLS_LIMIT}. Кто дойдёт до предела — выбывает.`,
      'За стол платят монетами: 1+1+1 — 10, 1+1+5 — 25, 5+5+1 — 39: чем крепче стол, тем больше.',
      'Карты: «Проверка», «Охлаждение», «Рай и ад». Выбираешь рюмку — mitols пьёт одну из оставшихся.',
    ];
    fillRR(270, 428, 740, 152, 14, 'rgba(14,6,18,0.78)', 'rgba(255,150,210,0.35)', 1.5);
    rules.forEach((t, i) => txt(t, 640, 456 + i * 25, F(15.5, 600), '#f3dcf0', 'center'));

    const r = { x: 520, y: 592, w: 240, h: 62 };
    S.hits.start = r;
    const hov = S.hoverBtn === 'start';
    const bg = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    bg.addColorStop(0, hov ? '#ff77ae' : '#ee4a8d');
    bg.addColorStop(1, hov ? '#d62d70' : '#a81c58');
    fillRR(r.x, r.y, r.w, r.h, 16, bg, '#ffd166', 2.4);
    txt('ИГРАТЬ', 640, r.y + 42, '900 28px "Segoe UI", Arial, sans-serif', '#fff', 'center', 'rgba(90,10,40,0.65)', 4);
    txt('клик по карте — сыграть · Enter — выбор рюмки · 1 2 3 — рюмка · Z — замена · M — музыка · F — во весь экран', 640, 698, F(12.5, 600), 'rgba(255,225,240,0.6)', 'center');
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
    txt(`mitols: ${S.mitols.drunk}/${S.mitols.limit}   ·   Ты: ${S.you.drunk}/${S.you.limit}`, 640, py + 232, F(18, 700), '#d9bce6', 'center');
    txt(`Ходов: ${S.turn}   ·   Монет: ${S.coins}`, 640, py + 264, F(16, 600), '#a98bbd', 'center');
    txt(`Побед: ${S.wins}   ·   Поражений: ${S.loses}`, 640, py + 292, F(16, 600), '#a98bbd', 'center');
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
    const trayOnly = S.scene === 'play' && S.phase === 'tray';
    if (!trayOnly) drawTray();

    if (S.scene === 'play') {
      if (trayOnly) {
        // экран подноса: только бутылки, рюмок ещё нет
        S.hits.glasses = [null, null, null];
        drawBottleTray();
      } else {
        for (let i = 0; i < 3; i += 1) drawGlass(i);
        drawLabels();
      }
    } else {
      S.hits.glasses = [null, null, null];
    }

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
      if (trayOnly) {
        S.hits.cards = [];
        drawBonusPanel();
      } else {
        drawCardDetail();
        drawHand();
      }
    } else {
      S.hits.cards = [];
      S.hits.reroll = null; S.hits.play = null;
    }
    ctx.restore();
    if (S.scene === 'over') drawOver();
  }

  // ------------------------------------------------------------ фоновая музыка (трек в бою)
  const MUSIC_KEY = 'kulebaka_bukhich_music';
  const bgm = new Audio('media/bukhich/bukhich-music.mp3?v=1');
  bgm.loop = true;
  bgm.preload = 'auto';
  bgm.volume = 0.6;

  function musicStart() {
    if (!S.musicOn) return;
    try {
      const p = bgm.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) { /* ignore */ }
  }
  function musicStop() {
    try { bgm.pause(); } catch (e) { /* ignore */ }
  }
  function musicKick() {
    if (S.visible && S.musicOn && bgm.paused) musicStart();
  }
  function toggleMusic() {
    S.musicOn = !S.musicOn;
    try { localStorage.setItem(MUSIC_KEY, S.musicOn ? '1' : '0'); } catch (e) { /* ignore */ }
    if (S.musicOn) { if (S.visible) musicStart(); } else musicStop();
    sfx.click();
  }

  // ------------------------------------------------------------ цикл
  function update(dt) {
    S.now += dt * 1000;
    if (S.shake > 0) S.shake = Math.max(0, S.shake - dt * 2.2);
    if (S.flash > 0) S.flash = Math.max(0, S.flash - dt * 1.8);
    if (S.floats.length) S.floats = S.floats.filter((f) => S.now - f.t0 < f.dur);
    if (S.puke) S.puke.t += dt;
    if (S.scene === 'play' && S.phase === 'tray') {
      if (S.trayT < 1) S.trayT = Math.min(1, S.trayT + dt * 2.8);
    } else S.trayT = 0;
    if (S.trayPulse > 0) S.trayPulse = Math.max(0, S.trayPulse - dt * 1.5);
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
    if (S.musicOn) musicStart();
  }
  function hide() {
    S.visible = false;
    S.hover = -1; S.hoverCard = -1; S.hoverBtn = '';
    musicStop();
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
      if (hit(p.x, p.y, S.hits.music)) S.hoverBtn = 'music';
      else if (hit(p.x, p.y, S.hits.reroll) && S.hits.reroll.active) S.hoverBtn = 'reroll';
      else if (hit(p.x, p.y, S.hits.play) && S.hits.play.active) S.hoverBtn = 'play';
      if (S.hoverBtn === '' && S.phase === 'cards' && !S.busy) {
        for (const r of S.hits.cards) if (!r.off && hit(p.x, p.y, r)) S.hoverCard = r.idx;
      }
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
    musicKick();
    const p = cpos(e);
    if (S.scene === 'title') {
      if (hit(p.x, p.y, S.hits.start)) startGame();
      return;
    }
    if (S.scene === 'over') {
      if (hit(p.x, p.y, S.hits.again) && S.now - S.overAt > 250) startGame();
      return;
    }
    if (hit(p.x, p.y, S.hits.music)) { toggleMusic(); return; }
    if (S.busy) return;
    if (hit(p.x, p.y, S.hits.reroll) && S.hits.reroll.active) { reroll(); return; }
    if (hit(p.x, p.y, S.hits.play) && S.hits.play.active) {
      if (S.phase === 'tray') toCards(); else toChoose();
      return;
    }
    if (S.phase === 'cards') {
      for (const r of S.hits.cards) {
        if (!r.off && hit(p.x, p.y, r)) { playCard(r.idx); return; }
      }
    }
    for (let i = 0; i < 3; i += 1) {
      if (hit(p.x, p.y, S.hits.glasses[i])) { chooseGlass(i); return; }
    }
  });

  window.addEventListener('keydown', (e) => {
    if (!S.visible) return;
    musicKick();
    const k = e.key;
    if (S.scene === 'title') {
      if (k === 'Enter' || k === ' ') { e.preventDefault(); startGame(); }
      return;
    }
    if (S.scene === 'over') {
      if ((k === 'Enter' || k === ' ') && S.now - S.overAt > 350) { e.preventDefault(); startGame(); }
      return;
    }
    if (S.phase === 'tray' && (k === 'Enter' || k === ' ')) {
      e.preventDefault();
      toCards();
    } else if (k === '1' || k === '2' || k === '3') {
      e.preventDefault();
      chooseGlass(Number(k) - 1);
    } else if (k === 'z' || k === 'Z' || k === 'я' || k === 'Я') {
      e.preventDefault();
      reroll();
    } else if (k === 'Enter' || k === ' ') {
      if (S.phase === 'cards') { e.preventDefault(); toChoose(); }
    } else if (k === 'm' || k === 'M' || k === 'ь' || k === 'Ь') {
      toggleMusic();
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
    toChoose,
    toCards,
    reroll,
    toggleMusic,
    show, hide, setVisible,
    restart: startGame,
    toggleFullscreen: toggleFs,
    musicState: () => ({ on: S.musicOn, paused: bgm.paused, ready: bgm.readyState, src: bgm.currentSrc, t: bgm.currentTime }),
    hits: () => S.hits,
  };
})();
