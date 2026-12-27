/* Кулерун — бой с Watercooler из DELTARUNE (фан-реализация, canvas 2D, спрайты из атласа kulerun-sprites.png). */
const FONT = {
  " ": '00000/00000/00000/00000/00000/00000/00000',
  "A": '01110/10001/10001/11111/10001/10001/10001',
  "B": '11110/10001/10001/11110/10001/10001/11110',
  "C": '01110/10001/10000/10000/10000/10001/01110',
  "D": '11110/10001/10001/10001/10001/10001/11110',
  "E": '11111/10000/10000/11110/10000/10000/11111',
  "F": '11111/10000/10000/11110/10000/10000/10000',
  "G": '01110/10001/10000/10111/10001/10001/01111',
  "H": '10001/10001/10001/11111/10001/10001/10001',
  "I": '01110/00100/00100/00100/00100/00100/01110',
  "J": '00111/00010/00010/00010/00010/10010/01100',
  "K": '10001/10010/10100/11000/10100/10010/10001',
  "L": '10000/10000/10000/10000/10000/10000/11111',
  "M": '10001/11011/10101/10101/10001/10001/10001',
  "N": '10001/11001/10101/10011/10001/10001/10001',
  "O": '01110/10001/10001/10001/10001/10001/01110',
  "P": '11110/10001/10001/11110/10000/10000/10000',
  "Q": '01110/10001/10001/10001/10101/10010/01101',
  "R": '11110/10001/10001/11110/10100/10010/10001',
  "S": '01111/10000/10000/01110/00001/00001/11110',
  "T": '11111/00100/00100/00100/00100/00100/00100',
  "U": '10001/10001/10001/10001/10001/10001/01110',
  "V": '10001/10001/10001/10001/10001/01010/00100',
  "W": '10001/10001/10001/10101/10101/11011/10001',
  "X": '10001/10001/01010/00100/01010/10001/10001',
  "Y": '10001/10001/01010/00100/00100/00100/00100',
  "Z": '11111/00001/00010/00100/01000/10000/11111',
  "0": '01110/10001/10011/10101/11001/10001/01110',
  "1": '00100/01100/00100/00100/00100/00100/01110',
  "2": '01110/10001/00001/00010/00100/01000/11111',
  "3": '11110/00001/00001/01110/00001/00001/11110',
  "4": '00010/00110/01010/10010/11111/00010/00010',
  "5": '11111/10000/11110/00001/00001/10001/01110',
  "6": '00110/01000/10000/11110/10001/10001/01110',
  "7": '11111/00001/00010/00100/01000/01000/01000',
  "8": '01110/10001/10001/01110/10001/10001/01110',
  "9": '01110/10001/10001/01111/00001/00010/01100',
  "a": '00000/00000/01110/00001/01111/10001/01111',
  "b": '10000/10000/10110/11001/10001/10001/11110',
  "c": '00000/00000/01110/10000/10000/10001/01110',
  "d": '00001/00001/01101/10011/10001/10001/01111',
  "e": '00000/00000/01110/10001/11111/10000/01110',
  "f": '00110/01001/01000/11100/01000/01000/01000',
  "g": '00000/01111/10001/10001/01111/00001/01110',
  "h": '10000/10000/10110/11001/10001/10001/10001',
  "i": '00100/00000/01100/00100/00100/00100/01110',
  "j": '00010/00000/00110/00010/00010/10010/01100',
  "k": '10000/10000/10010/10100/11000/10100/10010',
  "l": '01100/00100/00100/00100/00100/00100/01110',
  "m": '00000/00000/11010/10101/10101/10101/10101',
  "n": '00000/00000/10110/11001/10001/10001/10001',
  "o": '00000/00000/01110/10001/10001/10001/01110',
  "p": '00000/00000/11110/10001/11110/10000/10000',
  "q": '00000/00000/01101/10011/01111/00001/00001',
  "r": '00000/00000/10110/11001/10000/10000/10000',
  "s": '00000/00000/01111/10000/01110/00001/11110',
  "t": '01000/01000/11100/01000/01000/01001/00110',
  "u": '00000/00000/10001/10001/10001/10011/01101',
  "v": '00000/00000/10001/10001/10001/01010/00100',
  "w": '00000/00000/10001/10001/10101/10101/01010',
  "x": '00000/00000/10001/01010/00100/01010/10001',
  "y": '00000/00000/10001/10001/01111/00001/01110',
  "z": '00000/00000/11111/00010/00100/01000/11111',
  ".": '00000/00000/00000/00000/00000/01100/01100',
  ",": '00000/00000/00000/00000/01100/00100/01000',
  "!": '00100/00100/00100/00100/00100/00000/00100',
  "?": '01110/10001/00001/00010/00100/00000/00100',
  "'": '00100/00100/00000/00000/00000/00000/00000',
  "\"": '01010/01010/00000/00000/00000/00000/00000',
  "-": '00000/00000/00000/11111/00000/00000/00000',
  "+": '00000/00100/00100/11111/00100/00100/00000',
  "%": '11001/11010/00100/00100/01000/01011/10011',
  ":": '00000/00100/00000/00000/00100/00000/00000',
  "/": '00001/00010/00010/00100/01000/01000/10000',
  "*": '00000/10101/01110/11111/01110/10101/00000',
  "(": '00010/00100/01000/01000/01000/00100/00010',
  ")": '01000/00100/00010/00010/00010/00100/01000',
  "$": '00100/01111/10100/01110/00101/11110/00100',
  "&": '01100/10010/10100/01000/10101/10010/01101',
  "=": '00000/00000/11111/00000/11111/00000/00000',
  "~": '00000/00000/01000/10101/00010/00000/00000',
  ">": '01000/00100/00010/00001/00010/00100/01000',
  "<": '00010/00100/01000/10000/01000/00100/00010',
  "Б": '11111/10000/10000/11110/10001/10001/11110',
  "Г": '11111/10000/10000/10000/10000/10000/10000',
  "Д": '01111/01001/01001/01001/01001/01001/11111',
  "Ж": '10101/10101/10101/11111/10101/10101/10101',
  "З": '11110/00001/00001/01110/00001/00001/11110',
  "И": '10001/10001/10001/10011/10101/11001/10001',
  "Й": '01010/00100/10001/11001/10101/10011/10001',
  "Л": '00111/01001/01001/01001/01001/10001/10001',
  "П": '11111/10001/10001/10001/10001/10001/10001',
  "Ф": '00100/01110/10101/10101/10101/01110/00100',
  "Ц": '10001/10001/10001/10001/10001/11111/00001',
  "Ч": '10001/10001/10001/01111/00001/00001/00001',
  "Ш": '10101/10101/10101/10101/10101/10101/11111',
  "Щ": '10101/10101/10101/10101/10101/11111/00001',
  "Ъ": '11000/01000/01110/01001/01001/01001/01110',
  "Ы": '10010/10010/11110/10011/10010/10010/11110',
  "Ь": '10000/10000/11110/10001/10001/10001/11110',
  "Э": '11110/00001/00001/01111/00001/00001/11110',
  "Ю": '10010/10101/10101/11101/10101/10101/10010',
  "Я": '01111/10001/10001/01111/00101/01001/10001',
  "А": '01110/10001/10001/11111/10001/10001/10001',
  "В": '11110/10001/10001/11110/10001/10001/11110',
  "Е": '11111/10000/10000/11110/10000/10000/11111',
  "К": '10001/10010/10100/11000/10100/10010/10001',
  "М": '10001/11011/10101/10101/10001/10001/10001',
  "Н": '10001/10001/10001/11111/10001/10001/10001',
  "О": '01110/10001/10001/10001/10001/10001/01110',
  "Р": '11110/10001/10001/11110/10000/10000/10000',
  "С": '01110/10001/10000/10000/10000/10001/01110',
  "Т": '11111/00100/00100/00100/00100/00100/00100',
  "У": '10001/10001/01010/00100/00100/00100/00100',
  "Х": '10001/10001/01010/00100/01010/10001/10001'
};

(function () {
  'use strict';
  const W = 640, H = 360;
  const canvas = document.getElementById('kulerun-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const r = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ------------------------------------------------------------ пиксельный шрифт
  const GW = 5, GH = 7, PS = 2;
  function glyph(ch) { return FONT[ch] || FONT[ch.toUpperCase()] || FONT['?']; }
  function fontAdv(scale) { return (GW + 1) * (scale || PS); }
  function fontW(text, scale) { return String(text).length * fontAdv(scale) - (scale || PS); }
  function fontH(scale) { return GH * (scale || PS); }
  function ptext(text, x, y, color, scale) {
    const s = scale || PS;
    const adv = fontAdv(s);
    ctx.fillStyle = color || '#ffffff';
    const str = String(text);
    for (let i = 0; i < str.length; i += 1) {
      const g = glyph(str[i]);
      const rows = g.split('/');
      const gx = x + i * adv;
      for (let ry = 0; ry < GH; ry += 1) {
        const row = rows[ry] || '';
        let cx = 0;
        while (cx < GW) {
          if (row[cx] === '1') {
            let len = 1;
            while (cx + len < GW && row[cx + len] === '1') len += 1;
            ctx.fillRect(Math.round(gx + cx * s), Math.round(y + ry * s), Math.ceil(len * s), Math.ceil(s));
            cx += len;
          } else {
            cx += 1;
          }
        }
      }
    }
  }
  function ptextWrapped(text, x, y, color, scale, maxW, lineH) {
    const s = scale || PS;
    const adv = fontAdv(s);
    const maxChars = Math.max(4, Math.floor((maxW + s) / adv));
    const words = String(text).split(' ');
    const lines = [];
    let line = '';
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (t.length > maxChars && line) { lines.push(line); line = w; } else line = t;
    }
    if (line) lines.push(line);
    lines.forEach((ln, i) => ptext(ln, x, y + i * (lineH || Math.round(GH * s + 5)), color, s));
    return lines.length;
  }
  function heartCursor(x, y) {
    // красное сердце-курсор (спрайт SOUL из DELTARUNE)
    drawSoul(x + 6, y + 5, 13, false);
  }

  // ------------------------------------------------------------ звук
  let audioCtx = null;
  let soundOn = true;
  function ensureAudio() {
    if (!soundOn) return null;
    if (!audioCtx) {
      try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; }
    }
    if (audioCtx && audioCtx.state === 'suspended') { try { audioCtx.resume(); } catch (e) { /* ok */ } }
    return audioCtx;
  }
  function tone(freq, dur, type, vol, when, toFreq) {
    const ac = ensureAudio(); if (!ac) return;
    const t0 = ac.currentTime + Math.max(0, when || 0);
    const osc = ac.createOscillator(); const g = ac.createGain();
    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, t0);
    if (toFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, toFreq), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.08, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(ac.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.03);
  }
  function noiseBurst(dur, vol, when, hp) {
    const ac = ensureAudio(); if (!ac) return;
    const t0 = ac.currentTime + Math.max(0, when || 0);
    const len = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource(); src.buffer = buf;
    const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp || 600;
    const g = ac.createGain(); g.gain.value = vol || 0.1;
    src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t0);
  }
  const sfx = {
    move() { tone(520, 0.05, 'square', 0.05); },
    select() { tone(760, 0.06, 'square', 0.07); tone(1040, 0.07, 'square', 0.06, 0.05); },
    talk() { tone(330, 0.06, 'triangle', 0.06); },
    slash() { noiseBurst(0.12, 0.15, 0, 1400); tone(900, 0.12, 'sawtooth', 0.05, 0, 220); },
    hit() { tone(180, 0.16, 'square', 0.11, 0, 70); noiseBurst(0.08, 0.09, 0, 500); },
    hurt() { noiseBurst(0.2, 0.14, 0, 300); tone(260, 0.22, 'sawtooth', 0.1, 0, 90); },
    heal() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.14, 'triangle', 0.08, i * 0.08)); },
    spare() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.16, 'square', 0.06, i * 0.09)); },
    win() { [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, 'square', 0.07, i * 0.1)); },
    over() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'sawtooth', 0.08, i * 0.22)); },
    plip() { tone(880, 0.03, 'sine', 0.025); },
    start() { tone(660, 0.07, 'square', 0.07); tone(990, 0.09, 'square', 0.06, 0.07); },
  };

  // ------------------------------------------------------------ состояние
  const MAX_TP = 100;
  const ENEMY_MAX_HP = 1879;
  const K = {
    visible: false, raf: 0, last: 0, now: 0,
    scene: 'title', keys: {}, pending: [], floats: [],
    members: [], activeIdx: 0, tp: 0, items: [], enemy: {},
    actUnlocked: false, turns: 0, attacksDone: 0,
    dialogue: { lines: [], idx: 0, shown: 0, active: false, onDone: null },
    menu: null, fight: null, attack: null, slash: null, bubble: null,
    shake: 0, titleIdx: 0, flash: 0, result: null,
    mouse: { x: -1, y: -1 }, hover: -1,
  };
  const titleSound = { x: 250, y: 232, w: 190, h: 18 };
  const TITLE_ITEMS = ['play', 'sound'];

  function after(ms, fn) { K.pending.push({ at: K.now + ms, fn }); }
  function addFloat(x, y, text, color) { K.floats.push({ x, y, text, color: color || '#ffffff', t0: K.now, dur: 950 }); }
  function bubble(text, ms) { K.bubble = { text, until: K.now + (ms || 1700) }; }

  function say(lines, onDone) {
    K.dialogue = { lines: Array.isArray(lines) ? lines.slice() : [String(lines)], idx: 0, shown: 0, active: true, onDone: onDone || null };
    K.scene = 'dialogue';
    K.menu = null; K.fight = null;
  }
  function updateDialogue(dt) {
    const d = K.dialogue;
    if (!d.active) return;
    const line = d.lines[d.idx] || '';
    if (d.shown < line.length) d.shown = Math.min(line.length, d.shown + dt * 34);
  }
  function advanceDialogue() {
    const d = K.dialogue;
    if (!d.active) return;
    const line = d.lines[d.idx] || '';
    if (d.shown < line.length) { d.shown = line.length; return; }
    d.idx += 1; d.shown = 0;
    if (d.idx >= d.lines.length) {
      d.active = false;
      const cb = d.onDone; d.onDone = null;
      sfx.select();
      if (cb) cb();
    } else {
      sfx.talk();
    }
  }

  // ------------------------------------------------------------ бой: данные
  function newBattle() {
    K.tp = 0;
    K.members = [
      { id: 'kris', name: 'KRIS', hp: 160, max: 160, color: '#35d6e8', alive: true, defending: false, action: null, x: 150, feet: 100 },
      { id: 'susie', name: 'SUSIE', hp: 190, max: 190, color: '#ff5fe0', alive: true, defending: false, action: null, x: 150, feet: 156 },
      { id: 'ralsei', name: 'RALSEI', hp: 140, max: 140, color: '#57e36b', alive: true, defending: false, action: null, x: 150, feet: 208 },
    ];
    K.enemy = {
      name: 'Watercooler', hp: ENEMY_MAX_HP, max: ENEMY_MAX_HP, at: 8, df: 0,
      mercy: 0, tired: false, spareable: false, pinkUntil: 0, x: 452, feet: 152, hitUntil: 0,
    };
    K.items = [
      { id: 'burger', name: 'Darkburger', heal: 40, count: 3 },
      { id: 'choco', name: 'Choco Candy', heal: 30, count: 2 },
    ];
    K.actUnlocked = false;
    K.turns = 0; K.attacksDone = 0; K.activeIdx = 0;
    K.floats = []; K.pending = []; K.bubble = null; K.slash = null;
    K.shake = 0; K.result = null; K.menu = null; K.fight = null; K.attack = null;
    K.silhouette = true;
    K.dialogue = { lines: [], idx: 0, shown: 0, active: false, onDone: null };
    K.scene = 'dialogue';
    steps = [];
    say(['* A strong aura emanates from the Watercooler.'], () => { K.silhouette = false; beginTurn(); });
    bubble('Buble', 1500);
  }

  function aliveMembers() { return K.members.filter((m) => m.alive); }
  function currentMember() { return K.members[K.activeIdx]; }

  function beginTurn() {
    for (const m of K.members) { m.action = null; m.defending = false; }
    K.turns += 1;
    K.activeIdx = 0;
    openCommandMenu();
  }

  function openCommandMenu() {
    while (K.activeIdx < K.members.length && !K.members[K.activeIdx].alive) K.activeIdx += 1;
    if (K.activeIdx >= K.members.length) { startExecution(); return; }
    K.scene = 'menu';
    K.menu = { idx: 0, sub: null, subIdx: 0, items: null };
  }

  // ------------------------------------------------------------ действия
  let steps = [];
  function runSteps() {
    if (K.scene === 'victory' || K.scene === 'gameover') return;
    if (!steps.length) { startEnemyTurn(); return; }
    steps.shift()();
  }

  function startExecution() {
    const queue = [];
    for (const m of K.members) {
      if (!m.alive || !m.action) continue;
      const act = m.action;
      m.action = null;
      queue.push(() => execAction(m, act));
    }
    steps = queue;
    K.scene = 'busy';
    runSteps();
  }

  function execAction(m, act) {
    if (act.type === 'fight') return doFight(m, act);
    if (act.type === 'act') return doAct(m, act);
    if (act.type === 'item') return doItem(m, act);
    if (act.type === 'spare') return doSpare(m, act);
    if (act.type === 'defend') {
      m.defending = true;
      K.tp = clamp(K.tp + 16, 0, MAX_TP);
      sfx.select();
      return say(['* ' + m.name + ' defends.'], () => runSteps());
    }
    runSteps();
  }

  function applyEnemyDamage(dmg) {
    K.enemy.hp = Math.max(0, K.enemy.hp - dmg);
    addFloat(K.enemy.x + 56, K.enemy.feet - 104, String(dmg), '#ffffff');
    K.shake = Math.max(K.shake, 5);
    K.enemy.hitUntil = K.now + 240;
    let tiredNow = false;
    if (!K.enemy.tired && K.enemy.hp <= K.enemy.max * 0.5 && K.enemy.hp > 0) { K.enemy.tired = true; tiredNow = true; }
    if (K.enemy.hp <= 0) { K.enemy.hp = 0; K.enemy.tired = true; K.enemy.spareable = true; K.enemy.mercy = 100; }
    return tiredNow;
  }

  function doFight(m, act) {
    K.scene = 'busy';
    K.slash = { t: 0, dur: 360, big: false, member: m };
    sfx.slash();
    let tiredNow = false;
    after(110, () => { sfx.hit(); });
    after(120, () => {
      if (act.acc < 0.1) {
        addFloat(K.enemy.x + 40, K.enemy.feet - 100, 'MISS', '#c9c9ff');
        sfx.hurt();
      } else {
        const base = { kris: 62, susie: 96, ralsei: 34 }[m.id] || 40;
        const dmg = Math.max(1, Math.round(base * (0.62 + act.acc * 0.8) * (K.enemy.tired ? 1.35 : 1)));
        tiredNow = applyEnemyDamage(dmg);
      }
    });
    after(560, () => {
      K.slash = null;
      if (K.enemy.hp <= 0) { finishBattle(false); return; }
      if (tiredNow) say(['* The Watercooler looks tired.'], () => runSteps());
      else runSteps();
    });
  }

  function actCost(id) {
    if (id === 'rude') return 40;
    if (id === 'healprayer') return 32;
    if (id === 'pacify') return 16;
    return 0;
  }

  function addMercy(n) {
    K.enemy.mercy = clamp(K.enemy.mercy + n, 0, 100);
    if (K.enemy.mercy >= 100) K.enemy.spareable = true;
    addFloat(K.enemy.x + 46, K.enemy.feet - 104, '+' + n + '%', '#ffe14d');
  }

  function doAct(m, act) {
    K.scene = 'busy';
    const id = act.id;
    const cost = actCost(id);
    if (cost > 0) K.tp = clamp(K.tp - cost, 0, MAX_TP);
    if (id === 'check') {
      bubble('Buble', 1200); sfx.talk();
      return say(['* You checked the Watercooler...', '* AT 8  DF 0  —  ' + K.enemy.hp + '/' + K.enemy.max + ' HP.', '* The water was confirmed to be cool.'], () => runSteps());
    }
    if (id === 'beg') {
      bubble('Buble.', 1400); sfx.talk();
      if (!K.actUnlocked) {
        K.actUnlocked = true;
        return say(['* You begged for mercy...', '* ... but the Watercooler shows no mercy.', '* You thought of some better, different ACTs to try.'], () => runSteps());
      }
      return say(['* You begged for mercy...', '* ... but the Watercooler shows no mercy.'], () => runSteps());
    }
    if (id === 'actcool') {
      bubble('Buble?', 1600); sfx.talk();
      if (K.enemy.spareable) return say(['* You asked the Watercooler about its day.', '* It is already full of MERCY.'], () => runSteps());
      addMercy(K.enemy.tired ? 20 : 10);
      const lines = ['* You asked the Watercooler how it stays so cool.', '* The Watercooler looks flattered.'];
      if (K.enemy.spareable) { lines.push('* The Watercooler is ready to be SPAREd!'); sfx.spare(); }
      return say(lines, () => runSteps());
    }
    if (id === 'flirt') {
      K.enemy.pinkUntil = K.now + 2200;
      bubble('Buble!', 1600); sfx.talk();
      return say(['* You flirted with the Watercooler.', '* The water turns pink for a second.'], () => runSteps());
    }
    if (id === 'standard') {
      const lines = m.id === 'susie'
        ? ['* Susie puts cups on Kris\'s eyes.', '* ... The Watercooler is confused.']
        : ['* Ralsei absorbs trace calcium!', '* Everyone chats around the Watercooler.'];
      bubble('Buble', 1300); sfx.talk();
      if (!K.enemy.spareable) addMercy(6);
      return say(lines, () => runSteps());
    }
    if (id === 'threaten') {
      bubble('...', 1200); sfx.talk();
      return say(['* Susie threatened the Watercooler.', '* It doesn\'t do anything in particular.'], () => runSteps());
    }
    if (id === 'compliment') {
      bubble('Buble~', 1500); sfx.talk();
      if (!K.enemy.spareable) addMercy(6);
      const lines = ['* Ralsei complimented the Watercooler\'s cool water.', '* The Watercooler\'s water blushes.'];
      if (K.enemy.spareable) lines.push('* The Watercooler is ready to be SPAREd!');
      return say(lines, () => runSteps());
    }
    if (id === 'pacify') {
      if (K.enemy.tired) {
        K.enemy.mercy = 100; K.enemy.spareable = true;
        bubble('...', 1500); sfx.spare();
        return say(['* Ralsei cast PACIFY.', '* The Watercooler calmed down.'], () => runSteps());
      }
      bubble('Buble', 1200); sfx.talk();
      return say(['* Ralsei cast PACIFY.', '* The Watercooler doesn\'t do anything in particular.'], () => runSteps());
    }
    if (id === 'rude') {
      K.slash = { t: 0, dur: 460, big: true, member: m };
      sfx.slash();
      let tiredNow = false;
      after(130, () => { sfx.hit(); });
      after(150, () => {
        const dmg = Math.round(106 + Math.random() * 36);
        tiredNow = applyEnemyDamage(dmg);
      });
      after(660, () => {
        K.slash = null;
        if (K.enemy.hp <= 0) { finishBattle(false); return; }
        const lines = ['* Susie cast RUDE BUSTER!'];
        if (tiredNow) lines.push('* The Watercooler looks tired.');
        say(lines, () => runSteps());
      });
      return;
    }
    if (id === 'healprayer') {
      const alive = K.members.filter((x) => x.alive);
      alive.sort((a, b) => (a.hp / a.max) - (b.hp / b.max));
      const target = alive[0] || K.members[0];
      const before = target.hp;
      target.hp = Math.min(target.max, target.hp + 55);
      addFloat(target.x + 26, target.feet - 64, '+' + (target.hp - before), '#57e36b');
      sfx.heal();
      return say(['* Ralsei cast HEAL PRAYER.', '* ' + target.name + ' recovered ' + (target.hp - before) + ' HP.'], () => runSteps());
    }
    runSteps();
  }

  function doItem(m, act) {
    K.scene = 'busy';
    const it = K.items.find((x) => x.id === act.itemId);
    const target = K.members.find((x) => x.id === act.targetId) || m;
    if (!it || it.count <= 0 || !target.alive) { runSteps(); return; }
    it.count -= 1;
    const before = target.hp;
    target.hp = Math.min(target.max, target.hp + it.heal);
    const gained = target.hp - before;
    addFloat(target.x + 26, target.feet - 64, '+' + gained, '#57e36b');
    sfx.heal();
    say(['* ' + m.name + ' used the ' + it.name + '.', gained > 0 ? '* ' + target.name + ' recovered ' + gained + ' HP.' : '* ' + target.name + ' is already full of HP.'], () => runSteps());
  }

  function doSpare(m, act) {
    K.scene = 'busy';
    if (K.enemy.spareable) { finishBattle(true); return; }
    sfx.talk();
    say(['* You spared the Watercooler.', '* ... But it\'s not ready to stop yet.'], () => runSteps());
  }

  // ------------------------------------------------------------ ход врага
  const BUBLE_WORDS = ['Buble', 'Booble', 'Bible', 'Babie', 'Bobie', 'Beble', 'Bubie', 'Bebie', 'Boble', 'Boobie'];

  function startEnemyTurn() {
    K.menu = null; K.fight = null; K.slash = null;
    K.dialogue.active = false;
    const num = K.attacksDone + 1;
    const diamond = num % 4 === 0;
    const variant = num === 1 ? 0 : (diamond ? 0 : (num % 2 === 0 ? 1 : 2));
    const cx = 320, cy = 124;
    K.attack = {
      variant, diamond, t: 0, dur: 11.5,
      box: { x: 264, y: 78, w: 112, h: 92 }, cx, cy, half: 58,
      soul: { x: cx, y: cy, inv: 0, flash: 0 },
      pool: { r: 6, x: cx, y: cy },
      droplets: [], spawnT: 0, spiralAng: Math.random() * Math.PI * 2,
      grazeT: 0, ended: false,
    };
    K.scene = 'attack';
    K.bubble = { text: BUBLE_WORDS[Math.floor(Math.random() * BUBLE_WORDS.length)], until: K.now + 2300 };
    sfx.talk();
  }

  function endEnemyTurn() {
    K.attack = null;
    K.attacksDone += 1;
    for (const m of K.members) m.defending = false;
    if (!K.members.some((m) => m.alive)) { gameOver(); return; }
    beginTurn();
  }

  function clampSoul(a) {
    const s = a.soul;
    if (a.diamond) {
      const dx = s.x - a.cx, dy = s.y - a.cy;
      const m = Math.abs(dx) + Math.abs(dy);
      const maxR = 46;
      if (m > maxR) {
        s.x = a.cx + dx * maxR / m;
        s.y = a.cy + dy * maxR / m;
      }
    } else {
      s.x = clamp(s.x, a.box.x + 7, a.box.x + a.box.w - 7);
      s.y = clamp(s.y, a.box.y + 7, a.box.y + a.box.h - 7);
    }
  }

  function updateAttack(dt) {
    const a = K.attack; if (!a) return;
    a.t += dt;
    const soul = a.soul;

    let dx = 0, dy = 0;
    if (K.keys.ArrowLeft || K.keys.KeyA) dx -= 1;
    if (K.keys.ArrowRight || K.keys.KeyD) dx += 1;
    if (K.keys.ArrowUp || K.keys.KeyW) dy -= 1;
    if (K.keys.ArrowDown || K.keys.KeyS) dy += 1;
    if (dx && dy) { dx *= 0.7071; dy *= 0.7071; }
    soul.x += dx * 112 * dt;
    soul.y += dy * 112 * dt;
    clampSoul(a);
    soul.inv = Math.max(0, soul.inv - dt);
    soul.flash = Math.max(0, soul.flash - dt);

    const poolCap = 38;
    a.pool.r = Math.min(poolCap, a.pool.r + dt * 2.0);
    if (a.variant === 1) a.pool.x = a.cx + Math.sin(a.t * 1.35) * 30;
    else if (a.variant === 2) a.pool.x = a.cx + Math.sin(a.t * 0.8) * 10;
    else a.pool.x = a.cx;
    a.pool.y = a.cy;

    a.spawnT -= dt;
    if (a.spawnT <= 0 && a.t < a.dur - 1.1) {
      a.spawnT = 0.125 + Math.random() * 0.07;
      if (a.variant === 2) {
        a.spiralAng += 0.5;
        const ang = a.spiralAng + Math.random() * 0.4;
        a.droplets.push({ mode: 2, ang, rad: 124, angSpeed: 1.25, radSpeed: 62 + Math.random() * 22, x: a.cx, y: a.cy, r: 4.6 + Math.random() * 1.4 });
      } else {
        const ang = Math.random() * Math.PI * 2;
        const rad = a.diamond ? 122 : 130;
        a.droplets.push({ mode: 0, x: a.cx + Math.cos(ang) * rad, y: a.cy + Math.sin(ang) * rad * 0.95, r: 4.6 + Math.random() * 1.4, speed: 62 + Math.random() * 26 });
      }
    }

    for (let i = a.droplets.length - 1; i >= 0; i -= 1) {
      const d = a.droplets[i];
      if (d.mode === 2) {
        d.ang += d.angSpeed * dt;
        d.rad -= d.radSpeed * dt;
        d.x = a.pool.x + Math.cos(d.ang) * d.rad;
        d.y = a.pool.y + Math.sin(d.ang) * d.rad * 0.9;
        if (d.rad <= a.pool.r * 0.6) { a.droplets.splice(i, 1); continue; }
      } else {
        const vx = a.pool.x - d.x, vy = a.pool.y - d.y;
        const dist = Math.hypot(vx, vy) || 1;
        d.vx = vx / dist; d.vy = vy / dist;
        if (dist <= a.pool.r * 0.6 + 2) { a.droplets.splice(i, 1); continue; }
        d.x += d.vx * d.speed * dt;
        d.y += d.vy * d.speed * dt;
      }
    }

    let hit = false;
    if (Math.hypot(soul.x - a.pool.x, soul.y - a.pool.y) < a.pool.r + 1) hit = true;
    if (!hit) {
      for (const d of a.droplets) {
        if (Math.hypot(soul.x - d.x, soul.y - d.y) < d.r + 3.6) { hit = true; break; }
      }
    }
    if (hit && soul.inv <= 0) {
      soul.inv = 0.9; soul.flash = 0.22;
      damageParty();
    }

    if (soul.inv <= 0) {
      let grazing = false;
      for (const d of a.droplets) {
        const dist = Math.hypot(soul.x - d.x, soul.y - d.y);
        if (dist < d.r + 20 && dist > d.r + 5) { grazing = true; break; }
      }
      const dp = Math.hypot(soul.x - a.pool.x, soul.y - a.pool.y);
      if (!grazing && dp < a.pool.r + 22 && dp > a.pool.r + 2) grazing = true;
      if (grazing) {
        a.grazeT += dt;
        if (a.grazeT >= 0.24) { a.grazeT = 0; K.tp = clamp(K.tp + 1, 0, MAX_TP); }
      } else a.grazeT = 0;
    }

    if (!a.ended && a.t >= a.dur) {
      a.ended = true;
      if (!K.members.some((m) => m.alive)) { gameOver(); return; }
      after(180, () => { if (K.scene === 'attack' && K.attack === a) endEnemyTurn(); });
    }
  }

  function damageParty() {
    const base = 5 + Math.floor(Math.random() * 4);
    let anyAlive = false;
    for (const m of K.members) {
      if (!m.alive) continue;
      const d = m.defending ? Math.max(1, Math.ceil(base / 2)) : base;
      m.hp = Math.max(0, m.hp - d);
      addFloat(m.x + 26, m.feet - 58, '-' + d, '#ffffff');
      if (m.hp <= 0) { m.alive = false; m.action = null; } else anyAlive = true;
    }
    sfx.hurt();
    K.shake = Math.max(K.shake, 4);
    K.flash = 0.12;
    if (!anyAlive) {
      const a = K.attack;
      if (a) a.ended = true;
      after(700, () => { if (K.scene === 'attack') gameOver(); });
    }
  }

  // ------------------------------------------------------------ финал
  function finishBattle(spared) {
    K.attack = null; K.menu = null; K.fight = null; K.slash = null;
    K.pending = [];
    K.result = { spared: !!spared };
    K.scene = 'result';
    steps = [];
    if (spared) sfx.spare(); else sfx.win();
    const lines = spared
      ? ['* You spared the Watercooler.', '* You won!', '* Got 0 EXP and 209 D$.']
      : ['* You won!', '* Got 0 EXP and 209 D$.'];
    say(lines, () => { K.result = null; goTitle(); });
  }

  function gameOver() {
    K.attack = null; K.menu = null; K.fight = null; K.slash = null;
    K.pending = [];
    K.scene = 'gameover';
    steps = [];
    sfx.over();
  }

  function goTitle() {
    K.pending = []; steps = [];
    K.menu = null; K.fight = null; K.attack = null; K.slash = null; K.result = null;
    K.dialogue = { lines: [], idx: 0, shown: 0, active: false, onDone: null };
    K.scene = 'title';
    K.titleIdx = 0;
  }

  // ------------------------------------------------------------ спрайты из DELTARUNE (атлас kulerun-sprites.png)
  const SPR = {
    kris0: [2, 2, 31, 35], kris1: [35, 2, 33, 35], kris2: [70, 2, 34, 35],
    kris3: [106, 2, 33, 35], kris4: [141, 2, 33, 35], kris5: [176, 2, 32, 35],
    susie0: [210, 2, 27, 50], susie1: [239, 2, 27, 50],
    ralsei0: [268, 2, 28, 52], ralsei1: [298, 2, 28, 53], ralsei2: [328, 2, 28, 53],
    ralsei3: [358, 2, 28, 53], ralsei4: [388, 2, 28, 53], ralsei5: [418, 2, 28, 53],
    ralsei6: [448, 2, 28, 52],
    cooler_blue: [478, 2, 27, 43], cooler_pink: [2, 57, 27, 43],
    cooler_dry: [31, 57, 27, 43], cooler_grey: [60, 57, 27, 43],
    soul: [89, 57, 22, 22], bullet_big: [113, 57, 74, 30], bullet_dot: [189, 57, 24, 22],
  };
  const SPR_IMG = new Image();
  let SPR_OK = false;
  SPR_IMG.onload = () => { SPR_OK = true; };
  SPR_IMG.onerror = () => { SPR_OK = false; };
  SPR_IMG.src = 'kulerun-sprites.png?v=1';
  const WHITE_TINT = 'brightness(0) invert(1)';

  function spr(name, cx, bottom, scale, opts) {
    if (!SPR_OK) return;
    const s = SPR[name];
    if (!s) return;
    const o = opts || {};
    const w = Math.round(s[2] * scale), h = Math.round(s[3] * scale);
    const x = Math.round(o.left != null ? o.left : cx - w / 2);
    const y = Math.round(bottom - h);
    ctx.save();
    if (o.alpha != null) ctx.globalAlpha = o.alpha;
    if (o.white) ctx.filter = WHITE_TINT;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(SPR_IMG, s[0], s[1], s[2], s[3], x, y, w, h);
    ctx.restore();
  }

  function sprCenter(name, cx, cy, w, h, angle, alpha) {
    if (!SPR_OK) return;
    const s = SPR[name];
    if (!s) return;
    ctx.save();
    if (alpha != null) ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    if (angle) ctx.rotate(angle);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(SPR_IMG, s[0], s[1], s[2], s[3], -w / 2, -h / 2, w, h);
    ctx.restore();
  }

  const HERO_SCALE = { kris: 1.3, susie: 1.05, ralsei: 1.05 };
  const HERO_LEFT = { kris: -20, susie: -14, ralsei: -15 };

  function heroFrame(m) {
    const t = K.now;
    if (m.id === 'kris') return 'kris' + (Math.floor(t / 150) % 6);
    if (m.id === 'susie') return 'susie' + (Math.floor(t / 430) % 2);
    return 'ralsei' + (Math.floor(t / 150) % 7);
  }

  function drawHero(m, x, feet) {
    spr(heroFrame(m), x + (HERO_LEFT[m.id] || 0), feet, HERO_SCALE[m.id] || 1.05, { left: x + (HERO_LEFT[m.id] || 0) });
  }

  function coolerSpriteName(pink, tired) {
    if (pink) return 'cooler_pink';
    if (tired) return 'cooler_grey';
    return 'cooler_blue';
  }

  function drawCooler(x, feet, opts) {
    const o = opts || {};
    const name = coolerSpriteName(o.pink, o.tired);
    spr(name, x, feet, 2, { white: o.white, alpha: o.alpha });
  }

  function drawArena() {
    r(0, 0, W, H, '#050208');
    // сетка
    ctx.fillStyle = '#3a0f45';
    for (let x = 0; x <= W; x += 32) ctx.fillRect(x, 0, 1, 238);
    for (let y = 0; y <= 238; y += 32) ctx.fillRect(0, y, W, 1);
    // лёгкое затемнение к краям
    const g = ctx.createRadialGradient(320, 120, 80, 320, 120, 420);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 238);
  }

  function drawSoul(cx, cy, size, white) {
    if (SPR_OK) {
      const s = SPR.soul;
      const k = size / s[3];
      ctx.save();
      if (white) ctx.filter = WHITE_TINT;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(SPR_IMG, s[0], s[1], s[2], s[3], Math.round(cx - s[2] * k / 2), Math.round(cy - s[3] * k / 2), Math.round(s[2] * k), Math.round(s[3] * k));
      ctx.restore();
      return;
    }
    // запасной вариант, пока атлас не загрузился
    const pat = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'];
    const u = size / 6;
    ctx.fillStyle = white ? '#ffffff' : '#ff2a2a';
    for (let ry = 0; ry < pat.length; ry += 1) {
      for (let cx2 = 0; cx2 < 7; cx2 += 1) {
        if (pat[ry][cx2] === '1') ctx.fillRect(Math.round(cx - 3.5 * u + cx2 * u), Math.round(cy - 3 * u + ry * u), Math.ceil(u), Math.ceil(u));
      }
    }
  }

  function drawSlashFx() {
    if (!K.slash) return;
    const p = clamp(K.slash.t / K.slash.dur, 0, 1);
    const big = !!K.slash.big;
    const sc = big ? 2.4 : 1.7;
    const bx = 372 + p * 22;
    const by = big ? 104 : 100;
    sprCenter('bullet_big', bx, by, 74 * sc, 30 * sc, -2.2 + p * 1.5, 1 - p * 0.45);
  }

  function drawHeroesAndEnemy() {
    const t = K.now;
    for (const m of K.members) {
      if (!m.alive) continue;
      const bob = m.defending ? Math.round(Math.sin(t * 0.012)) : 0;
      drawHero(m, m.x, m.feet + bob);
    }
    const e = K.enemy;
    if (K.silhouette) {
      drawCooler(e.x, e.feet, { white: true });
    } else {
      const bob = Math.round(Math.sin(t * 0.004));
      const hit = t < (e.hitUntil || 0);
      const shake = hit ? Math.round((Math.random() - 0.5) * 6) : 0;
      const pink = t < e.pinkUntil;
      drawCooler(e.x + shake, e.feet + bob, { pink, tired: e.tired });
      if (hit) drawCooler(e.x + shake, e.feet + bob, { pink, tired: e.tired, white: true, alpha: 0.55 });
    }
    drawSlashFx();
  }

  // ------------------------------------------------------------ HUD
  const SLOT_X = [78, 250, 422];
  const BOX_W = 170, BOX_Y = 214, BOX_H = 72;
  const CMD_LABELS = ['fight', 'act', 'item', 'spare', 'defend'];

  function drawHPBar(x, y, w, h, frac, col) {
    r(x - 1, y - 1, w + 2, h + 2, '#000000');
    r(x, y, w, h, '#3a1730');
    r(x, y, Math.round(w * clamp(frac, 0, 1)), h, col);
    r(x, y, Math.round(w * clamp(frac, 0, 1)), 1, 'rgba(255,255,255,0.35)');
  }

  function drawMiniIcon(m, x, y, s) {
    const k = s || 16;
    if (m.id === 'kris') {
      r(x, y + 2, k, k - 2, '#35d6e8'); r(x + 2, y, k - 4, 4, '#35d6e8');
      r(x + 2, y + 2, k - 4, 3, '#1c2f70');
      r(x + 3, y + 7, 3, 3, '#0b1020'); r(x + k - 6, y + 7, 3, 3, '#0b1020'); r(x + 5, y + k - 4, k - 10, 2, '#0b1020');
    } else if (m.id === 'susie') {
      r(x, y + 1, k, k - 1, '#8a2f9e'); r(x, y + 4, k - 6, k - 4, '#ff5fe0');
      r(x + 4, y + 6, k - 7, 5, '#fff'); r(x + k - 6, y + 7, 3, 3, '#3a1020'); r(x + 3, y + 9, 3, 2, '#f8f2dc');
    } else {
      r(x, y, k, 4, '#2f9d64'); r(x + 3, y + 4, k - 6, k - 5, '#f2f2f2');
      r(x + 2, y + 6, 4, 4, '#7be0ff'); r(x + k - 6, y + 6, 4, 4, '#7be0ff'); r(x + 5, y + k - 4, k - 10, 2, '#b0b0b0');
    }
  }

  function drawCompactRow(m, i) {
    const x0 = SLOT_X[i];
    const dead = !m.alive;
    const col = dead ? '#555566' : '#ffffff';
    drawMiniIcon(m, x0 + 2, 249, 16);
    ptext(m.name, x0 + 22, 251, dead ? '#666677' : col, 1.5);
    ptext('HP', x0 + 79, 252, dead ? '#666677' : col, 1.25);
    const val = m.hp + '/' + m.max;
    ptext(val, x0 + 160 - fontW(val, 1.25), 251, dead ? '#666677' : col, 1.25);
    drawHPBar(x0 + 98, 264, 62, 7, m.hp / m.max, dead ? '#444455' : m.color);
  }

  function drawCmdVector(c, cx, cy, col) {
    ctx.save(); ctx.translate(cx, cy);
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2; ctx.lineCap = 'butt';
    if (c === 'fight') {
      ctx.beginPath(); ctx.moveTo(-6, 7); ctx.lineTo(7, -6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, -8); ctx.lineTo(8, -4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-7, 4); ctx.lineTo(-3, 8); ctx.stroke();
    } else if (c === 'act') {
      ctx.strokeRect(-6, -5, 12, 10);
      ctx.fillRect(-4, -3, 2, 2); ctx.fillRect(-1, -3, 2, 2); ctx.fillRect(2, -3, 2, 2);
    } else if (c === 'item') {
      ctx.beginPath(); ctx.moveTo(-6, -1); ctx.lineTo(-2, -6); ctx.lineTo(4, -7); ctx.lineTo(7, -2); ctx.lineTo(3, 1); ctx.lineTo(0, 1); ctx.lineTo(0, 7); ctx.lineTo(-5, 7); ctx.lineTo(-5, 1); ctx.closePath(); ctx.stroke();
    } else if (c === 'spare') {
      ctx.beginPath(); ctx.moveTo(-6, -5); ctx.lineTo(0, 5); ctx.lineTo(6, -5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-3, -5); ctx.lineTo(0, 1); ctx.lineTo(3, -5); ctx.stroke();
    } else if (c === 'defend') {
      ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(7, -4); ctx.lineTo(5, 4); ctx.lineTo(0, 8); ctx.lineTo(-5, 4); ctx.lineTo(-7, -4); ctx.closePath(); ctx.stroke();
    }
    ctx.restore();
  }

  function cmdRect(i, x0) {
    const cw = 26, ch = 26, gap = 3;
    return { x: x0 + 8 + i * (cw + gap), y: 250, w: cw, h: ch };
  }

  function drawActiveBox(m, i) {
    const x0 = SLOT_X[i];
    ctx.strokeStyle = m.color; ctx.lineWidth = 2;
    ctx.strokeRect(x0 - 4 + 1, BOX_Y + 1, BOX_W + 6, BOX_H - 2);
    // фон под рамкой (перекрываем сетку)
    ctx.save();
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#050208';
    ctx.fillRect(x0 - 4, BOX_Y, BOX_W + 8, BOX_H);
    ctx.restore();
    drawMiniIcon(m, x0 + 6, 220, 18);
    ptext(m.name, x0 + 30, 222, '#ffffff', 2);
    ptext('HP', x0 + 92, 225, '#ffffff', 1.25);
    const val = m.hp + '/' + m.max;
    ptext(val, x0 + 166 - fontW(val, 1.25), 224, '#ffffff', 1.25);
    drawHPBar(x0 + 100, 238, 66, 7, m.hp / m.max, m.color);
    // команды
    const usable = K.scene === 'menu' && K.menu && !K.menu.sub;
    CMD_LABELS.forEach((c, ci) => {
      const rc = cmdRect(ci, x0);
      const sel = usable && K.menu.idx === ci;
      r(rc.x, rc.y, rc.w, rc.h, sel ? '#ffd200' : '#3a1e0e');
      r(rc.x + 2, rc.y + 2, rc.w - 4, rc.h - 4, sel ? '#ffd200' : '#1c0d18');
      drawCmdVector(c, rc.x + rc.w / 2, rc.y + rc.h / 2, sel ? '#201008' : (usable ? '#e07a1a' : '#7a5a3a'));
    });
  }

  function drawBottomHUD() {
    r(0, 238, W, 122, '#000000');
    const inAttack = K.scene === 'attack';
    const cur = K.activeIdx < K.members.length ? K.members[K.activeIdx] : K.members[0];
    const showBox = !inAttack && (K.scene === 'menu' || K.scene === 'fight');
    for (let i = 0; i < 3; i += 1) {
      const m = K.members[i];
      if (showBox && cur === m) drawActiveBox(m, i);
      else drawCompactRow(m, i);
    }
    // тонкие разделительные линии, как в оригинале
    r(SLOT_X[0] - 6, 246, 1, 26, '#3a2a4a');
  }

  function drawTP() {
    const val = String(Math.round(K.tp));
    ptext('T', 60, 42, '#ffffff', 2);
    ptext('P', 60, 58, '#ffffff', 2);
    ptext(val, 66 - fontW(val, 2) / 2, 74, '#ffffff', 2);
    ptext('%', 60, 90, '#ffffff', 2);
    // наклонный красный столбик
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(102, 50); ctx.lineTo(118, 40); ctx.lineTo(118, 164); ctx.lineTo(102, 164); ctx.closePath();
    ctx.fillStyle = '#3d1318'; ctx.fill();
    ctx.clip();
    const hMax = 116;
    const h = hMax * (K.tp / MAX_TP);
    if (h > 1) {
      const g = ctx.createLinearGradient(0, 164 - h, 0, 164);
      g.addColorStop(0, '#d8322c'); g.addColorStop(1, '#a81c22');
      ctx.fillStyle = g;
      ctx.fillRect(100, 164 - h, 20, h);
      ctx.fillStyle = '#ff8a2a';
      ctx.fillRect(100, 164 - h, 20, 2);
    }
    ctx.restore();
  }

  function drawEnemyStats() {
    const e = K.enemy;
    if (K.silhouette) return;
    const x = 482;
    ptext('HP', x, 62, '#ffffff', 1.5);
    drawHPBar(x, 76, 78, 6, e.hp / e.max, '#3ee03e');
    ptext('MERCY ' + Math.round(e.mercy) + '%', x, 88, '#ffffff', 1.5);
    drawHPBar(x, 102, 78, 6, e.mercy / 100, '#ff9a1a');
    if (e.tired) ptext('TIRED', x + 50, 62, '#ffe14d', 1.5);
  }

  function drawFloats() {
    for (const f of K.floats) {
      const p = clamp((K.now - f.t0) / f.dur, 0, 1);
      if (p >= 1) continue;
      ctx.globalAlpha = 1 - p * p * 0.9;
      ptext(f.text, f.x, f.y - p * 26, f.color, 2);
      ctx.globalAlpha = 1;
    }
  }

  function drawBubble() {
    if (!K.bubble || K.bubble.until < K.now) return;
    const b = K.bubble;
    const w = fontW(b.text, 2) + 16, h = 22;
    const x = 442 - w, y = 100;
    r(x, y, w, h, '#ffffff');
    r(x + w, y + 8, 8, 6, '#ffffff');
    ptext(b.text, x + 8, y + 4, '#101018', 2);
  }

  // ------------------------------------------------------------ меню, подменю, текст
  function actListFor(m) {
    if (m.id === 'kris') {
      const list = [{ id: 'check', label: 'Check' }];
      if (K.actUnlocked) list.push({ id: 'actcool', label: 'ActCool' });
      list.push({ id: 'beg', label: 'BegForMercy' });
      if (K.actUnlocked) list.push({ id: 'flirt', label: 'Flirt' });
      return list;
    }
    if (m.id === 'susie') {
      return [{ id: 'standard', label: 'Standard' }, { id: 'threaten', label: 'Threaten' }, { id: 'rude', label: 'Rude Buster', tp: 40 }];
    }
    return [{ id: 'standard', label: 'Standard' }, { id: 'compliment', label: 'Compliment' }, { id: 'pacify', label: 'PACIFY', tp: 16 }, { id: 'healprayer', label: 'Heal Prayer', tp: 32 }];
  }

  function subList() {
    const m = K.menu;
    if (!m || !m.sub) return null;
    if (m.sub === 'act') return actListFor(K.members[K.activeIdx] || K.members[0]);
    if (m.sub === 'item') return K.items.map((it) => ({ id: it.id, label: it.name + ' x' + it.count, count: it.count }));
    return m.subList || [];
  }

  function layActRow(list) {
    const out = [];
    let x = 112;
    for (const a of list) {
      const w = fontW(a.label, 2);
      out.push({ x: x - 8, y: 294, w: w + 16, h: 22, tx: x, label: a.label, id: a.id, tp: a.tp || 0 });
      x += w + 18;
    }
    return out;
  }

  function drawDialogueText() {
    const d = K.dialogue;
    if (!d.active) return;
    const raw = d.lines[d.idx] || '';
    const shown = raw.slice(0, Math.floor(d.shown));
    ptextWrapped(shown, 96, 298, '#ffffff', 2, 384, 22);
  }

  function drawSubmenu() {
    if (K.scene !== 'menu' || !K.menu || !K.menu.sub) return;
    const m = K.menu;
    const list = subList() || [];
    K.subRects = [];
    if (!list.length) return;
    if (m.sub === 'act') {
      const rects = layActRow(list);
      rects.forEach((rc, i) => {
        const sel = m.subIdx === i;
        const dis = rc.tp && rc.tp > K.tp;
        const col = dis ? '#6a6a7a' : '#ffffff';
        if (sel) heartCursor(rc.tx - 17, 298);
        ptext(rc.label, rc.tx, 298, col, 2);
        if (rc.tp) ptext(rc.tp + 'TP', rc.tx + fontW(rc.label, 2) + 4, 302, dis ? '#6a3a3a' : '#ff8a5a', 1.5);
        K.subRects.push({ x: rc.x, y: rc.y, w: rc.w, h: rc.h, idx: i });
      });
      return;
    }
    // вертикальный список: предметы / выбор цели
    list.forEach((it, i) => {
      const y = 298 + i * 22;
      const sel = m.subIdx === i;
      const dis = m.sub === 'item' && it.count <= 0;
      if (sel) heartCursor(96, y + 2);
      ptext(it.label, 112, y, dis ? '#6a6a7a' : '#ffffff', 2);
      K.subRects.push({ x: 88, y: y - 4, w: fontW(it.label, 2) + 34, h: 22, idx: i });
    });
  }

  function onCommand(i) {
    const m = K.menu; const cur = currentMember();
    if (!m || !cur) return;
    m.idx = i;
    const cmd = CMD_LABELS[i];
    if (cmd === 'fight') {
      K.fight = { t: 0, dur: 1200, pressed: false, member: cur };
      K.scene = 'fight';
      sfx.slash();
      return;
    }
    if (cmd === 'act') { m.sub = 'act'; m.subIdx = 0; sfx.select(); return; }
    if (cmd === 'item') { m.sub = 'item'; m.subIdx = 0; sfx.select(); return; }
    if (cmd === 'spare') { cur.action = { type: 'spare' }; m.sub = null; sfx.select(); K.activeIdx += 1; openCommandMenu(); return; }
    if (cmd === 'defend') { cur.action = { type: 'defend' }; m.sub = null; sfx.select(); K.activeIdx += 1; openCommandMenu(); return; }
  }

  function onSubPick(j) {
    const m = K.menu; const cur = currentMember();
    if (!m || !cur) return;
    const list = subList() || [];
    const it = list[j];
    if (!it) return;
    if (m.sub === 'act') {
      if (it.tp && it.tp > K.tp) { sfx.move(); return; }
      cur.action = { type: 'act', id: it.id };
      m.sub = null; sfx.select();
      K.activeIdx += 1; openCommandMenu();
      return;
    }
    if (m.sub === 'item') {
      if (it.count <= 0) return;
      const targets = K.members.filter((x) => x.alive && x.hp < x.max);
      if (targets.length <= 1) {
        cur.action = { type: 'item', itemId: it.id, targetId: targets.length ? targets[0].id : cur.id };
        m.sub = null; sfx.select(); K.activeIdx += 1; openCommandMenu(); return;
      }
      m.sub = 'target'; m.subIdx = 0; m.subItem = it.id;
      m.subList = targets.map((x) => ({ id: x.id, label: x.name + ' ' + x.hp + '/' + x.max }));
      sfx.select(); return;
    }
    if (m.sub === 'target') {
      cur.action = { type: 'item', itemId: m.subItem, targetId: it.id };
      m.sub = null; m.subItem = null; sfx.select();
      K.activeIdx += 1; openCommandMenu();
    }
  }

  // ------------------------------------------------------------ бой: экран атаки, удар
  function drawHeart(x, y, s, color) {
    // спрайт SOUL из DELTARUNE (s ~ 1.7-2.4 — размер как раньше)
    drawSoul(x, y, Math.round(s * 11), color === '#ffffff');
  }

  function drawAttackBoard() {
    const a = K.attack; if (!a) return;
    const cx = a.cx, cy = a.cy;
    ctx.strokeStyle = '#2ee62e'; ctx.lineWidth = 3;
    if (a.diamond) {
      ctx.beginPath();
      ctx.moveTo(cx, cy - a.half); ctx.lineTo(cx + a.half, cy); ctx.lineTo(cx, cy + a.half); ctx.lineTo(cx - a.half, cy);
      ctx.closePath(); ctx.stroke();
    } else {
      ctx.strokeRect(a.box.x - 1, a.box.y - 1, a.box.w + 2, a.box.h + 2);
    }
    // лужа — белое пятно с неровным краем
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    const steps = 30;
    for (let i = 0; i <= steps; i += 1) {
      const ang = i / steps * Math.PI * 2;
      const rr = a.pool.r * (1 + 0.07 * Math.sin(5 * ang + a.t * 5) + 0.045 * Math.sin(3 * ang - a.t * 3));
      const px = a.pool.x + Math.cos(ang) * rr;
      const py = a.pool.y + Math.sin(ang) * rr * 0.92;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    // капли-пули — спрайт пули из DELTARUNE
    for (const d of a.droplets) {
      let ang;
      if (d.mode === 2) ang = d.ang + Math.PI / 2;
      else ang = Math.atan2(d.vy || 0, d.vx || 1);
      const sz = Math.round(d.r * 4.6);
      if (SPR_OK) sprCenter('bullet_dot', d.x, d.y, sz, sz, ang + Math.PI / 2, 1);
      else {
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(ang);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(0, 0, d.r * 2.15, d.r * 0.95, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    // душа
    const soul = a.soul;
    const blink = soul.inv > 0 && Math.floor(K.now / 70) % 2 === 0;
    if (!blink) drawHeart(soul.x, soul.y, 1.9, soul.flash > 0 ? '#ffffff' : '#ff2a2a');
  }

  function drawFightBar() {
    const f = K.fight; if (!f) return;
    const bx = 170, by = 170, bw = 300, bh = 22;
    r(bx - 2, by - 2, bw + 4, bh + 4, '#ffffff');
    r(bx, by, bw, bh, '#1a0a20');
    const zw = Math.round(bw * 0.14);
    r(bx + (bw - zw) / 2, by, zw, bh, '#5a4a10');
    r(bx + bw / 2 - 1, by - 4, 2, bh + 8, '#ffe680');
    const p = clamp(f.t / f.dur, 0, 1);
    const fx = bx + Math.round((bw - 4) * p);
    r(fx, by - 6, 4, bh + 12, '#ffffff');
    ptext('НАЖМИ Z!', 320 - fontW('НАЖМИ Z!', 1.5) / 2, by - 22, '#ffd200', 1.5);
  }

  // ------------------------------------------------------------ заголовочное меню и финал
  const TITLE_RECTS = [];
  function drawTitle() {
    drawArena();
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(0,0,0,0.15)'); g.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // заголовок
    const title = 'КУЛЕРУН';
    const tw = fontW(title, 5);
    const tx = Math.round(320 - tw / 2);
    ptext(title, tx + 4, 104, '#12344e', 5);
    ptext(title, tx, 100, '#59c8ff', 5);
    const sub = 'БОЙ С ВОДОКУЛЕРОМ';
    ptext(sub, Math.round(320 - fontW(sub, 2) / 2), 160, '#9a8ab0', 2);
    // персонажи из DELTARUNE (атлас kulerun-sprites.png)
    if (SPR_OK) {
      const tn = K.now;
      spr('ralsei' + (Math.floor(tn / 190) % 7), 58, 300, 1.25);
      spr('susie' + (Math.floor(tn / 430) % 2), 124, 300, 1.25);
      spr('kris' + (Math.floor(tn / 150) % 6), 196, 300, 1.3);
      spr('cooler_blue', 540, 300, 2.6);
    }
    // сердце-украшение
    const hb = Math.floor(K.now / 500) % 2 === 0;
    if (hb) drawHeart(320, 192, 1.7, '#ff2a2a');
    // пункты меню
    TITLE_RECTS.length = 0;
    const items = [['play', 'ИГРАТЬ'], ['sound', soundOn ? 'ЗВУК: ВКЛ' : 'ЗВУК: ВЫКЛ']];
    const mx = 256;
    items.forEach((it, i) => {
      const y = 222 + i * 24;
      const sel = K.titleIdx === i;
      const hover = K.hover === i;
      if (sel || hover) heartCursor(mx - 18, y + 3);
      ptext(it[1], mx, y, sel || hover ? '#ffd200' : '#ffffff', 2);
      TITLE_RECTS.push({ x: mx - 24, y: y - 5, w: fontW(it[1], 2) + 34, h: 22, idx: i });
    });
    const hint = 'СТРЕЛКИ - ВЫБОР    Z / ENTER - ОК';
    ptext(hint, Math.round(320 - fontW(hint, 1.5) / 2), 332, '#6a5a80', 1.5);
  }

  function drawGameOver() {
    r(0, 0, W, H, '#000000');
    const t = 'GAME OVER';
    const tw = fontW(t, 4);
    ptext(t, Math.round(320 - tw / 2), 118, '#ffffff', 4);
    drawHeart(320, 182, 2.4, '#ff2a2a');
    const h = 'НАЖМИ Z ИЛИ КЛИКНИ';
    ptext(h, Math.round(320 - fontW(h, 1.5) / 2), 230, '#8a7a9a', 1.5);
  }

  function drawResultHint() {
    if (K.result) {
      const t = 'Z / КЛИК - В МЕНЮ';
      ptext(t, W - fontW(t, 1.5) - 12, 344, '#6a5a80', 1.5);
    }
  }

  // ------------------------------------------------------------ главный цикл
  function update(dt) {
    K.now += dt * 1000;
    const due = K.pending.filter((p) => p.at <= K.now);
    if (due.length) {
      K.pending = K.pending.filter((p) => p.at > K.now);
      for (const p of due) { try { p.fn(); } catch (e) { console.error('kulerun:', e); } }
    }
    if (K.dialogue.active) updateDialogue(dt);
    if (K.scene === 'fight' && K.fight) {
      K.fight.t += dt * 1000;
      if (K.fight.t >= K.fight.dur && !K.fight.pressed) {
        K.fight.pressed = true;
        resolveFight(0);
      }
    }
    if (K.scene === 'attack') updateAttack(dt);
    if (K.shake > 0) K.shake = Math.max(0, K.shake - dt * 20);
    if (K.flash > 0) K.flash = Math.max(0, K.flash - dt);
    if (K.floats.length) K.floats = K.floats.filter((f) => K.now - f.t0 < f.dur);
    if (K.slash) {
      K.slash.t += dt * 1000;
      if (K.slash.t >= K.slash.dur) K.slash = null;
    }
  }

  function resolveFight(acc) {
    const f = K.fight; if (!f) return;
    const m = f.member;
    K.fight = null;
    K.scene = 'busy';
    doFight(m, { acc });
  }

  function draw() {
    ctx.imageSmoothingEnabled = false;
    if (K.scene === 'title') { drawTitle(); return; }
    if (K.scene === 'gameover') { drawGameOver(); return; }
    ctx.save();
    if (K.shake > 0) ctx.translate(Math.round((Math.random() - 0.5) * K.shake), Math.round((Math.random() - 0.5) * K.shake * 0.6));
    drawArena();
    drawHeroesAndEnemy();
    drawFloats();
    drawBubble();
    drawEnemyStats();
    if (K.scene === 'attack') drawAttackBoard();
    drawTP();
    drawBottomHUD();
    if (K.scene === 'attack') {
      // пустое поле реплик
    } else if (K.scene === 'fight') {
      drawFightBar();
    } else if (K.scene === 'menu') {
      drawSubmenu();
    } else if (K.scene === 'dialogue' || K.scene === 'busy') {
      drawDialogueText();
      drawResultHint();
    }
    if (K.flash > 0) {
      ctx.fillStyle = 'rgba(255,255,255,' + (K.flash * 2.2).toFixed(2) + ')';
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }

  // ------------------------------------------------------------ ввод
  function canvasPos(e) {
    const rct = canvas.getBoundingClientRect();
    if (!rct.width || !rct.height) return { x: 0, y: 0 };
    return { x: (e.clientX - rct.left) * W / rct.width, y: (e.clientY - rct.top) * H / rct.height };
  }

  function titleActivate(idx) {
    if (idx === 0) {
      ensureAudio();
      sfx.start();
      K.titleIdx = 0;
      newBattle();
    } else if (idx === 1) {
      soundOn = !soundOn;
      if (soundOn) ensureAudio();
      sfx.move();
    }
  }

  function strikeFight() {
    const f = K.fight;
    if (!f || f.pressed) return;
    f.pressed = true;
    const p = clamp(f.t / f.dur, 0, 1);
    let acc = clamp(1 - Math.abs(p - 0.5) * 2, 0, 1);
    if (acc < 0.1) acc = 0;
    resolveFight(acc);
  }

  function closeSub() {
    if (K.menu && K.menu.sub) {
      if (K.menu.sub === 'target') { K.menu.sub = 'item'; K.menu.subIdx = 0; K.menu.subItem = null; }
      else K.menu.sub = null;
      sfx.move();
      return true;
    }
    return false;
  }

  function onKeyDown(e) {
    if (!K.visible) return;
    const k = e.code;
    K.keys[k] = true;
    if (k === 'KeyF' && !e.repeat) { toggleFullscreen(); return; }
    const handled = (() => {
      if (K.scene === 'title') {
        if (k === 'ArrowUp' || k === 'KeyW') { K.titleIdx = (K.titleIdx + TITLE_ITEMS.length - 1) % TITLE_ITEMS.length; sfx.move(); return true; }
        if (k === 'ArrowDown' || k === 'KeyS') { K.titleIdx = (K.titleIdx + 1) % TITLE_ITEMS.length; sfx.move(); return true; }
        if (k === 'Enter' || k === 'Space' || k === 'KeyZ') { titleActivate(K.titleIdx); return true; }
        return false;
      }
      if (K.scene === 'gameover') {
        if (k === 'Enter' || k === 'Space' || k === 'KeyZ') { goTitle(); return true; }
        return false;
      }
      if (K.scene === 'dialogue' || (K.scene === 'busy' && K.dialogue.active)) {
        if (k === 'Enter' || k === 'Space' || k === 'KeyZ') { advanceDialogue(); return true; }
        return false;
      }
      if (K.scene === 'fight') {
        if (k === 'Enter' || k === 'Space' || k === 'KeyZ') { strikeFight(); return true; }
        return k.startsWith('Arrow') || k === 'Space';
      }
      if (K.scene === 'attack') {
        return ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space'].includes(k);
      }
      if (K.scene === 'menu' && K.menu) {
        const m = K.menu;
        if (!m.sub) {
          if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'KeyD' || k === 'KeyS') { m.idx = (m.idx + 1) % CMD_LABELS.length; sfx.move(); return true; }
          if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'KeyA' || k === 'KeyW') { m.idx = (m.idx - 1 + CMD_LABELS.length) % CMD_LABELS.length; sfx.move(); return true; }
          if (k === 'Enter' || k === 'Space' || k === 'KeyZ') { onCommand(m.idx); return true; }
          return false;
        }
        const list = subList() || [];
        const n = list.length;
        if (!n) return false;
        if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'KeyD' || k === 'KeyS') { m.subIdx = (m.subIdx + 1) % n; sfx.move(); return true; }
        if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'KeyA' || k === 'KeyW') { m.subIdx = (m.subIdx - 1 + n) % n; sfx.move(); return true; }
        if (k === 'Enter' || k === 'Space' || k === 'KeyZ') { onSubPick(m.subIdx); return true; }
        if (k === 'Escape' || k === 'KeyX' || k === 'Backspace') { closeSub(); return true; }
        return false;
      }
      return false;
    })();
    if (handled) {
      e.preventDefault();
      if (k !== 'Escape') e.stopPropagation();
    }
    if (e.repeat) return;
  }

  function onCanvasClick(e) {
    if (!K.visible) return;
    ensureAudio();
    const pos = canvasPos(e);
    K.mouse.x = pos.x; K.mouse.y = pos.y;
    if (K.scene === 'title') {
      for (const rc of TITLE_RECTS) {
        if (pos.x >= rc.x && pos.x <= rc.x + rc.w && pos.y >= rc.y && pos.y <= rc.y + rc.h) { titleActivate(rc.idx); return; }
      }
      titleActivate(0);
      return;
    }
    if (K.scene === 'gameover') { goTitle(); return; }
    if (K.scene === 'dialogue' || (K.scene === 'busy' && K.dialogue.active)) { advanceDialogue(); return; }
    if (K.scene === 'fight') { strikeFight(); return; }
    if (K.scene === 'menu' && K.menu) {
      const m = K.menu;
      if (m.sub) {
        const rects = K.subRects || [];
        for (const rc of rects) {
          if (pos.x >= rc.x && pos.x <= rc.x + rc.w && pos.y >= rc.y && pos.y <= rc.y + rc.h) { m.subIdx = rc.idx; onSubPick(rc.idx); return; }
        }
        return;
      }
      const cur = currentMember();
      if (!cur) return;
      const slot = K.activeIdx;
      for (let i = 0; i < CMD_LABELS.length; i += 1) {
        const rc = cmdRect(i, SLOT_X[slot]);
        if (pos.x >= rc.x - 1 && pos.x <= rc.x + rc.w + 1 && pos.y >= rc.y - 1 && pos.y <= rc.y + rc.h + 1) {
          m.idx = i;
          onCommand(i);
          return;
        }
      }
    }
  }

  function onCanvasMove(e) {
    if (!K.visible) return;
    const pos = canvasPos(e);
    K.mouse.x = pos.x; K.mouse.y = pos.y;
    if (K.scene === 'title') {
      K.hover = -1;
      TITLE_RECTS.forEach((rc, i) => {
        if (pos.x >= rc.x && pos.x <= rc.x + rc.w && pos.y >= rc.y && pos.y <= rc.y + rc.h) K.hover = i;
      });
      canvas.style.cursor = K.hover >= 0 ? 'pointer' : 'default';
      return;
    }
    if (K.scene === 'menu' && K.menu) {
      const m = K.menu;
      if (m.sub) {
        const rects = K.subRects || [];
        for (const rc of rects) {
          if (pos.x >= rc.x && pos.x <= rc.x + rc.w && pos.y >= rc.y && pos.y <= rc.y + rc.h && m.subIdx !== rc.idx) m.subIdx = rc.idx;
        }
      } else {
        const slot = K.activeIdx;
        for (let i = 0; i < CMD_LABELS.length; i += 1) {
          const rc = cmdRect(i, SLOT_X[slot]);
          if (pos.x >= rc.x && pos.x <= rc.x + rc.w && pos.y >= rc.y && pos.y <= rc.y + rc.h && m.idx !== i) m.idx = i;
        }
      }
    }
    const clickable = K.scene === 'title' || K.scene === 'gameover' || K.scene === 'dialogue' || K.scene === 'menu' || K.scene === 'fight';
    canvas.style.cursor = clickable ? 'pointer' : 'default';
  }

  // ------------------------------------------------------------ жизненный цикл
  function loop(ts) {
    if (!K.visible) { K.raf = 0; return; }
    const dtRaw = K.last ? (ts - K.last) / 1000 : 0;
    K.last = ts;
    const dt = Math.min(0.05, Math.max(0, dtRaw));
    update(dt);
    draw();
    K.raf = requestAnimationFrame(loop);
  }

  function show() {
    K.visible = true;
    K.last = 0;
    if (!K.raf) K.raf = requestAnimationFrame(loop);
  }
  function hide() {
    K.visible = false; K.keys = {};
    if (document.fullscreenElement && document.fullscreenElement === gameWrap) { try { document.exitFullscreen(); } catch (e) { /* ok */ } }
  }
  function setVisible(v) { if (v) show(); else hide(); }

  // ------------------------------------------------------------ полный экран
  const gameWrap = canvas.parentElement;
  const fsBtn = document.getElementById('kulerun-fullscreen');
  function isFullscreen() { return !!document.fullscreenElement && document.fullscreenElement === gameWrap; }
  function updateFsBtn() {
    if (!fsBtn) return;
    fsBtn.textContent = isFullscreen() ? 'Выйти из полного экрана' : 'На весь экран';
    fsBtn.setAttribute('aria-pressed', isFullscreen() ? 'true' : 'false');
  }
  function toggleFullscreen() {
    if (!gameWrap) return;
    if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (e) { /* ok */ } return; }
    const req = gameWrap.requestFullscreen || gameWrap.webkitRequestFullscreen;
    if (!req) return;
    try {
      const res = req.call(gameWrap);
      if (res && res.catch) res.catch(() => {});
    } catch (e) { /* ok */ }
  }
  if (fsBtn) fsBtn.addEventListener('click', (e) => { e.preventDefault(); toggleFullscreen(); });
  canvas.addEventListener('dblclick', (e) => { e.preventDefault(); toggleFullscreen(); });
  document.addEventListener('fullscreenchange', () => {
    updateFsBtn();
    if (K.visible) { try { canvas.focus({ preventScroll: true }); } catch (e) { /* ok */ } }
  });
  updateFsBtn();

  function startBattle() { ensureAudio(); sfx.start(); newBattle(); }

  canvas.tabIndex = 0;
  canvas.addEventListener('click', onCanvasClick);
  canvas.addEventListener('mousemove', onCanvasMove);
  canvas.addEventListener('touchstart', (e) => {
    if (!e.touches.length) return;
    const t = e.touches[0];
    onCanvasClick({ clientX: t.clientX, clientY: t.clientY });
  }, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', (e) => { K.keys[e.code] = false; });
  window.addEventListener('blur', () => { K.keys = {}; });

  // начальное состояние: сразу меню в стиле DELTARUNE, бой — по кнопке ИГРАТЬ
  K.scene = 'title';
  K.visible = false;
  try { newBattle(); } catch (e) { /* ok */ }
  goTitle();
  K.dialogue.active = false;

  window.Kulerun = {
    show, hide, setVisible, startBattle, restartBattle: startBattle, goTitle,
    state: K, advanceDialogue, onCommand, onSubPick, strikeFight, titleActivate,
    tapKey: (code) => onKeyDown({ code, preventDefault() {}, stopPropagation() {}, repeat: false }),
    setKey: (code, down) => { K.keys[code] = !!down; },
    skip: () => { if (K.attack) K.attack.t = K.attack.dur - 0.05; },
    actListFor,
    toggleFullscreen,
    isFullscreen,
  };
})();

