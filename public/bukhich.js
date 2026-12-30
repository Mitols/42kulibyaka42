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
  loadImg('b_hellmot', 'media/bukhich/bott-hellmot.webp?v=1');
  loadImg('b_tequila', 'media/bukhich/bott-tequila.webp?v=1');
  loadImg('b_spirit', 'media/bukhich/bott-spirit.webp?v=1');
  loadImg('b_lucifer', 'media/bukhich/bott-lucifer.webp?v=1');
  loadImg('b_belfegor', 'media/bukhich/bott-belfegor.webp?v=1');
  loadImg('b_mammon', 'media/bukhich/bott-mammon.webp?v=1');
  loadImg('b_satan', 'media/bukhich/bott-satan.webp?v=1');
  loadImg('b_milk', 'media/bukhich/bott-milk.png?v=1');
  loadImg('board', 'media/bukhich/scoreboard.png?v=1');
  loadImg('trick', 'media/bukhich/trick.png?v=1');
  loadImg('menu', 'media/bukhich/menu.png?v=1');
  loadImg('setbtn', 'media/bukhich/set-btn.png?v=1');
  loadImg('setbg', 'media/bukhich/settings-bg.png?v=1');
  loadImg('btnok', 'media/bukhich/btn-ok.png?v=1');
  loadImg('btnback', 'media/bukhich/btn-back.png?v=1');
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
    if (sfxGain() <= 0) return;
    const t0 = a.currentTime + (delay || 0);
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, (vol || 0.08) * sfxGain() || 0.0001), t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function noise(dur, vol, cutoff) {
    const a = ac();
    if (!a) return;
    if (sfxGain() <= 0) return;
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
    g.gain.value = Math.max(0.0001, (vol || 0.12) * sfxGain() || 0.0001);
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
    smash() { noise(0.22, 0.14, 3200); tone(1900, 0.05, 'triangle', 0.05); tone(2500, 0.06, 'triangle', 0.04, 0.03); },
    bell() { tone(1320, 0.35, 'sine', 0.06); tone(1980, 0.3, 'sine', 0.04, 0.02); tone(2640, 0.25, 'sine', 0.025, 0.04); },
  };

  // ------------------------------------------------------------ константы сцены
  const COUNTER_Y = 505;          // задний край стойки: ниже персонаж скрыт стойкой
  const GLASS_X = [550, 640, 730];
  const GLASS_BOTTOM = 556;
  const GLASS_H = 104;
  const CHAR = { cx: 640, top: 8, h: 960 };

  const YOU_LIMIT = 16;
  const MITOLS_LIMIT = 42;
  const HAND_LIMIT = 5;
  const REROLL_COST = 20;
  const WIN_COINS = 16;
  const START_COINS = 100;

  // ------------------------------------------------------------ карты
  const CARDS = {
    check: {
      name: 'Проверка', kind: 'Базовая карта', req: 1,
      text: 'Поджигает выбранную рюмку и показывает, что в ней налито.',
    },
    double: {
      name: 'Две руки', kind: 'Базовая карта', req: 2,
      text: 'Выпей 2 рюмки, третья достанется mitols.',
    },
    cool: {
      name: 'Охлаждение', kind: 'Базовая карта', req: 2,
      text: 'Опьянение −8, но твой предел −1 навсегда.',
    },
    ray: {
      name: 'Рай и ад', kind: 'Карта Люцифабсента', req: 2,
      text: 'Монетка: Молоко (−3) или Хеллспиритус (+9) в рюмке.',
    },
    bell: {
      name: 'Колокол безумия', kind: 'Карта Бельфемёда', req: 2,
      text: 'Сразу выбор рюмки. 50%: обезумевшая mitols пьёт 2 оставшиеся.',
    },
    bless: {
      name: 'Благословение демона', kind: 'Карта Мамонтро', req: 1,
      text: 'Увеличивает крепость выбранной рюмки в ×2.',
    },
    break: {
      name: 'Прорыв', kind: 'Карта Сатаводки', req: 1,
      text: 'Разбить рюмку и пропустить свой выбор.',
    },
  };
  const BASE_CARDS = ['check', 'double', 'cool'];

  // бутылки: имя, крепость, цвет подписи, особая карта за выпивку и описание для правой рамки
  const BOTTLES = {
    hellmot: {
      name: 'Хеллмот', value: 1, color: '#ff9ecf',
      desc: 'Выпил — +1 к опьянению. За стакан даёт случайную базовую карту: «Проверка», «Две руки» или «Охлаждение».',
    },
    tequila: {
      name: 'Хеллтекила', value: 5, color: '#d9a2ff',
      desc: 'Выпил — +5 к опьянению. За стакан даёт случайную базовую карту: «Проверка», «Две руки» или «Охлаждение».',
    },
    spirit: {
      name: 'Хеллспиритус', value: 9, color: '#ffe08a',
      desc: 'Выпил — +9 к опьянению. За стакан даёт случайную базовую карту: «Проверка», «Две руки» или «Охлаждение».',
    },
    lucifer: {
      name: 'Люцифабсент', value: 1, color: '#c9a2ff', card: 'ray',
      desc: 'Выпил — +1 к опьянению. Даёт карту «Рай и ад» и ещё одну случайную базовую карту.',
    },
    belfegor: {
      name: 'Бельфемёд', value: 1, color: '#8fd8ff', card: 'bell',
      desc: 'Выпил — +1 к опьянению. Даёт карту «Колокол безумия» и ещё одну случайную базовую карту.',
    },
    mammon: {
      name: 'Мамонтро', value: 5, color: '#ffe08a', card: 'bless',
      desc: 'Выпил — +5 к опьянению. Даёт карту «Благословение демона» и ещё одну случайную базовую карту.',
    },
    satan: {
      name: 'Сатаводка', value: 5, color: '#ff8a8a', card: 'break',
      desc: 'Выпил — +5 к опьянению. Даёт карту «Прорыв» и ещё одну случайную базовую карту.',
    },
    milk: {
      name: 'Молоко', value: -3, color: '#eaf4ff', card: null,
      desc: 'Выпил — −3 к опьянению.',
    },
  };

  // ------------------------------------------------------------ трюки mitols
  // Активируются автоматически: каждые 3 рюмки, которые выпивает mitols, перед подносом
  // показывается окно с трюком; его можно принять или заменить за монеты (цена растёт, как при замене бутылок).
  const TRICKS = {
    double: {
      name: 'Дабл',
      desc: 'Получаемые и тратимые монеты, а также крепость напитков увеличиваются в 2 раза.',
    },
    fog: { name: 'Туман в голове', desc: 'Добавляет 20 к требованиям для карт.' },
    armageddon: { name: 'Армагеддон', desc: 'Среди бутылок остаются только Молоко и Хеллспиритус. Крепость по умолчанию −3 и 9.' },
    limit: { name: 'Ограничение', desc: 'Запрещает играть некоторые карты.' },
    tax: { name: 'Налог на трюки', desc: 'Тратятся 100 монет при розыгрыше карты.' },
    sudden: { name: 'Внезапная смерть', desc: 'Среди бутылок остаются только напитки крепостью 5 и выше.' },
    decree: { name: 'Указ демона', desc: 'Когда mitols выпивает напиток, его опьянение снижается на крепость этого напитка. В меню появляется Хеллспиритус.' },
  };
  const TRICK_KEYS = Object.keys(TRICKS);
  const TRICK_EVERY = 3;          // каждые 3 рюмки mitols
  const TRICK_FIRST_COST = 10;    // первая замена трюка
  const TRICK_TAX = 100;          // налог на трюки при розыгрыше карты
  const FOG_REQ = 20;             // туман в голове: +20 к требованиям карт
  const RESTRICTED_CARDS = ['double', 'bell', 'bless']; // «Ограничение» запрещает играть эти карты
  // случайные наборы бутылок для подноса: чаще три разные бутылки, иногда с повтором
  const TRAY_KINDS = ['hellmot', 'tequila', 'lucifer', 'belfegor', 'mammon', 'satan'];
  const TRAY_WEIGHTS = { hellmot: 1.0, tequila: 1.6, spirit: 2.4, lucifer: 1.2, belfegor: 1.2, mammon: 1.3, satan: 1.3 };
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
    scene: 'title', // menu | settings | play | over | video
    setFrom: '', // откуда открыты настройки: title | play | over
    video: null, // { key } — проигрывается сейчас: intro | prologue | win | lose
    phase: 'cards', // tray | cards | aim | anim | puke | over | video
    visible: false, raf: 0, last: 0, now: 0,
    level: 1, round: 1, turn: 1, coins: START_COINS,
    you: { drunk: 0, limit: YOU_LIMIT },
    mitols: { drunk: 0, limit: MITOLS_LIMIT },
    glasses: [],
    bottles: [], trayT: 1, trayPulse: 0, lastReward: 0,
    hand: [], sel: -1,
    hover: -1, hoverCard: -1, hoverBtn: '', hoverBottle: -1, hoverGlass: -1, flipT: 0, peekHand: false,
    aimCard: false, afterDiscard: null,
    rerollFree: true,
    busy: false,
    tricks: [], lastTricks: [], drinkCount: 0, trickAt: TRICK_EVERY, trickCost: TRICK_FIRST_COST, offered: null, trickT: 0,
    peekTrick: false,
    dialog: '',
    expr: 'grin', exprUntil: 0,
    musicOn: true, masterVol: 1, musicVol: 0.6, sfxVol: 0.8,
    floats: [], shake: 0, flash: 0, puke: null,
    over: null, overAt: 0, wins: 0, loses: 0,
    timers: [],
    hits: { glasses: [null, null, null], bottles: [null, null, null], cards: [], hand: null, checkHand: null, reroll: null, play: null, start: null, again: null, settingsGame: null, trickYes: null, trickNo: null, trickInfo: null, startBtn: null, settingsBtn: null, backBtn: null, confirmBtn: null, fsBtn: null, winBtn: null, soundBtn: null, volMaster: null, volMusic: null, volSfx: null, volMasterL: null, volMasterR: null, volMusicL: null, volMusicR: null, volSfxL: null, volSfxR: null },
  };

  try {
    if (localStorage.getItem('kulebaka_bukhich_music') === '0') S.musicOn = false;
    const gv = parseFloat(localStorage.getItem('kulebaka_bukhich_master'));
    if (!isNaN(gv)) S.masterVol = Math.max(0, Math.min(1, gv));
    const mv = parseFloat(localStorage.getItem('kulebaka_bukhich_mvol'));
    if (!isNaN(mv)) S.musicVol = Math.max(0, Math.min(1, mv));
    const sv = parseFloat(localStorage.getItem('kulebaka_bukhich_svol'));
    if (!isNaN(sv)) S.sfxVol = Math.max(0, Math.min(1, sv));
  } catch (e) { /* ignore */ }
  // громкость трека: выключатель звука × общая × музыка; эффекты: выключатель × общая × эффекты
  function musicGain() { return S.musicOn ? S.masterVol * S.musicVol : 0; }
  function sfxGain() { return S.musicOn ? S.masterVol * S.sfxVol : 0; }
  function applyMusicGain() { try { bgm.volume = clamp(musicGain(), 0, 1); } catch (e) { /* ignore */ } }
  function setVolume(key, v) {
    const val = clamp(v, 0, 1);
    S[key] = val;
    if (key === 'masterVol' || key === 'musicVol') applyMusicGain();
    if (key === 'sfxVol' || key === 'masterVol') sfx.click();
    saveVolumes();
  }
  function saveVolumes() {
    try {
      localStorage.setItem('kulebaka_bukhich_master', String(S.masterVol));
      localStorage.setItem('kulebaka_bukhich_mvol', String(S.musicVol));
      localStorage.setItem('kulebaka_bukhich_svol', String(S.sfxVol));
    } catch (e) { /* ignore */ }
  }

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
  // достижение сайта: app.js слушает это событие и отправляет его на сервер
  function unlockAch(id) {
    try { window.dispatchEvent(new CustomEvent('bukhich-achievement', { detail: { id } })); } catch (e) { /* ignore */ }
  }
  function checkBroke() { if (S.coins <= 0) unlockAch('bukhich_broke'); }
  function react() { /* лицо mitols — исходный арт, без нарисованных эмоций */ }
  function float(text, x, y, color) {
    S.floats.push({ text, x, y, color, t0: S.now, dur: 1300 });
  }

  // ------------------------------------------------------------ логика боя
  function randomBaseCard() { return pick(BASE_CARDS); }
  // какие карты даёт выпитый напиток
  function cardsForDrink(kind) {
    const b = BOTTLES[kind];
    if (!b) return [];
    if (b.card) return [b.card, randomBaseCard()];
    if (kind === 'hellmot' || kind === 'tequila' || kind === 'spirit') return [randomBaseCard()];
    return [];
  }
  function giveCardsFor(kind) {
    const ids = cardsForDrink(kind);
    for (const id of ids) S.hand.push(id);
    return ids;
  }
  function makeGlass(kind) {
    return {
      kind, value: BOTTLES[kind].value * valMul(),
      taken: false, revealed: false, boost: 1,
      anim: 0, animWho: '', pop: 0, seed: Math.random(),
    };
  }
  function wpickBottle(list) {
    let total = 0;
    for (const k of list) total += TRAY_WEIGHTS[k] || 1;
    let r = Math.random() * total;
    for (const k of list) {
      r -= (TRAY_WEIGHTS[k] || 1);
      if (r <= 0) return k;
    }
    return list[list.length - 1];
  }
  // активные трюки mitols
  function hasTrick(k) { return S.tricks.indexOf(k) >= 0; }
  // множитель крепости от трюка «Дабл»
  function valMul() { return hasTrick('double') ? 2 : 1; }
  // множитель монет от трюка «Дабл»
  function coinMul() { return hasTrick('double') ? 2 : 1; }
  // требование опьянения для карты с учётом «Тумана в голове»
  function cardReq(def) { return def.req + (hasTrick('fog') ? FOG_REQ : 0); }
  // какие карты запрещены трюком «Ограничение»
  function cardRestricted(id) { return hasTrick('limit') && RESTRICTED_CARDS.indexOf(id) >= 0; }

  // пул бутылок для подноса с учётом трюков «Армагеддон» и «Внезапная смерть»
  function trayPool() {
    if (hasTrick('armageddon')) return ['milk', 'spirit'];
    if (hasTrick('sudden')) return TRAY_KINDS.filter((k) => BOTTLES[k].value >= 5);
    if (hasTrick('decree')) return TRAY_KINDS.concat(['spirit']);
    return TRAY_KINDS.slice();
  }
  // случайный набор из трёх бутылок для подноса
  function rollTray() {
    const all = trayPool().slice();
    if (all.length === 0) return [wpickBottle(TRAY_KINDS), wpickBottle(TRAY_KINDS), wpickBottle(TRAY_KINDS)];
    if (all.length === 1) return [all[0], all[0], all[0]];
    if (Math.random() < 0.8) {
      if (all.length === 2) {
        const a = wpickBottle(all);
        const b = all[0] === a ? all[1] : all[0];
        return [a, b, wpickBottle(all)];
      }
      const a = wpickBottle(all);
      const b = wpickBottle(all.filter((k) => k !== a));
      const c = wpickBottle(all.filter((k) => k !== a && k !== b));
      return [a, b, c];
    }
    return [wpickBottle(all), wpickBottle(all), wpickBottle(all)];
  }
  // рюмки = бутылки с подноса, перемешанные местами
  function rollSet() {
    S.bottles = rollTray();
    S.trayT = 0;
    S.trayPulse = 1;
    S.hoverBottle = -1; S.flipT = 0;
    return shuffle(S.bottles.slice()).map(makeGlass);
  }
  function drinkName(g) {
    const b = BOTTLES[g.kind];
    return (b ? b.name : g.kind) + (g.boost > 1 ? ' ×' + g.boost : '');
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
    return Math.round((29 * sum - 7) / 8) * coinMul();
  }
  function tableLine(bottles) {
    const vals = (bottles || []).map((k) => (BOTTLES[k] ? BOTTLES[k].value : 0));
    return vals.join(' + ') + ' = ' + tableSum(bottles);
  }

  function startGame() {
    if (vidCur) { try { vidCur.el.pause(); } catch (e) { /* ignore */ } vidCur = null; S.video = null; }
    clearTimers();
    S.coins = START_COINS;
    S.round = 1; S.turn = 1;
    S.you = { drunk: 0, limit: YOU_LIMIT };
    S.mitols = { drunk: 0, limit: MITOLS_LIMIT };
    S.hand = [randomBaseCard()];
    S.over = null; S.floats = []; S.puke = null;
    S.shake = 0; S.flash = 0; S.sel = -1;
    S.expr = 'grin'; S.exprUntil = 0; S.lastReward = 0; S.afterDiscard = null; S.hoverBottle = -1; S.flipT = 0;
    S.tricks = []; S.lastTricks = []; S.drinkCount = 0; S.trickAt = TRICK_EVERY; S.trickCost = TRICK_FIRST_COST; S.offered = null; S.trickT = 0; S.peekTrick = false;
    S.scene = 'play';
    newTurn(true);
    say('Смотри, что на подносе: можно заменить или жать «Играть».');
    sfx.click();
  }

  function newTurn(first) {
    // трюк mitols действует только один раунд (один ход)
    if (!first && S.tricks.length) {
      S.lastTricks = S.tricks.slice();
      S.tricks = [];
    }
    S.glasses = rollSet();
    S.aimCard = false;
    S.sel = -1; S.rerollFree = true; S.busy = false;
    S.hover = -1; S.hoverCard = -1; S.hoverBottle = -1; S.hoverGlass = -1; S.flipT = 0; S.afterDiscard = null; S.peekHand = false;
    if (!first) {
      const base = pick(['Твой ход.', 'Ещё по одной?', 'Не тяни.', 'Смелее.', 'Рюмки ждут.']);
      say(S.lastReward ? base + ' За стол +' + S.lastReward + ' монет.' : base);
      S.lastReward = 0;
    }
    // трюк mitols: каждые 3 выпитые ею рюмки — окно с трюком ПЕРЕД показом бутылок
    if (S.drinkCount >= S.trickAt) {
      offerTrick();
      return;
    }
    S.phase = 'tray';
    S.trayT = 0;
  }

  // ------------------------------------------------------------ окно трюка mitols
  function offerTrick() {
    S.offered = pickAvailableTrick();
    S.phase = 'trick';
    S.trickT = 0;
    S.peekTrick = false;
    S.busy = false;
    S.hover = -1; S.hoverCard = -1; S.hoverBottle = -1; S.hoverGlass = -1; S.flipT = 0;
    sfx.bell();
    say('Трюк mitols: ' + TRICKS[S.offered].name + ' — прими или замени за монеты.');
  }

  // случайный трюк, не повторяющий уже активные
  function pickAvailableTrick() {
    let pool = TRICK_KEYS.filter((k) => S.tricks.indexOf(k) < 0);
    if (!pool.length) pool = TRICK_KEYS.slice();
    return pick(pool);
  }

  // принять предложенный трюк
  function acceptTrick() {
    if (S.scene !== 'play' || S.phase !== 'trick' || !S.offered) return;
    S.tricks.push(S.offered);
    S.offered = null;
    S.drinkCount = 0;
    S.trickAt = TRICK_EVERY;
    sfx.click();
    beginTrayAfterTrick();
  }

  // заменить предложенный трюк за монеты (цена растёт после каждой замены)
  function rerollTrick() {
    if (S.scene !== 'play' || S.phase !== 'trick' || !S.offered) return;
    if (S.coins < S.trickCost) { say('Не хватает монет на замену трюка (' + S.trickCost + ').'); return; }
    S.coins -= S.trickCost * coinMul();
    checkBroke();
    S.trickCost += TRICK_FIRST_COST;
    // новый трюк — другой, не из уже активных и не тот же самый
    let pool = TRICK_KEYS.filter((k) => S.tricks.indexOf(k) < 0 && k !== S.offered);
    if (!pool.length) pool = TRICK_KEYS.filter((k) => k !== S.offered);
    S.offered = pick(pool);
    S.trickT = 0;
    sfx.reload();
    say('Замена трюка: ' + TRICKS[S.offered].name + '.');
  }

  // после принятого трюка — поднос с бутылками (уже с учётом новых правил)
  function beginTrayAfterTrick() {
    S.glasses = rollSet();
    S.phase = 'tray';
    S.trayT = 0;
    S.busy = false;
    S.hover = -1; S.hoverCard = -1; S.hoverBottle = -1; S.hoverGlass = -1; S.flipT = 0; S.peekHand = false;
    say('Твой ход. Можно заменить бутылки или жать «Играть».');
  }

  // после подноса с бутылками — на стол ставят рюмки
  function toCards() {
    if (S.scene !== 'play' || S.phase !== 'tray') return;
    S.phase = 'cards';
    S.trayT = 0; S.trayPulse = 0;
    S.hover = -1; S.hoverCard = -1; S.hoverBottle = -1; S.hoverGlass = -1; S.flipT = 0; S.peekHand = false;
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

  function consumeCard(id) {
    const ci = S.hand.indexOf(id);
    if (ci >= 0) S.hand.splice(ci, 1);
  }

  // карта разыгрывается сразу по клику
  function playCard(i) {
    if (S.scene !== 'play' || S.phase !== 'cards' || S.busy) return;
    const id = S.hand[i];
    if (!id) return;
    const def = CARDS[id];
    if (!def) return;
    if (cardRestricted(id)) {
      say(`Трюк mitols «Ограничение» запрещает играть карту «${def.name}».`);
      return;
    }
    const req = cardReq(def);
    if (S.you.drunk < req) {
      say(`Недостаточно опьянения: для «${def.name}» нужно ${req}, а у тебя ${S.you.drunk}.`);
      return;
    }
    if (hasTrick('tax')) {
      if (S.coins < TRICK_TAX) { say('Налог на трюки: нужны ' + TRICK_TAX + ' монет, чтобы разыграть карту.'); return; }
      S.coins -= TRICK_TAX;
      checkBroke();
      float('−' + TRICK_TAX, 112, 100, '#ff9a9a');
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
    if (id === 'ray') {
      S.phase = 'aim'; S.aimCard = 'ray';
      sfx.coin();
      say('Рай и ад: монетка решит — Молоко (−3) или Хеллспиритус (+9). Выбери рюмку.');
      return;
    }
    if (id === 'bless') {
      S.phase = 'aim'; S.aimCard = 'bless';
      sfx.click();
      say('Благословение демона: выбери рюмку, крепость которой удвоится.');
      return;
    }
    if (id === 'break') {
      S.phase = 'aim'; S.aimCard = 'break';
      sfx.click();
      say('Прорыв: выбери рюмку, которую разобьёшь (ты пропустишь выбор).');
      return;
    }
    if (id === 'double') {
      S.phase = 'aim'; S.aimCard = 'double';
      sfx.click();
      say('Две руки: выбери первую рюмку — выпьешь две, третья достанется mitols.');
      return;
    }
    if (id === 'bell') {
      S.phase = 'aim'; S.aimCard = 'bell';
      sfx.bell();
      say('Колокол безумия: выбери свою рюмку — остальные две достанутся mitols (шанс провала 50%).');
      return;
    }
    S.hand.splice(i, 1);
    sfx.click();
    if (id === 'cool') {
      S.you.drunk = Math.max(0, S.you.drunk - 8);
      S.you.limit = Math.max(5, S.you.limit - 1);
      sfx.gulp();
      float('−8', 1180, 150, '#8fe9ff');
      say(`Охлаждение: опьянение −8 (теперь ${S.you.drunk}/${S.you.limit}), предел теперь ${S.you.limit}.`);
    }
  }

  function checkGlass(i) {
    const g = S.glasses[i];
    if (!g || g.taken) return;
    if (g.revealed) { say('Эта рюмка уже открыта — выбери другую.'); return; }
    consumeCard('check');
    g.revealed = true;
    g.pop = 1;
    S.aimCard = false;
    S.phase = 'cards';
    sfx.peek();
    say(`Проверка: в рюмке №${i + 1} — ${drinkName(g)} (${signed(g.value * g.boost)}).`);
  }

  function rayGlass(i) {
    const g = S.glasses[i];
    if (!g || g.taken) return;
    consumeCard('ray');
    const spirit = Math.random() < 0.5;
    if (spirit) { g.kind = 'spirit'; g.value = 9; } else { g.kind = 'milk'; g.value = -3; }
    g.boost = 1;
    g.revealed = true;
    g.pop = 1;
    S.aimCard = false;
    S.phase = 'cards';
    sfx.coin();
    say(spirit ? `Рай и ад: орёл! В рюмке №${i + 1} теперь Хеллспиритус (+9).` : `Рай и ад: решка. В рюмке №${i + 1} теперь Молоко (−3).`);
  }

  // Благословение демона (Мамонтро): крепость выбранной рюмки ×2
  function blessGlass(i) {
    const g = S.glasses[i];
    if (!g || g.taken) return;
    consumeCard('bless');
    g.boost *= 2;
    g.revealed = true;
    g.pop = 1;
    S.aimCard = false;
    S.phase = 'cards';
    sfx.peek();
    float('×2', GLASS_X[i], 420, '#ffe08a');
    say(`Благословение демона: рюмка №${i + 1} теперь ${drinkName(g)} (${signed(g.value * g.boost)}).`);
  }

  // Прорыв (Сатаводка): разбить рюмку и пропустить свой выбор
  function breakGlass(i) {
    const g = S.glasses[i];
    if (!g || g.taken) return;
    consumeCard('break');
    g.taken = true; g.revealed = true; g.anim = 0; g.animWho = 'smash';
    S.aimCard = false; S.phase = 'anim'; S.busy = true; S.sel = -1; S.hover = -1;
    sfx.smash();
    S.shake = 0.6;
    say(`Прорыв: рюмка №${i + 1} разбита — ты пропускаешь свой выбор.`);
    after(750, () => { if (S.scene === 'play') mitolsTurn(() => endTurn()); });
  }

  // Две руки: выпить две рюмки, третья достаётся mitols
  function doubleGlass(i) {
    const g = S.glasses[i];
    if (!g || g.taken) return;
    consumeCard('double');
    S.aimCard = false;
    S.phase = 'anim'; S.busy = true; S.sel = -1; S.hover = -1;
    sfx.select();
    takeGlass(i, 'you', () => {
      if (S.scene !== 'play') return;
      const left = [0, 1, 2].filter((k) => S.glasses[k] && !S.glasses[k].taken);
      if (left.length <= 1) { mitolsTurn(() => endTurn()); return; }
      S.phase = 'aim'; S.aimCard = 'double2'; S.busy = false; S.hover = -1; S.hoverBottle = -1;
      say('Две руки: выбери вторую рюмку — третья достанется mitols.');
    });
  }

  function doubleSecond(i) {
    const g = S.glasses[i];
    if (!g || g.taken) return;
    S.aimCard = false;
    S.phase = 'anim'; S.busy = true; S.sel = -1; S.hover = -1;
    sfx.select();
    takeGlass(i, 'you', () => {
      if (S.scene !== 'play') return;
      mitolsTurn(() => endTurn());
    });
  }

  // Колокол безумия (Бельфемёд): сразу выбор рюмки; после твоей рюмки — 50%,
  // что обезумевшая mitols выпьет оставшиеся две; при провале — обычный ход mitols
  function bellGlass(i) {
    const g = S.glasses[i];
    if (!g || g.taken) return;
    consumeCard('bell');
    S.aimCard = false;
    S.phase = 'anim'; S.busy = true; S.sel = -1; S.hover = -1;
    sfx.select();
    takeGlass(i, 'you', () => {
      if (S.scene !== 'play') return;
      const rest = [0, 1, 2].filter((k) => S.glasses[k] && !S.glasses[k].taken);
      const fail = Math.random() < 0.5;
      if (fail || rest.length < 2) {
        say('Колокол безумия: провал (50%). mitols не выпивает две — пьёт как обычно.');
        mitolsTurn(() => endTurn());
        return;
      }
      sfx.bell();
      say('Колокол безумия: сработал! Обезумевшая mitols выпивает оставшиеся две рюмки.');
      drinkMitols(rest.slice(0, 2), () => endTurn());
    });
  }

  // mitols пьёт ровно одну рюмку: открытую слабую — если есть, иначе случайную; лишние убираются
  function mitolsTurn(cb) {
    const rest = [0, 1, 2].filter((k) => S.glasses[k] && !S.glasses[k].taken);
    if (!rest.length) { cb(); return; }
    const safe = rest.filter((k) => S.glasses[k].revealed && S.glasses[k].value * S.glasses[k].boost <= 3);
    let mIdx;
    if (safe.length) {
      safe.sort((a, b) => S.glasses[a].value * S.glasses[a].boost - S.glasses[b].value * S.glasses[b].boost);
      mIdx = safe[0];
    } else {
      mIdx = rest[Math.floor(Math.random() * rest.length)];
    }
    for (const k of rest) {
      if (k === mIdx) continue;
      S.glasses[k].taken = true;
      S.glasses[k].anim = 1;
    }
    drinkMitols([mIdx], () => cb());
  }

  function chooseGlass(i) {
    if (S.scene !== 'play' || S.busy) return;
    const g = S.glasses[i];
    if (S.phase === 'aim') {
      if (!g || g.taken) return;
      if (S.aimCard === 'check') checkGlass(i);
      else if (S.aimCard === 'ray') rayGlass(i);
      else if (S.aimCard === 'bless') blessGlass(i);
      else if (S.aimCard === 'break') breakGlass(i);
      else if (S.aimCard === 'double') doubleGlass(i);
      else if (S.aimCard === 'double2') doubleSecond(i);
      else if (S.aimCard === 'bell') bellGlass(i);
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
      mitolsTurn(() => endTurn());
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
        // игрок пьёт как обычно
        if (g.kind === 'milk') unlockAch('bukhich_milk');
        S.you.drunk = Math.max(0, S.you.drunk + raw);
        float(signed(raw), 1185, 205, raw >= 0 ? '#8fe9ff' : '#9fe8a0');
        sfx.gulp();
        S.flash = Math.min(0.55, 0.1 + Math.abs(raw) * 0.035);
        // карта даётся за то, какой тип выпивки выпит
        const got = giveCardsFor(g.kind);
        let msg = `Ты выпиваешь ${drinkName(g)} (${signed(raw)}). Твоё опьянение: ${S.you.drunk}/${S.you.limit}.`;
        if (got.length) msg += ' Получено: ' + got.map((id) => '«' + CARDS[id].name + '»').join(', ') + '.';
        say(msg);
        if (raw < 0) react('angry', 1800);
        else if (raw >= 5) react('happy', 2000);
        else react('grin', 1500);
      } else {
        const decreeOn = hasTrick('decree') && raw > 0;
        if (decreeOn) {
          // «Указ демона»: когда mitols выпивает напиток, его опьянение снижается на крепость этого напитка
          S.mitols.drunk = Math.max(0, S.mitols.drunk - raw);
          float('−' + raw, 1085, 165, '#9fe8a0');
        } else {
          S.mitols.drunk = Math.max(0, S.mitols.drunk + raw);
          float(signed(raw), 1085, 165, raw >= 0 ? '#ff7ab8' : '#9fe8a0');
        }
        S.drinkCount += 1; // строго одна рюмка = +1 к прогрессу: трюк каждые 3 рюмки mitols
        say(decreeOn
          ? `mitols выпивает ${drinkName(g)} (${signed(raw)}). «Указ демона» снижает его опьянение на ${raw}: ${S.mitols.drunk}/${S.mitols.limit}.`
          : `mitols выпивает ${drinkName(g)} (${signed(raw)}). Его опьянение: ${S.mitols.drunk}/${S.mitols.limit}.`);
        sfx.gulp();
        if (raw < 0) react('angry', 1800);
        else if (raw >= 5) react('shock', 1900);
        else react('happy', 1600);
      }
      after(430, () => {
        if (S.scene !== 'play') return;
        // рука больше 5 карт — игрок выбирает, что выкинуть
        if (who === 'you' && S.hand.length > HAND_LIMIT && S.phase !== 'discard') {
          S.afterDiscard = cb || null;
          S.phase = 'discard';
          S.busy = false;
          S.hover = -1; S.hoverCard = -1; S.hoverBottle = -1;
          say('Рука переполнена: кликни карту, которую выкинуть — в руке должно остаться ' + HAND_LIMIT + '.');
          return;
        }
        if (cb) cb();
      });
    });
  }

  function discardCard(i) {
    if (S.phase !== 'discard' || S.busy) return;
    if (i < 0 || i >= S.hand.length) return;
    const removed = S.hand.splice(i, 1)[0];
    S.hoverCard = -1;
    sfx.click();
    if (S.hand.length > HAND_LIMIT) {
      say('Выкинута «' + CARDS[removed].name + '». Лишних ещё: ' + (S.hand.length - HAND_LIMIT) + ' — выбери карту.');
      return;
    }
    S.phase = 'anim';
    S.busy = true;
    const cb = S.afterDiscard; S.afterDiscard = null;
    say('Выкинута карта «' + CARDS[removed].name + '». В руке ' + S.hand.length + '.');
    after(220, () => { if (S.scene === 'play' && cb) cb(); });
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
    S.phase = 'over';
    S.busy = false;
    if (win) {
      unlockAch('bukhich_win');
      if (overkill) unlockAch('bukhich_overkill');
    } else {
      unlockAch('bukhich_lose');
      if (overkill) unlockAch('bukhich_overdose');
    }
    if (win) S.wins += 1; else S.loses += 1;
    S.over = {
      win: !!win,
      overkill: !!overkill,
      title: win ? 'Ты победил!' : 'Ты проиграл',
      text: win
        ? 'mitols перебрал и выбыл из-за стола.'
        : 'Ты перебрал и выбыл из-за стола. mitols остался доволен.',
    };
    // концовка: сначала видео выигрыша/проигрыша, потом экран итогов
    playVideo(win ? 'win' : 'lose', 'over');
  }

  function reroll() {
    if (S.scene !== 'play' || S.busy) return;
    if (S.phase !== 'cards' && S.phase !== 'tray') return;
    if (!S.rerollFree) {
      const cost = REROLL_COST * coinMul();
      if (S.coins < cost) { say('Не хватает монет на замену бутылок.'); return; }
      S.coins -= cost;
      checkBroke();
      if (cost > REROLL_COST) float('−' + cost, 112, 100, '#ff9a9a');
    }
    S.rerollFree = false;
    S.glasses = rollSet();
    S.aimCard = false;
    S.phase = 'tray';
    S.hover = -1; S.hoverGlass = -1; S.hoverBottle = -1; S.peekHand = false;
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
  const TRAY_BOARD_TOP = 300;         // верхняя грань доски, на которой стоят бутылки
  const TRAY_SRC_BOARD_TOP = 176;     // где доска начинается на картинке (480×320)
  const TRAY_SRC_BOARD_BOTTOM = 276;  // где доска заканчивается на картинке
  const TRAY_CHAIN_SLICE = 96;        // верхние строки картинки — только цепи
  const TRAY_BOARD_BOTTOM = Math.round(TRAY_BOARD_TOP + (TRAY_SRC_BOARD_BOTTOM - TRAY_SRC_BOARD_TOP) * TRAY_SCALE);
  const TRAY_OFF = 460;               // на сколько пикселей поднос спрятан над экраном
  const BOTTLE_X = [488, 640, 792];
  const BOTTLE_IMG_H = 120;           // высота бутылок-картинок на доске

  // картинка бутылки (из игры) с тенью на доске
  function drawBottleSprite(kind, cx, baseY, glow, hovered) {
    const key = 'b_' + kind;
    const b = BOTTLES[kind];
    ctx.save();
    ctx.translate(cx, baseY + 2);
    ctx.scale(1, 0.26);
    const sh = ctx.createRadialGradient(0, 0, 2, 0, 0, 30);
    sh.addColorStop(0, 'rgba(0,0,0,0.6)');
    sh.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sh;
    ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    const grow = hovered ? 1.08 : 1;
    const dh = BOTTLE_IMG_H * grow;
    if (ready(key)) {
      const im = IMG[key];
      const dw = im.naturalWidth * (dh / im.naturalHeight);
      ctx.save();
      if (hovered || glow > 0.2) {
        ctx.shadowColor = (b && b.color) || '#ffffff';
        ctx.shadowBlur = hovered ? 26 : 18 * glow;
      }
      ctx.drawImage(im, cx - dw / 2, baseY - dh, dw, dh);
      ctx.restore();
    } else {
      const w = 28 * grow;
      fillRR(cx - w / 2, baseY - dh, w, dh, 9, (b && b.color) || '#ff8fc4', 'rgba(255,255,255,0.5)', 1.4);
    }
  }

  function drawBottleLabel(kind, cx, y) {
    const b = BOTTLES[kind];
    if (!b) return;
    const ns = b.name;
    const vs = '(' + (b.value * valMul()) + ')';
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
    for (let i = 0; i < 3; i += 1) {
      const kind = S.bottles[i];
      const b = kind ? BOTTLES[kind] : null;
      if (!b) { S.hits.bottles[i] = null; continue; }
      const bx = BOTTLE_X[i];
      const hovered = S.hoverBottle === i;
      S.hits.bottles[i] = { x: bx - 38, y: baseY - BOTTLE_IMG_H - 8, w: 76, h: BOTTLE_IMG_H + 18, idx: i };
      if (pulse > 0 || hovered) {
        const gl = ctx.createRadialGradient(bx, baseY - 48, 4, bx, baseY - 48, 72);
        gl.addColorStop(0, hovered ? 'rgba(255,220,240,0.4)' : 'rgba(255,255,255,' + (0.3 * pulse).toFixed(3) + ')');
        gl.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gl;
        ctx.fillRect(bx - 76, baseY - 130, 152, 142);
      }
      drawBottleSprite(kind, bx, baseY, pulse, hovered);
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
    const vals = S.bottles.map((k) => (BOTTLES[k] ? BOTTLES[k].value * valMul() : 0));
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
    const lift = g.taken && g.animWho === 'you' ? -40 * easeOut(anim) : 0;
    const alpha = g.taken ? 1 - easeIn(anim) : 1;
    const active = !g.taken && (S.phase === 'choose' || S.phase === 'aim') && !S.busy;
    const hovered = (active && S.hover === i) || (!g.taken && S.hoverGlass === i);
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

    // осколки от «Прорыва»
    if (g.taken && g.animWho === 'smash' && anim < 1) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - anim);
      for (let k = 0; k < 10; k += 1) {
        const a = (k / 10) * Math.PI * 2 + g.seed * 6;
        const rad = 12 + easeOut(anim) * (50 + (k % 3) * 12);
        const px = hx + Math.cos(a) * rad;
        const py = GLASS_BOTTOM - GLASS_H / 2 + Math.sin(a) * rad * 0.75 + anim * anim * 46;
        ctx.fillStyle = k % 2 ? 'rgba(255,200,230,0.9)' : 'rgba(255,255,255,0.8)';
        ctx.beginPath();
        ctx.moveTo(px - 5, py - 3); ctx.lineTo(px + 6, py + 1); ctx.lineTo(px - 2, py + 6);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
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

  // кнопка настроек в игре: тёмная рамка с тремя белыми полосками (картинка set-btn.png, 74×32 ×4)
  const GAME_SET_BTN = { x: 14, y: 12, w: 148, h: 64 };
  function drawGameSettingsBtn() {
    const r = GAME_SET_BTN;
    S.hits.settingsGame = { x: r.x - 4, y: r.y - 4, w: r.w + 8, h: r.h + 8 };
    const hov = S.hoverBtn === 'settingsGame';
    if (ready('setbtn')) {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
      ctx.drawImage(IMG.setbtn, r.x, r.y, r.w, r.h);
      ctx.restore();
      if (hov) {
        ctx.save();
        ctx.globalAlpha = 0.16;
        fillRR(r.x + 8, r.y + 8, r.w - 16, r.h - 16, 4, '#ff3c8c');
        ctx.restore();
      }
    } else {
      fillRR(r.x, r.y, r.w, r.h, 4, 'rgba(9,6,10,0.9)', hov ? 'rgba(255,120,180,0.8)' : 'rgba(120,110,120,0.7)', 2);
      ctx.save();
      ctx.fillStyle = '#ffffff';
      for (let k = 0; k < 3; k += 1) ctx.fillRect(r.x + 42, r.y + 15 + k * 12, 64, 5);
      ctx.restore();
    }
  }

  function drawTopHud() {
    // кнопка настроек (ESC) вверху слева
    drawGameSettingsBtn();
    // счёт валюты: тёмная полоса с рваными краями, белое число, монета — ниже кнопки настроек
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 98);
    ctx.lineTo(34, 94); ctx.lineTo(58, 97); ctx.lineTo(86, 93); ctx.lineTo(118, 96); ctx.lineTo(152, 92); ctx.lineTo(196, 95);
    ctx.lineTo(200, 118);
    ctx.lineTo(200, 146);
    ctx.lineTo(168, 149); ctx.lineTo(136, 146); ctx.lineTo(98, 150); ctx.lineTo(60, 147); ctx.lineTo(28, 150); ctx.lineTo(0, 146);
    ctx.closePath();
    ctx.fillStyle = 'rgba(9,7,11,0.78)';
    ctx.fill();
    ctx.restore();
    txt(String(S.coins), 112, 135, FS(40, 700), '#fffdf8', 'center', 'rgba(8,4,10,0.85)', 5);
    drawOrb(226, 121, 25);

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
  // правая рамка: при наведении на бутылку переворачивается и показывает её описание
  function drawScoreboard() {
    const f = clamp(S.flipT || 0, 0, 1);
    const fx = BRD.x + BRD.w / 2, fy = BRD.y + BRD.h / 2;
    const sc = Math.abs(Math.cos(f * Math.PI));
    const back = f >= 0.5;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.scale(Math.max(0.03, sc), 1);
    ctx.translate(-fx, -fy);
    if (back) drawBottleInfo(); else drawScoreboardFront();
    ctx.restore();
  }

  // обратная сторона рамки: описание бутылки, на которую наведён курсор
  function drawBottleInfo() {
    const bx = BRD.x, by = BRD.y, bw = BRD.w, bh = BRD.h;
    const id = (S.phase === 'tray' || S.scene !== 'play') && S.bottles && S.hoverBottle >= 0 ? S.bottles[S.hoverBottle]
      : (S.hoverGlass >= 0 && S.glasses && S.glasses[S.hoverGlass] ? S.glasses[S.hoverGlass].kind : null);
    const b = id ? BOTTLES[id] : null;
    ctx.save();
    const frame = ctx.createLinearGradient(0, by - 12, 0, by + bh + 12);
    frame.addColorStop(0, '#4a3438');
    frame.addColorStop(0.5, '#2a1c20');
    frame.addColorStop(1, '#170e11');
    fillRR(bx - 12, by - 12, bw + 24, bh + 24, 12, frame, 'rgba(255,190,130,0.35)', 2);
    fillRR(bx - 6, by - 6, bw + 12, bh + 12, 8, null, 'rgba(255,220,190,0.16)', 1.2);
    const panel = ctx.createLinearGradient(0, by, 0, by + bh);
    panel.addColorStop(0, '#170c12');
    panel.addColorStop(1, '#070406');
    fillRR(bx + 6, by + 6, bw - 12, bh - 12, 6, panel, 'rgba(255,220,200,0.16)', 1.2);
    if (!b) { ctx.restore(); return; }
    txt(b.name, bx + bw / 2, by + 40, F(22, 800), '#ffe6c9', 'center');
    const valStr = b.value >= 0 ? 'Крепость: +' + b.value : 'Крепость: ' + signed(b.value);
    txt(valStr, bx + bw / 2, by + 64, F(14, 700), b.color, 'center');
    ctx.strokeStyle = 'rgba(240,230,220,0.32)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(bx + 24, by + 76); ctx.lineTo(bx + bw - 24, by + 76); ctx.stroke();
    const dfont = F(13.5, 600);
    const lines = wrapLines(b.desc, bw - 44, dfont).slice(0, 11);
    lines.forEach((ln, k) => {
      txt(ln, bx + 24, by + 100 + k * 18, dfont, '#f0dbe8', 'left');
    });
    ctx.restore();
  }

  // геометрия новой доски (картинка scoreboard.png 242×238, увеличена в 1.2 раза)
  const BRD = { x: 978, y: 82, w: 290, h: 286 };
  const CHECK_BTN = { x: BRD.x, y: BRD.y + BRD.h + 10, w: BRD.w, h: 62 };

  // вертикальные шкалы опьянения по краям доски: розовая — mitols, зелёная — ты.
  // Заполняются снизу вверх: 0 — пусто, предел (42 / 16) — полная до верха.
  function drawDrunkMeters() {
    const { x: bx, y: by, w: bw } = BRD;
    const top = by + 8, hgt = 196, wid = 9;
    const bar = (x, frac, c1, c2, glow, track, edge) => {
      const f = clamp(frac || 0, 0, 1);
      fillRR(x, top, wid, hgt, 4, track, edge, 1);
      // деления: риски через каждые 10% шкалы
      for (let k = 1; k < 10; k += 1) {
        const ty = top + hgt * k / 10;
        ctx.fillStyle = 'rgba(8,4,10,0.35)';
        ctx.fillRect(x + 2, Math.round(ty), wid - 4, 1);
      }
      const fh = Math.round(hgt * f);
      if (fh <= 0) return;
      ctx.save();
      ctx.shadowColor = glow; ctx.shadowBlur = 12;
      const g = ctx.createLinearGradient(0, top + hgt - fh, 0, top + hgt);
      g.addColorStop(0, c1);
      g.addColorStop(1, c2);
      fillRR(x, top + hgt - fh, wid, fh, Math.min(4, fh / 2), g, 'rgba(255,255,255,0.6)', 1);
      ctx.restore();
      // яркая отметка уровня
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.fillRect(x + 2, top + hgt - fh, wid - 4, 2);
    };
    const fm = S.mitols.limit ? S.mitols.drunk / S.mitols.limit : 0;
    const fy = S.you.limit ? S.you.drunk / S.you.limit : 0;
    bar(bx + 21, fm, '#ff9ad6', '#ff3f9c', 'rgba(224,80,165,0.95)', 'rgba(74,20,48,0.9)', 'rgba(255,150,205,0.35)');
    bar(bx + bw - 42, fy, '#b6ffa6', '#3fd23a', 'rgba(87,194,74,0.95)', 'rgba(20,56,24,0.9)', 'rgba(160,255,150,0.35)');
  }

  function drawScoreboardFront() {
    const { x: bx, y: by, w: bw, h: bh } = BRD;
    ctx.save();
    if (ready('board')) {
      ctx.drawImage(IMG.board, bx, by, bw, bh);
    } else {
      fillRR(bx, by, bw, bh, 10, '#1a1114', 'rgba(255,190,130,0.35)', 2);
    }
    // шкалы опьянения по краям: розовая со стороны mitols, зелёная со стороны игрока
    drawDrunkMeters();

    // центральный разделитель — ровно посередине между колонками (как в исходной доске)
    const midX = bx + 127;
    const midY = by + 34, midH = bh * (156 / 238);
    const dg = ctx.createLinearGradient(0, midY, 0, midY + midH);
    dg.addColorStop(0, 'rgba(255,220,235,0.04)');
    dg.addColorStop(0.5, 'rgba(255,220,235,0.55)');
    dg.addColorStop(1, 'rgba(255,220,235,0.04)');
    ctx.fillStyle = dg;
    ctx.fillRect(midX - 1, midY, 2, midH);

    const col = (cx, name, obj, color) => {
      txt(name, cx, by + 56, FS(19, 700), color, 'center', 'rgba(8,3,10,0.85)', 3);
      txt(String(obj.drunk), cx, by + 122, FS(52, 700), '#fffdf8', 'center', 'rgba(8,3,10,0.9)', 4);
      // разделитель с ромбиком
      ctx.strokeStyle = 'rgba(240,225,230,0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx - 46, by + 142); ctx.lineTo(cx + 46, by + 142); ctx.stroke();
      ctx.fillStyle = 'rgba(255,235,240,0.8)';
      ctx.beginPath();
      ctx.moveTo(cx, by + 135); ctx.lineTo(cx + 7, by + 142); ctx.lineTo(cx, by + 149); ctx.lineTo(cx - 7, by + 142);
      ctx.closePath(); ctx.fill();
      txt(String(obj.limit), cx, by + 184, FS(28, 700), '#f6efe4', 'center', 'rgba(8,3,10,0.85)', 3);
    };
    col(bx + 77, 'mitols', S.mitols, '#ff9ecf');
    col(bx + 177, 'Ты', S.you, '#9fe8a0');

    // прогресс трюка mitols и активный трюк этого хода
    txt('трюк mitols ' + Math.min(S.drinkCount, S.trickAt) + '/' + S.trickAt + (S.tricks.length ? ' · ' + S.tricks.map((k) => TRICKS[k].name).join(', ') : ''), bx + bw - 14, by + bh - 12, F(11.5, 700), S.tricks.length ? '#ffd166' : 'rgba(255,225,235,0.6)', 'right');
    ctx.restore();
  }

  // окно «Трюк mitols» — компактная панель внизу по центру (как в оригинале), сцена остаётся видна
  const TRICK_PANEL = { x: 322, y: 532, w: 636, h: 150 };
  const TRICK_YES = { x: 1000, y: 640, w: 236, h: 62 };   // Accept — справа внизу
  const TRICK_NO = { x: 44, y: 640, w: 236, h: 62 };      // Refuse — слева внизу

  function wrapTextLines(text, maxW, font, maxLines) {
    if (typeof wrapLines === 'function') return wrapLines(text, maxW, font).slice(0, maxLines || 4);
    return [String(text)];
  }

  // панель с названием и описанием трюка (внизу по центру, плита trick.png)
  function drawTrickPanel() {
    const T = S.offered ? TRICKS[S.offered] : null;
    if (!T) return;
    const { x: px, y: py, w: pw, h: ph } = TRICK_PANEL;
    const shade = ctx.createLinearGradient(0, 0, 0, H);
    shade.addColorStop(0, 'rgba(6,3,8,0.32)');
    shade.addColorStop(0.55, 'rgba(6,3,8,0.12)');
    shade.addColorStop(1, 'rgba(6,3,8,0.55)');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, W, H);
    // плита с рваными краями — картинка пользователя (public/media/bukhich/trick.png)
    if (ready('trick')) ctx.drawImage(IMG.trick, px, py, pw, ph);
    else fillRR(px, py, pw, ph, 8, 'rgba(30,30,33,0.95)', 'rgba(255,190,220,0.3)', 2);
    // шапка «Трюк mitols»
    txt('Трюк mitols', 640, py + 36, F(14, 700), '#f2e9ee', 'center', 'rgba(8,5,10,0.6)', 2);
    // лента с названием
    const rw = 300, rh = 36, rx = 640 - rw / 2, ry = py + 44;
    const rg = ctx.createLinearGradient(0, ry, 0, ry + rh);
    rg.addColorStop(0, '#ff5ea8');
    rg.addColorStop(1, '#d92e79');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(rx - 12, ry + 6); ctx.lineTo(rx + 6, ry + 1); ctx.lineTo(rx + 2, ry + rh - 2); ctx.lineTo(rx - 10, ry + rh - 8); ctx.lineTo(rx - 4, ry + rh / 2); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(rx + rw + 12, ry + 6); ctx.lineTo(rx + rw - 6, ry + 1); ctx.lineTo(rx + rw - 2, ry + rh - 2); ctx.lineTo(rx + rw + 10, ry + rh - 8); ctx.lineTo(rx + rw + 4, ry + rh / 2); ctx.closePath(); ctx.fill();
    ctx.fillRect(rx, ry, rw, rh);
    txt(T.name, 640, ry + 25, '900 21px Georgia, "Times New Roman", serif', '#22090f', 'center', 'rgba(255,200,225,0.45)', 2);
    // описание под лентой — с зазором
    const dfont = F(15.5, 600);
    const lines = wrapTextLines(T.desc, pw - 70, dfont, 3);
    lines.forEach((ln, k) => txt(ln, 640, ry + 58 + k * 21, dfont, '#f0e8ec', 'center', 'rgba(8,5,10,0.7)', 2));
  }

  // кнопки Accept / Refuse (без «?» и без подсказок)
  function drawTrickButtons() {
    const T = S.offered ? TRICKS[S.offered] : null;
    if (!T) return;
    const cost = S.trickCost * coinMul();
    const canPay = S.coins >= cost;
    S.hits.trickYes = { ...TRICK_YES, active: true };
    S.hits.trickNo = { ...TRICK_NO, active: canPay };
    S.hits.trickInfo = null;
    const btn = (r, label, sub, primary, hovName, disabled) => {
      const hov = S.hoverBtn === hovName && !disabled;
      const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
      if (primary) { g.addColorStop(0, hov ? '#ff77ae' : '#ee4a8d'); g.addColorStop(1, hov ? '#c92a68' : '#96184c'); }
      else { g.addColorStop(0, hov ? '#3a2a3e' : '#221a26'); g.addColorStop(1, hov ? '#2a1e2e' : '#150f18'); }
      fillRR(r.x, r.y, r.w, r.h, 16, g, primary ? '#ffd166' : 'rgba(255,190,220,0.45)', 2.2);
      txt(label, r.x + r.w / 2, r.y + (sub ? 26 : 34), F(20, 900), disabled ? 'rgba(255,230,240,0.45)' : (primary ? '#fff' : '#ffe6f0'), 'center', primary && !disabled ? 'rgba(60,8,30,0.55)' : null, 3);
      if (sub) txt(sub, r.x + r.w / 2, r.y + 46, F(12.5, 700), disabled ? 'rgba(255,200,210,0.55)' : (primary ? 'rgba(255,255,255,0.9)' : 'rgba(255,225,240,0.75)'), 'center');
    };
    btn(TRICK_YES, 'Принять', '', true, 'trickYes', false);
    btn(TRICK_NO, 'Заменить', canPay ? (cost + ' монет') : ('нужно ' + cost + ', не хватает'), false, 'trickNo', !canPay);
  }

  // окно трюка (без кнопок) — вызывается из render при phase==='trick'
  function drawTrickScreen() {
    drawTrickPanel();
  }

  // кнопка «Проверить руку» под доской: есть только на экране подноса (пока показывают бутылки)
  function drawCheckHandBtn() {
    const trayOnly = S.scene === 'play' && S.phase === 'tray';
    if (!trayOnly) { S.hits.checkHand = null; return; }
    const r = CHECK_BTN;
    const can = !S.busy;
    S.hits.checkHand = { ...r, active: can };
    const hov = S.hoverBtn === 'checkHand' && can;
    const on = S.peekHand;
    fillRR(r.x, r.y, r.w, r.h, 10, on ? '#2f6a3a' : (hov ? 'rgba(64,40,52,0.96)' : 'rgba(34,22,28,0.94)'), on ? '#9fe8a0' : (hov ? 'rgba(255,190,130,0.7)' : 'rgba(255,190,130,0.35)'), 1.6);
    // маленькая иконка карты
    ctx.save();
    ctx.translate(r.x + 26, r.y + r.h / 2);
    ctx.rotate(-0.12);
    fillRR(-9, -12, 18, 24, 3, '#efe4cc', '#2c211d', 1.2);
    fillRR(-5, -8, 10, 16, 1.5, null, 'rgba(90,60,50,0.45)', 1);
    ctx.restore();
    txt(on ? 'Скрыть карты' : 'Проверить руку', r.x + r.w / 2 - 4, r.y + 26, F(16.5, 800), on ? '#eaffea' : '#ffe6c9', 'center');
    txt(S.hand.length + '/' + HAND_LIMIT, r.x + r.w - 14, r.y + 26, F(13, 800), on ? '#c8f7c8' : 'rgba(255,225,240,0.7)', 'right');
  }

  // карты руки поверх экрана подноса (подглядывание), клики отключены
  function drawPeekHand() {
    if (!(S.phase === 'tray' && S.peekHand)) return;
    const n = S.hand.length;
    const px = 440, py = 392, pw = 400, ph = 190;
    fillRR(px, py, pw, ph, 14, 'rgba(16,7,18,0.94)', 'rgba(255,170,220,0.5)', 1.6);
    fillRR(px + 5, py + 5, pw - 10, ph - 10, 10, null, 'rgba(255,170,220,0.14)', 1);
    txt('Твоя рука', px + 18, py + 27, F(16, 800), '#ffe6c9', 'left', 'rgba(10,3,12,0.7)', 3);
    txt('опьянение ' + S.you.drunk + '/' + S.you.limit, px + pw - 18, py + 27, F(12.5, 700), '#c9a2d9', 'right');
    if (!n) {
      txt('Карт пока нет — выпей рюмку.', px + pw / 2, py + 112, F(14, 600), 'rgba(255,225,240,0.65)', 'center');
      return;
    }
    const step = n <= 3 ? 118 : Math.min(118, (pw - 40 - 100) / (n - 1));
    const start = px + pw / 2 - (n - 1) * step / 2;
    for (let i = 0; i < n; i += 1) {
      drawCardFace(S.hand[i], start + i * step, py + ph / 2 + 16, -1, false, false, true);
    }
  }

  function drawDialog() {
    // реплики сверху над персонажем отключены по просьбе; вернуть — убрать этот return
    return;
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

  function drawCardFace(id, cx, cy, idx, hovered, active, compact) {
    const def = CARDS[id];
    const w = 110, h = 138;
    const restricted = cardRestricted(id);
    const reqV = cardReq(def);
    const playable = !restricted && S.you.drunk >= reqV;
    const x = cx - w / 2;
    const y = cy - h / 2 - (hovered ? 14 : 0);
    if (idx >= 0) S.hits.cards[idx] = active ? { x, y, w, h, idx } : { x, y, w, h, idx, off: true };
    ctx.save();
    if (!active) ctx.globalAlpha = 0.55;
    if (hovered) { ctx.shadowColor = 'rgba(255,160,235,0.8)'; ctx.shadowBlur = 22; }
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#41162a');
    g.addColorStop(0.55, '#2a0d1c');
    g.addColorStop(1, '#180710');
    fillRR(x, y, w, h, 12, g, hovered ? '#ffd166' : restricted ? '#ff6f7f' : playable ? '#e8b46a' : '#7c5a4a', hovered ? 2.4 : 1.8);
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
    const dfont = F(10, 600);
    const dls = wrapLines(def.text, w - 22, dfont).slice(0, 5);
    dls.forEach((ln, k) => {
      txt(ln, x + 11, dy + 14 + k * 11.5, dfont, playable ? '#d9b3c2' : '#8d727c', 'left');
    });
    txt(restricted ? 'Запрещено трюком' : (compact ? ('Нужно: ' + reqV) : ('Нужно опьянение: ' + reqV)), cx, y + h - 12, F(compact ? 10.5 : 11, 800), restricted ? '#ff8a9a' : (playable ? '#9fe8a0' : '#ff8a9a'), 'center', restricted ? null : null);
    ctx.restore();
  }

  function drawHand() {
    S.hits.cards = [];
    const n = S.hand.length;
    if (!n) return;
    const step = n <= 3 ? 124 : Math.min(124, (620 - 110) / (n - 1));
    const start = 640 - (n - 1) * step / 2;
    const active = (S.phase === 'cards' || S.phase === 'discard') && !S.busy;
    for (let i = 0; i < n; i += 1) {
      drawCardFace(S.hand[i], start + i * step, 634, i, active && S.hoverCard === i, active, n >= 6);
    }
  }

  function drawCardDetail() {
    if ((S.phase !== 'cards' && S.phase !== 'discard') || S.hoverCard < 0 || S.hoverCard >= S.hand.length) return;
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
    const restricted = cardRestricted(S.hand[S.hoverCard]);
    const reqV = cardReq(def);
    const ok = S.you.drunk >= reqV;
    txt(restricted ? 'Запрещено трюком «Ограничение»' : ('Нужно опьянение: ' + reqV + ' (не тратится)'), px + 16, py + ph - 16, F(13, 700), (!restricted && ok) ? '#9fe8a0' : '#ff8a9a', 'left');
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
  // экран меню: картинка меню и две кнопки — «Начать игру» и «Настройки»
  function drawTitle() {
    if (ready('menu')) {
      ctx.drawImage(IMG.menu, 0, 0, W, H);
    } else {
      ctx.fillStyle = '#1a0f14';
      ctx.fillRect(0, 0, W, H);
    }
    // лёгкое затемнение под кнопками
    const g = ctx.createLinearGradient(0, 300, 0, H);
    g.addColorStop(0, 'rgba(6,3,8,0)');
    g.addColorStop(0.55, 'rgba(6,3,8,0.5)');
    g.addColorStop(1, 'rgba(6,3,8,0.8)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 300, W, H - 300);

    const btn = (r, name, label, primary) => {
      S.hits[name] = r;
      const hov = S.hoverBtn === name;
      const bg = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
      if (primary) {
        bg.addColorStop(0, hov ? '#ff77ae' : '#ee4a8d');
        bg.addColorStop(1, hov ? '#d62d70' : '#a81c58');
      } else {
        bg.addColorStop(0, hov ? '#3a2a3e' : 'rgba(22,14,22,0.94)');
        bg.addColorStop(1, hov ? '#2a1e2e' : 'rgba(10,7,12,0.94)');
      }
      ctx.save();
      if (hov || primary) { ctx.shadowColor = primary ? 'rgba(255,110,170,0.55)' : 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18; }
      fillRR(r.x, r.y, r.w, r.h, primary ? 16 : 14, bg, primary ? '#ffd166' : 'rgba(255,190,220,0.45)', primary ? 2.4 : 2);
      ctx.restore();
      txt(label, r.x + r.w / 2, r.y + r.h / 2 + (primary ? 9 : 8), primary ? '900 26px "Segoe UI", Arial, sans-serif' : F(22, 800), primary ? '#fff' : '#ffe6f0', 'center', primary ? 'rgba(90,10,40,0.65)' : 'rgba(10,4,12,0.7)', primary ? 4 : 3);
    };
    const bw = 320, bh = 66;
    btn({ x: 640 - bw / 2, y: 366, w: bw, h: bh }, 'startBtn', 'Начать игру', true);
    btn({ x: 640 - bw / 2, y: 446, w: bw, h: 56 }, 'settingsBtn', 'Настройки', false);
  }

  // ------------------------------------------------------------ экран настроек (из меню или из игры)
  const SND_FONT = '"Segoe UI", "Arial Narrow", Arial, sans-serif';
  // сжатый по горизонтали жирный текст — шрифт как на макетах настроек
  function ctxt(text, x, y, size, color, align, weight, sq) {
    ctx.save();
    ctx.font = (weight || 800) + ' ' + size + 'px ' + SND_FONT;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.translate(x, y);
    ctx.scale(sq || 0.7, 1);
    ctx.fillStyle = color;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }
  // плита-фон настроек: settings-bg.png (1226×149) растягивается по 9 частям — рваные края сохраняются
  function drawPlate(x, y, w, h) {
    if (!ready('setbg')) {
      fillRR(x, y, w, h, 10, '#1f1b1f', '#3a343a', 2);
      return;
    }
    const im = IMG.setbg, sw = im.naturalWidth, sh = im.naturalHeight;
    const mL = 34, mR = 34, mT = 24, mB = 24;
    const dx3 = x + w - mR, dy3 = y + h - mB;
    const sxs = [0, mL, sw - mR], sws = [mL, sw - mL - mR, mR];
    const dys = [y, y + mT, dy3], shs = [mT, h - mT - mB, mB];
    const sys = [0, mT, sh - mB], sh2 = [mT, sh - mT - mB, mB];
    const dxs = [x, x + mL, dx3], dws = [mL, w - mL - mR, mR];
    for (let r = 0; r < 3; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        ctx.drawImage(im, sxs[c], sys[r], sws[c], sh2[r], dxs[c], dys[r], dws[c], shs[r]);
      }
    }
  }
  // строка-плашка: чёрная внутри, серая рамка; при наведении/перетаскивании рамка розовая
  function slotBase(r, focus) {
    fillRR(r.x, r.y, r.w, r.h, 12, '#050406', focus ? '#dd004d' : '#343841', focus ? 3 : 2.6);
  }
  function tri(cx, cy, dir, bw, bh, color) {
    ctx.beginPath();
    if (dir < 0) { ctx.moveTo(cx - bw / 2, cy); ctx.lineTo(cx + bw / 2, cy - bh / 2); ctx.lineTo(cx + bw / 2, cy + bh / 2); }
    else { ctx.moveTo(cx + bw / 2, cy); ctx.lineTo(cx - bw / 2, cy - bh / 2); ctx.lineTo(cx - bw / 2, cy + bh / 2); }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  // громкость: название, число, ◀ ▶, светлая полоса и бирюзовый бегунок
  function drawVolSlot(r, key, label, name) {
    const hovL = S.hoverBtn === name + 'L';
    const hovR = S.hoverBtn === name + 'R';
    const focus = S.hoverBtn === name || hovL || hovR || dragVol === key;
    slotBase(r, focus);
    const cy = r.y + r.h / 2;
    const v = clamp(S[key], 0, 1);
    ctxt(label, r.x + 24, cy + 9, 26, '#ffffff', 'left', 800, 0.66);
    ctxt(String(Math.round(v * 100)), r.x + 214, cy + 10, 31, '#ffffff', 'center', 800, 0.78);
    const cxL = r.x + 262, cxR = r.x + 528;
    S.hits[name + 'L'] = { x: cxL - 18, y: r.y, w: 36, h: r.h };
    S.hits[name + 'R'] = { x: cxR - 18, y: r.y, w: 36, h: r.h };
    tri(cxL, cy, -1, 14, 22, hovL ? '#ff5c93' : '#f4f2f4');
    tri(cxR, cy, 1, 14, 22, hovR ? '#ff5c93' : '#f4f2f4');
    const x0 = r.x + 292, x1 = r.x + 510;
    S.hits[name] = { x: x0, y: r.y, w: x1 - x0, h: r.h };
    ctx.fillStyle = focus ? '#ededed' : '#dedede';
    ctx.fillRect(x0, cy - 3.5, x1 - x0, 7);
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(x0, cy + 2.5, x1 - x0, 1.5);
    const kx = x0 + v * (x1 - x0);
    const kg = ctx.createLinearGradient(0, cy - 12, 0, cy + 12);
    if (focus) { kg.addColorStop(0, '#7be0c1'); kg.addColorStop(0.45, '#2ec49c'); kg.addColorStop(1, '#0aa676'); }
    else { kg.addColorStop(0, '#3fcfa8'); kg.addColorStop(0.45, '#0fbf90'); kg.addColorStop(1, '#008a61'); }
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
    fillRR(kx - 8, cy - 12, 16, 24, 4, kg, '#04382a', 1.6);
    ctx.restore();
  }
  // звук: переключатель «включён / выключен»
  function drawSoundSlot(r) {
    const hov = S.hoverBtn === 'soundBtn';
    slotBase(r, hov);
    const cy = r.y + r.h / 2;
    S.hits.soundBtn = { x: r.x, y: r.y, w: r.w, h: r.h };
    ctxt('Звук', r.x + 24, cy + 9, 26, '#ffffff', 'left', 800, 0.66);
    const on = !!S.musicOn;
    const sx = r.x + 292, sw = 78, sh = 34;
    fillRR(sx, cy - sh / 2, sw, sh, sh / 2, on ? '#0a8f68' : '#3c3c46', on ? '#1fd3a4' : '#6a6a76', 2);
    const kx = on ? sx + sw - sh / 2 : sx + sh / 2;
    ctx.beginPath(); ctx.arc(kx, cy + 1, sh / 2 - 5, 0, Math.PI * 2);
    ctx.fillStyle = '#f6f6f6'; ctx.fill();
    ctxt(on ? 'Включён' : 'Выключен', r.x + 388, cy + 9, 26, on ? '#9df0d6' : '#c7c3c9', 'left', 800, 0.72);
  }
  // маленькие кнопки в стиле макета: розовая активная, серая обычная
  function drawMiniBtn(r, label, active, hov, name) {
    S.hits[name] = r;
    const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    if (active) {
      g.addColorStop(0, hov ? '#f02a6e' : '#e30050');
      g.addColorStop(1, hov ? '#c60e4c' : '#bd0041');
      fillRR(r.x, r.y, r.w, r.h, 10, g, 'rgba(0,0,0,0.45)', 1.6);
      ctxt(label, r.x + r.w / 2, r.y + r.h / 2 + 8, 24, '#ffffff', 'center', 900, 0.74);
    } else {
      g.addColorStop(0, hov ? '#c2bec2' : '#aaa6aa');
      g.addColorStop(1, hov ? '#a19da1' : '#8e8a8e');
      fillRR(r.x, r.y, r.w, r.h, 10, g, 'rgba(0,0,0,0.45)', 1.6);
      ctxt(label, r.x + r.w / 2, r.y + r.h / 2 + 8, 24, '#3f3b3f', 'center', 900, 0.74);
    }
  }
  // большие кнопки «Подтвердить» / «Назад» — картинки из макета (btn-ok.png, btn-back.png)
  function drawBigBtn(r, label, primary, hov, name) {
    S.hits[name] = r;
    const k = primary ? 'btnok' : 'btnback';
    if (ready(k)) {
      ctx.save();
      if (hov) { ctx.shadowColor = primary ? 'rgba(255,70,140,0.65)' : 'rgba(255,255,255,0.35)'; ctx.shadowBlur = 18; }
      ctx.drawImage(IMG[k], r.x, r.y, r.w, r.h);
      ctx.restore();
      if (hov) {
        ctx.save();
        rr(r.x + 10, r.y + 8, r.w - 20, r.h - 22, 8);
        ctx.fillStyle = primary ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.2)';
        ctx.fill();
        ctx.restore();
      }
      return;
    }
    const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    if (primary) {
      g.addColorStop(0, '#e30050'); g.addColorStop(1, '#bd0041');
      fillRR(r.x, r.y, r.w, r.h, 12, g, 'rgba(0,0,0,0.45)', 1.6);
      ctxt(label, r.x + r.w / 2, r.y + r.h / 2 + 11, 33, '#ffffff', 'center', 900, 0.78);
    } else {
      g.addColorStop(0, '#aaa6aa'); g.addColorStop(1, '#8e8a8e');
      fillRR(r.x, r.y, r.w, r.h, 12, g, 'rgba(0,0,0,0.45)', 1.6);
      ctxt(label, r.x + r.w / 2, r.y + r.h / 2 + 11, 33, '#3f3b3f', 'center', 900, 0.78);
    }
  }
  function settingsBack() {
    S.scene = (S.setFrom === 'play' || S.setFrom === 'over') ? S.setFrom : 'title';
    S.setFrom = '';
    S.hoverBtn = '';
    dragVol = '';
  }
  function settingsConfirm() {
    saveVolumes();
    if (S.musicOn) sfx.click();
    settingsBack();
  }

  function drawSettings() {
    // затемнение фона игры и плита-фон как на макете
    ctx.fillStyle = 'rgba(6,3,8,0.86)';
    ctx.fillRect(0, 0, W, H);
    drawPlate(28, 84, 1224, 552);

    for (const nm of ['volMaster', 'volSfx', 'volMusic']) {
      S.hits[nm] = null; S.hits[nm + 'L'] = null; S.hits[nm + 'R'] = null;
    }
    S.hits.soundBtn = null; S.hits.fsBtn = null; S.hits.winBtn = null; S.hits.confirmBtn = null; S.hits.backBtn = null;

    ctxt('Настройки', 640, 138, 40, '#f4f2f4', 'center', 900, 0.8);

    const RH = 64, RW = 560, LX = 60, RX = 660, Y1 = 158, Y2 = 234, Y3 = 310;
    drawVolSlot({ x: LX, y: Y1, w: RW, h: RH }, 'masterVol', 'Общая громкость', 'volMaster');
    drawVolSlot({ x: RX, y: Y1, w: RW, h: RH }, 'sfxVol', 'Звуковые эффекты', 'volSfx');
    drawVolSlot({ x: LX, y: Y2, w: RW, h: RH }, 'musicVol', 'Музыка', 'volMusic');
    drawSoundSlot({ x: RX, y: Y2, w: RW, h: RH });

    // режим экрана: розовая активная, серая неактивная
    const sr = { x: LX, y: Y3, w: 1160, h: RH };
    slotBase(sr, false);
    const scy = sr.y + sr.h / 2;
    ctxt('Режим экрана', sr.x + 24, scy + 9, 26, '#ffffff', 'left', 800, 0.66);
    const full = !!document.fullscreenElement;
    drawMiniBtn({ x: sr.x + 700, y: sr.y + 11, w: 270, h: 42 }, 'Во весь экран', full, S.hoverBtn === 'fsBtn', 'fsBtn');
    drawMiniBtn({ x: sr.x + 982, y: sr.y + 11, w: 160, h: 42 }, 'В окне', !full, S.hoverBtn === 'winBtn', 'winBtn');

    // Подтвердить / Назад
    drawBigBtn({ x: 310, y: 540, w: 400, h: 62 }, 'Подтвердить', true, S.hoverBtn === 'confirmBtn', 'confirmBtn');
    drawBigBtn({ x: 730, y: 546, w: 260, h: 50 }, 'Назад', false, S.hoverBtn === 'backBtn', 'backBtn');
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
    if (S.scene === 'video') { drawVideoFrame(); return; }
    ctx.save();
    if (S.shake > 0) {
      const k = S.shake * 8;
      ctx.translate(Math.round((Math.random() - 0.5) * k), Math.round((Math.random() - 0.5) * k * 0.6));
    }
    if (ready('bg')) ctx.drawImage(IMG.bg, 0, 0, W, H);
    else { ctx.fillStyle = '#150818'; ctx.fillRect(0, 0, W, H); }

    if (S.scene === 'title' || S.scene === 'settings') {
      S.hits.glasses = [null, null, null];
      S.hits.bottles = [null, null, null];
      S.hits.cards = [];
      S.hits.reroll = null; S.hits.play = null; S.hits.again = null;
      S.hits.start = null; S.hits.trickYes = null; S.hits.trickNo = null; S.hits.trickInfo = null;
      if (S.scene === 'title') {
        S.hits.fsBtn = null; S.hits.winBtn = null; S.hits.backBtn = null; S.hits.confirmBtn = null; S.hits.soundBtn = null;
        S.hits.volMaster = null; S.hits.volMusic = null; S.hits.volSfx = null;
        S.hits.settingsGame = null;
        drawTitle();
      } else {
        S.hits.startBtn = null; S.hits.settingsBtn = null; S.hits.settingsGame = null;
        drawSettings();
      }
      ctx.restore();
      return;
    }

    drawChar();
    redrawBgRegion(0, COUNTER_Y, W, H - COUNTER_Y);
    const trayOnly = S.scene === 'play' && S.phase === 'tray';
    const trickOn = S.scene === 'play' && S.phase === 'trick';
    if (!trayOnly && !trickOn) drawTray();

    if (S.scene === 'play') {
      if (trickOn) {
        S.hits.glasses = [null, null, null];
        S.hits.bottles = [null, null, null];
      } else if (trayOnly) {
        // экран подноса: только бутылки, рюмок ещё нет
        S.hits.glasses = [null, null, null];
        drawBottleTray();
      } else {
        S.hits.bottles = [null, null, null];
        for (let i = 0; i < 3; i += 1) drawGlass(i);
        drawLabels();
      }
    } else {
      S.hits.glasses = [null, null, null];
      S.hits.bottles = [null, null, null];
    }

    if (S.flash > 0) {
      ctx.fillStyle = 'rgba(255,110,190,' + (S.flash * 0.5).toFixed(3) + ')';
      ctx.fillRect(0, 0, W, H);
    }
    if (trickOn) {
      S.hits.cards = [];
      S.hits.reroll = null; S.hits.play = null; S.hits.checkHand = null;
      drawTrickScreen();
      S.hits.trickYes = null; S.hits.trickNo = null; S.hits.trickInfo = null;
      ctx.restore();
      // кнопки окна — поверх (не трясутся вместе со сценой при shake)
      ctx.save();
      drawTrickButtons();
      drawGameSettingsBtn();
      ctx.restore();
    } else {
      drawFloats();
      drawTopHud();
      drawScoreboard();
      drawCheckHandBtn();
      drawDialog();
      S.hits.trickYes = null; S.hits.trickNo = null; S.hits.trickInfo = null;
      if (S.scene === 'play') {
        drawReroll();
        drawPlayBtn();
        if (trayOnly) {
          S.hits.cards = [];
          drawBonusPanel();
          drawPeekHand();
        } else {
          drawCardDetail();
          drawHand();
        }
      } else {
        S.hits.cards = [];
        S.hits.reroll = null; S.hits.play = null;
        S.hits.checkHand = null;
      }
      ctx.restore();
    }
    if (S.scene === 'over') drawOver();
  }

  // ------------------------------------------------------------ фоновая музыка (трек в бою)
  const MUSIC_KEY = 'kulebaka_bukhich_music';
  const bgm = new Audio('media/bukhich/bukhich-music.mp3?v=1');
  bgm.loop = true;
  bgm.preload = 'auto';
  bgm.volume = S.masterVol * S.musicVol;

  function musicStart() {
    if (!S.musicOn) return;
    applyMusicGain();
    try {
      const p = bgm.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) { /* ignore */ }
  }
  function musicStop() {
    try { bgm.pause(); } catch (e) { /* ignore */ }
  }
  function musicKick() {
    if (S.visible && S.musicOn && S.scene !== 'video' && bgm.paused) musicStart();
  }
  function toggleMusic() {
    S.musicOn = !S.musicOn;
    try { localStorage.setItem(MUSIC_KEY, S.musicOn ? '1' : '0'); } catch (e) { /* ignore */ }
    applyMusicGain();
    if (vidCur) { try { vidCur.el.muted = !S.musicOn; vidCur.el.volume = clamp(S.musicOn ? S.masterVol : 0, 0, 1); } catch (e) { /* ignore */ } }
    if (S.musicOn) { if (S.visible && S.scene !== 'video') musicStart(); sfx.click(); } else musicStop();
  }

  // ------------------------------------------------------------ видео (интро, вступление, финалы)
  // Кнопка «Пропустить» вшита в кадр видео; ниже — её область в координатах холста 1280×720
  const VIDEOS = {
    intro: { src: 'media/bukhich/intro.mp4?v=1', skip: { x: 1078, y: 618, w: 172, h: 58 } },
    prologue: { src: 'media/bukhich/prologue.mp4?v=1', skip: { x: 1090, y: 620, w: 156, h: 54 } },
    win: { src: 'media/bukhich/win.mp4?v=1', skip: { x: 1006, y: 558, w: 150, h: 54 } },
    lose: { src: 'media/bukhich/lose.mp4?v=2', skip: { x: 1018, y: 605, w: 184, h: 60 } },
  };
  const vids = {};
  let vidCur = null; // { key, after, el }

  function getVid(key) {
    if (vids[key]) return vids[key];
    const v = document.createElement('video');
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.preload = 'auto';
    v.src = VIDEOS[key].src;
    v.addEventListener('ended', () => { if (vidCur && vidCur.el === v) endVideo(); });
    v.addEventListener('error', () => { if (vidCur && vidCur.el === v) endVideo(); });
    vids[key] = v;
    return v;
  }
  function vidApplyVol(v) {
    try { v.volume = clamp(S.musicOn ? S.masterVol : 0, 0, 1); v.muted = !S.musicOn; } catch (e) { /* ignore */ }
  }
  function resumeVideo() {
    if (!vidCur) return;
    vidApplyVol(vidCur.el);
    const p = vidCur.el.play();
    if (p && p.catch) p.catch(() => {});
  }
  // playVideo: интро/вступление/финал; after — что делать после: 'title' | 'start' | 'over'
  function playVideo(key, after) {
    const cfg = VIDEOS[key];
    if (!cfg) return;
    clearTimers();
    if (vidCur) { try { vidCur.el.pause(); } catch (e) { /* ignore */ } }
    musicStop();
    const v = getVid(key);
    vidCur = { key, after: after || 'title', el: v };
    S.scene = 'video';
    S.phase = 'video';
    S.video = { key };
    S.hover = -1; S.hoverCard = -1; S.hoverBtn = ''; S.hoverBottle = -1; S.hoverGlass = -1; S.busy = false;
    try { v.currentTime = 0; } catch (e) { /* ignore */ }
    vidApplyVol(v);
    const p = v.play();
    if (p && p.catch) p.catch(() => {
      if (!vidCur || vidCur.el !== v) return;
      // автозапуск со звуком запрещён — пробуем без звука
      try {
        v.muted = true;
        const p2 = v.play();
        if (p2 && p2.catch) p2.catch(() => { if (vidCur && vidCur.el === v) endVideo(); });
      } catch (e) { if (vidCur && vidCur.el === v) endVideo(); }
    });
    // прогрев следующих роликов
    if (key === 'intro') getVid('prologue');
    else if (key === 'prologue') { getVid('win'); getVid('lose'); }
    render();
  }
  function endVideo() {
    if (S.scene !== 'video' || !vidCur) return;
    const after = vidCur.after;
    try { vidCur.el.pause(); } catch (e) { /* ignore */ }
    vidCur = null;
    S.video = null;
    if (after === 'start') {
      startGame();
    } else if (after === 'over') {
      S.scene = 'over';
      S.phase = 'over';
      S.overAt = S.now;
      if (S.over && S.over.win) sfx.win(); else sfx.lose();
      S.hoverBtn = '';
    } else {
      S.scene = 'title';
      S.hoverBtn = '';
    }
    if (S.visible && S.musicOn) musicStart();
    render();
  }
  function skipVideo() {
    if (S.scene === 'video' && vidCur) { sfx.click(); endVideo(); }
  }
  // вход на вкладку: сначала интро, после него — меню
  function startIntro() { playVideo('intro', 'title'); }
  // «Начать игру»: сначала вступление, после него — игра
  function startPrologue() { playVideo('prologue', 'start'); }

  function drawVideoFrame() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, H);
    const cur = vidCur;
    if (!cur) return;
    const v = cur.el;
    if (v.readyState >= 2 && v.videoWidth) {
      ctx.drawImage(v, 0, 0, W, H);
    } else {
      txt('Загрузка…', W / 2, H / 2 + 8, F(26, 700), '#d9bce6', 'center');
    }
    const cfg = VIDEOS[cur.key];
    if (cfg && S.hoverBtn === 'skip') fillRR(cfg.skip.x, cfg.skip.y, cfg.skip.w, cfg.skip.h, 8, null, 'rgba(255,255,255,0.55)', 2);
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
    if (S.scene === 'play' && S.phase === 'trick') {
      if (S.trickT < 1) S.trickT = Math.min(1, S.trickT + dt * 2.6);
    } else S.trickT = 0;
    if (S.trayPulse > 0) S.trayPulse = Math.max(0, S.trayPulse - dt * 1.5);
    const flipTarget = (S.scene === 'play' && ((S.phase === 'tray' && S.hoverBottle >= 0) || (S.phase !== 'tray' && S.hoverGlass >= 0))) ? 1 : 0;
    if (S.flipT < flipTarget) S.flipT = Math.min(flipTarget, S.flipT + dt * 5.5);
    else if (S.flipT > flipTarget) S.flipT = Math.max(flipTarget, S.flipT - dt * 5.5);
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
    if (S.scene === 'video' && vidCur) { resumeVideo(); return; }
    if (S.scene === 'title') { startIntro(); return; }
    if (S.musicOn) musicStart();
  }
  function hide() {
    S.visible = false;
    if (S.scene === 'video' && vidCur) { try { vidCur.el.pause(); } catch (e) { /* ignore */ } }
    if (S.scene === 'settings') { S.scene = (S.setFrom === 'play' || S.setFrom === 'over') ? S.setFrom : 'title'; S.setFrom = ''; }
    S.hover = -1; S.hoverCard = -1; S.hoverBtn = ''; S.hoverBottle = -1; S.flipT = 0;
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
    S.hoverBottle = -1;
    S.hoverGlass = -1;
    if (S.scene === 'video') {
      const cur = vidCur ? VIDEOS[vidCur.key] : null;
      if (cur && hit(p.x, p.y, cur.skip)) S.hoverBtn = 'skip';
    } else if (S.scene === 'title') {
      if (hit(p.x, p.y, S.hits.startBtn)) S.hoverBtn = 'startBtn';
      else if (hit(p.x, p.y, S.hits.settingsBtn)) S.hoverBtn = 'settingsBtn';
    } else if (S.scene === 'settings') {
      if (hit(p.x, p.y, S.hits.backBtn)) S.hoverBtn = 'backBtn';
      else if (hit(p.x, p.y, S.hits.confirmBtn)) S.hoverBtn = 'confirmBtn';
      else if (hit(p.x, p.y, S.hits.fsBtn)) S.hoverBtn = 'fsBtn';
      else if (hit(p.x, p.y, S.hits.winBtn)) S.hoverBtn = 'winBtn';
      else if (hit(p.x, p.y, S.hits.soundBtn)) S.hoverBtn = 'soundBtn';
      else if (hit(p.x, p.y, S.hits.volMasterL)) S.hoverBtn = 'volMasterL';
      else if (hit(p.x, p.y, S.hits.volMasterR)) S.hoverBtn = 'volMasterR';
      else if (hit(p.x, p.y, S.hits.volSfxL)) S.hoverBtn = 'volSfxL';
      else if (hit(p.x, p.y, S.hits.volSfxR)) S.hoverBtn = 'volSfxR';
      else if (hit(p.x, p.y, S.hits.volMusicL)) S.hoverBtn = 'volMusicL';
      else if (hit(p.x, p.y, S.hits.volMusicR)) S.hoverBtn = 'volMusicR';
      else if (hit(p.x, p.y, S.hits.volMaster)) S.hoverBtn = 'volMaster';
      else if (hit(p.x, p.y, S.hits.volSfx)) S.hoverBtn = 'volSfx';
      else if (hit(p.x, p.y, S.hits.volMusic)) S.hoverBtn = 'volMusic';
    } else if (S.scene === 'over') {
      if (hit(p.x, p.y, S.hits.again)) S.hoverBtn = 'again';
    } else if (S.scene === 'play') {
      if (hit(p.x, p.y, S.hits.settingsGame)) S.hoverBtn = 'settingsGame';
      else if (S.phase === 'trick') {
        if (hit(p.x, p.y, S.hits.trickYes) && S.hits.trickYes.active) S.hoverBtn = 'trickYes';
        else if (hit(p.x, p.y, S.hits.trickNo) && S.hits.trickNo.active) S.hoverBtn = 'trickNo';
      }
      else if (hit(p.x, p.y, S.hits.reroll) && S.hits.reroll.active) S.hoverBtn = 'reroll';
      else if (S.phase !== 'trick') {
        if (hit(p.x, p.y, S.hits.play) && S.hits.play.active) S.hoverBtn = 'play';
        else if (hit(p.x, p.y, S.hits.checkHand) && S.hits.checkHand.active) S.hoverBtn = 'checkHand';
      }
      if (S.hoverBtn === '' && (S.phase === 'cards' || S.phase === 'discard') && !S.busy) {
        for (let k = S.hits.cards.length - 1; k >= 0; k -= 1) {
          const r = S.hits.cards[k];
          if (!r.off && hit(p.x, p.y, r)) { S.hoverCard = r.idx; break; }
        }
      }
      if (S.hoverBtn === '' && S.hoverCard < 0) {
        if (S.phase === 'tray') {
          for (let i = 0; i < 3; i += 1) {
            if (hit(p.x, p.y, S.hits.bottles[i])) { S.hoverBottle = i; break; }
          }
        } else {
          for (let i = 0; i < 3; i += 1) if (hit(p.x, p.y, S.hits.glasses[i])) S.hover = i;
        }
        // наведение на открытую (проверенную) рюмку — на доске показываем, что это за алкоголь
        if (S.hover < 0 && S.phase !== 'tray') {
          for (let i = 0; i < 3; i += 1) {
            const g = S.glasses[i];
            if (!g || g.taken || !g.revealed) continue;
            const hx = GLASS_X[i];
            if (p.x >= hx - 36 && p.x <= hx + 36 && p.y >= GLASS_BOTTOM - GLASS_H - 16 && p.y <= GLASS_BOTTOM + 40) { S.hoverGlass = i; break; }
          }
        }
      }
    }
    const active = S.hover >= 0 || S.hoverCard >= 0 || S.hoverBtn || S.hoverBottle >= 0 || S.hoverGlass >= 0;
    canvas.style.cursor = active ? 'pointer' : 'default';
  }

  let dragVol = '';
  const VOL_HIT = { masterVol: 'volMaster', sfxVol: 'volSfx', musicVol: 'volMusic' };
  const volFromX = (r, x) => clamp((x - r.x) / r.w, 0, 1);
  function volNudge(key, d) { setVolume(key, Math.round((S[key] + d) * 100) / 100); }
  canvas.addEventListener('mousedown', (e) => {
    if (!S.visible || S.scene !== 'settings') return;
    const p = cpos(e);
    for (const key of ['masterVol', 'sfxVol', 'musicVol']) {
      const r = S.hits[VOL_HIT[key]];
      if (r && hit(p.x, p.y, r)) { dragVol = key; setVolume(key, volFromX(r, p.x)); return; }
    }
  });
  window.addEventListener('mouseup', () => { dragVol = ''; });
  canvas.addEventListener('mousemove', (e) => {
    if (!S.visible) return;
    const p = cpos(e);
    if (dragVol && S.scene === 'settings') {
      const r = S.hits[VOL_HIT[dragVol]];
      if (r) setVolume(dragVol, volFromX(r, p.x));
      updateHover(p);
      return;
    }
    updateHover(p);
  });
  canvas.addEventListener('mouseleave', () => {
    S.hover = -1; S.hoverCard = -1; S.hoverBtn = ''; S.hoverBottle = -1; S.hoverGlass = -1;
    dragVol = '';
  });

  canvas.addEventListener('click', (e) => {
    if (!S.visible) return;
    musicKick();
    const p = cpos(e);
    if (S.scene === 'video') {
      const cur = vidCur ? VIDEOS[vidCur.key] : null;
      if (cur && hit(p.x, p.y, cur.skip)) skipVideo();
      return;
    }
    if (S.scene === 'title') {
      if (hit(p.x, p.y, S.hits.startBtn)) { sfx.click(); startPrologue(); }
      else if (hit(p.x, p.y, S.hits.settingsBtn)) { sfx.click(); S.setFrom = 'title'; S.scene = 'settings'; S.hoverBtn = ''; }
      return;
    }
    if (S.scene === 'settings') {
      if (hit(p.x, p.y, S.hits.backBtn)) { sfx.click(); settingsBack(); return; }
      if (hit(p.x, p.y, S.hits.confirmBtn)) { settingsConfirm(); return; }
      if (hit(p.x, p.y, S.hits.fsBtn)) { enterFullscreen(); return; }
      if (hit(p.x, p.y, S.hits.winBtn)) { exitFullscreen(); return; }
      if (hit(p.x, p.y, S.hits.soundBtn)) { toggleMusic(); return; }
      for (const key of ['masterVol', 'sfxVol', 'musicVol']) {
        if (hit(p.x, p.y, S.hits[VOL_HIT[key] + 'L'])) { volNudge(key, -0.05); return; }
        if (hit(p.x, p.y, S.hits[VOL_HIT[key] + 'R'])) { volNudge(key, 0.05); return; }
        const r = S.hits[VOL_HIT[key]];
        if (r && hit(p.x, p.y, r)) { setVolume(key, volFromX(r, p.x)); return; }
      }
      return;
    }
    if (S.scene === 'over') {
      if (hit(p.x, p.y, S.hits.again) && S.now - S.overAt > 250) startPrologue();
      return;
    }
    if (hit(p.x, p.y, S.hits.settingsGame)) { sfx.click(); S.setFrom = 'play'; S.scene = 'settings'; S.hoverBtn = ''; return; }
    if (S.phase === 'trick') {
      if (hit(p.x, p.y, S.hits.trickYes) && S.hits.trickYes.active) { acceptTrick(); return; }
      if (hit(p.x, p.y, S.hits.trickNo) && S.hits.trickNo.active) { rerollTrick(); return; }
      return;
    }
    if (S.phase === 'tray' && hit(p.x, p.y, S.hits.checkHand)) { S.peekHand = !S.peekHand; sfx.click(); return; }
    if (S.busy) return;
    if (hit(p.x, p.y, S.hits.reroll) && S.hits.reroll.active) { reroll(); return; }
    if (hit(p.x, p.y, S.hits.play) && S.hits.play.active) {
      if (S.phase === 'tray') toCards(); else toChoose();
      return;
    }
    if (S.phase === 'discard') {
      for (let k = S.hits.cards.length - 1; k >= 0; k -= 1) {
        const r = S.hits.cards[k];
        if (!r.off && hit(p.x, p.y, r)) { discardCard(r.idx); return; }
      }
      return;
    }
    if (S.phase === 'cards') {
      for (let k = S.hits.cards.length - 1; k >= 0; k -= 1) {
        const r = S.hits.cards[k];
        if (!r.off && hit(p.x, p.y, r)) { playCard(r.idx); return; }
      }
    }
    for (let i = 0; i < 3; i += 1) {
      if (hit(p.x, p.y, S.hits.glasses[i])) { chooseGlass(i); return; }
    }
  });

  window.addEventListener('keydown', (e) => {
    if (!S.visible) return;
    const k = e.key;
    // в меню, настройках и на видео Бухича клавиши не должны закрывать окно настроек приложения
    if ((S.scene === 'title' || S.scene === 'settings' || S.scene === 'video') && (k === 'Escape' || k === 'Backspace' || k === 'Enter' || k === ' ')) {
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }
    musicKick();
    if (S.scene === 'video') {
      if (k === 'Escape' || k === 'Backspace' || k === 'Enter' || k === ' ') { e.preventDefault(); skipVideo(); }
      return;
    }
    if (S.scene === 'title') {
      if (k === 'Enter' || k === ' ') { e.preventDefault(); startPrologue(); }
      return;
    }
    if (S.scene === 'settings') {
      if (k === 'Escape' || k === 'Backspace') { e.preventDefault(); settingsBack(); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); settingsConfirm(); }
      return;
    }
    if (S.scene === 'over') {
      if ((k === 'Enter' || k === ' ') && S.now - S.overAt > 350) { e.preventDefault(); startPrologue(); }
      return;
    }
    if (S.phase === 'trick') {
      if (k === 'Enter' || k === ' ') { e.preventDefault(); acceptTrick(); }
      else if (k === 'z' || k === 'Z' || k === 'я' || k === 'Я') { e.preventDefault(); rerollTrick(); }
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
  }, true);

  // ------------------------------------------------------------ полный экран
  let wrap = null;
  try { wrap = canvas.closest('.bukhich-wrap'); } catch (e) { wrap = null; }
  const fsBtn = document.getElementById('bukhich-full');
  function setFsLabel() {
    if (!fsBtn) return;
    const on = wrap && document.fullscreenElement === wrap;
    fsBtn.textContent = on ? 'Свернуть (F)' : 'Во весь экран (F)';
  }
  function enterFullscreen() {
    if (!wrap || document.fullscreenElement === wrap) return;
    if (wrap.requestFullscreen) wrap.requestFullscreen().catch(() => {});
  }
  function exitFullscreen() {
    if (document.fullscreenElement === wrap) {
      try { document.exitFullscreen(); } catch (e) { /* ignore */ }
    }
  }
  function toggleFs() {
    if (!wrap) return;
    if (document.fullscreenElement === wrap) exitFullscreen(); else enterFullscreen();
  }
  if (fsBtn) fsBtn.addEventListener('click', (e) => { e.preventDefault(); toggleFs(); });
  document.addEventListener('fullscreenchange', () => { setFsLabel(); setTimeout(() => { fitCanvas(); render(); }, 60); if (S.scene === 'settings') render(); });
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
    discardCard,
    reroll,
    acceptTrick,
    rerollTrick,
    offerTrick,
    toggleMusic,
    show, hide, setVisible,
    playVideo, skipVideo, startIntro, startPrologue,
    videoState: () => (vidCur ? { key: vidCur.key, after: vidCur.after, t: vidCur.el.currentTime, d: vidCur.el.duration || 0, paused: vidCur.el.paused, ready: vidCur.el.readyState, w: vidCur.el.videoWidth } : null),
    restart: startGame,
    toggleFullscreen: toggleFs,
    musicState: () => ({ on: S.musicOn, masterVol: S.masterVol, vol: S.musicVol, sfxVol: S.sfxVol, gain: bgm.volume, paused: bgm.paused, ready: bgm.readyState, src: bgm.currentSrc, t: bgm.currentTime }),
    setVolume,
    toMenu: () => { if (vidCur) { try { vidCur.el.pause(); } catch (e) { /* ignore */ } vidCur = null; S.video = null; } S.scene = 'title'; S.setFrom = ''; },
    openSettings: () => { if (S.scene === 'title' || S.scene === 'settings') { S.setFrom = 'title'; S.scene = 'settings'; } },
    closeSettings: settingsBack,
    confirmSettings: settingsConfirm,
    hits: () => S.hits,
  };
})();
