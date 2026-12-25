(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  const els = {
    toast: $('toast'),
    auth: $('auth'),
    authForm: $('auth-form'),
    authName: $('auth-name'),
    authNameLabel: $('auth-name-label'),
    authEmailRow: $('auth-email-row'),
    authEmail: $('auth-email'),
    authPassword: $('auth-password'),
    authSubmit: $('auth-submit'),
    authError: $('auth-error'),
    authHint: $('auth-hint'),
    mascot: $('auth-mascot'),
    mascotBubble: $('mascot-bubble'),
    tabLogin: $('tab-login'),
    tabRegister: $('tab-register'),
    codeForm: $('code-form'),
    codeEmail: $('code-email'),
    codeInput: $('code-input'),
    codeSubmit: $('code-submit'),
    codeError: $('code-error'),
    codeResend: $('code-resend'),
    codeBack: $('code-back'),
    codeMailHint: $('code-mail-hint'),
    app: $('app'),
    meAvatar: $('me-avatar'),
    meName: $('me-name'),
    connStatus: $('conn-status'),
    logout: $('logout'),
    search: $('search'),
    btnNewGroup: $('btn-new-group'),
    users: $('users'),
    chatEmpty: $('chat-empty'),
    chatView: $('chat-view'),
    btnBack: $('btn-back'),
    peerAvatar: $('peer-avatar'),
    peerName: $('peer-name'),
    peerStatus: $('peer-status'),
    btnGroupAdd: $('btn-group-add'),
    btnGroupLeave: $('btn-group-leave'),
    btnCall: $('btn-call'),
    btnVideo: $('btn-video'),
    messages: $('messages'),
    composer: $('composer'),
    input: $('input'),
    incoming: $('incoming'),
    incomingAvatar: $('incoming-avatar'),
    incomingName: $('incoming-name'),
    incomingType: $('incoming-type'),
    btnAccept: $('btn-accept'),
    btnDecline: $('btn-decline'),
    callScreen: $('call-screen'),
    remoteVideo: $('remote-video'),
    remotePlaceholder: $('remote-placeholder'),
    callAvatar: $('call-avatar'),
    callPeerName: $('call-peer-name'),
    callHint: $('call-hint'),
    localVideo: $('local-video'),
    callTimer: $('call-timer'),
    btnMute: $('btn-mute'),
    btnCam: $('btn-cam'),
    btnSpeaker: $('btn-speaker'),
    btnFullscreen: $('btn-fullscreen'),
    btnHangup: $('btn-hangup'),
    groupModal: $('group-modal'),
    groupForm: $('group-form'),
    groupName: $('group-name'),
    groupMembers: $('group-members'),
    groupError: $('group-error'),
    btnGroupCancel: $('btn-group-cancel'),
    btnGroupCancel2: $('btn-group-cancel-2'),
    btnGroupCreate: $('btn-group-create'),
    addModal: $('add-modal'),
    addForm: $('add-form'),
    addMembers: $('add-members'),
    addError: $('add-error'),
    btnAddCancel: $('btn-add-cancel'),
    btnAddCancel2: $('btn-add-cancel-2'),
    btnAddSubmit: $('btn-add-submit'),
    groupCall: $('group-call'),
    groupCallName: $('group-call-name'),
    groupCallStatus: $('group-call-status'),
    groupCallHint: $('group-call-hint'),
    groupGrid: $('group-grid'),
    btnGMute: $('btn-gmute'),
    btnGCam: $('btn-gcam'),
    btnGSpeaker: $('btn-gspeaker'),
    btnGFullscreen: $('btn-gfullscreen'),
    btnGHangup: $('btn-ghangup'),
  };

  const LS_TOKEN = 'volna_token';
  const LS_UNREAD = 'volna_unread_';

  const state = {
    ws: null,
    me: null,
    token: null,
    pendingAuth: false,
    users: new Map(),
    groups: new Map(),
    messages: new Map(),
    unread: new Map(),
    peer: null, // null | { type: 'user', name } | { type: 'group', id }
    authMode: 'login',
    authStage: 'form', // 'form' | 'code'
    pendingReg: null, // { name, email, password }
    mailMode: 'local',
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
    speakerOff: false,
    addTargetGroupId: null,
    call: null,
    groupCall: null,
    incoming: null,
    typing: null, // { key, name }
    typingTimer: null,
    lastTypingSent: 0,
    typingScheduled: null,
    reconnectTimer: null,
    toastTimer: null,
    titleBase: document.title,
    titleInt: null,
  };

  // ------------------------------------------------------------------ Утилиты

  function uuid() {
    try {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    } catch (e) { /* небезопасный контекст */ }
    return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  function showToast(text, ms = 3200) {
    els.toast.textContent = text;
    els.toast.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => { els.toast.hidden = true; }, ms);
  }

  function fmtTime(ts) {
    return new Date(ts).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  }

  function dayKey(ts) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  }

  function dayLabel(ts) {
    const d = new Date(ts);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const that = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const diff = Math.round((today - that) / 86400000);
    if (diff === 0) return 'Сегодня';
    if (diff === 1) return 'Вчера';
    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  }

  function fmtDuration(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function plural(n, one, few, many) {
    const n10 = n % 10;
    const n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return one;
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
    return many;
  }

  function hashHue(text) {
    let hash = 7;
    for (const ch of String(text || '?')) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
    return hash % 360;
  }

  // ------------------------------------------------------------------ Аватары

  function initialOf(name) {
    return (String(name || '?').trim()[0] || '?').toUpperCase();
  }

  function paintAvatar(el, name) {
    const clean = String(name || '?').trim();
    const hue = hashHue(clean);
    el.textContent = '';
    el.style.background = `linear-gradient(135deg, hsl(${hue} 62% 52%), hsl(${(hue + 42) % 360} 58% 40%))`;
    const span = document.createElement('span');
    span.textContent = initialOf(clean);
    el.appendChild(span);
  }

  function paintGroupAvatar(el, name) {
    const hue = hashHue(name);
    el.textContent = '';
    el.style.background = `linear-gradient(135deg, hsl(${(hue + 160) % 360} 55% 46%), hsl(${(hue + 200) % 360} 58% 38%))`;
    const span = document.createElement('span');
    span.textContent = '#';
    el.appendChild(span);
  }

  function addDot(el, online) {
    const dot = document.createElement('span');
    dot.className = 'dot' + (online ? ' online' : '');
    el.appendChild(dot);
  }

  function makeAvatar(name, online) {
    const el = document.createElement('div');
    el.className = 'avatar';
    paintAvatar(el, name);
    if (online !== undefined) addDot(el, online);
    return el;
  }

  function makeGroupAvatar(group) {
    const el = document.createElement('div');
    el.className = 'avatar group';
    paintGroupAvatar(el, group.name);
    return el;
  }

  // ------------------------------------------------------------------ Звук

  let audioCtx = null;

  function ensureAudio() {
    if (audioCtx) return audioCtx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    } catch (e) { audioCtx = null; }
    return audioCtx;
  }

  function unlockAudio() {
    const ctx = ensureAudio();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  }
  document.addEventListener('pointerdown', unlockAudio, { once: true });

  function tone(freq, dur = 0.12, gainVal = 0.05, when = 0, type = 'sine') {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const t0 = ctx.currentTime + when;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gainVal, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (e) { /* звук не критичен */ }
  }

  let ringInt = null;
  function startRingtone() {
    stopRingtone();
    const play = () => {
      tone(740, 0.16, 0.07, 0);
      tone(920, 0.2, 0.07, 0.22);
      tone(740, 0.16, 0.07, 0.9);
      tone(920, 0.2, 0.07, 1.12);
    };
    play();
    ringInt = setInterval(play, 2600);
  }
  function stopRingtone() {
    if (ringInt) clearInterval(ringInt);
    ringInt = null;
  }

  function startTitleAlert(text) {
    stopTitleAlert();
    let flag = false;
    state.titleInt = setInterval(() => {
      flag = !flag;
      document.title = flag ? text : state.titleBase;
    }, 900);
  }
  function stopTitleAlert() {
    if (state.titleInt) clearInterval(state.titleInt);
    state.titleInt = null;
    document.title = state.titleBase;
  }

  // ------------------------------------------------------------------ Сеть

  async function loadConfig() {
    try {
      const res = await fetch('/api/config', { cache: 'no-store' });
      const cfg = await res.json();
      if (Array.isArray(cfg.iceServers) && cfg.iceServers.length) state.iceServers = cfg.iceServers;
      if (cfg.mailMode) state.mailMode = cfg.mailMode;
      refreshMailModeNote();
    } catch (e) { /* останемся на STUN по умолчанию */ }
  }

  function refreshMailModeNote() {
    const note = document.querySelector('#auth-email-row .field-note');
    if (note) {
      note.textContent = state.mailMode === 'local'
        ? 'Демо-режим: письмо не уходит на реальную почту — код появится в локальном ящике на этом сайте (ссылка будет на следующем шаге).'
        : 'На эту почту придёт код подтверждения из 6 цифр.';
    }
    if (state.authStage === 'code') els.codeMailHint.hidden = state.mailMode !== 'local';
  }

  function wsSend(obj) {
    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      state.ws.send(JSON.stringify(obj));
      return true;
    }
    return false;
  }

  function connect(initialMsg) {
    clearTimeout(state.reconnectTimer);
    if (state.ws) {
      const old = state.ws;
      state.ws = null;
      old.onopen = old.onmessage = old.onclose = old.onerror = null;
      try { old.close(); } catch (e) { /* уже закрыт */ }
    }
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${proto}//${location.host}/ws`);
    state.ws = ws;

    ws.onopen = () => {
      if (initialMsg) ws.send(JSON.stringify(initialMsg));
    };
    ws.onmessage = (ev) => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch (e) { return; }
      if (msg && typeof msg === 'object') handleServerMessage(msg);
    };
    ws.onclose = (ev) => {
      if (state.ws !== ws) return;
      if (ev.code === 4000) {
        handleKicked();
        return;
      }
      if (state.me) {
        setConnStatus('переподключение…', true);
        state.reconnectTimer = setTimeout(() => {
          if (state.me) connect({ type: 'auth', token: state.token });
        }, 1500);
      } else if (state.pendingAuth) {
        state.pendingAuth = false;
        if (state.authStage === 'code') {
          setCodeBusy(false);
          showCodeError('Нет связи с сервером. Проверьте подключение и попробуйте ещё раз.');
        } else {
          setAuthBusy(false);
          showAuthError('Нет связи с сервером. Проверьте подключение и попробуйте ещё раз.');
        }
      }
    };
    ws.onerror = () => { /* сработает onclose */ };
  }

  // ------------------------------------------------------------------ Авторизация

  const AUTH_ERRORS = {
    bad_name: 'Имя: от 2 до 24 символов — буквы, цифры, пробел, дефис, точка или _.',
    bad_email: 'Введите корректный адрес почты, например you@example.com.',
    weak_password: 'Пароль должен быть от 4 до 128 символов.',
    name_taken: 'Это имя уже занято. Войдите под ним или выберите другое.',
    email_taken: 'Эта почта уже используется другим аккаунтом.',
    email_required: 'Для регистрации нужна подтверждённая почта.',
    mail_failed: 'Не удалось отправить письмо с кодом. Проверьте адрес почты или попробуйте позже.',
    bad_credentials: 'Неверное имя/почта или пароль.',
    invalid_token: 'Сессия устарела — войдите снова.',
    kicked: 'В этот аккаунт вошли с другого устройства.',
    code_expired: 'Код устарел. Запросите новый код.',
    too_many_attempts: 'Слишком много попыток. Запросите новый код.',
  };

  const EMAIL_RE = /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/;

  function showAuthError(text) {
    els.authError.textContent = text || '';
    els.authError.hidden = !text;
  }

  function showCodeError(text) {
    els.codeError.textContent = text || '';
    els.codeError.hidden = !text;
  }

  function setAuthBusy(busy) {
    els.authSubmit.disabled = busy;
    els.authSubmit.textContent = busy ? 'Подключение…' : (state.authMode === 'login' ? 'Войти' : 'Получить код на почту');
  }

  function setCodeBusy(busy) {
    els.codeSubmit.disabled = busy;
    els.codeResend.disabled = busy;
    els.codeBack.disabled = busy;
    els.codeSubmit.textContent = busy ? 'Проверяем…' : 'Подтвердить почту';
  }

  function setAuthMode(mode) {
    if (state.authStage === 'code') return;
    state.authMode = mode;
    const isLogin = mode === 'login';
    els.tabLogin.classList.toggle('active', isLogin);
    els.tabRegister.classList.toggle('active', !isLogin);
    els.tabLogin.setAttribute('aria-selected', String(isLogin));
    els.tabRegister.setAttribute('aria-selected', String(!isLogin));
    els.authNameLabel.textContent = isLogin ? 'Имя или почта' : 'Имя';
    els.authName.placeholder = isLogin ? 'Имя или you@example.com' : 'Например, Аня';
    els.authName.maxLength = isLogin ? 254 : 24;
    els.authName.setAttribute('autocomplete', isLogin ? 'username' : 'nickname');
    els.authEmailRow.hidden = isLogin;
    els.authPassword.setAttribute('autocomplete', isLogin ? 'current-password' : 'new-password');
    els.authPassword.placeholder = isLogin ? 'Ваш пароль' : 'Не менее 4 символов';
    els.authSubmit.textContent = isLogin ? 'Войти' : 'Получить код на почту';
    els.authHint.textContent = isLogin
      ? 'Войти можно по имени или по почте, указанной при регистрации.'
      : 'Имя видно друзьям. На почту придёт код из 6 цифр — введите его, чтобы подтвердить, что почта ваша.';
    refreshMailModeNote();
    showAuthError('');
  }

  function showCodeStage(email) {
    state.authStage = 'code';
    els.authForm.hidden = true;
    els.codeForm.hidden = false;
    els.authHint.hidden = true;
    els.tabLogin.disabled = true;
    els.tabRegister.disabled = true;
    els.codeEmail.textContent = email;
    els.codeInput.value = '';
    els.codeMailHint.hidden = state.mailMode !== 'local';
    showCodeError('');
    showAuthError('');
    setCodeBusy(false);
    setTimeout(() => els.codeInput.focus(), 0);
  }

  function showAuthFormStage() {
    state.authStage = 'form';
    state.pendingReg = null;
    els.codeForm.hidden = true;
    els.authForm.hidden = false;
    els.authHint.hidden = false;
    els.tabLogin.disabled = false;
    els.tabRegister.disabled = false;
    setAuthBusy(false);
    showCodeError('');
  }

  // ------------------------------------------------------------------ Фоновые видео: вход и мессенджер
  const bgVideos = { auth: $('bg-video-auth'), app: $('bg-video-app') };
  const bgReduceMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let bgMode = 'auth';

  function playBgVideo(video) {
    if (!video || bgReduceMotion) return;
    video.muted = true;
    if (video.paused) video.play().catch(() => {});
  }

  function setBgMode(mode) {
    bgMode = mode === 'app' ? 'app' : 'auth';
    Object.keys(bgVideos).forEach((key) => {
      const video = bgVideos[key];
      if (!video) return;
      const active = key === bgMode;
      video.hidden = !active;
      if (active) playBgVideo(video);
      else video.pause();
    });
  }

  function resumeBgVideo() {
    playBgVideo(bgVideos[bgMode]);
  }

  function showAuthScreen() {
    els.app.hidden = true;
    els.auth.hidden = false;
    els.authPassword.value = '';
    els.app.classList.remove('chat-open');
    showAuthFormStage();
    setAuthMode('login');
    setBgMode('auth');
    startMascot();
  }

  // ------------------------------------------------------------------ Маскот на экране входа
  const MASCOT_PHRASES = [
    'Привет!!!',
    '42 всем нашим',
    'Знай наших',
    'Кулибяка на связи!',
    'Заходи, тут свои',
    'Го в звонок!',
    'Пароль не подглядывай!',
    'Регистрируйся, не стесняйся!',
    '42 — и точка',
    'О, это ты! Привет!',
    'Жми «Войти» — и погнали!',
    'Я тут просто улыбаюсь...',
    '42 слава 42 господа хранителя 42',
    'Я потерял гнома — вы не видели?',
    'Я говорю всем «гойда»',
    'Гномий двор',
    'Пуки каки какашечки',
  ];
  const MASCOT_INTERVAL_MS = 15000;
  const mascot = { timer: null, firstTimer: null, talkTimer: null, last: -1 };

  function mascotCanTalk() {
    return Boolean(els.auth && !els.auth.hidden && els.mascot && !document.hidden);
  }

  function mascotNextPhrase() {
    let i = 0;
    for (let tries = 0; tries < 8; tries += 1) {
      i = Math.floor(Math.random() * MASCOT_PHRASES.length);
      if (i !== mascot.last) break;
    }
    mascot.last = i;
    return MASCOT_PHRASES[i];
  }

  function mascotTalk() {
    if (!mascotCanTalk()) return;
    const phrase = mascotNextPhrase();
    els.mascotBubble.textContent = phrase;
    els.mascotBubble.classList.add('show');
    els.mascot.classList.add('talking');
    const duration = Math.min(3400, Math.max(1600, 1000 + phrase.length * 60));
    clearTimeout(mascot.talkTimer);
    mascot.talkTimer = setTimeout(() => {
      els.mascot.classList.remove('talking');
      els.mascotBubble.classList.remove('show');
    }, duration);
  }

  function startMascot() {
    clearInterval(mascot.timer);
    clearTimeout(mascot.firstTimer);
    clearTimeout(mascot.talkTimer);
    els.mascot.classList.remove('talking');
    els.mascotBubble.classList.remove('show');
    mascot.firstTimer = setTimeout(mascotTalk, 1200);
    mascot.timer = setInterval(mascotTalk, MASCOT_INTERVAL_MS);
  }

  // ------------------------------------------------------------------ Карточка в левом нижнем углу и пауки
  const cardDigits = $('card-digits');
  const cardSend = $('card-send');
  const spidersLayer = $('spiders-layer');
  let spidersTimer = null;

  function formatCardDigits(raw) {
    const digits = String(raw || '').replace(/\D+/g, '').slice(0, 19);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  }

  function syncCardButton() {
    if (!cardSend || !cardDigits) return;
    const hasDigits = /\d/.test(cardDigits.value);
    cardSend.disabled = !hasDigits;
    cardSend.setAttribute('aria-disabled', hasDigits ? 'false' : 'true');
  }

  if (cardDigits) {
    cardDigits.addEventListener('input', () => {
      const clean = formatCardDigits(cardDigits.value);
      if (cardDigits.value !== clean) cardDigits.value = clean;
      syncCardButton();
    });
  }
  syncCardButton();

  const SPIDER_SVG = '<svg viewBox="0 0 64 64" focusable="false" aria-hidden="true">'
    + '<g fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">'
    + '<path d="M24 27 Q14 19 11 10"/><path d="M22 32 Q11 29 4 31"/><path d="M22 38 Q11 42 5 50"/><path d="M25 43 Q16 50 14 60"/>'
    + '<path d="M40 27 Q50 19 53 10"/><path d="M42 32 Q53 29 60 31"/><path d="M42 38 Q53 42 59 50"/><path d="M39 43 Q48 50 50 60"/>'
    + '</g>'
    + '<ellipse cx="32" cy="38" rx="10" ry="12" fill="currentColor"/>'
    + '<circle cx="32" cy="24" r="7" fill="currentColor"/>'
    + '<circle cx="29.2" cy="22.4" r="1.5" fill="#fff" opacity=".85"/><circle cx="34.8" cy="22.4" r="1.5" fill="#fff" opacity=".85"/>'
    + '</svg>';

  function spawnSpiders() {
    if (!spidersLayer) return;
    clearTimeout(spidersTimer);
    spidersLayer.textContent = '';
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const count = 10;
    for (let i = 0; i < count; i += 1) {
      const size = 26 + Math.round(Math.random() * 28);
      const pad = size + 24;
      const side = Math.floor(Math.random() * 4);
      let x0;
      let y0;
      let x1;
      let y1;
      if (side === 0) {
        x0 = -pad; y0 = Math.random() * vh; x1 = vw + pad; y1 = y0 + (Math.random() - 0.5) * vh * 0.5;
      } else if (side === 1) {
        x0 = vw + pad; y0 = Math.random() * vh; x1 = -pad; y1 = y0 + (Math.random() - 0.5) * vh * 0.5;
      } else if (side === 2) {
        y0 = -pad; x0 = Math.random() * vw; y1 = vh + pad; x1 = x0 + (Math.random() - 0.5) * vw * 0.5;
      } else {
        y0 = vh + pad; x0 = Math.random() * vw; y1 = -pad; x1 = x0 + (Math.random() - 0.5) * vw * 0.5;
      }
      const angle = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI + 90;
      const spider = document.createElement('div');
      spider.className = 'spider';
      spider.style.setProperty('--size', `${size}px`);
      spider.style.setProperty('--x0', `${x0.toFixed(1)}px`);
      spider.style.setProperty('--y0', `${y0.toFixed(1)}px`);
      spider.style.setProperty('--x1', `${x1.toFixed(1)}px`);
      spider.style.setProperty('--y1', `${y1.toFixed(1)}px`);
      spider.style.setProperty('--r0', `${angle.toFixed(1)}deg`);
      spider.style.setProperty('--r1', `${angle.toFixed(1)}deg`);
      spider.style.setProperty('--dur', `${(3.1 + Math.random() * 1.3).toFixed(2)}s`);
      spider.style.setProperty('--delay', `${(Math.random() * 0.4).toFixed(2)}s`);
      const inner = document.createElement('div');
      inner.className = 'spider-inner';
      inner.innerHTML = SPIDER_SVG;
      spider.appendChild(inner);
      spidersLayer.appendChild(spider);
    }
    spidersTimer = setTimeout(() => { spidersLayer.textContent = ''; }, 5000);
  }

  if (cardSend && cardDigits) {
    cardSend.addEventListener('click', () => {
      if (!/\d/.test(cardDigits.value)) return;
      cardDigits.value = '';
      syncCardButton();
      cardDigits.blur();
      spawnSpiders();
    });
  }

  els.tabLogin.addEventListener('click', () => setAuthMode('login'));
  els.tabRegister.addEventListener('click', () => setAuthMode('register'));

  els.authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    unlockAudio();
    const name = els.authName.value.trim();
    const password = els.authPassword.value;
    if (state.authMode === 'login') {
      if (name.length < 2) { showAuthError('Введите имя или почту.'); return; }
      if (password.length < 4) { showAuthError('Пароль — минимум 4 символа.'); return; }
      showAuthError('');
      state.pendingAuth = true;
      setAuthBusy(true);
      connect({ type: 'login', name, password });
      return;
    }
    const email = els.authEmail.value.trim().toLowerCase();
    if (name.length < 2) { showAuthError('Введите имя — минимум 2 символа.'); return; }
    if (!EMAIL_RE.test(email)) { showAuthError(AUTH_ERRORS.bad_email); return; }
    if (password.length < 4) { showAuthError('Пароль — минимум 4 символа.'); return; }
    showAuthError('');
    state.pendingAuth = true;
    setAuthBusy(true);
    connect({ type: 'register-start', name, email, password });
  });

  els.codeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = els.codeInput.value.trim();
    if (!/^\d{6}$/.test(code)) {
      showCodeError('Код — это ровно 6 цифр из письма.');
      return;
    }
    if (!state.pendingReg) return;
    showCodeError('');
    state.pendingAuth = true;
    setCodeBusy(true);
    connect({ type: 'register-verify', email: state.pendingReg.email, code });
  });

  els.codeInput.addEventListener('input', () => {
    els.codeInput.value = els.codeInput.value.replace(/\D/g, '').slice(0, 6);
  });

  els.codeResend.addEventListener('click', () => {
    const reg = state.pendingReg;
    if (!reg) return;
    showCodeError('');
    state.pendingAuth = true;
    setCodeBusy(true);
    connect({ type: 'register-start', name: reg.name, email: reg.email, password: reg.password });
  });

  els.codeBack.addEventListener('click', () => {
    if (state.pendingReg) {
      els.authName.value = state.pendingReg.name;
      els.authEmail.value = state.pendingReg.email;
      els.authPassword.value = '';
    }
    showAuthFormStage();
    setAuthMode('register');
  });

  function onCodeSent(msg) {
    state.pendingAuth = false;
    state.pendingReg = { name: msg.name || '', email: msg.email || '', password: (state.pendingReg && state.pendingReg.password) || els.authPassword.value };
    setAuthBusy(false);
    showCodeStage(msg.email || '');
    if (state.mailMode === 'local') {
      showToast('Демо-режим: код лежит в локальном ящике /mailbox', 5000);
    } else {
      showToast('Код отправлен на почту — проверьте входящие.', 4000);
    }
  }

  function resetState() {
    if (state.call) { stopCallMedia(state.call); state.call = null; }
    if (state.groupCall) { stopGroupCallMedia(state.groupCall); state.groupCall = null; }
    hideIncoming(false);
    state.me = null;
    state.token = null;
    state.ws = null;
    state.peer = null;
    state.users.clear();
    state.groups.clear();
    state.messages.clear();
    state.unread.clear();
    state.typing = null;
  }

  function handleKicked() {
    resetState();
    localStorage.removeItem(LS_TOKEN);
    showAuthScreen();
    showAuthError('В этот аккаунт вошли с другого устройства. Войдите снова.');
  }

  function logout() {
    if (state.groupCall) groupLeaveCall(true);
    if (state.call) endCall(true);
    if (state.incoming) declineIncoming();
    localStorage.removeItem(LS_TOKEN);
    stopTitleAlert();
    const ws = state.ws;
    state.ws = null;
    state.me = null;
    if (ws) { try { ws.close(); } catch (e) { /* уже закрыт */ } }
    location.reload();
  }
  els.logout.addEventListener('click', logout);

  // ------------------------------------------------------------------ Ключи чатов

  function userKey(name) {
    return 'u:' + name;
  }

  function groupKey(id) {
    return 'g:' + id;
  }

  function peerKey(peer) {
    return peer.type === 'group' ? groupKey(peer.id) : userKey(peer.name);
  }

  function messageThreadKey(m) {
    return m.groupId ? groupKey(m.groupId) : userKey(m.from === state.me ? m.to : m.from);
  }

  function findPeerByKey(key) {
    if (key.startsWith('g:')) {
      const id = key.slice(2);
      return state.groups.has(id) ? { type: 'group', id } : null;
    }
    const name = key.slice(2);
    return state.users.has(name) || name === state.me ? { type: 'user', name } : null;
  }

  function isPeerAvailable(peer) {
    if (!peer) return false;
    if (peer.type === 'group') {
      return state.groups.has(peer.id);
    }
    return state.users.has(peer.name);
  }

  // ------------------------------------------------------------------ Обработка сообщений сервера

  function handleServerMessage(msg) {
    switch (msg.type) {
      case 'welcome':
        onWelcome(msg);
        break;
      case 'code_sent':
        onCodeSent(msg);
        break;
      case 'auth_error':
        if (state.me) return;
        state.pendingAuth = false;
        if (msg.error === 'invalid_token' || msg.error === 'kicked') localStorage.removeItem(LS_TOKEN);
        if (state.authStage === 'code' && (msg.error === 'bad_code' || msg.error === 'code_expired' || msg.error === 'too_many_attempts')) {
          setCodeBusy(false);
          if (msg.error === 'bad_code') {
            const left = Number(msg.attemptsLeft);
            showCodeError(`Неверный код. ${Number.isFinite(left) && left > 0 ? `Осталось попыток: ${left}.` : 'Проверьте цифры и попробуйте снова.'}`);
            els.codeInput.value = '';
            els.codeInput.focus();
          } else {
            showCodeError(AUTH_ERRORS[msg.error]);
            if (msg.error === 'code_expired' || msg.error === 'too_many_attempts') {
              state.authStage = 'form';
              els.codeForm.hidden = true;
              els.authForm.hidden = false;
              els.tabLogin.disabled = false;
              els.tabRegister.disabled = false;
              setAuthBusy(false);
            }
          }
          break;
        }
        setAuthBusy(false);
        setCodeBusy(false);
        if (state.authStage === 'code' && state.pendingReg) showToast(AUTH_ERRORS[msg.error] || 'Не удалось войти.', 4200);
        showAuthError(AUTH_ERRORS[msg.error] || 'Не удалось войти.');
        break;
      case 'presence_update':
        onPresence(msg.users);
        break;
      case 'history':
        onHistory(msg);
        break;
      case 'message':
        onIncomingMessage(msg);
        break;
      case 'typing':
        onTyping(userKey(msg.from), msg.from);
        break;
      case 'group_typing':
        onTyping(groupKey(msg.groupId), msg.from);
        break;
      case 'group_created':
        onGroupCreated(msg);
        break;
      case 'group_updated':
        onGroupUpdated(msg.group);
        break;
      case 'group_left':
        onGroupLeft(msg);
        break;
      case 'group_error':
        showToast(msg.error === 'not_member' ? 'Вы не участник этой группы' : 'Не удалось создать группу');
        break;
      case 'call-offer':
        if (msg.groupId) {
          const gc = state.groupCall;
          if (gc && gc.callId === msg.callId) handleGroupOffer(gc, msg);
        } else {
          onIncomingCall(msg);
        }
        break;
      case 'call-answer':
        if (msg.groupId) onGroupAnswer(msg);
        else onCallAnswer(msg);
        break;
      case 'ice':
        if (msg.groupId) onGroupIce(msg);
        else onRemoteIce(msg);
        break;
      case 'call-decline':
        onRemoteDecline(msg);
        break;
      case 'call-busy':
        onRemoteBusy(msg);
        break;
      case 'call-end':
        onRemoteCallEnd(msg);
        break;
      case 'call-failed':
        onCallFailed(msg);
        break;
      case 'group-call-started':
        onGroupCallInvite(msg);
        break;
      case 'group_added':
        showToast('Участники добавлены');
        break;
      case 'group-call-start-ok':
        onGroupCallStartOk(msg);
        break;
      case 'group-call-joined':
        onGroupCallJoined(msg);
        break;
      case 'group-call-member-joined':
        onGroupCallMemberJoined(msg);
        break;
      case 'group-call-member-left':
        onGroupCallMemberLeft(msg);
        break;
      case 'group-call-ended':
        onGroupCallEnded(msg);
        break;
      case 'group_call_error':
        showToast('Не удалось войти в звонок');
        break;
      default:
        break;
    }
  }

  function onWelcome(msg) {
    state.pendingAuth = false;
    state.me = msg.me;
    state.token = msg.token;
    localStorage.setItem(LS_TOKEN, msg.token);
    state.users = new Map((msg.users || []).map((u) => [u.name, u]));
    state.groups = new Map((msg.groups || []).map((g) => [g.id, g]));
    loadUnread();

    setAuthBusy(false);
    showAuthError('');
    els.auth.hidden = true;
    els.app.hidden = false;
    setBgMode('app');

    els.meName.textContent = state.me;
    paintAvatar(els.meAvatar, state.me);
    setConnStatus('в сети', false);

    if (state.peer && isPeerAvailable(state.peer)) {
      openChat(state.peer);
    } else {
      state.peer = null;
      els.app.classList.remove('chat-open');
      els.chatView.hidden = true;
      els.chatEmpty.hidden = false;
    }
    renderUsers();
  }

  function loadUnread() {
    state.unread = new Map();
    try {
      const raw = JSON.parse(localStorage.getItem(LS_UNREAD + state.me) || '{}');
      if (raw && typeof raw === 'object') {
        for (const [k, v] of Object.entries(raw)) if (Number(v) > 0) state.unread.set(k, Number(v));
      }
    } catch (e) { /* игнорируем битые данные */ }
  }

  function saveUnread() {
    if (!state.me) return;
    const obj = {};
    for (const [k, v] of state.unread) if (v > 0) obj[k] = v;
    try { localStorage.setItem(LS_UNREAD + state.me, JSON.stringify(obj)); } catch (e) { /* переполнено */ }
  }

  function onPresence(users) {
    state.users = new Map((users || []).map((u) => [u.name, u]));
    if (state.peer && !isPeerAvailable(state.peer)) {
      state.peer = null;
      els.app.classList.remove('chat-open');
      els.chatView.hidden = true;
      els.chatEmpty.hidden = false;
    }
    renderUsers();
    renderPeerHeader();
  }

  function setConnStatus(text, offline) {
    els.connStatus.textContent = text;
    els.connStatus.classList.toggle('offline', !!offline);
  }

  // ------------------------------------------------------------------ Группы (данные)

  let lastCreatedByMe = null;

  function onGroupCreated(msg) {
    const g = msg.group;
    if (!g) return;
    const isNew = !state.groups.has(g.id);
    state.groups.set(g.id, g);
    // Второе уведомление о только что созданной мной группе (эхо запроса) не трогает экран
    if (g.id === lastCreatedByMe) return;
    if (isNew && msg.group.createdBy === state.me) {
      // Создатель сразу попадает в чат новой группы
      lastCreatedByMe = g.id;
      openChat({ type: 'group', id: g.id });
      return;
    }
    renderUsers();
    renderPeerHeader();
  }

  function onGroupUpdated(group) {
    if (!group) return;
    state.groups.set(group.id, group);
    syncGroupCallMembers();
    renderUsers();
    renderPeerHeader();
  }

  function onGroupLeft(msg) {
    const gid = msg.groupId;
    if (lastCreatedByMe === gid) lastCreatedByMe = null;
    state.groups.delete(gid);
    state.messages.delete(groupKey(gid));
    state.unread.delete(groupKey(gid));
    saveUnread();
    if (state.peer && state.peer.type === 'group' && state.peer.id === gid) closeChat();
    if (state.groupCall && state.groupCall.groupId === gid) {
      showToast('Вы покинули группу');
      groupLeaveCall(false);
    }
    if (state.incoming && state.incoming.isGroup && state.incoming.groupId === gid) hideIncoming(true);
    renderUsers();
  }

  // ------------------------------------------------------------------ Список: друзья и группы

  function renderUsers() {
    const query = els.search.value.trim().toLowerCase();
    const users = [...state.users.values()]
      .filter((u) => u.name !== state.me)
      .filter((u) => !query || u.name.toLowerCase().includes(query))
      .sort((a, b) => (Number(b.online) - Number(a.online)) || a.name.localeCompare(b.name, 'ru'));

    const groups = [...state.groups.values()]
      .filter((g) => !query || g.name.toLowerCase().includes(query))
      .sort((a, b) => a.name.localeCompare(b.name, 'ru'));

    els.users.textContent = '';
    const activeKey = state.peer ? peerKey(state.peer) : null;

    if (groups.length) {
      const head = document.createElement('div');
      head.className = 'list-head';
      head.textContent = 'Группы';
      els.users.appendChild(head);
      for (const g of groups) {
        els.users.appendChild(buildGroupItem(g, activeKey));
      }
    }

    if (users.length) {
      const head = document.createElement('div');
      head.className = 'list-head';
      head.textContent = 'Друзья';
      els.users.appendChild(head);
      for (const u of users) {
        els.users.appendChild(buildUserItem(u, activeKey));
      }
    }

    if (!groups.length && !users.length) {
      const empty = document.createElement('div');
      empty.className = 'users-empty';
      empty.textContent = query
        ? 'Никого не нашли.'
        : 'Пока здесь только вы. Позовите друзей — пусть откроют этот сайт и зарегистрируются, а потом создайте группу кнопкой «+».';
      els.users.appendChild(empty);
      return;
    }
  }

  function buildUserItem(u, activeKey) {
    const key = userKey(u.name);
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'user' + (activeKey === key ? ' active' : '');
    item.appendChild(makeAvatar(u.name, !!u.online));

    const meta = document.createElement('div');
    meta.className = 'user-meta';
    const nameEl = document.createElement('div');
    nameEl.className = 'user-name';
    nameEl.textContent = u.name;
    const subEl = document.createElement('div');
    subEl.className = 'user-sub' + (u.online ? ' online' : '');
    subEl.textContent = u.online ? 'в сети' : 'не в сети';
    meta.append(nameEl, subEl);
    item.appendChild(meta);

    const unread = state.unread.get(key) || 0;
    if (unread > 0) {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = unread > 99 ? '99+' : String(unread);
      item.appendChild(badge);
    }
    item.addEventListener('click', () => openChat({ type: 'user', name: u.name }));
    return item;
  }

  function buildGroupItem(g, activeKey) {
    const key = groupKey(g.id);
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'user' + (activeKey === key ? ' active' : '');
    item.appendChild(makeGroupAvatar(g));

    const meta = document.createElement('div');
    meta.className = 'user-meta';
    const nameEl = document.createElement('div');
    nameEl.className = 'user-name';
    nameEl.textContent = g.name;
    const subEl = document.createElement('div');
    subEl.className = 'user-sub';
    const n = g.members.length;
    subEl.textContent = `${n} ${plural(n, 'участник', 'участника', 'участников')} · группа`;
    meta.append(nameEl, subEl);
    item.appendChild(meta);

    const unread = state.unread.get(key) || 0;
    if (unread > 0) {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = unread > 99 ? '99+' : String(unread);
      item.appendChild(badge);
    }
    item.addEventListener('click', () => openChat({ type: 'group', id: g.id }));
    return item;
  }

  els.search.addEventListener('input', renderUsers);

  // ------------------------------------------------------------------ Чат

  function getMsgs(key) {
    if (!state.messages.has(key)) state.messages.set(key, []);
    return state.messages.get(key);
  }

  function openChat(peer) {
    if (!isPeerAvailable(peer)) return;
    state.peer = peer;
    const key = peerKey(peer);
    markRead(key);
    clearTyping();
    clearTimeout(state.typingScheduled);
    state.typingScheduled = null;
    els.app.classList.add('chat-open');
    els.chatEmpty.hidden = true;
    els.chatView.hidden = false;
    renderPeerHeader();
    renderMessages();
    renderUsers();
    if (peer.type === 'group') wsSend({ type: 'history', groupId: peer.id });
    else wsSend({ type: 'history', with: peer.name });
    if (window.matchMedia('(min-width: 761px)').matches) setTimeout(() => els.input.focus(), 0);
  }

  function closeChat() {
    state.peer = null;
    els.app.classList.remove('chat-open');
    els.chatView.hidden = true;
    els.chatEmpty.hidden = false;
    renderUsers();
  }
  els.btnBack.addEventListener('click', closeChat);

  function renderPeerHeader() {
    const peer = state.peer;
    if (!peer) return;
    const key = peerKey(peer);
    const typingHere = state.typing && state.typing.key === key;

    if (peer.type === 'group') {
      const g = state.groups.get(peer.id);
      if (!g) return;
      paintGroupAvatar(els.peerAvatar, g.name);
      els.peerName.textContent = g.name;
      const n = g.members.length;
      if (typingHere) {
        els.peerStatus.textContent = `${state.typing.name} печатает…`;
        els.peerStatus.className = 'peer-status';
      } else {
        els.peerStatus.textContent = `${n} ${plural(n, 'участник', 'участника', 'участников')} · ${n} ${plural(n, 'онлайн', 'онлайн', 'онлайн')}`;
        els.peerStatus.className = 'peer-status';
      }
      const canCall = g.members.some((m) => m !== state.me);
      els.btnCall.classList.toggle('offline', !canCall);
      els.btnVideo.classList.toggle('offline', !canCall);
      els.btnCall.title = canCall ? 'Групповой голосовой звонок' : 'В группе пока никого нет';
      els.btnVideo.title = canCall ? 'Групповой видеозвонок' : 'В группе пока никого нет';
      els.btnCall.setAttribute('aria-label', 'Групповой голосовой звонок');
      els.btnVideo.setAttribute('aria-label', 'Групповой видеозвонок');
      els.input.placeholder = `Сообщение в «${g.name}»…`;
      els.btnGroupAdd.hidden = false;
      els.btnGroupLeave.hidden = false;
      return;
    }

    els.btnGroupAdd.hidden = true;
    els.btnGroupLeave.hidden = true;

    const name = peer.name;
    const u = state.users.get(name);
    const online = !!(u && u.online);

    paintAvatar(els.peerAvatar, name);
    addDot(els.peerAvatar, online);
    els.peerName.textContent = name;

    if (typingHere) {
      els.peerStatus.textContent = 'печатает…';
      els.peerStatus.className = 'peer-status';
    } else {
      els.peerStatus.textContent = online ? 'в сети' : 'не в сети';
      els.peerStatus.className = 'peer-status' + (online ? ' online' : '');
    }

    els.btnCall.classList.toggle('offline', !online);
    els.btnVideo.classList.toggle('offline', !online);
    const callTitle = online ? 'Голосовой звонок' : 'Пользователь не в сети';
    els.btnCall.title = callTitle;
    els.btnVideo.title = online ? 'Видеозвонок' : 'Пользователь не в сети';
    els.btnCall.setAttribute('aria-label', 'Голосовой звонок');
    els.btnVideo.setAttribute('aria-label', 'Видеозвонок');
    els.input.placeholder = 'Сообщение…';
  }

  function renderMessages() {
    const box = els.messages;
    box.textContent = '';
    const peer = state.peer;
    const list = peer ? getMsgs(peerKey(peer)) : [];

    if (!list.length) {
      const note = document.createElement('div');
      note.className = 'messages-empty';
      const group = peer && peer.type === 'group' ? state.groups.get(peer.id) : null;
      note.textContent = group
        ? `Сообщений пока нет. Напишите первым в «${group.name}», чтобы начать разговор.`
        : `Сообщений пока нет. Напишите первым — ${peer ? peer.name : ''}, чтобы начать разговор.`;
      box.appendChild(note);
      return;
    }

    const prev = box.querySelector('.messages-empty');
    if (prev) prev.remove();

    let lastDay = '';
    for (const m of list) {
      const dk = dayKey(m.ts);
      if (dk !== lastDay) {
        const sep = document.createElement('div');
        sep.className = 'day-sep';
        sep.textContent = dayLabel(m.ts);
        box.appendChild(sep);
        lastDay = dk;
      }
      if (m.system) {
        const sys = document.createElement('div');
        sys.className = 'msg-system';
        sys.textContent = m.text;
        box.appendChild(sys);
        continue;
      }
      const bubble = document.createElement('div');
      bubble.className = 'msg ' + (m.from === state.me ? 'out' : 'in') + (m.pending ? ' pending' : '');
      if (peer && peer.type === 'group' && m.from !== state.me) {
        const author = document.createElement('div');
        author.className = 'msg-author';
        author.textContent = m.from;
        author.style.color = `hsl(${hashHue(m.from)} 78% 72%)`;
        bubble.appendChild(author);
      }
      const text = document.createElement('div');
      text.className = 'msg-text';
      text.textContent = m.text;
      const meta = document.createElement('div');
      meta.className = 'msg-meta';
      meta.textContent = fmtTime(m.ts) + (m.pending ? ' · отправляется' : '');
      bubble.append(text, meta);
      box.appendChild(bubble);
    }
    box.scrollTop = box.scrollHeight;
  }

  function onHistory(msg) {
    const key = msg.groupId ? groupKey(msg.groupId) : msg.with ? userKey(msg.with) : null;
    if (!key) return;
    const list = (msg.messages || []).map((m) => ({ ...m, pending: false, tempId: undefined }));
    if (state.typing && state.typing.key === key && list.length) clearTyping();
    state.messages.set(key, list);
    if (state.peer && peerKey(state.peer) === key) renderMessages();
  }

  function onIncomingMessage(m) {
    const key = messageThreadKey(m);
    const list = getMsgs(key);

    if (m.tempId) {
      const idx = list.findIndex((x) => x.tempId === m.tempId || x.id === m.tempId);
      if (idx !== -1) {
        list[idx] = { ...m, pending: false };
        if (state.peer && peerKey(state.peer) === key) renderMessages();
        return;
      }
    }

    list.push({ ...m, pending: false });
    if (state.peer && peerKey(state.peer) === key) {
      renderMessages();
    }

    if (m.from !== state.me) {
      if (!m.system) clearTyping();
      if (state.peer && peerKey(state.peer) === key && !document.hidden) {
        markRead(key);
      } else {
        addUnread(key);
        tone(880, 0.09, 0.04);
      }
      if (state.peer && peerKey(state.peer) === key) renderMessages();
      renderUsers();
    }
  }

  function addUnread(key) {
    state.unread.set(key, (state.unread.get(key) || 0) + 1);
    saveUnread();
  }

  function markRead(key) {
    if ((state.unread.get(key) || 0) > 0) {
      state.unread.delete(key);
      saveUnread();
    }
  }

  function onTyping(key, from) {
    if (!state.peer || peerKey(state.peer) !== key) return;
    state.typing = { key, name: from };
    renderPeerHeader();
    clearTimeout(state.typingTimer);
    state.typingTimer = setTimeout(() => {
      if (state.typing && state.typing.key === key) {
        state.typing = null;
        renderPeerHeader();
      }
    }, 4000);
  }

  function clearTyping() {
    clearTimeout(state.typingTimer);
    if (state.typing) {
      state.typing = null;
      renderPeerHeader();
    }
  }

  function autosize() {
    els.input.style.height = 'auto';
    els.input.style.height = Math.min(els.input.scrollHeight, 150) + 'px';
  }

  function sendMessage() {
    const text = els.input.value.trim();
    if (!text || !state.peer) return;
    const peer = state.peer;
    const key = peerKey(peer);
    const tempId = 't' + uuid();
    const payload = peer.type === 'group'
      ? { type: 'message', groupId: peer.id, text, tempId }
      : { type: 'message', to: peer.name, text, tempId };
    if (!wsSend(payload)) {
      showToast('Нет соединения — сообщение не отправлено');
      return;
    }
    getMsgs(key).push({
      id: tempId,
      from: state.me,
      to: peer.type === 'user' ? peer.name : null,
      groupId: peer.type === 'group' ? peer.id : undefined,
      text,
      ts: Date.now(),
      tempId,
      pending: true,
    });
    els.input.value = '';
    autosize();
    renderMessages();
  }

  els.composer.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage();
  });

  els.input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      sendMessage();
    }
  });

  els.input.addEventListener('input', () => {
    autosize();
    if (!state.peer || !els.input.value.trim()) return;
    const now = Date.now();
    const sendTyping = () => {
      if (!state.peer) return;
      state.lastTypingSent = Date.now();
      if (state.peer.type === 'group') wsSend({ type: 'typing', groupId: state.peer.id });
      else wsSend({ type: 'typing', to: state.peer.name });
    };
    const wait = 2000 - (now - state.lastTypingSent);
    if (wait <= 0) {
      sendTyping();
    } else if (!state.typingScheduled) {
      state.typingScheduled = setTimeout(() => {
        state.typingScheduled = null;
        if (state.peer && els.input.value.trim()) sendTyping();
      }, wait);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && state.peer) {
      markRead(peerKey(state.peer));
      renderUsers();
      els.messages.scrollTop = els.messages.scrollHeight;
    }
  });

  // ------------------------------------------------------------------ Создание группы

  function openGroupModal() {
    els.groupName.value = '';
    showGroupError('');
    renderGroupPicker();
    els.groupModal.hidden = false;
    setTimeout(() => els.groupName.focus(), 0);
  }

  function closeGroupModal() {
    els.groupModal.hidden = true;
  }

  function showGroupError(text) {
    els.groupError.textContent = text || '';
    els.groupError.hidden = !text;
  }

  const GROUP_NAME_RE = /^[A-Za-zА-Яа-яЁё0-9 _.\-!?()]{2,40}$/;

  function renderGroupPicker() {
    els.groupMembers.textContent = '';
    const friends = [...state.users.values()]
      .filter((u) => u.name !== state.me)
      .sort((a, b) => (Number(b.online) - Number(a.online)) || a.name.localeCompare(b.name, 'ru'));
    if (!friends.length) {
      const note = document.createElement('div');
      note.className = 'users-empty';
      note.textContent = 'Пока нет других пользователей. Создайте группу и добавьте друзей позже, когда они зарегистрируются.';
      els.groupMembers.appendChild(note);
      return;
    }
    for (const u of friends) {
      const label = document.createElement('label');
      label.className = 'pick-row';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = u.name;
      cb.className = 'pick-checkbox';
      const av = makeAvatar(u.name, !!u.online);
      av.style.width = '34px';
      av.style.height = '34px';
      av.style.fontSize = '14px';
      const name = document.createElement('span');
      name.className = 'pick-name';
      name.textContent = u.name;
      const status = document.createElement('span');
      status.className = 'pick-status' + (u.online ? ' online' : '');
      status.textContent = u.online ? 'в сети' : 'не в сети';
      label.append(cb, av, name, status);
      els.groupMembers.appendChild(label);
    }
  }

  function selectedGroupMembers() {
    return [...els.groupMembers.querySelectorAll('.pick-checkbox:checked')].map((cb) => cb.value);
  }

  els.btnNewGroup.addEventListener('click', openGroupModal);
  els.btnGroupCancel.addEventListener('click', closeGroupModal);
  els.btnGroupCancel2.addEventListener('click', closeGroupModal);
  els.groupModal.addEventListener('click', (e) => {
    if (e.target === els.groupModal) closeGroupModal();
  });

  els.groupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = els.groupName.value.trim();
    if (!GROUP_NAME_RE.test(name)) {
      showGroupError('Название: от 2 до 40 символов — буквы, цифры, пробел и знаки _ . - ! ? ( )');
      return;
    }
    if (!wsSend({ type: 'group-create', name, members: selectedGroupMembers() })) {
      showGroupError('Нет соединения с сервером');
      return;
    }
    closeGroupModal();
    els.btnGroupCreate.disabled = true;
    setTimeout(() => { els.btnGroupCreate.disabled = false; }, 600);
  });

  // ------------------------------------------------------------------ Добавление участников / выход из группы

  function showAddError(text) {
    els.addError.textContent = text || '';
    els.addError.hidden = !text;
  }

  function openAddModal() {
    if (!state.peer || state.peer.type !== 'group') return;
    const g = state.groups.get(state.peer.id);
    if (!g) return;
    state.addTargetGroupId = g.id;
    showAddError('');
    els.addMembers.textContent = '';
    const candidates = [...state.users.values()]
      .filter((u) => u.name !== state.me && !g.members.includes(u.name))
      .sort((a, b) => (Number(b.online) - Number(a.online)) || a.name.localeCompare(b.name, 'ru'));
    if (!candidates.length) {
      const note = document.createElement('div');
      note.className = 'users-empty';
      note.textContent = 'Все знакомые уже в группе. Новые пользователи появятся здесь, когда зарегистрируются.';
      els.addMembers.appendChild(note);
    } else {
      for (const u of candidates) {
        const label = document.createElement('label');
        label.className = 'pick-row';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.value = u.name;
        cb.className = 'pick-checkbox';
        const av = makeAvatar(u.name, !!u.online);
        av.style.width = '34px';
        av.style.height = '34px';
        av.style.fontSize = '14px';
        const name = document.createElement('span');
        name.className = 'pick-name';
        name.textContent = u.name;
        const status = document.createElement('span');
        status.className = 'pick-status' + (u.online ? ' online' : '');
        status.textContent = u.online ? 'в сети' : 'не в сети';
        label.append(cb, av, name, status);
        els.addMembers.appendChild(label);
      }
    }
    els.addModal.hidden = false;
  }

  function closeAddModal() {
    els.addModal.hidden = true;
    state.addTargetGroupId = null;
  }

  els.btnGroupAdd.addEventListener('click', openAddModal);
  els.btnAddCancel.addEventListener('click', closeAddModal);
  els.btnAddCancel2.addEventListener('click', closeAddModal);
  els.addModal.addEventListener('click', (e) => {
    if (e.target === els.addModal) closeAddModal();
  });
  els.addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const gid = state.addTargetGroupId;
    if (!gid) return;
    const members = [...els.addMembers.querySelectorAll('.pick-checkbox:checked')].map((cb) => cb.value);
    if (!members.length) { showAddError('Отметьте хотя бы одного участника.'); return; }
    if (!wsSend({ type: 'group-add', groupId: gid, members })) { showAddError('Нет соединения с сервером'); return; }
    closeAddModal();
  });

  els.btnGroupLeave.addEventListener('click', () => {
    if (!state.peer || state.peer.type !== 'group') return;
    const g = state.groups.get(state.peer.id);
    if (!g) return;
    const sure = window.confirm(`Выйти из группы «${g.name}»?`);
    if (!sure) return;
    wsSend({ type: 'group-leave', groupId: g.id });
  });

  // ------------------------------------------------------------------ Звонки: общее

  async function acquireLocalMedia(media) {
    // Никогда не выбрасывает ошибку: если микрофона/камеры нет или доступ запрещён,
    // возвращает пустой поток — звонок идёт в режиме «слушатель/наблюдатель».
    const result = { stream: new MediaStream(), hasAudio: false, hasVideo: false, error: null };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return result;
    const videoHd = { width: { ideal: 1280 }, height: { ideal: 720 } };
    const attempts = media === 'video'
      ? [{ audio: true, video: videoHd }, { audio: true, video: true }, { audio: true }, { video: true }]
      : [{ audio: true }];
    for (const constraints of attempts) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        const hasAudio = stream.getAudioTracks().length > 0;
        const hasVideo = stream.getVideoTracks().length > 0;
        if (!hasAudio && !hasVideo) {
          stream.getTracks().forEach((t) => t.stop());
          continue;
        }
        result.stream = stream;
        result.hasAudio = hasAudio;
        result.hasVideo = hasVideo;
        return result;
      } catch (err) {
        result.error = result.error || err;
        const name = err && err.name;
        // пользователь запретил доступ или API недоступен — дальше пробовать бессмысленно
        if (name === 'NotAllowedError' || name === 'SecurityError' || name === 'NotSupportedError') break;
      }
    }
    return result;
  }

  function attachLocalMedia(pc, stream, media) {
    const audioTracks = stream ? stream.getAudioTracks() : [];
    const videoTracks = stream ? stream.getVideoTracks() : [];
    for (const t of audioTracks) pc.addTrack(t, stream);
    for (const t of videoTracks) pc.addTrack(t, stream);
    // Если микрофона/камеры нет — всё равно принимаем чужой звук/видео (recvonly)
    if (!audioTracks.length) pc.addTransceiver('audio', { direction: 'recvonly' });
    if (media === 'video' && !videoTracks.length) pc.addTransceiver('video', { direction: 'recvonly' });
  }

  function mediaHintText(hasAudio, hasVideo, media, isGroup) {
    if (!hasAudio && !hasVideo) {
      return isGroup
        ? 'Вы в режиме наблюдателя: микрофон и камера недоступны — вы только слушаете и смотрите.'
        : 'Микрофон и камера недоступны — вы только слушаете и смотрите.';
    }
    if (!hasAudio) return 'Микрофон недоступен — вас не слышно, но вы всё слышите и видите.';
    if (media === 'video' && !hasVideo) return 'Камера недоступна — вас только слышно.';
    return '';
  }

  function applySpeakerState() {
    els.remoteVideo.muted = state.speakerOff;
    els.btnSpeaker.classList.toggle('off', state.speakerOff);
    els.btnSpeaker.title = state.speakerOff ? 'Включить звук собеседника' : 'Выключить звук собеседника';
    els.btnGSpeaker.classList.toggle('off', state.speakerOff);
    els.btnGSpeaker.title = state.speakerOff ? 'Включить звук звонка' : 'Выключить звук звонка';
    const gc = state.groupCall;
    if (gc) {
      for (const ps of gc.peers.values()) {
        if (ps.audioEl) ps.audioEl.muted = state.speakerOff;
      }
    }
  }

  function toggleSpeaker() {
    state.speakerOff = !state.speakerOff;
    applySpeakerState();
  }

  function toggleFullscreen(target) {
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (target && target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
    } catch (e) { /* полноэкранный режим недоступен */ }
  }

  document.addEventListener('fullscreenchange', () => {
    const on = !!document.fullscreenElement;
    els.btnFullscreen.title = on ? 'Выйти из полноэкранного режима' : 'На весь экран';
    els.btnGFullscreen.title = on ? 'Выйти из полноэкранного режима' : 'На весь экран';
  });

  function stopStream(stream) {
    if (!stream) return;
    try { stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* уже остановлен */ }
  }

  // ------------------------------------------------------------------ Личный звонок

  function setCallStatus(call) {
    if (call.status === 'active') {
      const sec = Math.max(0, Math.floor((Date.now() - call.startedAt) / 1000));
      els.callTimer.textContent = fmtDuration(sec);
    } else if (call.status === 'calling') {
      els.callTimer.textContent = call.media === 'video' ? 'Видеовызов…' : 'Вызов…';
    } else {
      els.callTimer.textContent = 'Соединение…';
    }
  }

  function updateCallHint(call) {
    const text = call ? mediaHintText(call.hasAudio, call.hasVideo, call.media, false) : '';
    els.callHint.textContent = text;
    els.callHint.hidden = !text;
  }

  function makePC(call) {
    const pc = new RTCPeerConnection({ iceServers: state.iceServers });

    pc.onicecandidate = (e) => {
      if (e.candidate) wsSend({ type: 'ice', to: call.peer, callId: call.id, candidate: e.candidate });
    };

    pc.ontrack = (e) => {
      let stream = e.streams && e.streams[0];
      if (!stream) {
        stream = call.remoteStream || new MediaStream();
        if (!stream.getTracks().includes(e.track)) stream.addTrack(e.track);
      }
      call.remoteStream = stream;
      els.remoteVideo.srcObject = stream;
      if (call.media === 'video' && e.track.kind === 'video') {
        els.remoteVideo.classList.remove('audio-only');
        els.remotePlaceholder.hidden = true;
      }
      els.remoteVideo.muted = state.speakerOff;
      els.remoteVideo.play().catch(() => {});
    };

    pc.onconnectionstatechange = () => {
      if (state.call !== call) return;
      const st = pc.connectionState || pc.iceConnectionState;
      if (st === 'connected') {
        if (call.status !== 'active') {
          call.status = 'active';
          call.startedAt = Date.now();
          clearTimeout(call.timeout);
          setCallStatus(call);
        }
      } else if (st === 'failed') {
        showToast('Не удалось соединиться с собеседником');
        endCall(true);
      } else if (st === 'disconnected') {
        showToast('Связь прервалась');
        endCall(true);
      }
    };

    return pc;
  }

  function showCallScreen(call) {
    els.callScreen.hidden = false;
    document.body.classList.add('in-call');
    paintAvatar(els.callAvatar, call.peer);
    els.callPeerName.textContent = call.peer;
    els.remoteVideo.srcObject = null;
    els.remoteVideo.hidden = false;
    els.remoteVideo.classList.add('audio-only');
    els.remoteVideo.muted = state.speakerOff;
    els.remotePlaceholder.hidden = false;
    const hasLocalVideo = !!(call.localStream && call.hasVideo);
    els.localVideo.srcObject = hasLocalVideo ? call.localStream : null;
    els.localVideo.hidden = call.media !== 'video' || !hasLocalVideo;
    els.localVideo.classList.remove('cam-off');
    els.btnCam.hidden = call.media !== 'video';
    els.btnCam.classList.remove('off');
    els.btnMute.classList.remove('off');
    els.btnMute.title = 'Выключить микрофон';
    els.btnCam.title = 'Выключить камеру';
    if (hasLocalVideo) els.localVideo.play().catch(() => {});
    updateCallHint(call);
    applySpeakerState();
    setCallStatus(call);
    clearInterval(call.timerInt);
    call.timerInt = setInterval(() => { if (state.call === call) setCallStatus(call); }, 500);
  }

  function stopCallMedia(call) {
    clearTimeout(call.timeout);
    clearInterval(call.timerInt);
    if (call.pc) {
      try {
        call.pc.onicecandidate = null;
        call.pc.ontrack = null;
        call.pc.onconnectionstatechange = null;
        call.pc.close();
      } catch (e) { /* уже закрыт */ }
    }
    stopStream(call.localStream);
    els.remoteVideo.srcObject = null;
    els.localVideo.srcObject = null;
    els.callScreen.hidden = true;
    els.callHint.hidden = true;
    document.body.classList.remove('in-call');
  }

  function endCall(sendSignal) {
    const call = state.call;
    if (!call) return;
    state.call = null;
    if (sendSignal) wsSend({ type: 'call-end', to: call.peer, callId: call.id });
    stopCallMedia(call);
  }

  function flushIce(call) {
    const pc = call.pc;
    if (!pc) return;
    const queued = call.pendingIce.splice(0);
    for (const c of queued) pc.addIceCandidate(c).catch(() => {});
  }

  function addRemoteIce(call, candidate) {
    const pc = call.pc;
    if (!pc || !pc.remoteDescription || !pc.remoteDescription.type) {
      call.pendingIce.push(candidate);
    } else {
      pc.addIceCandidate(candidate).catch(() => {});
    }
  }

  async function startCall(media) {
    if (!state.me || !state.peer) return;
    if (state.call) { showToast('Вы уже в звонке'); return; }
    if (state.groupCall) { showToast('Вы уже в групповом звонке'); return; }
    if (state.incoming) { showToast('Сначала ответьте на входящий звонок'); return; }
    if (state.peer.type === 'group') {
      const g = state.groups.get(state.peer.id);
      if (!g) return;
      if (!g.members.some((m) => m !== state.me)) { showToast('В группе пока некому звонить'); return; }
      await startGroupCall(media);
      return;
    }
    const peer = state.peer.name;
    const u = state.users.get(peer);
    if (!u || !u.online) { showToast(`${peer} сейчас не в сети`); return; }
    if (!state.ws || state.ws.readyState !== WebSocket.OPEN) { showToast('Нет соединения с сервером'); return; }

    const callId = uuid();
    const mediaInfo = await acquireLocalMedia(media);
    if (state.call) {
      stopStream(mediaInfo.stream);
      showToast('Вы уже в звонке');
      return;
    }

    const call = {
      id: callId,
      peer,
      media,
      direction: 'out',
      pc: null,
      localStream: mediaInfo.stream,
      hasAudio: mediaInfo.hasAudio,
      hasVideo: mediaInfo.hasVideo,
      remoteStream: null,
      status: 'calling',
      pendingIce: [],
      startedAt: 0,
      timerInt: null,
      timeout: null,
      muted: false,
      camOff: false,
    };
    state.call = call;

    const pc = makePC(call);
    call.pc = pc;
    attachLocalMedia(pc, mediaInfo.stream, media);
    showCallScreen(call);

    call.timeout = setTimeout(() => {
      if (state.call === call && call.status === 'calling') {
        showToast(`${peer} не отвечает`);
        endCall(true);
      }
    }, 45000);

    try {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      if (!wsSend({ type: 'call-offer', to: peer, callId, media, sdp: pc.localDescription })) {
        showToast('Нет соединения с сервером');
        endCall(false);
      }
    } catch (e) {
      showToast('Не удалось начать звонок');
      endCall(true);
    }
  }

  els.btnCall.addEventListener('click', () => startCall('audio'));
  els.btnVideo.addEventListener('click', () => startCall('video'));

  function onIncomingCall(msg) {
    if (state.call || state.groupCall || state.incoming) {
      wsSend({ type: 'call-busy', to: msg.from, callId: msg.callId });
      return;
    }
    state.incoming = {
      isGroup: false,
      from: msg.from,
      callId: msg.callId,
      media: msg.media === 'video' ? 'video' : 'audio',
      sdp: msg.sdp,
      pendingIce: [],
    };
    paintAvatar(els.incomingAvatar, msg.from);
    els.incomingName.textContent = msg.from;
    els.incomingType.textContent = msg.media === 'video' ? 'Входящий видеозвонок' : 'Входящий звонок';
    els.incoming.hidden = false;
    startRingtone();
    startTitleAlert(`${msg.from} звонит — кулебяка`);
  }

  function hideIncoming(showCancelToast) {
    if (!state.incoming) return;
    state.incoming = null;
    els.incoming.hidden = true;
    stopRingtone();
    stopTitleAlert();
    if (showCancelToast) showToast('Звонок отменён');
  }

  function declineIncoming() {
    const inc = state.incoming;
    if (!inc) return;
    hideIncoming(false);
    if (inc.isGroup) {
      wsSend({ type: 'group-call-leave', groupId: inc.groupId, callId: inc.callId });
    } else {
      wsSend({ type: 'call-decline', to: inc.from, callId: inc.callId });
    }
  }

  async function acceptIncoming() {
    const inc = state.incoming;
    if (!inc) return;
    stopRingtone();
    stopTitleAlert();
    els.incoming.hidden = true;

    if (inc.isGroup) {
      state.incoming = null;
      await joinGroupCall(inc);
      return;
    }

    const mediaInfo = await acquireLocalMedia(inc.media);
    state.incoming = null;

    if (state.call || state.groupCall) {
      stopStream(mediaInfo.stream);
      wsSend({ type: 'call-busy', to: inc.from, callId: inc.callId });
      return;
    }

    const call = {
      id: inc.callId,
      peer: inc.from,
      media: inc.media,
      direction: 'in',
      pc: null,
      localStream: mediaInfo.stream,
      hasAudio: mediaInfo.hasAudio,
      hasVideo: mediaInfo.hasVideo,
      remoteStream: null,
      status: 'connecting',
      pendingIce: inc.pendingIce.slice(),
      startedAt: 0,
      timerInt: null,
      timeout: null,
      muted: false,
      camOff: false,
    };
    state.call = call;

    const pc = makePC(call);
    call.pc = pc;
    attachLocalMedia(pc, mediaInfo.stream, inc.media);
    showCallScreen(call);

    try {
      await pc.setRemoteDescription(inc.sdp);
      flushIce(call);
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      if (!wsSend({ type: 'call-answer', to: inc.from, callId: call.id, sdp: pc.localDescription })) {
        showToast('Нет соединения с сервером');
        endCall(false);
      }
    } catch (e) {
      showToast('Не удалось принять звонок');
      endCall(true);
    }
  }

  async function onCallAnswer(msg) {
    const call = state.call;
    if (!call || call.id !== msg.callId || call.direction !== 'out') return;
    clearTimeout(call.timeout);
    call.status = 'connecting';
    try {
      await call.pc.setRemoteDescription(msg.sdp);
      flushIce(call);
      setCallStatus(call);
    } catch (e) {
      showToast('Ошибка соединения');
      endCall(true);
    }
  }

  function onRemoteIce(msg) {
    const call = state.call;
    if (call && call.id === msg.callId) {
      addRemoteIce(call, msg.candidate);
    } else if (state.incoming && !state.incoming.isGroup && state.incoming.callId === msg.callId) {
      state.incoming.pendingIce.push(msg.candidate);
    }
  }

  function onRemoteDecline(msg) {
    if (msg.groupId) return;
    if (state.call && state.call.id === msg.callId) {
      showToast(`${state.call.peer} отклонил(а) звонок`);
      endCall(false);
    } else if (state.incoming && !state.incoming.isGroup && state.incoming.callId === msg.callId) {
      hideIncoming(true);
    }
  }

  function onRemoteBusy(msg) {
    if (msg.groupId) return;
    if (state.call && state.call.id === msg.callId) {
      showToast('Собеседник сейчас разговаривает');
      endCall(false);
    }
  }

  function onRemoteCallEnd(msg) {
    if (msg.groupId) return;
    if (state.incoming && !state.incoming.isGroup && state.incoming.callId === msg.callId) {
      hideIncoming(true);
      return;
    }
    if (state.call && state.call.id === msg.callId) {
      showToast(msg.reason === 'disconnected' ? 'Собеседник отключился' : 'Звонок завершён');
      endCall(false);
    }
  }

  function onCallFailed(msg) {
    const call = state.call;
    if (!call || call.id !== msg.callId) return;
    if (msg.reason === 'offline') showToast(`${call.peer} сейчас не в сети`);
    else showToast('Не удалось позвонить');
    endCall(false);
  }

  els.btnAccept.addEventListener('click', acceptIncoming);
  els.btnDecline.addEventListener('click', declineIncoming);
  els.btnHangup.addEventListener('click', () => endCall(true));

  function toggleMute() {
    const call = state.call;
    if (!call) return;
    if (!call.hasAudio) {
      showToast('Микрофон недоступен — вы в режиме слушателя', 2600);
      return;
    }
    call.muted = !call.muted;
    call.localStream.getAudioTracks().forEach((t) => { t.enabled = !call.muted; });
    els.btnMute.classList.toggle('off', call.muted);
    els.btnMute.title = call.muted ? 'Включить микрофон' : 'Выключить микрофон';
  }

  function toggleCam() {
    const call = state.call;
    if (!call || call.media !== 'video') return;
    if (!call.hasVideo) {
      showToast('Камера недоступна — вы в режиме слушателя', 2600);
      return;
    }
    call.camOff = !call.camOff;
    call.localStream.getVideoTracks().forEach((t) => { t.enabled = !call.camOff; });
    els.btnCam.classList.toggle('off', call.camOff);
    els.btnCam.title = call.camOff ? 'Включить камеру' : 'Выключить камеру';
    els.localVideo.classList.toggle('cam-off', call.camOff);
  }

  els.btnMute.addEventListener('click', toggleMute);
  els.btnCam.addEventListener('click', toggleCam);
  els.btnSpeaker.addEventListener('click', toggleSpeaker);
  els.btnFullscreen.addEventListener('click', () => toggleFullscreen(els.callScreen));

  // ------------------------------------------------------------------ Групповой звонок (mesh)

  function groupCallMembers(gc) {
    return [state.me, ...gc.pendingJoin, ...gc.peers.keys()].filter((v, i, a) => v && a.indexOf(v) === i);
  }

  function updateGroupCallStatus(gc) {
    const total = groupCallMembers(gc).length;
    const elapsed = gc.startedAt ? fmtDuration(Math.floor((Date.now() - gc.startedAt) / 1000)) : '';
    const parts = [];
    if (elapsed) parts.push(elapsed);
    parts.push(`${total} ${plural(total, 'участник', 'участника', 'участников')}`);
    if (gc.status !== 'active') parts.push('подключение…');
    els.groupCallStatus.textContent = parts.join(' · ');
  }

  function groupTilesForRender(gc) {
    const tiles = [];
    const me = gc.meTile;
    if (me) tiles.push(me);
    for (const peer of gc.order) {
      if (!groupCallMembers(gc).includes(peer)) continue;
      const tile = gc.tiles.get(peer);
      if (tile) tiles.push(tile);
      else tiles.push({ user: peer, status: 'connecting', stream: null, audio: true, video: false });
    }
    return tiles;
  }

  function renderGroupGrid(gc) {
    // Убедимся, что для каждого участника есть плитка
    for (const peer of groupCallMembers(gc)) {
      if (peer === state.me) continue;
      if (!gc.tiles.has(peer)) {
        gc.tiles.set(peer, { user: peer, status: 'connecting', stream: null, audio: false, video: false });
        if (!gc.order.includes(peer)) gc.order.push(peer);
      }
    }
    for (const peer of [...gc.tiles.keys()]) {
      if (peer !== state.me && !groupCallMembers(gc).includes(peer)) gc.tiles.delete(peer);
    }

    const tiles = groupTilesForRender(gc);
    const count = tiles.length;
    let layout = 'n1';
    if (count === 2) layout = 'n2';
    else if (count === 3) layout = 'n3';
    else if (count === 4) layout = 'n4';
    else if (count <= 6) layout = 'n56';
    else if (count <= 9) layout = 'n79';
    else if (count >= 10) layout = 'n10';
    els.groupGrid.className = 'group-grid ' + layout;

    const existing = new Map();
    for (const el of [...els.groupGrid.children]) existing.set(el.dataset.user, el);

    // Удалить лишние
    for (const [user, el] of existing) {
      if (!tiles.some((t) => t.user === user)) {
        el.remove();
        existing.delete(user);
      }
    }
    // Создать/обновить и расставить по порядку
    for (const t of tiles) {
      let el = existing.get(t.user);
      if (!el) {
        el = buildGroupTile(t.user);
        existing.set(t.user, el);
      }
      applyGroupTile(el, t);
      els.groupGrid.appendChild(el);
    }
    updateGroupCallStatus(gc);
  }

  function buildGroupTile(user) {
    const el = document.createElement('div');
    el.className = 'tile';
    el.dataset.user = user;

    const video = document.createElement('video');
    video.className = 'tile-video';
    video.autoplay = true;
    video.playsInline = true;
    if (user !== state.me) video.muted = true; // звук идёт через <audio>
    if (user === state.me) video.muted = true;

    const ph = document.createElement('div');
    ph.className = 'tile-placeholder';
    const av = document.createElement('div');
    av.className = 'avatar tile-avatar';
    paintAvatar(av, user);
    const nm = document.createElement('div');
    nm.className = 'tile-name';
    nm.textContent = user;
    ph.append(av, nm);

    const label = document.createElement('div');
    label.className = 'tile-label';
    label.textContent = user;

    const chip = document.createElement('div');
    chip.className = 'tile-chip';
    chip.textContent = 'подключение…';

    el.append(video, ph, label, chip);
    return el;
  }

  function applyGroupTile(el, t) {
    const isMe = t.user === state.me;
    const video = el.querySelector('.tile-video');
    const ph = el.querySelector('.tile-placeholder');
    const label = el.querySelector('.tile-label');
    const chip = el.querySelector('.tile-chip');

    label.textContent = isMe ? `${t.user} (вы${t.listener ? ', слушатель' : ''})` : t.user;

    if (t.stream) {
      if (video.srcObject !== t.stream) video.srcObject = t.stream;
      video.play().catch(() => {});
    } else {
      video.srcObject = null;
    }

    const showVideo = !!t.stream && t.video && t.status === 'connected';
    video.hidden = !showVideo;
    ph.hidden = showVideo;

    const hasMedia = !!t.stream && (t.audio || t.video);
    el.classList.toggle('connected', t.status === 'connected');
    el.classList.toggle('listener', t.status === 'connected' && !hasMedia);
    if (t.status !== 'connected') {
      chip.hidden = false;
      chip.textContent = t.status === 'failed' ? 'не удалось соединиться' : 'подключение…';
    } else if (!hasMedia) {
      chip.hidden = false;
      chip.textContent = 'наблюдатель';
    } else {
      chip.hidden = true;
    }
  }

  function buildLocalTile(gc) {
    const listener = !gc.hasAudio && !gc.hasVideo;
    const tile = {
      user: state.me,
      status: 'connected',
      stream: gc.localStream,
      audio: gc.hasAudio && !gc.muted,
      video: gc.media === 'video' && gc.hasVideo && !gc.camOff,
      listener,
    };
    gc.tiles.set(state.me, tile);
    applyGroupTile(buildGroupTile(state.me), tile);
    return tile;
  }

  function updateGroupCallHint(gc) {
    const text = gc ? mediaHintText(gc.hasAudio, gc.hasVideo, gc.media, true) : '';
    els.groupCallHint.textContent = text;
    els.groupCallHint.hidden = !text;
  }

  function showGroupCallScreen(gc) {
    els.groupCall.hidden = false;
    document.body.classList.add('in-call');
    els.groupCallName.textContent = gc.groupName;
    els.btnGMute.classList.toggle('off', gc.muted);
    els.btnGCam.hidden = gc.media !== 'video';
    els.btnGCam.classList.toggle('off', gc.camOff);
    gc.meTile = buildLocalTile(gc);
    updateGroupCallHint(gc);
    applySpeakerState();
    clearInterval(gc.timerInt);
    gc.timerInt = setInterval(() => {
      if (state.groupCall === gc) updateGroupCallStatus(gc);
    }, 500);
    renderGroupGrid(gc);
  }

  function stopGroupCallMedia(gc) {
    clearInterval(gc.timerInt);
    for (const peer of [...gc.peers.keys()]) {
      closeGroupPeer(gc, peer);
    }
    gc.peers.clear();
    gc.tiles.clear();
    gc.order = [];
    stopStream(gc.localStream);
    gc.localStream = null;
    els.groupGrid.textContent = '';
    els.groupCall.hidden = true;
    els.groupCallHint.hidden = true;
    document.body.classList.remove('in-call');
  }

  function groupLeaveCall(sendSignal) {
    const gc = state.groupCall;
    if (!gc) return;
    state.groupCall = null;
    if (sendSignal) wsSend({ type: 'group-call-leave', groupId: gc.groupId, callId: gc.callId });
    stopGroupCallMedia(gc);
  }

  function closeGroupPeer(gc, peer) {
    const state_ = gc.peers.get(peer);
    if (state_) {
      if (state_.pc) {
        try {
          state_.pc.onicecandidate = null;
          state_.pc.ontrack = null;
          state_.pc.onconnectionstatechange = null;
          state_.pc.onicecandidateerror = null;
          state_.pc.close();
        } catch (e) { /* уже закрыт */ }
      }
      if (state_.audioEl) {
        state_.audioEl.srcObject = null;
        state_.audioEl.remove();
      }
      if (state_.streamEl) state_.streamEl.srcObject = null;
    }
    gc.peers.delete(peer);
  }

  function makeGroupPC(gc, peer) {
    const pc = new RTCPeerConnection({ iceServers: state.iceServers });
    const ps = {
      peer,
      pc,
      pendingIce: [],
      remoteStream: null,
      audioEl: document.createElement('audio'),
      streamEl: document.createElement('video'),
    };
    ps.audioEl.autoplay = true;
    ps.audioEl.hidden = true;
    ps.audioEl.setAttribute('playsinline', '');
    ps.audioEl.muted = state.speakerOff;
    ps.streamEl.muted = true;
    document.body.appendChild(ps.audioEl);

    pc.onicecandidate = (e) => {
      if (e.candidate) {
        wsSend({ type: 'ice', to: peer, callId: gc.callId, groupId: gc.groupId, candidate: e.candidate });
      }
    };

    pc.ontrack = (e) => {
      let stream = e.streams && e.streams[0];
      if (!stream) {
        stream = ps.remoteStream || new MediaStream();
        if (!stream.getTracks().includes(e.track)) stream.addTrack(e.track);
      }
      ps.remoteStream = stream;
      ps.audioEl.srcObject = stream;
      ps.streamEl.srcObject = stream;
      ps.audioEl.play().catch(() => {});
      const tile = gc.tiles.get(peer);
      if (tile) {
        tile.stream = stream;
        tile.video = stream.getVideoTracks().length > 0;
        tile.audio = stream.getAudioTracks().length > 0;
      }
      ps.streamEl.play().catch(() => {});
      renderGroupGrid(gc);
    };

    pc.onconnectionstatechange = () => {
      if (gc.peers.get(peer) !== ps) return;
      const st = pc.connectionState || pc.iceConnectionState;
      const tile = gc.tiles.get(peer);
      if (st === 'connected') {
        if (tile) tile.status = 'connected';
        gc.connected.add(peer);
        if (gc.status !== 'active') {
          gc.status = 'active';
          gc.startedAt = Date.now();
        }
        renderGroupGrid(gc);
      } else if (st === 'failed') {
        if (tile) tile.status = 'failed';
        renderGroupGrid(gc);
      } else if (st === 'disconnected') {
        if (tile && tile.status === 'connected') {
          tile.status = 'connecting';
          renderGroupGrid(gc);
        }
      } else if (st === 'connecting' && tile && tile.status === 'failed') {
        tile.status = 'connecting';
        renderGroupGrid(gc);
      }
    };

    gc.peers.set(peer, ps);
    ps.streamEl.srcObject = ps.remoteStream;
    return ps;
  }

  async function createOfferTo(gc, peer) {
    const ps = makeGroupPC(gc, peer);
    attachLocalMedia(ps.pc, gc.localStream, gc.media);
    try {
      const offer = await ps.pc.createOffer();
      await ps.pc.setLocalDescription(offer);
      if (state.groupCall !== gc) return;
      wsSend({
        type: 'call-offer',
        to: peer,
        callId: gc.callId,
        groupId: gc.groupId,
        media: gc.media,
        asInitiator: true,
        sdp: ps.pc.localDescription,
      });
    } catch (e) { /* соединение не удалось; плитка останется в статусе подключения */ }
  }

  function flushGroupIce(ps) {
    const queued = ps.pendingIce.splice(0);
    for (const c of queued) ps.pc.addIceCandidate(c).catch(() => {});
  }

  async function startGroupCall(media) {
    const g = state.groups.get(state.peer.id);
    if (!g) return;
    if (!state.ws || state.ws.readyState !== WebSocket.OPEN) { showToast('Нет соединения с сервером'); return; }
    const mediaInfo = await acquireLocalMedia(media);
    if (state.groupCall || state.call) {
      stopStream(mediaInfo.stream);
      showToast('Вы уже в звонке');
      return;
    }

    const callId = uuid();
    const gc = {
      callId,
      groupId: g.id,
      groupName: g.name,
      media,
      localStream: mediaInfo.stream,
      hasAudio: mediaInfo.hasAudio,
      hasVideo: mediaInfo.hasVideo,
      peers: new Map(),
      tiles: new Map(),
      order: [],
      connected: new Set(),
      pendingJoin: [],
      pendingOffers: [],
      muted: false,
      camOff: false,
      startedAt: Date.now(),
      status: 'active',
      timerInt: null,
      meTile: null,
    };
    state.groupCall = gc;
    showGroupCallScreen(gc);

    if (!wsSend({ type: 'group-call-start', groupId: g.id, callId, media })) {
      state.groupCall = null;
      stopGroupCallMedia(gc);
      showToast('Нет соединения с сервером');
    }
  }

  function onGroupCallStartOk(msg) {
    const gc = state.groupCall;
    if (!gc || gc.callId !== msg.callId) return;
    gc.startedAt = gc.startedAt || Date.now();
    updateGroupCallStatus(gc);
  }

  function onGroupCallInvite(msg) {
    const g = state.groups.get(msg.groupId);
    if (!g) return;
    if (state.call || state.groupCall) {
      wsSend({ type: 'group-call-leave', groupId: msg.groupId, callId: msg.callId });
      return;
    }
    if (state.incoming) {
      if (!state.incoming.isGroup) return;
      if (state.incoming.callId === msg.callId) return;
      hideIncoming(true);
    }
    const media = msg.media === 'video' ? 'video' : 'audio';
    state.incoming = {
      isGroup: true,
      groupId: msg.groupId,
      groupName: g.name,
      callId: msg.callId,
      from: msg.from,
      media,
      members: msg.members || [],
    };
    paintGroupAvatar(els.incomingAvatar, g.name);
    els.incomingName.textContent = g.name;
    els.incomingType.textContent = `${msg.from} · ${media === 'video' ? 'Групповой видеозвонок' : 'Групповой звонок'}`;
    els.incoming.hidden = false;
    startRingtone();
    startTitleAlert(`${msg.from} звонит в «${g.name}» — кулебяка`);
  }

  async function joinGroupCall(inc) {
    const mediaInfo = await acquireLocalMedia(inc.media);
    if (state.groupCall || state.call) {
      stopStream(mediaInfo.stream);
      wsSend({ type: 'group-call-leave', groupId: inc.groupId, callId: inc.callId });
      return;
    }
    const g = state.groups.get(inc.groupId);
    const gc = {
      callId: inc.callId,
      groupId: inc.groupId,
      groupName: g ? g.name : inc.groupName || 'Группа',
      media: inc.media,
      localStream: mediaInfo.stream,
      hasAudio: mediaInfo.hasAudio,
      hasVideo: mediaInfo.hasVideo,
      peers: new Map(),
      tiles: new Map(),
      order: [],
      connected: new Set(),
      pendingJoin: [],
      pendingOffers: [],
      muted: false,
      camOff: false,
      startedAt: Date.now(),
      status: 'active',
      timerInt: null,
      meTile: null,
    };
    state.groupCall = gc;
    showGroupCallScreen(gc);
    wsSend({ type: 'group-call-join', groupId: inc.groupId, callId: inc.callId, media: inc.media });
  }

  function onGroupCallJoined(msg) {
    const gc = state.groupCall;
    if (!gc || gc.callId !== msg.callId) return;
    gc.startedAt = gc.startedAt || Date.now();
    gc.pendingJoin = (msg.members || []).filter((m) => m !== state.me);
    // Если мы раньше уже начали соединение с кем-то, кто в итоге не вошёл в звонок, — убираем
    for (const peer of [...gc.peers.keys()]) {
      if (gc.pendingJoin.includes(peer)) continue;
      gc.order = gc.order.filter((p) => p !== peer);
      gc.connected.delete(peer);
      gc.tiles.delete(peer);
      closeGroupPeer(gc, peer);
    }
    for (const peer of gc.pendingJoin) {
      if (!gc.peers.has(peer)) {
        gc.tiles.set(peer, { user: peer, status: 'connecting', stream: null, audio: false, video: false });
        if (!gc.order.includes(peer)) gc.order.push(peer);
        // Кто вошёл в звонок позже — тот и инициирует соединение с уже присутствующими
        createOfferTo(gc, peer);
      }
    }
    renderGroupGrid(gc);
    // Ответить на предложения, пришедшие до входа
    for (const offer of gc.pendingOffers.splice(0)) handleGroupOffer(gc, offer);
  }

  function onGroupCallMemberJoined(msg) {
    const gc = state.groupCall;
    if (!gc || gc.callId !== msg.callId) return;
    const peer = msg.user;
    if (peer === state.me) return;
    if (gc.pendingJoin.includes(peer)) return;
    if (gc.peers.has(peer)) {
      // Мы уже сами начали соединение с этим участником (он вошёл позже и сейчас пришлёт offer)
      gc.pendingJoin.push(peer);
      return;
    }
    gc.pendingJoin.push(peer);
    gc.tiles.set(peer, { user: peer, status: 'connecting', stream: null, audio: false, video: false });
    if (!gc.order.includes(peer)) gc.order.push(peer);
    renderGroupGrid(gc);
  }

  function onGroupCallMemberLeft(msg) {
    const gc = state.groupCall;
    if (!gc || gc.callId !== msg.callId) return;
    const peer = msg.user;
    if (peer === state.me) return;
    gc.pendingJoin = gc.pendingJoin.filter((p) => p !== peer);
    gc.order = gc.order.filter((p) => p !== peer);
    gc.connected.delete(peer);
    gc.tiles.delete(peer);
    closeGroupPeer(gc, peer);
    renderGroupGrid(gc);
    if (groupCallMembers(gc).length <= 1) {
      showToast('Все вышли из звонка');
      groupLeaveCall(false);
    }
  }

  function onGroupCallEnded(msg) {
    const gc = state.groupCall;
    if (gc && gc.callId === msg.callId) {
      showToast('Групповой звонок завершён');
      groupLeaveCall(false);
    }
    if (state.incoming && state.incoming.isGroup && state.incoming.callId === msg.callId) {
      hideIncoming(true);
    }
  }

  function handleGroupOffer(gc, msg) {
    if (!gc || gc.callId !== msg.callId || msg.from === state.me) return;
    const peer = msg.from;
    if (gc.peers.has(peer)) {
      // Уже есть соединение (например, мы сами инициировали) — игнорируем дубликат
      return;
    }
    if (!gc.pendingJoin.includes(peer)) gc.pendingJoin.push(peer);
    if (!gc.tiles.has(peer)) {
      gc.tiles.set(peer, { user: peer, status: 'connecting', stream: null, audio: false, video: false });
      if (!gc.order.includes(peer)) gc.order.push(peer);
    }
    (async () => {
      const ps = makeGroupPC(gc, peer);
      attachLocalMedia(ps.pc, gc.localStream, gc.media);
      try {
        await ps.pc.setRemoteDescription(msg.sdp);
        flushGroupIce(ps);
        const answer = await ps.pc.createAnswer();
        await ps.pc.setLocalDescription(answer);
        if (state.groupCall !== gc) return;
        wsSend({
          type: 'call-answer',
          to: peer,
          callId: gc.callId,
          groupId: gc.groupId,
          asInitiator: false,
          sdp: ps.pc.localDescription,
        });
      } catch (e) { /* соединение не удалось */ }
    })();
    renderGroupGrid(gc);
  }

  function onGroupAnswer(msg) {
    const gc = state.groupCall;
    if (!gc || gc.callId !== msg.callId) return;
    const ps = gc.peers.get(msg.from);
    if (!ps) return;
    (async () => {
      try {
        await ps.pc.setRemoteDescription(msg.sdp);
        flushGroupIce(ps);
      } catch (e) { /* соединение не удалось */ }
    })();
  }

  function onGroupIce(msg) {
    const gc = state.groupCall;
    if (!gc || gc.callId !== msg.callId) return;
    const ps = gc.peers.get(msg.from);
    const cand = msg.candidate;
    if (!ps) {
      const tile = gc.tiles.get(msg.from);
      if (tile) tile.pendingIce = tile.pendingIce || [];
      return;
    }
    if (!ps.pc.remoteDescription || !ps.pc.remoteDescription.type) {
      ps.pendingIce.push(cand);
    } else {
      ps.pc.addIceCandidate(cand).catch(() => {});
    }
  }

  function toggleGroupMute() {
    const gc = state.groupCall;
    if (!gc) return;
    if (!gc.hasAudio) {
      showToast('Микрофон недоступен — вы в режиме наблюдателя', 2600);
      return;
    }
    gc.muted = !gc.muted;
    if (gc.localStream) gc.localStream.getAudioTracks().forEach((t) => { t.enabled = !gc.muted; });
    els.btnGMute.classList.toggle('off', gc.muted);
    els.btnGMute.title = gc.muted ? 'Включить микрофон' : 'Выключить микрофон';
    const mine = gc.tiles.get(state.me);
    if (mine) mine.audio = !gc.muted;
    renderGroupGrid(gc);
  }

  function toggleGroupCam() {
    const gc = state.groupCall;
    if (!gc || gc.media !== 'video') return;
    if (!gc.hasVideo) {
      showToast('Камера недоступна — вы в режиме наблюдателя', 2600);
      return;
    }
    gc.camOff = !gc.camOff;
    if (gc.localStream) gc.localStream.getVideoTracks().forEach((t) => { t.enabled = !gc.camOff; });
    els.btnGCam.classList.toggle('off', gc.camOff);
    els.btnGCam.title = gc.camOff ? 'Включить камеру' : 'Выключить камеру';
    const mine = gc.tiles.get(state.me);
    if (mine) mine.video = !gc.camOff;
    renderGroupGrid(gc);
  }

  els.btnGMute.addEventListener('click', toggleGroupMute);
  els.btnGCam.addEventListener('click', toggleGroupCam);
  els.btnGSpeaker.addEventListener('click', toggleSpeaker);
  els.btnGFullscreen.addEventListener('click', () => toggleFullscreen(els.groupCall));
  els.btnGHangup.addEventListener('click', () => groupLeaveCall(true));

  function syncGroupCallMembers() {
    const gc = state.groupCall;
    if (!gc) return;
    const g = state.groups.get(gc.groupId);
    if (!g) { groupLeaveCall(true); return; }
    if (!g.members.includes(state.me)) { groupLeaveCall(true); return; }
    renderGroupGrid(gc);
  }

  window.addEventListener('beforeunload', () => {
    if (state.groupCall) wsSend({ type: 'group-call-end', groupId: state.groupCall.groupId, callId: state.groupCall.callId });
    if (state.call) wsSend({ type: 'call-end', to: state.call.peer, callId: state.call.id });
    if (state.incoming) {
      if (state.incoming.isGroup) wsSend({ type: 'group-call-leave', groupId: state.incoming.groupId, callId: state.incoming.callId });
      else wsSend({ type: 'call-decline', to: state.incoming.from, callId: state.incoming.callId });
    }
  });

  // ------------------------------------------------------------------ Старт

  setBgMode('auth');
  document.addEventListener('pointerdown', resumeBgVideo, { passive: true });
  document.addEventListener('keydown', resumeBgVideo);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) resumeBgVideo(); });

  startMascot();
  setAuthMode('login');
  loadConfig().then(() => {
    const saved = localStorage.getItem(LS_TOKEN);
    if (saved) {
      state.token = saved;
      state.pendingAuth = true;
      setAuthBusy(true);
      connect({ type: 'auth', token: saved });
    }
  });
})();
