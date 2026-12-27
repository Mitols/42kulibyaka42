/* Кулерун — одна битва с WATERCOOLER из DELTARUNE (фан-реализация, canvas 2D). */
(function () {
  'use strict';
  const W = 640, H = 360;
  const canvas = document.getElementById('kulerun-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const FONT = '"Courier New", ui-monospace, monospace';
  const r = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ------------------------------------------------------------ звук
  let audioCtx = null;
  let soundOn = true;
  const soundToggle = document.getElementById('kulerun-sound');
  if (soundToggle) {
    soundOn = soundToggle.checked;
    soundToggle.addEventListener('change', () => { soundOn = soundToggle.checked; if (soundOn) ensureAudio(); });
  }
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
    const osc = ac.createOscillator();
    const g = ac.createGain();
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
    talk() { tone(330, 0.07, 'triangle', 0.07); },
    slash() { noiseBurst(0.12, 0.15, 0, 1400); tone(900, 0.12, 'sawtooth', 0.05, 0, 220); },
    hit() { tone(180, 0.16, 'square', 0.11, 0, 70); noiseBurst(0.08, 0.09, 0, 500); },
    hurt() { noiseBurst(0.2, 0.14, 0, 300); tone(260, 0.22, 'sawtooth', 0.1, 0, 90); },
    heal() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.14, 'triangle', 0.08, i * 0.08)); },
    spare() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.16, 'square', 0.06, i * 0.09)); },
    win() { [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, 'square', 0.07, i * 0.1)); },
    over() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'sawtooth', 0.08, i * 0.22)); },
    plip() { tone(880, 0.03, 'sine', 0.025); },
  };

  // ------------------------------------------------------------ состояние
  const MAX_TP = 100;
  const ENEMY_MAX_HP = 1879;
  const K = {
    visible: false, started: false, raf: 0, last: 0, now: 0,
    scene: 'intro', keys: {}, pending: [], floats: [],
    members: [], activeIdx: 0, tp: 0, items: [],
    enemy: {}, actUnlocked: false, turns: 0, attacksDone: 0,
    dialogue: { lines: [], idx: 0, shown: 0, active: false, onDone: null },
    menu: null, fight: null, attack: null, slash: null,
    shake: 0, bubble: null, result: null,
    clickables: [], mouse: { x: -1, y: -1 },
  };

  function after(ms, fn) { K.pending.push({ at: K.now + ms, fn }); }

  function addFloat(x, y, text, color) {
    K.floats.push({ x, y, text, color: color || '#ffffff', t0: K.now, dur: 850 });
  }

  function bubble(text, ms) {
    K.bubble = { text, until: K.now + (ms || 1700) };
  }

  function say(lines, onDone) {
    K.dialogue = {
      lines: Array.isArray(lines) ? lines.slice() : [String(lines)],
      idx: 0, shown: 0, active: true, onDone: onDone || null,
    };
    K.scene = 'dialogue';
    K.menu = null; K.fight = null;
  }

  function updateDialogue(dt) {
    const d = K.dialogue;
    if (!d.active) return;
    const line = d.lines[d.idx] || '';
    if (d.shown < line.length) d.shown = Math.min(line.length, d.shown + dt * 46);
  }

  function advanceDialogue() {
    const d = K.dialogue;
    if (!d.active) return;
    const line = d.lines[d.idx] || '';
    if (d.shown < line.length) { d.shown = line.length; return; }
    d.idx += 1;
    d.shown = 0;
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
      { id: 'kris', name: 'KRIS', hp: 160, max: 160, color: '#3fd8e0', alive: true, defending: false, action: null, x: 66, feet: 116 },
      { id: 'susie', name: 'SUSIE', hp: 190, max: 190, color: '#ff5fe0', alive: true, defending: false, action: null, x: 66, feet: 178 },
      { id: 'ralsei', name: 'RALSEI', hp: 140, max: 140, color: '#57e36b', alive: true, defending: false, action: null, x: 66, feet: 240 },
    ];
    K.enemy = {
      name: 'WATERCOOLER', hp: ENEMY_MAX_HP, max: ENEMY_MAX_HP, at: 8, df: 0,
      mercy: 0, tired: false, spareable: false, pinkUntil: 0, x: 430, feet: 152,
    };
    K.items = [
      { id: 'burger', name: 'Darkburger', heal: 40, count: 3 },
      { id: 'choco', name: 'Choco Diamond', heal: 30, count: 2 },
    ];
    K.actUnlocked = false;
    K.turns = 0; K.attacksDone = 0;
    K.activeIdx = 0;
    K.floats = []; K.pending = []; K.bubble = null; K.slash = null;
    K.shake = 0; K.result = null; K.menu = null; K.fight = null; K.attack = null;
    K.dialogue = { lines: [], idx: 0, shown: 0, active: false, onDone: null };
    K.scene = 'dialogue';
    say(['* A strong aura emanates from the WATERCOOLER.'], () => beginTurn());
    bubble('Buble', 1500);
    sfx.talk();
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
    K.menu = { idx: 0, sub: null, cmds: ['FIGHT', 'ACT', 'ITEM', 'SPARE', 'DEFEND'] };
  }

  function chooseAction(action) {
    currentMember().action = action;
    K.activeIdx += 1;
    openCommandMenu();
  }

  // ------------------------------------------------------------ ход игрока
  let steps = [];
  function runSteps() {
    if (K.scene === 'win' || K.scene === 'lose') return;
    if (!steps.length) { startEnemyTurn(); return; }
    const fn = steps.shift();
    fn();
  }

  // Переписанная очередь действий: каждому участнику — своя функция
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
    if (act.type === 'fight') return doFight(m, act, () => runSteps());
    if (act.type === 'act') return doAct(m, act, () => runSteps());
    if (act.type === 'item') return doItem(m, act, () => runSteps());
    if (act.type === 'spare') return doSpare(m, act, () => runSteps());
    if (act.type === 'defend') {
      m.defending = true;
      K.tp = clamp(K.tp + 16, 0, MAX_TP);
      sfx.select();
      return say([`* ${m.name} defends.`], () => runSteps());
    }
    runSteps();
  }

  function applyEnemyDamage(dmg) {
    K.enemy.hp = Math.max(0, K.enemy.hp - dmg);
    addFloat(K.enemy.x + 46 + (Math.random() * 16 - 8), K.enemy.feet - 90, String(dmg), '#ffffff');
    K.shake = Math.max(K.shake, 6);
    K.enemy.hitUntil = K.now + 260;
    let tiredNow = false;
    if (!K.enemy.tired && K.enemy.hp <= K.enemy.max * 0.5 && K.enemy.hp > 0) {
      K.enemy.tired = true;
      tiredNow = true;
    }
    if (K.enemy.hp <= 0) { K.enemy.tired = true; K.enemy.spareable = true; K.enemy.mercy = 100; }
    return tiredNow;
  }

  function doFight(m, act, next) {
    K.scene = 'busy';
    K.slash = { t: 0, dur: 360, big: false, member: m };
    sfx.slash();
    after(110, () => { sfx.hit(); });
    let tiredNow = false;
    after(120, () => {
      const acc = act.acc;
      if (acc < 0.1) {
        addFloat(K.enemy.x + 40, K.enemy.feet - 90, 'MISS', '#b9c2ff');
        sfx.hurt();
      } else {
        const base = { kris: 64, susie: 98, ralsei: 36 }[m.id] || 40;
        const dmg = Math.max(1, Math.round(base * (0.62 + acc * 0.8)));
        tiredNow = applyEnemyDamage(dmg);
      }
    });
    after(560, () => {
      K.slash = null;
      if (K.enemy.hp <= 0) { finishBattle(false); return; }
      if (tiredNow) say(['* The WATERCOOLER looks tired.'], next);
      else next();
    });
  }

  function actCost(id) {
    if (id === 'rude') return 40;
    if (id === 'healprayer') return 32;
    if (id === 'pacify') return 16;
    return 0;
  }

  function doAct(m, act, next) {
    K.scene = 'busy';
    const id = act.id;
    const cost = actCost(id);
    if (cost > 0) K.tp = clamp(K.tp - cost, 0, MAX_TP);
    if (id === 'check') {
      bubble('Buble', 1200); sfx.talk();
      return say([
        '* You checked the WATERCOOLER...',
        '* AT 8  DF 0  —  ' + K.enemy.hp + '/' + K.enemy.max + ' HP.',
        '* The water was confirmed to be cool.',
      ], next);
    }
    if (id === 'beg') {
      bubble('Buble.', 1500); sfx.talk();
      K.actUnlocked = true;
      return say([
        '* KRIS begged for mercy.',
        '* ...But the WATERCOOLER shows no mercy.',
        '* (New ACTs: Act Cool, Flirt)',
      ], next);
    }
    if (id === 'actcool') {
      if (K.enemy.spareable) {
        bubble('Buble!', 1500); sfx.talk();
        return say(['* KRIS acted cool.', '* The WATERCOOLER is already full of MERCY.'], next);
      }
      bubble('Buble?', 1700); sfx.talk();
      const gain = K.enemy.tired ? 34 : 25;
      K.enemy.mercy = clamp(K.enemy.mercy + gain, 0, 100);
      addFloat(K.enemy.x + 52, K.enemy.feet - 106, '+' + gain + '% MERCY', '#ffe14d');
      const lines = ['* KRIS acted cool.', '* The WATERCOOLER looks impressed.'];
      if (K.enemy.mercy >= 100) {
        K.enemy.spareable = true;
        lines.push('* The WATERCOOLER is ready to be spared!');
        sfx.spare();
      }
      return say(lines, next);
    }
    if (id === 'flirt') {
      K.enemy.pinkUntil = K.now + 2400;
      bubble('Buble!', 1700); sfx.talk();
      return say(['* KRIS flirted with the WATERCOOLER.', '* The WATERCOOLER blushed pink.'], next);
    }
    if (id === 'threaten') {
      bubble('...', 1200); sfx.talk();
      return say(['* SUSIE threatened the WATERCOOLER.', "* It doesn't seem to care."], next);
    }
    if (id === 'compliment') {
      if (!K.enemy.spareable) {
        K.enemy.mercy = clamp(K.enemy.mercy + 10, 0, 100);
        addFloat(K.enemy.x + 52, K.enemy.feet - 106, '+10% MERCY', '#ffe14d');
        if (K.enemy.mercy >= 100) K.enemy.spareable = true;
      }
      bubble('Buble~', 1500); sfx.talk();
      const lines = ["* RALSEI complimented the WATERCOOLER's cool water.", '* The WATERCOOLER seems pleased.'];
      if (K.enemy.spareable) lines.push('* The WATERCOOLER is ready to be spared!');
      return say(lines, next);
    }
    if (id === 'pacify') {
      if (K.enemy.tired) {
        K.enemy.mercy = 100; K.enemy.spareable = true;
        bubble('...', 1500); sfx.spare();
        return say(['* RALSEI cast PACIFY.', '* The WATERCOOLER calmed down.'], next);
      }
      bubble('Buble', 1200); sfx.talk();
      return say(['* RALSEI cast PACIFY.', '* ...But nothing happened.'], next);
    }
    if (id === 'rude') {
      K.slash = { t: 0, dur: 460, big: true, member: m };
      sfx.slash();
      after(130, () => { sfx.hit(); });
      let tiredNow = false;
      after(150, () => {
        const dmg = Math.round(106 + Math.random() * 36);
        tiredNow = applyEnemyDamage(dmg);
      });
      after(660, () => {
        K.slash = null;
        if (K.enemy.hp <= 0) { finishBattle(false); return; }
        const lines = ['* SUSIE cast RUDE BUSTER!'];
        if (tiredNow) lines.push('* The WATERCOOLER looks tired.');
        say(lines, next);
      });
      return;
    }
    if (id === 'healprayer') {
      const alive = K.members.filter((x) => x.alive);
      alive.sort((a, b) => (a.hp / a.max) - (b.hp / b.max));
      const target = alive[0] || K.members[0];
      const before = target.hp;
      target.hp = Math.min(target.max, target.hp + 55);
      addFloat(target.x + 16, target.feet - 96, '+' + (target.hp - before), '#57e36b');
      sfx.heal();
      return say([
        '* RALSEI cast HEAL PRAYER.',
        '* ' + target.name + ' recovered ' + (target.hp - before) + ' HP.',
      ], next);
    }
    next();
  }

  function doItem(m, act, next) {
    K.scene = 'busy';
    const it = K.items.find((x) => x.id === act.itemId);
    const target = K.members.find((x) => x.id === act.targetId) || m;
    if (!it || it.count <= 0 || !target.alive) { next(); return; }
    it.count -= 1;
    const before = target.hp;
    target.hp = Math.min(target.max, target.hp + it.heal);
    const gained = target.hp - before;
    addFloat(target.x + 16, target.feet - 96, '+' + gained, '#57e36b');
    sfx.heal();
    say([
      '* ' + m.name + ' used the ' + it.name + '.',
      gained > 0 ? '* ' + target.name + ' recovered ' + gained + ' HP.' : '* ' + target.name + ' is already full of HP.',
    ], next);
  }

  function doSpare(m, act, next) {
    K.scene = 'busy';
    if (K.enemy.spareable) { finishBattle(true); return; }
    sfx.talk();
    say(['* ' + m.name + ' spared the WATERCOOLER.', "* ...But it's not ready to stop yet."], next);
  }

  // ------------------------------------------------------------ ход врага
  const BUBLE_WORDS = ['Buble', 'Booble', 'Bible', 'Babie', 'Bobie', 'Beble', 'Bubie', 'Bebie', 'Boble', 'Boobie'];

  function startEnemyTurn() {
    K.menu = null; K.fight = null; K.slash = null;
    K.dialogue.active = false;
    const num = K.attacksDone + 1;
    const variant = num === 1 ? 0 : (num % 2 === 0 ? 1 : 2);
    const bx = 152, by = 60, bw = 266, bh = 122;
    const cx = bx + bw / 2, cy = by + bh / 2;
    K.attack = {
      variant, t: 0, dur: 12.0,
      box: { x: bx, y: by, w: bw, h: bh }, cx, cy,
      soul: { x: cx, y: cy, inv: 0, flash: 0 },
      pool: { r: 6, x: cx, y: cy },
      droplets: [], spawnT: 0, spiralAng: Math.random() * Math.PI * 2,
      grazeT: 0, ended: false,
    };
    K.scene = 'enemyturn';
    K.bubble = { text: BUBLE_WORDS[Math.floor(Math.random() * BUBLE_WORDS.length)], until: K.now + 2200 };
    sfx.talk();
  }

  function endEnemyTurn() {
    K.attack = null;
    K.attacksDone += 1;
    for (const m of K.members) m.defending = false;
    if (!K.members.some((m) => m.alive)) { K.scene = 'gameover'; K.result = { spared: false, t: 0 }; sfx.over(); return; }
    beginTurn();
  }

  function updateAttack(dt) {
    const a = K.attack;
    if (!a) return;
    a.t += dt;
    const box = a.box, cx = a.cx, cy = a.cy;
    const soul = a.soul;

    let dx = 0, dy = 0;
    if (K.keys.ArrowLeft || K.keys.KeyA) dx -= 1;
    if (K.keys.ArrowRight || K.keys.KeyD) dx += 1;
    if (K.keys.ArrowUp || K.keys.KeyW) dy -= 1;
    if (K.keys.ArrowDown || K.keys.KeyS) dy += 1;
    if (dx && dy) { dx *= 0.7071; dy *= 0.7071; }
    soul.x += dx * 122 * dt;
    soul.y += dy * 122 * dt;
    soul.x = clamp(soul.x, box.x + 7, box.x + box.w - 7);
    soul.y = clamp(soul.y, box.y + 7, box.y + box.h - 7);
    soul.inv = Math.max(0, soul.inv - dt);
    soul.flash = Math.max(0, soul.flash - dt);

    // пул: растёт, во 2-й вариации качается влево-вправо
    const poolCap = 36;
    a.pool.r = Math.min(poolCap, a.pool.r + dt * 1.9);
    if (a.variant === 1) a.pool.x = cx + Math.sin(a.t * 1.35) * 52;
    else if (a.variant === 2) a.pool.x = cx + Math.sin(a.t * 0.8) * 14;
    else a.pool.x = cx;
    a.pool.y = cy;

    // спавн капель
    a.spawnT -= dt;
    if (a.spawnT <= 0 && a.t < a.dur - 1.2) {
      a.spawnT = 0.135 + Math.random() * 0.075;
      if (a.variant === 2) {
        a.spiralAng += 0.45;
        const ang = a.spiralAng + Math.random() * 0.5;
        const rad = 132;
        a.droplets.push({
          mode: 2, ang, rad, angSpeed: 1.15, radSpeed: 58 + Math.random() * 20,
          x: a.pool.x + Math.cos(ang) * rad * 0.86, y: a.pool.y + Math.sin(ang) * rad,
          r: 3.6 + Math.random() * 1.4,
        });
      } else {
        const side = Math.floor(Math.random() * 4);
        let x, y;
        if (side === 0) { x = box.x + Math.random() * box.w; y = box.y - 12; }
        else if (side === 1) { x = box.x + Math.random() * box.w; y = box.y + box.h + 12; }
        else if (side === 2) { x = box.x - 12; y = box.y + Math.random() * box.h; }
        else { x = box.x + box.w + 12; y = box.y + Math.random() * box.h; }
        // обрезаем старт по всплывающей рамке? нет: капли появляются вокруг поля
        a.droplets.push({
          mode: 0, x, y, r: 3.6 + Math.random() * 1.4,
          speed: 58 + Math.random() * 26,
        });
      }
    }

    // движение капель
    for (let i = a.droplets.length - 1; i >= 0; i -= 1) {
      const d = a.droplets[i];
      if (d.mode === 2) {
        d.ang += d.angSpeed * dt;
        d.rad -= d.radSpeed * dt;
        d.x = a.pool.x + Math.cos(d.ang) * d.rad * 0.86;
        d.y = a.pool.y + Math.sin(d.ang) * d.rad;
        if (d.rad <= a.pool.r * 0.7) { a.pool.r = Math.min(poolCap, a.pool.r + 0.11); a.droplets.splice(i, 1); continue; }
      } else {
        const tx = a.pool.x, ty = a.pool.y;
        const vx = tx - d.x, vy = ty - d.y;
        const dist = Math.hypot(vx, vy) || 1;
        if (dist <= a.pool.r * 0.7 + d.r) { a.droplets.splice(i, 1); continue; }
        d.x += (vx / dist) * d.speed * dt;
        d.y += (vy / dist) * d.speed * dt;
      }
    }

    // столкновения: пул и капли
    let hit = false;
    if (Math.hypot(soul.x - a.pool.x, soul.y - a.pool.y) < a.pool.r + 1) hit = true;
    if (!hit) {
      for (const d of a.droplets) {
        if (Math.hypot(soul.x - d.x, soul.y - d.y) < d.r + 4) { hit = true; break; }
      }
    }
    if (hit && soul.inv <= 0) {
      soul.inv = 0.9;
      soul.flash = 0.22;
      damageParty();
    }

    // грейз: немного TP за близость к каплям
    if (soul.inv <= 0) {
      let grazing = false;
      for (const d of a.droplets) {
        const dist = Math.hypot(soul.x - d.x, soul.y - d.y);
        if (dist < d.r + 22 && dist > d.r + 5) { grazing = true; break; }
      }
      if (!grazing && Math.hypot(soul.x - a.pool.x, soul.y - a.pool.y) < a.pool.r + 24 && Math.hypot(soul.x - a.pool.x, soul.y - a.pool.y) > a.pool.r + 2) grazing = true;
      if (grazing) {
        a.grazeT += dt;
        if (a.grazeT >= 0.24) { a.grazeT = 0; K.tp = clamp(K.tp + 1, 0, MAX_TP); }
      } else {
        a.grazeT = 0;
      }
    }

    if (!a.ended && a.t >= a.dur) {
      a.ended = true;
      if (!K.members.some((m) => m.alive)) { K.scene = 'gameover'; K.result = { spared: false, t: 0 }; sfx.over(); return; }
      after(200, () => { if (K.scene === 'enemyturn' && K.attack === a) endEnemyTurn(); });
    }
  }

  function damageParty() {
    const base = 5 + Math.floor(Math.random() * 4);
    let anyAlive = false;
    for (const m of K.members) {
      if (!m.alive) continue;
      const d = m.defending ? Math.max(1, Math.ceil(base / 2)) : base;
      m.hp = Math.max(0, m.hp - d);
      addFloat(m.x + 22, m.feet - 58, '-' + d, '#ff5a5a');
      if (m.hp <= 0) { m.alive = false; m.action = null; }
      else anyAlive = true;
    }
    sfx.hurt();
    K.shake = Math.max(K.shake, 4);
    if (!anyAlive) {
      const a = K.attack;
      if (a) a.ended = true;
      after(700, () => { if (K.scene === 'enemyturn') { K.attack = null; K.scene = 'gameover'; K.result = { spared: false, t: 0 }; sfx.over(); } });
    }
  }

  // ------------------------------------------------------------ победа/поражение
  function finishBattle(spared) {
    K.attack = null; K.menu = null; K.fight = null; K.slash = null;
    K.dialogue.active = false;
    K.pending = [];
    K.result = { spared: !!spared, t: 0 };
    K.scene = 'victory';
    if (spared) sfx.spare(); else sfx.win();
  }

  // ------------------------------------------------------------ отрисовка
  const PIXFONT = '"Lucida Console", "Courier New", monospace';
  function txt(text, x, y, size, color, align, weight) {
    ctx.font = `${weight || 'bold'} ${size}px ${PIXFONT}`;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function drawArena() {
    ctx.fillStyle = '#050108'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(150, 20, 120, 0.35)'; ctx.lineWidth = 1;
    for (let i = 0; i <= 16; i += 1) {
      const x = 40 + i * 36;
      ctx.beginPath(); ctx.moveTo(x, 34); ctx.lineTo(x + (i - 8) * 9, 252); ctx.stroke();
    }
    for (let j = 0; j < 8; j += 1) {
      const y = 34 + j * j * 3.4 + j * 5;
      ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(W - 30, y); ctx.stroke();
    }
    // тёмная рамка арены
    r(0, 0, W, 30, '#050108');
    r(0, 30, W, 1, '#4a0f55');
  }

  function drawKris(x, feet, t, hurt) {
    const s = 2.5, oy = feet - 78;
    const px = (dx, dy, w, h, c) => r(x + dx * s, oy + dy * s, w * s, h * s, c);
    px(10, 0, 12, 4, '#1a2140'); px(8, 4, 16, 8, '#1a2140'); px(9, 12, 14, 3, '#1a2140');
    px(9, 14, 3, 8, '#1a2140'); px(22, 14, 3, 8, '#1a2140');
    px(12, 9, 12, 9, '#e8c9a8');
    px(14, 12, 2, 2, '#0b1020'); px(20, 12, 2, 2, '#0b1020');
    px(10, 18, 16, 12, '#2a3550'); px(8, 20, 4, 12, '#151c30'); px(24, 20, 4, 12, '#151c30');
    px(12, 30, 5, 6, '#1a2140'); px(19, 30, 5, 6, '#1a2140');
    px(11, 36, 7, 2, '#0d1222'); px(18, 36, 7, 2, '#0d1222');
    px(0, 20, 8, 2, '#3fd8e0'); px(0, 20, 2, 6, '#3fd8e0');
    // меч
    px(27, 10, 2, 16, '#fff0c8'); px(26, 8, 4, 3, '#ffd36b');
    if (hurt) { ctx.globalAlpha = 0.5; r(x, oy, 28 * s, 38 * s, '#ff2a3a'); ctx.globalAlpha = 1; }
  }

  function drawSusie(x, feet, t, hurt) {
    const s = 2.5, oy = feet - 78;
    const px = (dx, dy, w, h, c) => r(x + dx * s, oy + dy * s, w * s, h * s, c);
    px(10, 0, 16, 5, '#6a1f7a'); px(7, 5, 22, 8, '#6a1f7a'); px(7, 13, 7, 22, '#6a1f7a');
    px(14, 8, 12, 9, '#b886e0'); px(16, 12, 3, 2, '#ffe14d'); px(21, 12, 2, 2, '#ffe14d');
    px(15, 16, 9, 2, '#3a1020'); px(22, 15, 2, 2, '#fff');
    px(10, 18, 18, 14, '#2a1438'); px(8, 20, 5, 12, '#4a1f5e'); px(25, 20, 5, 12, '#4a1f5e');
    px(12, 32, 6, 6, '#2a1438'); px(20, 32, 6, 6, '#2a1438');
    px(11, 38, 8, 2, '#1a0c22'); px(19, 38, 8, 2, '#1a0c22');
    px(28, 8, 2, 18, '#c0c0d0'); px(26, 6, 9, 6, '#d0d0e0');
    if (hurt) { ctx.globalAlpha = 0.5; r(x, oy, 32 * s, 40 * s, '#ff2a3a'); ctx.globalAlpha = 1; }
  }

  function drawRalsei(x, feet, t, hurt) {
    const s = 2.5, oy = feet - 78;
    const px = (dx, dy, w, h, c) => r(x + dx * s, oy + dy * s, w * s, h * s, c);
    px(11, 0, 12, 5, '#1d6b45'); px(9, 4, 16, 3, '#1d6b45');
    px(10, 8, 3, 5, '#1d6b45'); px(21, 8, 3, 5, '#1d6b45');
    px(12, 7, 12, 10, '#f2f2f2'); px(14, 10, 3, 2, '#111'); px(20, 10, 3, 2, '#111');
    px(15, 14, 6, 2, '#b0b0b0');
    px(13, 9, 5, 4, '#7be0ff'); px(20, 9, 5, 4, '#7be0ff');
    px(12, 17, 13, 4, '#ff8fb8'); px(17, 21, 4, 9, '#ff8fb8');
    px(9, 20, 19, 12, '#2e8b57'); px(8, 30, 6, 8, '#246b45'); px(24, 30, 6, 8, '#246b45');
    px(12, 38, 5, 3, '#1f5c3d'); px(20, 38, 5, 3, '#1f5c3d');
    if (hurt) { ctx.globalAlpha = 0.5; r(x, oy, 28 * s, 40 * s, '#ff2a3a'); ctx.globalAlpha = 1; }
  }

  function drawWatercooler(x, feet, t, opts) {
    const o = opts || {};
    const s = 2.9;
    const ox = x + (o.hit ? Math.round((Math.random() - 0.5) * 8) : 0);
    const oy = feet - 92 + Math.round(Math.sin(t * 0.004) * 2);
    const px = (dx, dy, w, h, c) => r(ox + dx * s, oy + dy * s, w * s, h * s, c);
    const pink = !!o.pink;
    const water = pink ? '#ff7fd0' : '#3b9be0', waterL = pink ? '#ffc4ea' : '#9fe0f6', waterD = pink ? '#c94f9e' : '#2a6fa8';
    const body = '#cfd0e2', bodyD = '#8a8ca6', bodyL = '#f0f0fa', outline = '#3e4058';
    // бак
    px(6, 0, 12, 2, outline); px(5, 2, 14, 12, outline); px(6, 14, 12, 4, outline);
    px(7, 3, 10, 10, water); px(8, 4, 8, 2, waterL); px(8, 8, 8, 2, waterL); px(8, 11, 8, 2, waterL);
    px(6, 15, 12, 2, waterD);
    // корпус
    px(3, 18, 18, 24, outline); px(4, 19, 16, 22, body);
    px(4, 19, 2, 22, bodyL); px(18, 19, 2, 22, bodyD);
    // панель с краниками (глазки)
    px(8, 24, 9, 7, outline); px(9, 25, 7, 5, '#e9e9f4');
    px(10, 26, 2, 2, '#e04040'); px(14, 26, 2, 2, '#4090e0');
    px(11, 28, 1, 2, outline); px(14, 28, 1, 2, outline);
    // нижняя часть
    px(6, 33, 13, 9, outline); px(7, 34, 11, 7, '#b9bbd2'); px(9, 36, 7, 3, '#8a8ca6');
    // боковая колонка с краником
    px(24, 10, 7, 26, outline); px(25, 11, 5, 24, body); px(25, 11, 2, 24, bodyL);
    px(26, 13, 3, 5, water); px(26, 15, 3, 1, waterL); px(27, 18, 1, 3, waterD);
    px(24, 8, 7, 2, outline); px(27, 2, 1, 6, waterD);
    // бачок для стаканов
    px(26, 26, 4, 10, outline); px(27, 27, 2, 8, '#f0f0fa');
    if (o.hit) { ctx.globalAlpha = 0.55; r(ox, oy, 32 * s, 44 * s, '#ffffff'); ctx.globalAlpha = 1; }
    if (o.spareable) {
      const yy = oy - 12 + Math.sin(t * 0.008) * 3;
      txt('*', ox + 56, yy, 16, '#ffe14d', 'center');
    }
  }

  function drawSceneActors() {
    const t = K.now;
    const hurtIds = K.hurtUntil || {};
    for (const m of K.members) {
      if (!m.alive) continue;
      const hurt = (hurtIds[m.id] || 0) > t;
      const bob = m.defending ? Math.round(Math.sin(t * 0.01) * 2) : 0;
      const y = m.feet + bob;
      if (m.id === 'kris') drawKris(m.x, y, t, hurt);
      else if (m.id === 'susie') drawSusie(m.x, y, t, hurt);
      else drawRalsei(m.x, y, t, hurt);
    }
    if (K.slash) {
      const p = clamp(K.slash.t / K.slash.dur, 0, 1);
      const sx = 380, sy = 96 + (K.slash.big ? 20 : 0);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-0.9 + p * 1.9);
      ctx.globalAlpha = 1 - p * 0.6;
      ctx.fillStyle = '#fff4d0'; ctx.fillRect(-90, -6, 180, 12);
      ctx.fillStyle = '#ffd36b'; ctx.fillRect(-90, -6, 180, 4);
      ctx.restore();
      ctx.globalAlpha = 1;
    }
    drawWatercooler(K.enemy.x, K.enemy.feet, t, {
      pink: t < K.enemy.pinkUntil,
      hit: t < (K.enemy.hitUntil || 0),
      spareable: K.enemy.spareable,
    });
  }

  function drawTP() {
    // как в DELTARUNE: T P 0 % и косой красный столбик
    const x = 46, top = 60, bot = 186;
    txt('T', x, top, 15, '#ffffff');
    txt('P', x, top + 15, 15, '#ffffff');
    txt(Math.round(K.tp) + '%', x - 2, top + 46, 14, '#ffffff');
    const lean = 16;
    ctx.fillStyle = '#7a1622';
    ctx.beginPath();
    ctx.moveTo(x + lean, top + 60); ctx.lineTo(x + lean + 26, top + 60); ctx.lineTo(x + 26, bot); ctx.lineTo(x, bot); ctx.closePath(); ctx.fill();
    const gap = 2;
    const hMax = bot - (top + 60);
    const h = Math.max(0, hMax * (K.tp / MAX_TP));
    if (h > 1) {
      ctx.fillStyle = '#e03a2a';
      const sy = top + 60 + (hMax - h);
      const sl = lean * (1 - (h / hMax));
      ctx.beginPath();
      ctx.moveTo(x + lean - sl, sy); ctx.lineTo(x + lean + 26 - sl, sy); ctx.lineTo(x + 26, bot); ctx.lineTo(x, bot); ctx.closePath(); ctx.fill();
      if (h < hMax) {
        ctx.fillStyle = '#7a1622';
        ctx.fillRect(x + lean - sl - 2, sy - gap, 30, gap);
      }
    }
  }

  function drawPartyHUD() {
    const base = 232;
    drawMiniHuds();
  }

  // мини-панели участников: справа сверху — неактивные, внизу — активный с командами
  const MINI = { x: 520, y: 58, w: 116, h: 34, gap: 4 };

  function drawMiniHuds() {
    const cur = K.members[K.activeIdx] || K.members[0];
    const others = K.members.filter((m) => m !== cur);
    others.forEach((m, i) => {
      const x = MINI.x, y = MINI.y + i * (MINI.h + MINI.gap);
      r(x, y, MINI.w, MINI.h, 'rgba(8, 4, 12, 0.86)');
      ctx.strokeStyle = m.alive ? '#ffffff' : '#444';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 1, y + 1, MINI.w - 2, MINI.h - 2);
      const ic = m.id === 'susie' ? drawSusieIcon : drawRalseiIcon;
      ic(x + 6, y + 3);
      txt(m.name, x + 44, y + 15, 12, '#ffffff');
      const col = m.id === 'susie' ? '#ff5fe0' : '#57e36b';
      const bgc = m.id === 'susie' ? '#3a1038' : '#12301c';
      r(x + 44, y + 21, 64, 6, bgc);
      r(x + 44, y + 21, Math.round(64 * m.hp / m.max), 6, col);
      if (!m.alive) { r(x, y, MINI.w, MINI.h, 'rgba(0,0,0,0.55)'); }
      if (K.scene === 'menu' && K.menu && K.menu.idx === i + 1) {
        // ожидает своей очереди: рамка подсвечена
        ctx.strokeStyle = '#ffd200'; ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, MINI.w - 2, MINI.h - 2);
      }
    });
  }

  // нижняя панель активного участника с командами
  function drawActiveBar() {
    const cur = K.members[K.activeIdx] || K.members[0];
    if (!cur) return;
    r(0, 232, W, 128, '#000000');
    const x = 12, y = 232, w = 616, h = 44;
    ctx.strokeStyle = '#3fd8e0'; ctx.lineWidth = 2;
    ctx.strokeRect(x, y + 1, w, h);
    const ic = cur.id === 'kris' ? drawKrisIcon : cur.id === 'susie' ? drawSusieIcon : drawRalseiIcon;
    ic(x + 8, y + 8);
    txt(cur.name, x + 50, y + 24, 16, '#ffffff');
    txt('HP', x + 118, y + 24, 10, '#ffffff');
    const col = cur.id === 'kris' ? '#35d6e8' : cur.id === 'susie' ? '#ff5fe0' : '#57e36b';
    const bgc = cur.id === 'kris' ? '#1a3a44' : cur.id === 'susie' ? '#3a1038' : '#12301c';
    r(x + 136, y + 15, 120, 9, bgc);
    r(x + 136, y + 15, Math.round(120 * cur.hp / cur.max), 9, col);
    txt(cur.hp + ' / ' + cur.max, x + 264, y + 24, 12, '#ffffff');
    // команды
    const cw = 38, ch = 38, gap = 3;
    const show = K.scene === 'menu' && K.menu && !K.menu.sub;
    const bx0 = w + 16 - 5 * (cw + gap) - 8;
    CMD_LIST.forEach((c, i) => {
      const bx = bx0 + i * (cw + gap);
      const sel = show && K.menu.idx === i;
      r(bx, y + 3, cw, ch, sel ? '#ffd200' : '#2a1a34');
      r(bx + 2, y + 5, cw - 4, ch - 4, sel ? '#f7c200' : '#120a1c');
      drawCmdIcon(c, bx + cw / 2, y + 3 + ch / 2, sel ? '#1a0a20' : (show ? '#ffd200' : '#5c4a6e'));
      if (sel) txt(c, bx + cw / 2, y + 3 + ch + 10, 9, '#ffd200', 'center');
    });
  }

  function drawKrisIcon(x, y) {
    r(x, y + 6, 28, 22, '#35d6e8'); r(x + 4, y + 2, 20, 10, '#35d6e8');
    r(x + 6, y + 12, 5, 3, '#0b1020'); r(x + 17, y + 12, 5, 3, '#0b1020');
    r(x + 11, y + 19, 8, 2, '#0b1020');
  }
  function drawSusieIcon(x, y) {
    r(x + 2, y + 8, 28, 20, '#ff5fe0'); r(x, y + 2, 12, 22, '#b82aa8'); r(x + 18, y + 2, 12, 8, '#ff5fe0');
    r(x + 12, y + 10, 14, 6, '#fff'); r(x + 19, y + 12, 4, 3, '#3a1020'); r(x + 13, y + 14, 5, 1, '#3a1020');
  }
  function drawRalseiIcon(x, y) {
    r(x + 4, y + 6, 22, 18, '#f2f2f2'); r(x + 2, y, 26, 8, '#1d6b45');
    r(x + 8, y + 8, 5, 4, '#7be0ff'); r(x + 17, y + 8, 5, 4, '#7be0ff');
    r(x + 11, y + 18, 8, 2, '#b0b0b0');
  }

  function drawTopBar() {
    // имя врага и HP сверху как в бою
    const e = K.enemy;
    // имя врага и HP — над врагом, подальше от мини-панелей
    const ex = 470, ey = 12;
    txt(e.name, ex, ey, 11, '#ffffff', 'center');
    const w = 150, x = ex - w / 2, y = ey + 4;
    r(x - 2, y - 2, w + 4, 10, '#000'); r(x, y, w, 6, '#7a1622'); r(x, y, Math.round(w * e.hp / e.max), 6, '#e04a5a');
    txt(e.hp + ' / ' + e.max, ex, ey + 22, 9, '#ffffff', 'center');
    const pct = Math.round(e.mercy);
    txt('MERCY ' + pct + '%', ex, ey + 34, 9, pct >= 100 ? '#ffe14d' : '#c9a6ff', 'center');
    if (e.spareable) txt('* READY', ex, ey + 45, 9, '#ffe14d', 'center');
  }

  function drawBubble() {
    if (!K.bubble || K.bubble.until < K.now) return;
    const b = K.bubble;
    const x = 470, y = 56;
    ctx.font = 'bold 13px ' + PIXFONT;
    const w = ctx.measureText(b.text).width + 18;
    r(x - w / 2, y - 16, w, 22, '#ffffff');
    r(x - w / 2 + 8, y + 6, 8, 8, '#ffffff');
    txt(b.text, x, y, 13, '#1a0a20', 'center');
  }

  function drawFloats() {
    for (const f of K.floats) {
      const p = clamp((K.now - f.t0) / f.dur, 0, 1);
      if (p >= 1) continue;
      ctx.globalAlpha = 1 - p * p;
      txt(f.text, f.x, f.y - p * 34, 15, f.color, 'center');
      ctx.globalAlpha = 1;
    }
  }

  function drawEnemyTurn() {
    const a = K.attack; if (!a) return;
    const box = a.box;
    // поле
    ctx.fillStyle = '#000000'; ctx.fillRect(box.x, box.y, box.w, box.h);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.strokeRect(box.x - 1.5, box.y - 1.5, box.w + 3, box.h + 3);
    ctx.strokeStyle = '#8a3aa0'; ctx.lineWidth = 1; ctx.strokeRect(box.x + 4, box.y + 4, box.w - 8, box.h - 8);

    ctx.save();
    ctx.beginPath(); ctx.rect(box.x + 3, box.y + 3, box.w - 6, box.h - 6); ctx.clip();
    // пул воды
    ctx.fillStyle = 'rgba(60, 140, 255, 0.55)';
    ctx.beginPath(); ctx.arc(a.pool.x, a.pool.y, a.pool.r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(170, 220, 255, 0.85)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(a.pool.x, a.pool.y, Math.max(2, a.pool.r - 1), 0, Math.PI * 2); ctx.stroke();
    // блик-волна
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath(); ctx.ellipse(a.pool.x - a.pool.r * 0.3, a.pool.y - a.pool.r * 0.35, a.pool.r * 0.28, a.pool.r * 0.16, -0.5, 0, Math.PI * 2); ctx.fill();
    // капли
    for (const d of a.droplets) {
      ctx.fillStyle = '#7fd0ff';
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8f8ff';
      ctx.beginPath(); ctx.arc(d.x - d.r * 0.3, d.y - d.r * 0.3, d.r * 0.4, 0, Math.PI * 2); ctx.fill();
    }
    // душа
    const soul = a.soul;
    const col = soul.flash > 0 ? '#ffffff' : '#ff2a3a';
    drawSoul(soul.x, soul.y, col);
    ctx.restore();
    // рамка поверх (чтобы капли обрезались)
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.strokeRect(box.x - 1.5, box.y - 1.5, box.w + 3, box.h + 3);
  }

  function drawSoul(x, y, col) {
    const s = 1.9;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x, y + 5 * s);
    ctx.bezierCurveTo(x - 7 * s, y + 1 * s, x - 6 * s, y - 5 * s, x - 2.6 * s, y - 4.2 * s);
    ctx.quadraticCurveTo(x, y - 3.6 * s, x, y - 2 * s);
    ctx.quadraticCurveTo(x, y - 3.6 * s, x + 2.6 * s, y - 4.2 * s);
    ctx.bezierCurveTo(x + 6 * s, y - 5 * s, x + 7 * s, y + 1 * s, x, y + 5 * s);
    ctx.closePath(); ctx.fill();
  }

  // ------------------------------------------------------------ панель команд и подменю
  const CMD_LIST = ['FIGHT', 'ACT', 'ITEM', 'SPARE', 'DEFEND'];

  function drawCmdIcon(c, cx, cy, col) {
    ctx.save(); ctx.translate(cx, cy);
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2; ctx.lineCap = 'butt';
    if (c === 'FIGHT') {
      ctx.beginPath(); ctx.moveTo(-6, 7); ctx.lineTo(7, -6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, -8); ctx.lineTo(8, -4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-7, 3); ctx.lineTo(-3, 7); ctx.stroke();
    } else if (c === 'ACT') {
      ctx.strokeRect(-7, -5, 14, 10);
      ctx.fillRect(-5, -3, 2, 2); ctx.fillRect(-1, -3, 2, 2); ctx.fillRect(3, -3, 2, 2);
    } else if (c === 'ITEM') {
      ctx.beginPath(); ctx.moveTo(-6, -1); ctx.lineTo(-2, -6); ctx.lineTo(4, -7); ctx.lineTo(7, -2); ctx.lineTo(3, 1); ctx.lineTo(0, 1); ctx.lineTo(0, 7); ctx.lineTo(-5, 7); ctx.lineTo(-5, 1); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(2, -3, 1.2, 0, 6.3); ctx.fill();
    } else if (c === 'SPARE') {
      ctx.beginPath(); ctx.moveTo(-7, -5); ctx.lineTo(0, 5); ctx.lineTo(7, -5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-3, -5); ctx.lineTo(0, 1); ctx.lineTo(3, -5); ctx.stroke();
    } else if (c === 'DEFEND') {
      ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(7, -4); ctx.lineTo(5, 4); ctx.lineTo(0, 8); ctx.lineTo(-5, 4); ctx.lineTo(-7, -4); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(-1, 3); ctx.lineTo(4, -2); ctx.stroke();
    }
    ctx.restore();
  }

  function actListFor(m) {
    if (m.id === 'kris') {
      return [
        { id: 'check', label: 'Check' },
        { id: 'beg', label: 'Beg for Mercy' },
        ...(K.actUnlocked ? [{ id: 'actcool', label: 'Act Cool' }, { id: 'flirt', label: 'Flirt' }] : []),
      ];
    }
    if (m.id === 'susie') return [{ id: 'threaten', label: 'Threaten' }, { id: 'rude', label: 'RUDE BUSTER', tp: 40 }];
    return [{ id: 'compliment', label: 'Compliment' }, { id: 'pacify', label: 'PACIFY', tp: 16 }, { id: 'healprayer', label: 'HEAL PRAYER', tp: 32 }];
  }

  // Слой подменю (ACT / ITEM / выбор цели) рисуется поверх нижней панели как чёрный лист со списком
  function subList() {
    const m = K.menu;
    const cur = K.members[K.activeIdx];
    if (!m || !m.sub) return null;
    if (m.sub === 'act') return actListFor(cur || K.members[0]);
    if (m.sub === 'item') return K.items;
    return m.subList || [];
  }

  function subLabel(m, item) {
    if (m.sub === 'item') return `${item.name}  x${item.count}`;
    if (m.sub === 'act') return item.label + (item.tp ? '   ' + item.tp + ' TP' : '');
    return item.label;
  }

  // прямоугольники пунктов подменю (для мыши) — согласованы с отрисовкой
  function subRect(i) {
    const m = K.menu;
    const top = 246;
    const lh = 20;
    const bx = 30, bw = 250;
    return { x: bx, y: top + i * lh, w: bw, h: lh };
  }

  function drawSubmenu() {
    const m = K.menu;
    if (!m || !m.sub || K.scene !== 'menu') return;
    const list = subList() || [];
    // чёрный лист на месте нижней панели
    r(0, 232, W, 128, '#000000');
    r(0, 232, W, 2, '#ffffff');
    const x0 = 40, top = 262, lh = 20;
    if (!list.length) {
      txt('* (Nothing here)', x0, top, 14, '#888888');
      return;
    }
    list.forEach((it, i) => {
      const y = top + i * lh;
      const sel = m.subIdx === i;
      const label = subLabel(m, it);
      const disabled = (m.sub === 'item' && it.count <= 0) || (m.sub === 'act' && it.tp && it.tp > K.tp);
      if (sel) {
        r(24, y - 14, 420, 19, 'rgba(255, 210, 0, 0.18)');
        txt('* ' + label, x0, y, 14, disabled ? '#8a7a40' : '#ffd200');
        txt('❖', 18, y, 12, '#ffd200');
      } else {
        txt('  ' + label, x0, y, 14, disabled ? '#5a5a66' : '#ffffff');
      }
    });
  }

  // ------------------------------------------------------------ ввод и главный цикл
  const MENU_X = 10, MENU_Y = 264, BTN_W = 38, BTN_H = 44, BTN_GAP = 3;
  const SUB_X = 10 + 5 * (BTN_W + BTN_GAP) - 1; // не используется

  function hitCmd(mx, my) {
    const cw = 38, ch = 38, gap = 3;
    const bx0 = 616 + 16 - 5 * (cw + gap) - 8;
    const y0 = 235;
    if (my < y0 || my > y0 + ch) return -1;
    for (let i = 0; i < CMD_LIST.length; i += 1) {
      const x = bx0 + i * (cw + gap);
      if (mx >= x && mx <= x + cw) return i;
    }
    return -1;
  }


  function onMenuClick(mx, my) {
    const m = K.menu;
    const cur = K.members[K.activeIdx];
    if (!cur || !m) return false;
    if (!m.sub) {
      const i = hitCmd(mx, my);
      if (i >= 0) { m.idx = i; onCommand(i); return true; }
      return false;
    }
    const list = subList() || [];
    for (let i = 0; i < list.length; i += 1) {
      const rct = subRect(i);
      if (mx >= rct.x && mx <= rct.x + rct.w && my >= rct.y && my <= rct.y + rct.h) {
        m.subIdx = i;
        onSubPick(i);
        return true;
      }
    }
    return false;
  }

  function onCommand(i) {
    const m = K.menu;
    const cur = K.members[K.activeIdx];
    const cmd = CMD_LIST[i];
    m.idx = i;
    if (cmd === 'FIGHT') {
      K.fight = { t: 0, dur: 1350, acc: 0, pressed: false, resolved: false, member: cur };
      K.scene = 'fight';
      sfx.slash();
      return;
    }
    if (cmd === 'ACT') {
      const acts = actListFor(cur);
      m.sub = 'act'; m.subIdx = 0; m.subList = acts;
      sfx.select();
      return;
    }
    if (cmd === 'ITEM') {
      m.sub = 'item'; m.subIdx = 0; sfx.select(); return;
    }
    if (cmd === 'SPARE') {
      cur.action = { type: 'spare' };
      m.sub = null;
      sfx.select();
      K.activeIdx += 1; openCommandMenu(); return;
    }
    if (cmd === 'DEFEND') {
      cur.action = { type: 'defend' };
      m.sub = null;
      sfx.select();
      K.activeIdx += 1; openCommandMenu(); return;
    }
  }

  function onSubPick(j) {
    const m = K.menu;
    const cur = K.members[K.activeIdx];
    if (m.sub === 'act') {
      const a = m.subList[j];
      cur.action = { type: 'act', id: a.id };
      m.sub = null;
      sfx.select();
      K.activeIdx += 1; openCommandMenu();
      return;
    }
    if (m.sub === 'item') {
      const it = K.items[j];
      if (!it || it.count <= 0) return;
      const targets = K.members.filter((x) => x.alive && x.hp < x.max).map((x) => ({ id: x.id, label: x.name + '  ' + x.hp + '/' + x.max }));
      if (!targets.length) {
        cur.action = { type: 'item', itemId: it.id, targetId: cur.id };
        m.sub = null; sfx.select(); K.activeIdx += 1; openCommandMenu(); return;
      }
      if (targets.length === 1) {
        cur.action = { type: 'item', itemId: it.id, targetId: targets[0].id };
        m.sub = null; sfx.select(); K.activeIdx += 1; openCommandMenu(); return;
      }
      m.sub = 'target'; m.subIdx = 0; m.subList = targets; m.subItem = it;
      sfx.select(); return;
    }
    if (m.sub === 'target') {
      const t = m.subList[j];
      cur.action = { type: 'item', itemId: m.subItem.id, targetId: t.id };
      m.sub = null; m.subItem = null; sfx.select();
      K.activeIdx += 1; openCommandMenu();
      return;
    }
  }

  function onKeyDown(e) {
    if (!K.visible) return;
    const k = e.code;
    const nav = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', 'Enter', 'Escape', 'KeyZ', 'KeyX'];
    K.keys[k] = true;
    if (nav.includes(k)) e.preventDefault();
    if (e.repeat) return;

    if (K.scene === 'dialogue') {
      if (k === 'Enter' || k === 'Space' || k === 'KeyZ') advanceDialogue();
      return;
    }
    if (K.scene === 'intro' || K.scene === 'victory' || K.scene === 'gameover') {
      if (k === 'Enter' || k === 'Space' || k === 'KeyZ') {
        if (K.scene === 'intro') startBattle();
        else if (K.scene === 'victory' || K.scene === 'gameover') restartBattle();
      }
      return;
    }
    if (K.scene === 'fight') {
      if (k === 'Enter' || k === 'Space' || k === 'KeyZ') strikeFight();
      return;
    }
    if (K.scene === 'menu' && K.menu) {
      const m = K.menu;
      const cur = K.members[K.activeIdx];
      if (!m.sub) {
        if (k === 'ArrowRight' || k === 'ArrowDown') { m.idx = (m.idx + 1) % CMD_LIST.length; sfx.move(); }
        else if (k === 'ArrowLeft' || k === 'ArrowUp') { m.idx = (m.idx - 1 + CMD_LIST.length) % CMD_LIST.length; sfx.move(); }
        else if (k === 'Enter' || k === 'Space' || k === 'KeyZ') onCommand(m.idx);
        return;
      }
      const list = subList() || [];
      const n = list.length;
      if (!n) return;
      if (k === 'ArrowDown' || k === 'ArrowRight') { m.subIdx = (m.subIdx + 1) % n; sfx.move(); }
      else if (k === 'ArrowUp' || k === 'ArrowLeft') { m.subIdx = (m.subIdx - 1 + n) % n; sfx.move(); }
      else if (k === 'Enter' || k === 'Space' || k === 'KeyZ') onSubPick(m.subIdx);
      else if (k === 'Escape' || k === 'KeyX') { m.sub = null; sfx.move(); }
      return;
    }
    if (K.scene === 'busy' && K.dialogue.active) {
      if (k === 'Enter' || k === 'Space' || k === 'KeyZ') advanceDialogue();
    }
  }

  function canvasPos(e) {
    const rct = canvas.getBoundingClientRect();
    if (!rct.width || !rct.height) return { x: 0, y: 0 };
    return { x: (e.clientX - rct.left) * W / rct.width, y: (e.clientY - rct.top) * H / rct.height };
  }

  function onCanvasClick(e) {
    if (!K.visible) return;
    const pos = canvasPos(e);
    K.mouse.x = pos.x; K.mouse.y = pos.y;
    if (K.scene === 'dialogue') { advanceDialogue(); return; }
    if (K.scene === 'intro') { startBattle(); return; }
    if (K.scene === 'victory' || K.scene === 'gameover') { restartBattle(); return; }
    if (K.scene === 'fight') { strikeFight(); return; }
    if (K.scene === 'menu') { onMenuClick(pos.x, pos.y); }
  }

  function onCanvasMove(e) {
    if (!K.visible) return;
    const pos = canvasPos(e);
    K.mouse.x = pos.x; K.mouse.y = pos.y;
    if (K.scene !== 'menu' || !K.menu) return;
    const m = K.menu;
    if (m.sub) {
      const list = subList() || [];
      for (let i = 0; i < list.length; i += 1) {
        const rct = subRect(i);
        if (K.mouse.x >= rct.x && K.mouse.x <= rct.x + rct.w && K.mouse.y >= rct.y && K.mouse.y <= rct.y + rct.h) {
          if (m.subIdx !== i) { m.subIdx = i; }
        }
      }
    } else {
      const i = hitCmd(K.mouse.x, K.mouse.y);
      if (i >= 0 && m.idx !== i) m.idx = i;
    }
  }

  function strikeFight() {
    const f = K.fight;
    if (!f || f.pressed) return;
    f.pressed = true;
    // точность: полоска бежит слева направо, бить надо по центру
    const p = clamp(f.t / f.dur, 0, 1);
    const acc = clamp(1 - Math.abs(p - 0.5) * 2, 0, 1);
    f.acc = acc;
    sfx.slash();
    onFightDone(f.acc);
  }

  function onFightDone(acc) {
    const f = K.fight; if (!f) return;
    const m = f.member;
    K.fight = null;
    K.scene = 'busy';
    const act = { type: 'fight', acc };
    doFight(m, act, () => runSteps());
  }

  // ------------------------------------------------------------ главный цикл
  function update(dt) {
    K.now += dt * 1000;
    const due = K.pending.filter((p) => p.at <= K.now);
    if (due.length) {
      K.pending = K.pending.filter((p) => p.at > K.now);
      for (const p of due) { try { p.fn(); } catch (e) { console.error('kulerun:', e); } }
    }
    if (K.scene === 'dialogue') updateDialogue(dt);
    if (K.scene === 'fight') updateFight(dt);
    if (K.scene === 'enemyturn') updateAttack(dt);
    if (K.shake > 0) K.shake = Math.max(0, K.shake - dt * 18);
    if (K.floats.length) K.floats = K.floats.filter((f) => K.now - f.t0 < f.dur);
  }

  function updateFight(dt) {
    const f = K.fight; if (!f) return;
    f.t += dt * 1000;
    if (f.t >= f.dur && !f.pressed) {
      f.pressed = true;
      f.acc = 0;
      onFightDone(0);
    }
  }

  function drawFight() {
    const f = K.fight; if (!f) return;
    const bx = 250, by = 318, bw = 260, bh = 14;
    r(bx - 2, by - 2, bw + 4, bh + 4, '#ffffff');
    r(bx, by, bw, bh, '#1a0a20');
    const zw = Math.round(bw * 0.16);
    r(bx + (bw - zw) / 2, by, zw, bh, 'rgba(255, 210, 0, 0.35)');
    r(bx + bw / 2 - 1, by - 3, 2, bh + 6, '#ffe680');
    const p = clamp(f.t / f.dur, 0, 1);
    const fx = bx + Math.round(bw * p);
    r(fx - 2, by - 6, 4, bh + 12, '#ffffff');
    txt('Press Z!', 380, by - 12, 13, '#ffd200', 'center');
  }

  function drawResult() {
    const res = K.result || { spared: false };
    ctx.fillStyle = 'rgba(0,0,0,0.88)'; ctx.fillRect(0, 0, W, H);
    if (K.scene === 'victory') {
      txt('YOU WON!', 320, 112, 34, '#ffd200', 'center');
      txt('You earned 0 EXP and 200 D$.', 320, 150, 14, '#ffffff', 'center');
      txt(res.spared ? 'You spared the WATERCOOLER.' : 'The WATERCOOLER was defeated.', 320, 176, 13, '#c9a6ff', 'center');
      txt('Нажмите, чтобы сыграть снова', 320, 240, 12, '#ffffff', 'center');
    } else if (K.scene === 'gameover') {
      txt('GAME OVER', 320, 130, 34, '#ff3a3a', 'center');
      txt('Но ты ещё можешь попробовать снова.', 320, 170, 14, '#ffffff', 'center');
      txt('Нажмите, чтобы начать бой заново', 320, 240, 12, '#ffffff', 'center');
    }
  }

  function drawIntro() {
    drawArena();
    drawSceneActors();
    ctx.fillStyle = 'rgba(0,0,0,0.72)'; ctx.fillRect(0, 0, W, H);
    txt('КУЛЕРУН', 320, 140, 46, '#58c7ff', 'center');
    txt('Одна битва с WATERCOOLER', 320, 176, 15, '#ffffff', 'center');
    txt('Нажмите, чтобы начать', 320, 232, 14, '#ffd200', 'center');
  }

  function draw() {
    ctx.imageSmoothingEnabled = false;
    ctx.save();
    if (K.shake > 0) {
      ctx.translate(Math.round((Math.random() - 0.5) * K.shake), Math.round((Math.random() - 0.5) * K.shake * 0.6));
    }
    if (K.scene === 'intro') { drawIntro(); ctx.restore(); return; }
    drawArena();
    if (K.scene === 'enemyturn') {
      ctx.fillStyle = 'rgba(4, 0, 8, 0.55)'; ctx.fillRect(0, 0, W, 232);
      drawSceneActors();
      drawFloats();
      drawEnemyTurn();
      drawTP();
      drawPartyHUD();
      drawActiveBar();
      drawEnemyTurnHud();
    } else if (K.scene === 'fight') {
      drawSceneActors();
      drawFloats();
      drawBubble();
      drawActiveBar(); drawPartyHUD(); drawTopBar(); drawFight();
    } else {
      drawSceneActors();
      drawFloats();
      drawBubble();
      drawTP();
      drawPartyHUD();
      drawTopBar();
      if (K.scene === 'menu') { drawActiveBar(); drawSubmenu(); drawHints(); }
      else drawDialogueArea();
    }
    if (K.scene === 'victory' || K.scene === 'gameover') drawResult();
    ctx.restore();
  }

  function drawDialogueArea() {
    // как в DELTARUNE: нижний чёрный блок с жёлтой полосой двойной рамки
    r(0, 232, W, 128, '#000000');
    r(0, 232, W, 2, '#ffffff');
    if (K.scene === 'dialogue') {
      const d = K.dialogue;
      const raw = (d.lines[d.idx] || '');
      const line = raw.slice(0, Math.floor(d.shown));
      const lines = wrapLines(line, W - 110);
      lines.forEach((ln, i) => txt(ln, 96, 276 + i * 26, 19, '#ffffff'));
      if (d.shown >= raw.length && Math.floor(K.now / 380) % 2 === 0) {
        txt('*', W - 52, 344, 18, '#ffffff', 'center');
      }
    } else if (K.scene === 'busy') {
      const d = K.dialogue;
      if (d.active) {
        const raw = (d.lines[d.idx] || '');
        const line = raw.slice(0, Math.floor(d.shown));
        const lines = wrapLines(line, W - 110);
        lines.forEach((ln, i) => txt(ln, 96, 276 + i * 26, 19, '#ffffff'));
      }
    }
  }

  function wrapLines(text, maxW) {
    ctx.font = 'bold 19px ' + PIXFONT;
    const words = text.split(' ');
    const out = []; let line = '';
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
    }
    if (line) out.push(line);
    return out;
  }

  function drawHints() {
    if (K.scene === 'menu') {
      txt('Стрелки — выбор   Z / Enter — подтвердить   X / Esc — назад', W / 2, 348, 11, '#9a8ab0', 'center');
    }
  }

  function drawEnemyTurnHud() {
    r(0, 278, W, 82, '#000000');
    r(0, 276, W, 2, '#ffffff');
    txt('* The WATERCOOLER attacks!', 96, 320, 17, '#ffffff');
    txt('Стрелки / WASD — двигать душу', W - 24, 348, 11, '#9a8ab0', 'right');
  }

  // ------------------------------------------------------------ жизненный цикл
  function loop(ts) {
    if (!K.visible) { K.raf = 0; return; }
    const dtRaw = K.last ? (ts - K.last) / 1000 : 0;
    K.last = ts;
    const dt = Math.min(0.05, dtRaw);
    update(dt);
    draw();
    K.raf = requestAnimationFrame(loop);
  }

  function startBattle() {
    K.scene = 'dialogue';
    ensureAudio();
    steps = [];
    newBattle();
  }

  function restartBattle() {
    K.result = null;
    startBattle();
  }

  function show() {
    K.visible = true;
    K.last = 0;
    if (!K.raf) K.raf = requestAnimationFrame(loop);
  }

  function hide() {
    K.visible = false;
    K.keys = {};
  }

  function setVisible(v) {
    if (v) show(); else hide();
  }

  function tapKey(code) {
    const e = { code, preventDefault() {}, repeat: false };
    onKeyDown(e);
  }

  canvas.tabIndex = 0;
  canvas.addEventListener('click', onCanvasClick);
  canvas.addEventListener('mousemove', onCanvasMove);
  canvas.addEventListener('touchstart', (e) => { if (e.touches.length) { const t = e.touches[0]; onCanvasClick({ clientX: t.clientX, clientY: t.clientY }); } }, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', (e) => { K.keys[e.code] = false; });

  K.pending = [];
  K.scene = 'intro';
  K.members = [
    { id: 'kris', name: 'KRIS', hp: 160, max: 160, color: '#3fd8e0', alive: true, defending: false, action: null, x: 66, feet: 116 },
    { id: 'susie', name: 'SUSIE', hp: 190, max: 190, color: '#ff5fe0', alive: true, defending: false, action: null, x: 66, feet: 178 },
    { id: 'ralsei', name: 'RALSEI', hp: 140, max: 140, color: '#57e36b', alive: true, defending: false, action: null, x: 66, feet: 240 },
  ];
  K.enemy = { name: 'WATERCOOLER', hp: ENEMY_MAX_HP, max: ENEMY_MAX_HP, at: 8, df: 0, mercy: 0, tired: false, spareable: false, pinkUntil: 0, x: 430, feet: 152 };

  // API для управления из app.js и тестов
  window.Kulerun = {
    show, hide, setVisible, startBattle, restartBattle, state: K, advanceDialogue,
    onCommand, onSubPick, strikeFight, tapKey, setKey: (code, down) => { K.keys[code] = !!down; },
    skip: () => { if (K.attack) K.attack.t = K.attack.dur - 0.05; },
  };
})();

