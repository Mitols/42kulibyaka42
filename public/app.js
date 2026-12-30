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
    msgMenu: $('msg-menu'),
    chatMenu: $('chat-menu'),
    pinBar: $('pin-bar'),
    pinBarText: $('pin-bar-text'),
    pinBarUnpin: $('pin-bar-unpin'),
    blockedNote: $('blocked-note'),
    blockedNoteText: $('blocked-note-text'),
    blockedNoteUnblock: $('blocked-note-unblock'),
    btnArchive: $('btn-archive'),
    forwardModal: $('forward-modal'),
    forwardList: $('forward-list'),
    forwardClose: $('forward-close'),
    editBar: $('edit-bar'),
    editCancel: $('edit-cancel'),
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
    btnMinimize: $('btn-minimize'),
    btnRestoreCall: $('btn-restore-call'),
    btnRestoreGroup: $('btn-restore-group'),
    btnScreen: $('btn-screen'),
    btnGScreen: $('btn-gscreen'),
    screenBadge: $('screen-badge'),
    groupScreenBadge: $('group-screen-badge'),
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
    btnGMinimize: $('btn-gminimize'),
    btnGAdd: $('btn-gadd'),
    callBanner: $('call-banner'),
    callBannerText: $('call-banner-text'),
    callBannerJoin: $('call-banner-join'),
    callBannerLeave: $('call-banner-leave'),
    callBannerRestore: $('call-banner-restore'),
    callPickModal: $('call-pick-modal'),
    callPickTitle: $('call-pick-title'),
    callPickHint: $('call-pick-hint'),
    callPickMembers: $('call-pick-members'),
    callPickAll: $('call-pick-all'),
    callPickNone: $('call-pick-none'),
    callPickClose: $('call-pick-close'),
    callPickCancel: $('call-pick-cancel'),
    callPickStart: $('call-pick-start'),
    callVolMenu: $('call-vol-menu'),
    callVolTitle: $('call-vol-title'),
    callVolRange: $('call-vol-range'),
    callVolValue: $('call-vol-value'),
    callVolReset: $('call-vol-reset'),
    callVolMinus: $('call-vol-minus'),
    callVolPlus: $('call-vol-plus'),
    btnSettings: $('btn-settings'),
    meRow: $('me-row'),
    peerOpenProfile: $('peer-open-profile'),
    profileModal: $('profile-modal'),
    profileClose: $('profile-close'),
    profileAvatar: $('profile-avatar'),
    profileName: $('profile-name'),
    profileUsername: $('profile-username'),
    profileStatus: $('profile-status'),
    profileBio: $('profile-bio'),
    profileAddFriend: $('profile-add-friend'),
    profileAcceptFriend: $('profile-accept-friend'),
    profileDeclineFriend: $('profile-decline-friend'),
    profileMessage: $('profile-message'),
    profileCall: $('profile-call'),
    profileRemoveFriend: $('profile-remove-friend'),
    profileBlock: $('profile-block'),
    profileEdit: $('profile-edit'),
    settingsModal: $('settings-modal'),
    settingsClose: $('settings-close'),
    settingsAvatar: $('settings-avatar'),
    settingsMeName: $('settings-me-name'),
    settingsTabs: [...document.querySelectorAll('.settings-tab[data-section]')],
    settingsPanes: [...document.querySelectorAll('.settings-pane')],
    profAvatarPreview: $('prof-avatar-preview'),
    profAvatarBtn: $('prof-avatar-btn'),
    profAvatarRemove: $('prof-avatar-remove'),
    profAvatarInput: $('prof-avatar-input'),
    profName: $('prof-name'),
    profUsername: $('prof-username'),
    profUsernameCopy: $('prof-username-copy'),
    profEmail: $('prof-email'),
    profBio: $('prof-bio'),
    profBioCount: $('prof-bio-count'),
    profSave: $('prof-save'),
    profSavedNote: $('prof-saved-note'),
    profAch: $('prof-ach'),
    themeGrid: $('theme-grid'),
    accentRow: $('accent-row'),
    fontSizeGrid: $('font-size-grid'),
    bgWallpaper: $('bg-wallpaper'),
    wallpaperPreview: $('wallpaper-preview'),
    wallpaperChoose: $('wallpaper-choose'),
    wallpaperRemove: $('wallpaper-remove'),
    wallpaperInput: $('wallpaper-input'),
    setSound: $('set-sound'),
    setBadgeTitle: $('set-badge-title'),
    volWheel: $('vol-wheel'),
    volWheelVal: $('vol-wheel-val'),
    soundTestWheel: $('sound-test-wheel'),
    setRing: $('set-ring'),
    volNotify: $('vol-notify'),
    volNotifyVal: $('vol-notify-val'),
    volCall: $('vol-call'),
    volCallVal: $('vol-call-val'),
    soundTestNotify: $('sound-test-notify'),
    soundTestCall: $('sound-test-call'),
    pwOld: $('pw-old'),
    pwNew: $('pw-new'),
    pwNew2: $('pw-new2'),
    pwSave: $('pw-save'),
    pwNote: $('pw-note'),
    aboutUsername: $('about-username'),
    aboutCopy: $('about-copy'),
    aboutStats: $('about-stats'),
    aboutReset: $('about-reset'),
    btnCallTest: $('btn-call-test'),
    callTestVideo: $('call-test-video'),
    callTestStatus: $('call-test-status'),
    callIceInfo: $('call-ice-info'),
    chessWindow: $('chess-window'),
    chessWinHead: $('chess-win-head'),
    chessMin: $('chess-min'),
    chessFs: $('chess-fs'),
    chessChip: $('chess-chip'),
    chessChipText: $('chess-chip-text'),
    chessActiveRow: $('chess-active-row'),
    chessActiveText: $('chess-active-text'),
    chessOpenWindow: $('chess-open-window'),
    chessBotLevel: $('chess-bot-level'),
    chessBotColor: $('chess-bot-color'),
    chessBotStart: $('chess-bot-start'),
    chessFriends: $('chess-friends'),
    chessInvites: $('chess-invites'),
    chessGames: $('chess-games'),
    chessBack: $('chess-back'),
    chessTitle: $('chess-title'),
    chessStatus: $('chess-status'),
    chessBoard: $('chess-board'),
    chessPromo: $('chess-promo'),
    chessPromoCard: $('chess-promo-card'),
    chessResign: $('chess-resign'),
    chessDraw: $('chess-draw'),
    chessRematch: $('chess-rematch'),
    chessDrawOffer: $('chess-draw-offer'),
    chessDrawOfferText: $('chess-draw-offer-text'),
    chessDrawAccept: $('chess-draw-accept'),
    chessDrawDecline: $('chess-draw-decline'),
    chessMoves: $('chess-moves'),
    btnEmoji: $('btn-emoji'),
    btnPhoto: $('btn-photo'),
    btnFile: $('btn-file'),
    photoInput: $('photo-input'),
    fileInput: $('file-input'),
    emojiPanel: $('emoji-panel'),
    emojiGrid: $('emoji-grid'),
    emojiClose: $('emoji-close'),
    imgViewer: $('img-viewer'),
    imgViewerImg: $('img-viewer-img'),
    imgViewerClose: $('img-viewer-close'),
    imgViewerOpen: $('img-viewer-open'),
    wheelDisc: $('wheel-disc'),
    wheelCanvas: $('wheel-canvas'),
    wheelSpin: $('wheel-spin'),
    wheelResult: $('wheel-result'),
    wheelLegend: $('wheel-legend'),
    wheelFx: $('wheel-fx'),
    wheelFxSpiders: $('wheel-fx-spiders'),
    wheelFxElephant: $('wheel-fx-elephant'),
    wheelFxVideo: $('wheel-fx-video'),
    wheelFxMedusa: $('wheel-fx-medusa'),
    wheelFxClosed: $('wheel-fx-closed'),
    wheelFxSound: $('wheel-fx-sound'),
    wheelFxClose: $('wheel-fx-close'),
    wheelFxReopen: $('wheel-fx-reopen'),
    slotReels: $('slot-reels'),
    slotLever: $('slot-lever'),
    slotResult: $('slot-result'),
    slotFx: $('slot-fx'),
    slotFxFall: $('slot-fx-fall'),
    slotFxVideo: $('slot-fx-video'),
    slotBellStage: $('slot-bell-stage'),
    slotBellPivot: $('slot-bell-pivot'),
    slotBellImg: $('slot-bell-img'),
    slotBellFall: $('slot-bell-fall'),
    slotGemFall: $('slot-gem-fall'),
    adminTab: $('settings-tab-admin'),
    bukhichTab: $('settings-tab-bukhich'),
    adminUsers: $('admin-users'),
    adminNote: $('admin-note'),
    adminDialogs: $('admin-dialogs'),
    adminThread: $('admin-thread'),
    adminThreadTitle: $('admin-thread-title'),
    adminMessages: $('admin-messages'),
    adminThreadBack: $('admin-thread-back'),
    btnVoice: $('btn-voice'),
    btnCircle: $('btn-circle'),
    recBar: $('rec-bar'),
    recLabel: $('rec-label'),
    recTime: $('rec-time'),
    recCancel: $('rec-cancel'),
    recSend: $('rec-send'),
    circleRec: $('circle-rec'),
    circleRecStage: $('circle-rec-stage'),
    circleRecVideo: $('circle-rec-video'),
    circleRecTime: $('circle-rec-time'),
    circleRecHint: $('circle-rec-hint'),
    circleRecCancel: $('circle-rec-cancel'),
    membersModal: $('members-modal'),
    membersClose: $('members-close'),
    membersTitle: $('members-title'),
    membersSub: $('members-sub'),
    membersList: $('members-list'),
    slotAdmin777: $('slot-admin-777'),
    slotAdminBtns: $('slot-admin-btns'),
    slotAdminDiamond: $('slot-admin-diamond'),
    slotAdminBell: $('slot-admin-bell'),
    achSummary: $('ach-summary'),
    achList: $('ach-list'),
    profileAch: $('profile-ach'),
  };

  const LS_TOKEN = 'volna_token';
  const LS_UNREAD = 'volna_unread_';
  const LS_THEME = 'kulebaka_theme';
  const LS_ACCENT = 'kulebaka_accent';
  const LS_WALLPAPER = 'kulebaka_wallpaper';
  const LS_FONT = 'kulebaka_font';
  const LS_SOUND = 'kulebaka_sound';
  const LS_BADGE = 'kulebaka_badge_title';
  const LS_VOL_NOTIFY = 'kulebaka_vol_notify';
  const LS_VOL_CALL = 'kulebaka_vol_call';
const LS_VOL_WHEEL = 'kulebaka_vol_wheel';
const LS_CALL_USER_VOL = 'kulebaka_call_user_volumes';
const LS_RING = 'kulebaka_ring';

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
    iceServers: [{
      urls: [
        'stun:stun.l.google.com:19302',
        'stun:stun1.l.google.com:19302',
        'stun:stun2.l.google.com:19302',
        'stun:stun.cloudflare.com:3478',
        'stun:stun.sipnet.ru:3478',
      ],
    }],
    meProfile: null,
    friends: new Set(),
    friendRequests: [],
    friendOut: new Set(),
    chess: null,
    chessGames: new Map(),
    chessBotLevel: 'medium',
    chessBotColor: 'w',
    chessMinimized: false,
    chessFullscreen: false,
    chessWinPos: null,
    uploadBusy: false,
    callMinimized: false,
    editing: null,
    wheelSpinning: false,
    wheelRotation: 0,
    wheelEffectActive: false,
    wheelSpinTimer: null,
    theme: 'dark',
    accent: 'blue',
    wallpaper: null,
    fontSize: 'm',
    soundOn: true,
    badgeTitle: true,
    notifyVolume: 1,
    wheelVolume: 1,
    callVolume: 1,
    ringOn: true,
    pendingAvatar: undefined,
    settingsSection: 'profile',
    isAdmin: false,
    achievements: {},
    badges: [],
    blocked: new Set(),
    archived: new Set(),
    archiveOpen: false,
    forwardMsgId: null,
    adminUsersList: [],
    adminUser: null,
    adminDialogsList: [],
    adminThread: null,
    profSavedTimer: null,
    speakerOff: false,
    addTargetGroupId: null,
    call: null,
    groupCall: null,
    groupCalls: new Map(), // groupId -> [{ callId, media, joined: [], invited: [], from, startedAt }] — активные звонки группы
    callPick: null, // { mode: 'start' | 'invite', media, groupId }
    callUserVolumes: new Map(), // имя собеседника -> громкость 0..200 (только для себя)
    callVolTarget: null,
    audioCtx: null,
    remoteAudioGain: null,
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

  function userAvatar(name) {
    if (!name) return '';
    if (state.me && name === state.me && state.meProfile && state.meProfile.avatar) return state.meProfile.avatar;
    const u = state.users.get(name);
    return (u && u.avatar) || '';
  }

  function paintAvatar(el, name, avatarOverride) {
    if (!el) return;
    const clean = String(name || '?').trim();
    const avatar = avatarOverride !== undefined ? avatarOverride : userAvatar(clean);
    el.textContent = '';
    if (avatar) {
      el.classList.add('has-img');
      el.style.background = `#223154 center / cover no-repeat url("${avatar}")`;
      return;
    }
    el.classList.remove('has-img');
    const hue = hashHue(clean);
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
    if (name) el.dataset.avatarUser = name;
    if (online !== undefined) addDot(el, online);
    return el;
  }

  function makeGroupAvatar(group) {
    const el = document.createElement('div');
    el.className = 'avatar group';
    paintGroupAvatar(el, group.name);
    return el;
  }

  function userIsAdmin(name) {
    if (!name) return false;
    if (state.me && name === state.me && state.isAdmin) return true;
    const u = state.users.get(name);
    return !!(u && u.admin);
  }

  function appendAdminCheck(el, name) {
    if (!el || !userIsAdmin(name)) return;
    const badge = document.createElement('span');
    badge.className = 'admin-check';
    badge.title = 'Администратор';
    badge.setAttribute('aria-label', 'Администратор');
    badge.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><circle cx="12" cy="12" r="10.2" fill="currentColor" opacity="0.22"/><path fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" d="M7.3 12.3l3.2 3.2 6.2-6.6"/></svg>';
    el.appendChild(badge);
  }

  function setUserName(el, name, suffix) {
    if (!el) return;
    el.textContent = name == null ? '' : String(name);
    if (suffix) el.appendChild(document.createTextNode(String(suffix)));
    appendAdminCheck(el, name);
    appendNameBadges(el, name);
  }

  // ------------------------------------------------------------------ Достижения

  const ACHIEVEMENTS = [
    { id: 'chess_win', icon: '♟️', title: 'да похоже ты Магнус', desc: 'Выиграй в шахматах' },
    { id: 'chess_lose', icon: '💔', title: 'падение королевства', desc: 'Проиграй в шахматах' },
    { id: 'wheel_screamer', icon: '😱', title: 'ааа вырубай', desc: 'Выбей скример в колесе' },
    { id: 'wheel_close', icon: '💀', title: 'тьма', desc: 'Выбей конец сайта в колесе' },
    { id: 'wheel_elephant', icon: '🐘', title: 'вы видите слона в комнате?', desc: 'Выбей слонов в колесе' },
    { id: 'wheel_spiders', icon: '🕷️', title: 'милые создания', desc: 'Выбей пауков в колесе' },
    { id: 'wheel_medusa', icon: '🪼', title: 'а типа туса джуса?', desc: 'Выбей тусу медузу в колесе' },
    { id: 'wheel_cats', icon: '🐱', title: 'мяу', desc: 'Выбей котиков в колесе' },
    { id: 'casino_777', icon: '🎰', title: '777', desc: 'Выбей 777 в Казинаке' },
    { id: 'casino_diamond', icon: '💎', title: 'лазурит?', desc: 'Выбей алмаз в Казинаке' },
    { id: 'casino_bell', icon: '🔔', title: 'услышал господь нас', desc: 'Выбей колокол в Казинаке' },
    { id: 'messages_100', icon: '💬', title: 'основа развития человека', desc: 'Напиши 100 сообщений' },
    { id: 'first_friend', icon: '🤝', title: 'не один на свете', desc: 'Добавь первого друга' },
    { id: 'first_group', icon: '👥', title: 'коллектив', desc: 'Создай первую группу' },
    { id: 'avatar_changed', icon: '🎭', title: 'перевоплощение', desc: 'Смени аватарку' },
    { id: 'bio_written', icon: '📝', title: 'Автобиография', desc: 'Напиши описание в профиле' },
    { id: 'bukhich_win', icon: '🍻', title: 'алкоголик', desc: 'Выиграй в drunk god' },
    { id: 'bukhich_lose', icon: '👻', title: 'потерянная душа', desc: 'Проиграй в drunk god' },
    { id: 'bukhich_overdose', icon: '🤮', title: 'передоз', desc: 'Проиграй, выпив Overkill' },
    { id: 'bukhich_overkill', icon: '💥', title: 'Overkill', desc: 'Выиграй, заставив выпить Overkill mitols' },
    { id: 'bukhich_broke', icon: '💸', title: 'без гроша', desc: 'Потрать все деньги в drunk god' },
    { id: 'bukhich_milk', icon: '🥛', title: 'эликсир силы', desc: 'Выпей Молоко' },
  ];

  const pendingAchievements = new Set();

  function achievementDef(id) {
    return ACHIEVEMENTS.find((a) => a.id === id) || null;
  }

  function hasAchievement(id) {
    return !!(state.achievements && Object.prototype.hasOwnProperty.call(state.achievements, id));
  }

  const MAX_NAME_BADGES = 5;

  function sanitizeBadges(ids, earnedMap) {
    const own = earnedMap || state.achievements || {};
    const out = [];
    if (Array.isArray(ids)) {
      for (const id of ids) {
        if (typeof id === 'string' && achievementDef(id) && Object.prototype.hasOwnProperty.call(own, id) && !out.includes(id)) out.push(id);
        if (out.length >= MAX_NAME_BADGES) break;
      }
    }
    return out;
  }

  function userBadges(name) {
    if (!name) return [];
    if (state.me && name === state.me) return state.badges || [];
    const u = state.users.get(name);
    return (u && Array.isArray(u.badges)) ? u.badges : [];
  }

  function appendNameBadges(el, name) {
    if (!el) return;
    for (const id of userBadges(name)) {
      const def = achievementDef(id);
      if (!def) continue;
      const badge = document.createElement('span');
      badge.className = 'name-badge';
      badge.dataset.badge = id;
      badge.textContent = def.icon;
      badge.title = `Достижение: ${def.title}`;
      badge.setAttribute('aria-label', `Достижение: ${def.title}`);
      el.appendChild(badge);
    }
  }

  function applyOwnBadges(ids) {
    state.badges = sanitizeBadges(ids);
    const meEntry = state.me ? state.users.get(state.me) : null;
    if (meEntry) meEntry.badges = state.badges.slice();
    if (els.meName && state.me) setUserName(els.meName, state.me);
    renderAchievementsIfOpen();
    renderUsers();
    renderPeerHeader();
    refreshProfileIfOpen();
    if (els.membersModal && !els.membersModal.hidden) renderGroupMembers();
  }

  function toggleNameBadge(id) {
    if (!state.me || !achievementDef(id) || !hasAchievement(id)) return;
    const cur = Array.isArray(state.badges) ? state.badges.slice() : [];
    const idx = cur.indexOf(id);
    if (idx >= 0) {
      cur.splice(idx, 1);
    } else {
      if (cur.length >= MAX_NAME_BADGES) {
        showToast(`Рядом с ником можно показывать не больше ${MAX_NAME_BADGES} значков`);
        return;
      }
      cur.push(id);
    }
    if (!state.ws || !wsSend({ type: 'set-badges', ids: cur })) {
      showToast('Нет соединения с сервером');
      return;
    }
    applyOwnBadges(cur);
    renderAchievementsIfOpen();
  }

  function unlockAchievement(id) {
    if (!state.me || !id || !achievementDef(id)) return;
    if (hasAchievement(id) || pendingAchievements.has(id)) return;
    if (!state.ws) return;
    pendingAchievements.add(id);
    if (!wsSend({ type: 'achievement-unlock', id })) pendingAchievements.delete(id);
  }

  // достижения игры drunk god (bukhich.js)
  window.addEventListener('bukhich-achievement', (e) => {
    const id = e && e.detail && e.detail.id;
    if (id) unlockAchievement(id);
  });

  function onAchievementUnlocked(msg) {
    const def = achievementDef(msg && msg.id);
    if (!def) return;
    pendingAchievements.delete(msg.id);
    const had = hasAchievement(msg.id);
    if (!state.achievements || typeof state.achievements !== 'object') state.achievements = {};
    state.achievements[msg.id] = Number(msg.ts) || Date.now();
    const meEntry = state.users.get(state.me);
    if (meEntry) {
      if (!meEntry.achievements || typeof meEntry.achievements !== 'object') meEntry.achievements = {};
      meEntry.achievements[msg.id] = state.achievements[msg.id];
    }
    renderAchievementsIfOpen();
    refreshProfileIfOpen();
    if (!had) queueAchToast(def.title);
  }

  const achToastQueue = [];
  let achToastBusy = false;

  function queueAchToast(title) {
    achToastQueue.push(title);
    if (achToastBusy) return;
    achToastBusy = true;
    const next = () => {
      const t = achToastQueue.shift();
      if (t === undefined) { achToastBusy = false; return; }
      showToast(`🏆 Достижение: «${t}»`, 4500);
      if (state.soundOn) tone(880, 0.12, 0.06, 0, 'sine', 'notify');
      setTimeout(next, 4700);
    };
    next();
  }

  function renderAchievementsIfOpen() {
    const open = els.settingsModal && !els.settingsModal.hidden;
    if (!open) return;
    if (state.settingsSection === 'achievements') renderAchievementsPane();
    if (state.settingsSection === 'profile') renderSettingsProfileAch();
  }

  function renderAchievementsPane() {
    if (!els.achList) return;
    const own = state.achievements || {};
    const got = ACHIEVEMENTS.filter((a) => Object.prototype.hasOwnProperty.call(own, a.id)).length;
    if (els.achSummary) els.achSummary.textContent = `Получено ${got} из ${ACHIEVEMENTS.length}`;
    els.achList.textContent = '';
    for (const a of ACHIEVEMENTS) {
      const earned = Object.prototype.hasOwnProperty.call(own, a.id);
      const row = document.createElement('div');
      row.className = 'ach-row' + (earned ? ' earned' : '');
      row.dataset.id = a.id;
      const ico = document.createElement('div');
      ico.className = 'ach-ico';
      ico.textContent = a.icon;
      const meta = document.createElement('div');
      meta.className = 'ach-meta';
      const title = document.createElement('div');
      title.className = 'ach-title';
      title.textContent = a.title;
      const desc = document.createElement('div');
      desc.className = 'ach-desc';
      desc.textContent = a.desc;
      meta.append(title, desc);
      const stateEl = document.createElement('div');
      stateEl.className = 'ach-state';
      if (earned) {
        const d = new Date(Number(own[a.id]) || 0);
        stateEl.textContent = 'получено ' + d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
      } else {
        stateEl.textContent = 'не получено';
      }
      const right = document.createElement('div');
      right.className = 'ach-right';
      right.appendChild(stateEl);
      if (earned) {
        const on = (state.badges || []).includes(a.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ach-badge-btn' + (on ? ' active' : '');
        btn.textContent = on ? '✓ У ника' : 'К нику';
        btn.title = on ? 'Убрать значок из-под ника' : 'Показывать этот значок рядом с ником';
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleNameBadge(a.id);
        });
        right.appendChild(btn);
      }
      row.append(ico, meta, right);
      els.achList.appendChild(row);
    }
  }

  function renderProfileAchievements(isMe, u) {
    const own = isMe ? (state.achievements || {}) : ((u && u.achievements && typeof u.achievements === 'object') ? u.achievements : {});
    paintAchievements(els.profileAch, own);
  }

  function renderSettingsProfileAch() {
    if (!els.profAch) return;
    paintAchievements(els.profAch, state.achievements || {});
  }

  function paintAchievements(box, own) {
    if (!box) return;
    box.textContent = '';
    const earned = ACHIEVEMENTS.filter((a) => Object.prototype.hasOwnProperty.call(own, a.id));
    if (!earned.length) {
      const empty = document.createElement('div');
      empty.className = 'profile-ach-empty';
      empty.textContent = 'Достижений пока нет';
      box.appendChild(empty);
      return;
    }
    const head = document.createElement('div');
    head.className = 'profile-ach-head';
    head.textContent = `Достижения · ${earned.length} из ${ACHIEVEMENTS.length}`;
    box.appendChild(head);
    const grid = document.createElement('div');
    grid.className = 'profile-ach-grid';
    for (const a of earned) {
      const chip = document.createElement('div');
      chip.className = 'profile-ach-chip';
      chip.title = `${a.title} — ${a.desc}`;
      const ico = document.createElement('span');
      ico.className = 'profile-ach-ico';
      ico.textContent = a.icon;
      const nm = document.createElement('span');
      nm.className = 'profile-ach-name';
      nm.textContent = a.title;
      chip.append(ico, nm);
      grid.appendChild(chip);
    }
    box.appendChild(grid);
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

  function tone(freq, dur = 0.12, gainVal = 0.05, when = 0, type = 'sine', channel) {
    try {
      let volume = 1;
      if (channel === 'notify') volume = state.notifyVolume;
      else if (channel === 'call') volume = state.callVolume;
      else if (channel === 'wheel') volume = state.wheelVolume;
      const gain = gainVal * volume;
      if (gain <= 0.0003) return;
      const ctx = ensureAudio();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const t0 = ctx.currentTime + when;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (e) { /* звук не критичен */ }
  }

  let ringInt = null;
  function startRingtone() {
    stopRingtone();
    if (!state.ringOn || state.callVolume <= 0) return;
    const play = () => {
      tone(740, 0.16, 0.07, 0, 'sine', 'call');
      tone(920, 0.2, 0.07, 0.22, 'sine', 'call');
      tone(740, 0.16, 0.07, 0.9, 'sine', 'call');
      tone(920, 0.2, 0.07, 1.12, 'sine', 'call');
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
    updateTitleBadge();
  }
  function updateTitleBadge() {
    if (state.titleInt) return;
    const base = state.titleBase || 'кулебяка — мессенджер';
    let n = 0;
    if (state.badgeTitle) for (const v of state.unread.values()) n += Number(v) || 0;
    document.title = n > 0 ? `(${n}) ${base}` : base;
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
    const wall = bgMode === 'app' && !!state.wallpaper;
    if (els.bgWallpaper) els.bgWallpaper.hidden = !wall;
    Object.keys(bgVideos).forEach((key) => {
      const video = bgVideos[key];
      if (!video) return;
      const active = key === bgMode && !(key === 'app' && wall);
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
    closeProfile();
    closeSettings();
    if (state.call) { stopCallMedia(state.call); state.call = null; }
    if (state.groupCall) { stopGroupCallMedia(state.groupCall); state.groupCall = null; }
    hideIncoming(false);
    state.me = null;
    state.meProfile = null;
    state.pendingAvatar = undefined;
    state.token = null;
    state.ws = null;
    state.peer = null;
    state.users.clear();
    state.groups.clear();
    state.messages.clear();
    state.unread.clear();
    state.friends = new Set();
    state.friendRequests = [];
    state.friendOut = new Set();
    state.blocked = new Set();
    state.archived = new Set();
    state.archiveOpen = false;
    state.forwardMsgId = null;
    state.chess = null;
    state.chessGames = new Map();
    if (state.wheelEffectActive) endWheelEffect();
    state.achievements = {};
    state.badges = [];
    state.editing = null;
    closeMessageMenu();
    closeChatMenu();
    closeForwardModal();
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

  // ------------------------------------------------------------------ Блокировки, архив, закрепление, пересылка

  function isUserBlocked(name) {
    return !!name && state.blocked.has(name);
  }

  function removePendingMessage(tempId) {
    if (!tempId) return;
    for (const [key, list] of state.messages) {
      const idx = list.findIndex((m) => m && m.pending && (m.tempId === tempId || m.id === tempId));
      if (idx !== -1) {
        list.splice(idx, 1);
        if (state.peer && peerKey(state.peer) === key) renderMessages();
        else renderUsers();
        return;
      }
    }
  }

  function onBlockedUpdated(msg) {
    state.blocked = new Set(Array.isArray(msg && msg.blocked) ? msg.blocked : []);
    refreshProfileIfOpen();
    renderPeerHeader();
    updateBlockUi();
    renderUsers();
  }

  function updateBlockUi() {
    const peer = state.peer;
    const blocked = !!(peer && peer.type === 'user' && isUserBlocked(peer.name));
    if (els.blockedNote) els.blockedNote.hidden = !blocked;
    if (els.composer) els.composer.hidden = blocked;
    if (blocked && state.editing) cancelEditMessage(false);
    updateArchiveButton();
  }

  function updateArchiveButton() {
    if (!els.btnArchive || !state.peer) return;
    const arch = state.archived.has(peerKey(state.peer));
    els.btnArchive.classList.toggle('archived', arch);
    els.btnArchive.title = arch ? 'Убрать из архива' : 'В архив';
    els.btnArchive.setAttribute('aria-label', els.btnArchive.title);
  }

  function toggleArchive(key, archived) {
    if (!key) return;
    if (!wsSend({ type: 'chat-archive', key, archived })) {
      if (!state.ws) showToast('Нет соединения с сервером');
    }
  }

  function onMessagePinned(msg) {
    if (!msg || !msg.id) return;
    const other = msg.from === state.me ? msg.to : msg.from;
    const key = msg.groupId ? groupKey(msg.groupId) : (other ? userKey(other) : null);
    if (!key) return;
    const list = state.messages.get(key);
    const pinned = Number(msg.pinned) || 0;
    if (list) {
      for (const m of list) {
        if (!m || m.system || m.pending) continue;
        if (m.id === msg.id) {
          if (pinned) m.pinned = pinned;
          else delete m.pinned;
        } else if (pinned && m.pinned) {
          delete m.pinned;
        }
      }
    }
    if (state.peer && peerKey(state.peer) === key) renderMessages();
  }

  function closeChatMenu() {
    if (els.chatMenu) els.chatMenu.hidden = true;
  }

  function openChatMenu(e, peer) {
    if (!els.chatMenu || !peer) return;
    if (e && e.preventDefault) e.preventDefault();
    closeMessageMenu();
    closeChatMenu();
    const menu = els.chatMenu;
    menu.textContent = '';
    const key = peerKey(peer);
    const archived = state.archived.has(key);
    const addItem = (icon, label, fn) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const ico = document.createElement('span');
      ico.textContent = icon;
      const txt = document.createElement('span');
      txt.textContent = label;
      btn.append(ico, txt);
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        closeChatMenu();
        fn();
      });
      menu.appendChild(btn);
    };
    if (peer.type === 'user') addItem('👤', 'Открыть профиль', () => openProfile(peer.name));
    addItem(archived ? '📂' : '🗄️', archived ? 'Убрать из архива' : 'Архивировать', () => toggleArchive(key, !archived));
    menu.hidden = false;
    const mw = menu.offsetWidth || 200;
    const mh = menu.offsetHeight || 100;
    const x = e && typeof e.clientX === 'number' && e.clientX ? e.clientX : 40;
    const y = e && typeof e.clientY === 'number' && e.clientY ? e.clientY : 40;
    menu.style.left = Math.min(Math.max(8, x), Math.max(8, window.innerWidth - mw - 8)) + 'px';
    menu.style.top = (y + mh > window.innerHeight - 8 ? Math.max(8, y - mh) : y) + 'px';
  }

  function closeForwardModal() {
    state.forwardMsgId = null;
    if (els.forwardModal) els.forwardModal.hidden = true;
  }

  function openForwardModal(msgId) {
    if (!els.forwardModal || !els.forwardList) return;
    state.forwardMsgId = msgId;
    renderForwardList();
    els.forwardModal.hidden = false;
  }

  function renderForwardList() {
    const list = els.forwardList;
    list.textContent = '';
    const groups = [...state.groups.values()].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    const friends = [...state.users.values()]
      .filter((u) => u.name !== state.me && isFriend(u))
      .sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    if (!groups.length && !friends.length) {
      const empty = document.createElement('div');
      empty.className = 'forward-empty';
      empty.textContent = 'Некуда пересылать: добавьте друзей или создайте группу.';
      list.appendChild(empty);
      return;
    }
    const makeRow = (av, title, sub, peer) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'forward-row';
      row.appendChild(av);
      const meta = document.createElement('div');
      meta.className = 'forward-meta';
      const nm = document.createElement('div');
      nm.className = 'forward-name';
      nm.textContent = title;
      const sb = document.createElement('div');
      sb.className = 'forward-sub';
      sb.textContent = sub;
      meta.append(nm, sb);
      row.appendChild(meta);
      row.addEventListener('click', () => {
        sendForward(state.forwardMsgId, peer);
        closeForwardModal();
      });
      return row;
    };
    if (groups.length) {
      const head = document.createElement('div');
      head.className = 'list-head';
      head.textContent = 'Группы';
      list.appendChild(head);
      for (const g of groups) {
        const n = (g.members || []).length;
        list.appendChild(makeRow(makeGroupAvatar(g), g.name, `группа · ${n} ${plural(n, 'участник', 'участника', 'участников')}`, { type: 'group', id: g.id }));
      }
    }
    if (friends.length) {
      const head = document.createElement('div');
      head.className = 'list-head';
      head.textContent = 'Друзья';
      list.appendChild(head);
      for (const u of friends) {
        list.appendChild(makeRow(makeAvatar(u.name, !!u.online), u.name, u.username || (u.online ? 'в сети' : 'не в сети'), { type: 'user', name: u.name }));
      }
    }
  }

  function sendForward(msgId, peer) {
    if (!msgId || !peer) return;
    const tempId = 'f' + uuid();
    const payload = peer.type === 'group'
      ? { type: 'forward', id: msgId, groupId: peer.id, tempId }
      : { type: 'forward', id: msgId, to: peer.name, tempId };
    if (!wsSend(payload)) { showToast('Нет соединения — не удалось переслать'); return; }
    const name = peer.type === 'group' ? ((state.groups.get(peer.id) || {}).name || 'группа') : peer.name;
    showToast(`Переслано: ${name}`);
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
      case 'profile_updated':
        onProfileUpdated(msg);
        break;
      case 'profile_error':
        if (msg.error === 'name_taken') showToast('Это имя уже занято — выберите другое');
        else if (msg.error === 'bad_name') showToast('Имя: 2–24 символа (буквы, цифры, пробел, _ . -)');
        else if (msg.error === 'bad_avatar') showToast('Не удалось сохранить фото — попробуйте другое.');
        else showToast('Не удалось сохранить профиль');
        break;
      case 'name_changed':
        onNameChanged(msg);
        break;
      case 'friends_updated':
        onFriendsUpdated(msg);
        break;
      case 'friend_added':
        showToast(msg.self_action ? `${msg.by} теперь у вас в друзьях` : `${msg.by} принял(а) вашу заявку в друзья`);
        break;
      case 'friend_request_sent':
        showToast(msg.already ? 'Заявка уже отправлена — ждём ответа' : `Заявка в друзья отправлена: ${msg.to}`);
        break;
      case 'friend_requests_updated':
        onFriendRequestsUpdated(msg);
        break;
      case 'friend_request':
        showToast(`${msg.from} хочет добавить вас в друзья`);
        break;
      case 'friend_request_declined':
        showToast(`${msg.by} отклонил(а) вашу заявку в друзья`);
        break;
      case 'friend_error':
        if (msg.error === 'not_found') showToast('Пользователь с таким юзернеймом не найден');
        else if (msg.error === 'self') showToast('Это ваш собственный юзернейм');
        else if (msg.error === 'already_friends') showToast('Вы уже друзья');
        else if (msg.error === 'no_request') showToast('Заявка уже неактуальна');
        else if (msg.error === 'blocked') showToast('Нельзя добавить: пользователь заблокирован');
        else showToast('Не удалось добавить в друзья');
        break;
      case 'blocked_updated':
        onBlockedUpdated(msg);
        break;
      case 'block_error':
        showToast('Не удалось изменить блокировку');
        break;
      case 'archived_updated':
        state.archived = new Set(Array.isArray(msg.archived) ? msg.archived : []);
        renderUsers();
        updateArchiveButton();
        break;
      case 'password_changed':
        onPasswordChanged();
        break;
      case 'password_error':
        onPasswordError(msg.error);
        break;
      case 'admin_users':
        onAdminUsers(msg);
        break;
      case 'admin_dialogs':
        onAdminDialogs(msg);
        break;
      case 'admin_messages':
        onAdminMessages(msg);
        break;
      case 'admin_error':
        if (msg.error === 'forbidden') showToast('Недостаточно прав');
        else showToast('Не удалось загрузить данные');
        break;
      case 'history':
        onHistory(msg);
        break;
      case 'messages_read':
        onMessagesRead(msg);
        break;
      case 'achievement_unlocked':
        onAchievementUnlocked(msg);
        break;
      case 'badges_updated':
        applyOwnBadges(msg.badges);
        break;
      case 'message':
        onIncomingMessage(msg);
        break;
      case 'message_edited':
        onMessageEdited(msg);
        break;
      case 'message_deleted':
        onMessageDeleted(msg);
        break;
      case 'message_pinned':
        onMessagePinned(msg);
        break;
      case 'message_error':
        if (msg.error === 'empty') showToast('Текст сообщения пуст');
        else if (msg.error === 'not_owner') showToast('Можно изменять или удалять только свои сообщения');
        else if (msg.error === 'blocked') showToast('Сообщение не отправлено: переписка заблокирована', 3800);
        else if (msg.error === 'not_member') showToast('Вы не участник этой группы');
        else showToast('Сообщение уже недоступно');
        if (state.editing && msg.id && state.editing.id === msg.id) cancelEditMessage(true);
        if (msg.tempId) removePendingMessage(msg.tempId);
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
        } else if (msg.renegotiate && state.call && state.call.id === msg.callId) {
          onCallRenegotiateOffer(msg);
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
      case 'group-call-state':
        onGroupCallState(msg);
        break;
      case 'group-call-list':
        onGroupCallList(msg);
        break;
      case 'group-call-invite-ok':
        onGroupCallInviteOk(msg);
        break;
      case 'group_call_error':
        if (msg.error === 'no_call' && state.groupCall && state.groupCall.callId === msg.callId) {
          showToast('Звонок уже завершён');
          groupLeaveCall(false);
        } else if (msg.error !== 'no_call') {
          showToast('Не удалось войти в звонок');
        }
        break;
      case 'chess_game':
        onChessGame(msg);
        break;
      case 'chess_invite':
        onChessInvite(msg);
        break;
      case 'chess_invite_declined':
        state.chessGames.delete(msg.gameId);
        showToast(`${msg.by || 'Друг'} отклонил(а) приглашение в шахматы`);
        renderChessIfOpen();
        break;
      case 'chess_invite_cancelled':
        state.chessGames.delete(msg.gameId);
        showToast(`${msg.by || 'Друг'} отменил(а) приглашение в шахматы`);
        renderChessIfOpen();
        break;
      case 'chess_move':
        onChessMove(msg);
        break;
      case 'chess_over':
        onChessOver(msg);
        break;
      case 'chess_draw_offer':
        onChessDrawOffer(msg);
        break;
      case 'chess_draw_offered':
        if (state.chess && state.chess.gameId === msg.gameId) {
          state.chess.drawOffer = 'me';
          renderChessIfOpen();
        }
        showToast('Предложение ничьей отправлено');
        break;
      case 'chess_draw_declined':
        if (state.chess && state.chess.gameId === msg.gameId) {
          state.chess.drawOffer = null;
          renderChessIfOpen();
        }
        showToast(`${msg.by || 'Соперник'} отклонил(а) ничью`);
        break;
      case 'chess_error':
        showToast(CHESS_ERRORS[msg.error] || 'Не удалось выполнить действие');
        break;
      case 'upload_result':
        state.uploadBusy = false;
        {
          const meta = pendingUploadMeta || null;
          pendingUploadMeta = null;
          if (msg.attachment) {
            sendAttachmentMessage(meta ? { ...msg.attachment, ...meta } : msg.attachment);
          }
        }
        break;
      case 'upload_error':
        state.uploadBusy = false;
        pendingUploadMeta = null;
        if (msg.error === 'too_large') showToast('Файл слишком большой — максимум 25 МБ');
        else if (msg.error === 'empty') showToast('Пустой файл');
        else showToast('Не удалось загрузить файл');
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
    state.groupCalls = new Map();
    state.meProfile = msg.profile
      ? { name: msg.profile.name || msg.me, username: msg.profile.username || '', email: msg.profile.email || msg.email || '', bio: msg.profile.bio || '', avatar: msg.profile.avatar || '' }
      : { name: msg.me, username: '', email: msg.email || '', bio: '', avatar: '' };
    state.pendingAvatar = undefined;
    state.friends = new Set(msg.friends || []);
    state.friendRequests = Array.isArray(msg.friendRequests) ? msg.friendRequests : [];
    state.friendOut = new Set(msg.friendOut || []);
    state.blocked = new Set(Array.isArray(msg.blocked) ? msg.blocked : []);
    state.archived = new Set(Array.isArray(msg.archived) ? msg.archived : []);
    state.archiveOpen = false;
    state.chessGames = new Map((msg.chessGames || []).map((g) => [g.id, g]));
    state.isAdmin = !!msg.admin;
    if (els.adminTab) els.adminTab.hidden = !state.isAdmin;
    if (els.bukhichTab) els.bukhichTab.hidden = !state.isAdmin;
    if (els.slotAdmin777) els.slotAdmin777.hidden = !state.isAdmin;
    if (els.slotAdminBtns) els.slotAdminBtns.hidden = !state.isAdmin;
    if (!state.isAdmin) adminReset();
    state.achievements = (msg.achievements && typeof msg.achievements === 'object') ? { ...msg.achievements } : {};
    state.badges = sanitizeBadges(msg.badges, state.achievements);
    renderAchievementsIfOpen();
    loadUnread();
    if (msg.unread && typeof msg.unread === 'object') {
      const fromServer = new Map();
      for (const [k, v] of Object.entries(msg.unread)) {
        const n = Number(v) || 0;
        if (n > 0) fromServer.set(String(k), n);
      }
      state.unread = fromServer;
      saveUnread();
    }
    updateTitleBadge();

    setAuthBusy(false);
    showAuthError('');
    els.auth.hidden = true;
    els.app.hidden = false;
    setBgMode('app');

    setUserName(els.meName, state.me);
    paintAvatar(els.meAvatar, state.me);
    if (els.meAvatar) els.meAvatar.dataset.avatarUser = state.me;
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
    renderChessIfOpen();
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
    const meEntry = state.me ? state.users.get(state.me) : null;
    if (meEntry && meEntry.achievements && typeof meEntry.achievements === 'object') {
      const merged = { ...(state.achievements || {}) };
      for (const [k, v] of Object.entries(meEntry.achievements)) if (!Object.prototype.hasOwnProperty.call(merged, k)) merged[k] = v;
      if (Object.keys(merged).length !== Object.keys(state.achievements || {}).length) {
        state.achievements = merged;
        renderAchievementsIfOpen();
        refreshProfileIfOpen();
      }
    }
    if (meEntry && Array.isArray(meEntry.badges)) {
      const clean = sanitizeBadges(meEntry.badges);
      if (clean.join('|') !== (state.badges || []).join('|')) {
        state.badges = clean;
        renderAchievementsIfOpen();
      }
    }
    if (els.meName && state.me) setUserName(els.meName, state.me);
    if (state.peer && !isPeerAvailable(state.peer)) {
      state.peer = null;
      els.app.classList.remove('chat-open');
      els.chatView.hidden = true;
      els.chatEmpty.hidden = false;
    }
    renderUsers();
    renderPeerHeader();
    refreshProfileIfOpen();
    if (els.membersModal && !els.membersModal.hidden) renderGroupMembers();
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
      unlockAchievement('first_group');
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
    if (els.membersModal && !els.membersModal.hidden) renderGroupMembers();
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

  function isFriend(user) {
    return !!(user && user.username && state.friends.has(user.username));
  }

  function findUserByUsername(username) {
    const target = String(username || '').trim().toLowerCase();
    if (!target) return null;
    for (const u of state.users.values()) {
      if ((u.username || '').toLowerCase() === target) return u;
    }
    return null;
  }

  function addFriendByUsername(username) {
    if (!username) return;
    if (!wsSend({ type: 'friend-add', username })) showToast('Нет соединения с сервером');
  }

  function findIncomingRequest(user) {
    if (!user || !user.username) return null;
    const uname = String(user.username).toLowerCase();
    return state.friendRequests.find((r) => String(r.username || '').toLowerCase() === uname) || null;
  }

  function hasOutgoingRequest(user) {
    if (!user || !user.username) return false;
    return state.friendOut.has(user.username);
  }

  function acceptFriendRequest(username) {
    if (!username) return;
    if (!wsSend({ type: 'friend-accept', username })) showToast('Нет соединения с сервером');
  }

  function declineFriendRequest(username) {
    if (!username) return;
    if (!wsSend({ type: 'friend-decline', username })) { showToast('Нет соединения с сервером'); return; }
    const low = String(username).toLowerCase();
    state.friendRequests = state.friendRequests.filter((r) => String(r.username || '').toLowerCase() !== low);
    renderUsers();
    refreshProfileIfOpen();
  }

  function onFriendRequestsUpdated(msg) {
    state.friendRequests = Array.isArray(msg.requests) ? msg.requests : [];
    state.friendOut = new Set(msg.outgoing || []);
    renderUsers();
    refreshProfileIfOpen();
  }

  function renderUsers() {
    if (!state.me) return;
    const rawQuery = els.search.value.trim();
    const query = rawQuery.toLowerCase();
    const queryName = query.replace(/^@+/, '');
    const allUsers = [...state.users.values()].filter((u) => u.name !== state.me);
    const groups = [...state.groups.values()]
      .filter((g) => !query || g.name.toLowerCase().includes(queryName))
      .sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    els.users.textContent = '';
    const activeKey = state.peer ? peerKey(state.peer) : null;

    if (query) {
      const userMatches = allUsers
        .filter((u) => {
          const name = u.name.toLowerCase();
          const uname = (u.username || '').toLowerCase();
          if (query.startsWith('@')) return uname === query;
          return name === query || uname === query || uname === '@' + query;
        })
        .sort((a, b) => (Number(b.online) - Number(a.online)) || a.name.localeCompare(b.name, 'ru'));
      if (groups.length) {
        const head = document.createElement('div');
        head.className = 'list-head';
        head.textContent = 'Группы';
        els.users.appendChild(head);
        for (const g of groups) els.users.appendChild(buildGroupItem(g, activeKey));
      }
      if (userMatches.length) {
        const head = document.createElement('div');
        head.className = 'list-head';
        head.textContent = 'Пользователи';
        els.users.appendChild(head);
        for (const u of userMatches) els.users.appendChild(buildSearchUserItem(u));
      }
      if (!groups.length && !userMatches.length) {
        const empty = document.createElement('div');
        empty.className = 'users-empty';
        empty.textContent = 'Никого не нашли. Введите полное имя или @юзернейм целиком — например @42424242.';
        els.users.appendChild(empty);
      }
      return;
    }

    const friendReqs = [];
    for (const r of state.friendRequests) {
      const u = allUsers.find((x) => String(x.username || '').toLowerCase() === String(r.username || '').toLowerCase());
      if (u) friendReqs.push({ req: r, user: u });
    }
    if (friendReqs.length) {
      const head = document.createElement('div');
      head.className = 'list-head';
      head.textContent = `Заявки в друзья (${friendReqs.length})`;
      els.users.appendChild(head);
      for (const { req, user } of friendReqs) {
        const item = document.createElement('div');
        item.className = 'user user-request';
        const main = document.createElement('button');
        main.type = 'button';
        main.className = 'user-main';
        main.appendChild(makeAvatar(user.name, !!user.online));
        const meta = document.createElement('div');
        meta.className = 'user-meta';
        const nm = document.createElement('div');
        nm.className = 'user-name';
        nm.textContent = user.name;
        const sub = document.createElement('div');
        sub.className = 'user-sub';
        sub.textContent = `${req.username || user.username || ''} хочет добавить вас в друзья`;
        meta.append(nm, sub);
        main.appendChild(meta);
        main.addEventListener('click', () => openProfile(user.name));
        item.appendChild(main);
        const btns = document.createElement('div');
        btns.className = 'req-btns';
        const acc = document.createElement('button');
        acc.type = 'button';
        acc.className = 'user-add req-accept';
        acc.textContent = 'Принять';
        acc.title = 'Принять заявку в друзья';
        acc.addEventListener('click', (e) => { e.stopPropagation(); acceptFriendRequest(req.username || user.username); });
        const dec = document.createElement('button');
        dec.type = 'button';
        dec.className = 'user-decline';
        dec.textContent = 'Отклонить';
        dec.title = 'Отклонить заявку';
        dec.addEventListener('click', (e) => { e.stopPropagation(); declineFriendRequest(req.username || user.username); });
        btns.append(acc, dec);
        item.appendChild(btns);
        els.users.appendChild(item);
      }
    }

    const friends = allUsers
      .filter((u) => isFriend(u))
      .sort((a, b) => (Number(b.online) - Number(a.online)) || a.name.localeCompare(b.name, 'ru'));
    const isArch = (key) => state.archived.has(key);
    const groupsArchived = groups.filter((g) => isArch(groupKey(g.id)));
    const groupsVisible = groups.filter((g) => !isArch(groupKey(g.id)));
    const friendsArchived = friends.filter((u) => isArch(userKey(u.name)));
    const friendsVisible = friends.filter((u) => !isArch(userKey(u.name)));

    if (groupsArchived.length || friendsArchived.length) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'user archive-row' + (state.archiveOpen ? ' active' : '');
      const ico = document.createElement('span');
      ico.className = 'archive-ico';
      ico.textContent = '📦';
      row.appendChild(ico);
      const meta = document.createElement('div');
      meta.className = 'user-meta';
      const nm = document.createElement('div');
      nm.className = 'user-name';
      nm.textContent = 'Архив';
      const sub = document.createElement('div');
      sub.className = 'user-sub';
      const total = groupsArchived.length + friendsArchived.length;
      let unreadArch = 0;
      for (const g of groupsArchived) unreadArch += state.unread.get(groupKey(g.id)) || 0;
      for (const u of friendsArchived) unreadArch += state.unread.get(userKey(u.name)) || 0;
      sub.textContent = `${total} ${plural(total, 'чат', 'чата', 'чатов')} · нажмите, чтобы ${state.archiveOpen ? 'свернуть' : 'открыть'}`;
      meta.append(nm, sub);
      row.appendChild(meta);
      if (unreadArch > 0) {
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = unreadArch > 99 ? '99+' : String(unreadArch);
        row.appendChild(badge);
      }
      row.addEventListener('click', () => {
        state.archiveOpen = !state.archiveOpen;
        renderUsers();
      });
      els.users.appendChild(row);
    } else if (state.archiveOpen) {
      state.archiveOpen = false;
    }

    if (state.archiveOpen && (groupsArchived.length || friendsArchived.length)) {
      if (groupsArchived.length) {
        const head = document.createElement('div');
        head.className = 'list-head';
        head.textContent = 'Архив · группы';
        els.users.appendChild(head);
        for (const g of groupsArchived) els.users.appendChild(buildGroupItem(g, activeKey));
      }
      if (friendsArchived.length) {
        const head = document.createElement('div');
        head.className = 'list-head';
        head.textContent = 'Архив · чаты';
        els.users.appendChild(head);
        for (const u of friendsArchived) els.users.appendChild(buildUserItem(u, activeKey));
      }
      return;
    }

    if (groupsVisible.length) {
      const head = document.createElement('div');
      head.className = 'list-head';
      head.textContent = 'Группы';
      els.users.appendChild(head);
      for (const g of groupsVisible) els.users.appendChild(buildGroupItem(g, activeKey));
    }
    if (friendsVisible.length) {
      const head = document.createElement('div');
      head.className = 'list-head';
      head.textContent = 'Друзья';
      els.users.appendChild(head);
      for (const u of friendsVisible) els.users.appendChild(buildUserItem(u, activeKey));
    } else {
      const empty = document.createElement('div');
      empty.className = 'users-empty';
      if (friendsArchived.length) {
        empty.textContent = 'Все друзья в архиве — откройте «Архив» выше.';
      } else if (groupsVisible.length) {
        empty.textContent = 'Друзей пока нет. Найдите человека по имени или @юзернейму через поиск и добавьте в друзья.';
      } else {
        empty.textContent = 'Друзей пока нет. Введите имя или @юзернейм в поиске (например @42424242), откройте профиль и добавьте в друзья.';
      }
      els.users.appendChild(empty);
    }
  }

  function buildSearchUserItem(u) {
    const item = document.createElement('div');
    item.className = 'user';
    const friend = isFriend(u);
    const main = document.createElement('button');
    main.type = 'button';
    main.className = 'user-main';
    main.appendChild(makeAvatar(u.name, !!u.online));

    const meta = document.createElement('div');
    meta.className = 'user-meta';
    const nameEl = document.createElement('div');
    nameEl.className = 'user-name';
      setUserName(nameEl, u.name);
    const subEl = document.createElement('div');
    subEl.className = 'user-sub' + (u.online ? ' online' : '');
    const statusText = userStatusText(u);
    subEl.textContent = u.username ? `${u.username} · ${statusText}` : statusText;
    meta.append(nameEl, subEl);
    main.appendChild(meta);
    main.addEventListener('click', () => {
      if (isFriend(u)) openChat({ type: 'user', name: u.name });
      else openProfile(u.name);
    });
    item.appendChild(main);

    if (!friend) {
      const incoming = findIncomingRequest(u);
      const outgoing = hasOutgoingRequest(u);
      if (incoming) {
        const btns = document.createElement('div');
        btns.className = 'req-btns';
        const acc = document.createElement('button');
        acc.type = 'button';
        acc.className = 'user-add req-accept';
        acc.textContent = 'Принять';
        acc.title = 'Принять заявку в друзья';
        acc.addEventListener('click', (e) => { e.stopPropagation(); acceptFriendRequest(u.username); });
        const dec = document.createElement('button');
        dec.type = 'button';
        dec.className = 'user-decline';
        dec.textContent = '✕';
        dec.title = 'Отклонить заявку';
        dec.addEventListener('click', (e) => { e.stopPropagation(); declineFriendRequest(u.username); });
        btns.append(acc, dec);
        item.appendChild(btns);
      } else if (outgoing) {
        const sent = document.createElement('span');
        sent.className = 'user-add added sent';
        sent.textContent = 'Запрос отправлен';
        sent.title = 'Ждём ответа';
        item.appendChild(sent);
      } else {
        const add = document.createElement('button');
        add.type = 'button';
        add.className = 'user-add';
        add.textContent = '+ Добавить';
        add.title = 'Отправить заявку в друзья';
        add.addEventListener('click', (e) => {
          e.stopPropagation();
          addFriendByUsername(u.username);
        });
        item.appendChild(add);
      }
    } else {
      const unread = state.unread.get(userKey(u.name)) || 0;
      if (unread > 0) {
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = unread > 99 ? '99+' : String(unread);
        item.appendChild(badge);
      }
    }
    return item;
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
      setUserName(nameEl, u.name);
    const subEl = document.createElement('div');
    subEl.className = 'user-sub' + (u.online ? ' online' : '');
    subEl.textContent = userStatusText(u);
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
    item.addEventListener('contextmenu', (e) => openChatMenu(e, { type: 'user', name: u.name }));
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
    const call = activeGroupCall(g.id);
    subEl.textContent = call
      ? `📞 Идёт звонок (${call.joined.length}) · ${n} ${plural(n, 'участник', 'участника', 'участников')}`
      : `${n} ${plural(n, 'участник', 'участника', 'участников')} · группа`;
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
    item.addEventListener('contextmenu', (e) => openChatMenu(e, { type: 'group', id: g.id }));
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
    cancelRecordings();
    closeMessageMenu();
    if (state.editing) cancelEditMessage(false);
    if (els.emojiPanel && !els.emojiPanel.hidden) setEmojiPanel(false);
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
    updateBlockUi();
    if (peer.type === 'group') {
      wsSend({ type: 'history', groupId: peer.id });
      wsSend({ type: 'group-call-list', groupId: peer.id });
    } else wsSend({ type: 'history', with: peer.name });
    renderCallBanner();
    if (window.matchMedia('(min-width: 761px)').matches) setTimeout(() => els.input.focus(), 0);
  }

  function closeChat() {
    closeMessageMenu();
    closeCallVolMenu();
    closeCallPicker();
    cancelRecordings();
    if (state.editing) cancelEditMessage(false);
    state.peer = null;
    els.app.classList.remove('chat-open');
    els.chatView.hidden = true;
    els.chatEmpty.hidden = false;
    renderCallBanner();
    renderUsers();
  }
  els.btnBack.addEventListener('click', closeChat);

  function offlineLabel(u) {
    const ts = u && Number(u.lastSeen);
    if (!ts) return 'не в сети';
    const sec = Math.max(0, Math.floor(Date.now() / 1000) - ts);
    if (sec < 45) return 'не в сети только что';
    if (sec < 3600) return `не в сети ${Math.floor(sec / 60)} мин`;
    if (sec < 86400) {
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      return `не в сети ${h} ч${m ? ' ' + m + ' мин' : ''}`;
    }
    const d = Math.floor(sec / 86400);
    return `не в сети ${d} ${plural(d, 'день', 'дня', 'дней')}`;
  }

  function userStatusText(u) {
    return u && u.online ? 'в сети' : offlineLabel(u);
  }

  function renderPeerHeader() {
    const peer = state.peer;
    if (!peer) return;
    const key = peerKey(peer);
    const typingHere = state.typing && state.typing.key === key;

    if (peer.type === 'group') {
      const g = state.groups.get(peer.id);
      if (!g) return;
      paintGroupAvatar(els.peerAvatar, g.name);
      if (els.peerAvatar) delete els.peerAvatar.dataset.avatarUser;
      els.peerName.textContent = g.name;
      if (els.peerOpenProfile) els.peerOpenProfile.title = 'Показать участников группы';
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
      updateBlockUi();
      return;
    }

    els.btnGroupAdd.hidden = true;
    els.btnGroupLeave.hidden = true;

    const name = peer.name;
    const u = state.users.get(name);
    const online = !!(u && u.online);

    paintAvatar(els.peerAvatar, name);
    els.peerAvatar.dataset.avatarUser = name;
    addDot(els.peerAvatar, online);
    setUserName(els.peerName, name);
    if (els.peerOpenProfile) els.peerOpenProfile.title = 'Открыть профиль';

    if (typingHere) {
      els.peerStatus.textContent = 'печатает…';
      els.peerStatus.className = 'peer-status';
    } else {
      els.peerStatus.textContent = online ? 'в сети' : offlineLabel(u);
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
    updateBlockUi();
  }

  function isMessageRead(m) {
    if (!m || m.from !== state.me || m.pending) return false;
    const rb = Array.isArray(m.readBy) ? m.readBy : [];
    if (m.groupId) {
      if (m.system) return true;
      const g = state.groups.get(m.groupId);
      const members = g && Array.isArray(g.members) ? g.members : [];
      const others = members.filter((n) => n !== state.me);
      if (!others.length) return true;
      return others.every((n) => rb.includes(n));
    }
    if (!m.to) return false;
    if (m.to === state.me) return true;
    return rb.includes(m.to);
  }

  function isMessageReadByMe(m) {
    if (!m) return false;
    if (m.system) return true;
    if (m.from === state.me) return isMessageRead(m);
    if (m.pending) return false;
    const rb = Array.isArray(m.readBy) ? m.readBy : [];
    return rb.includes(state.me);
  }

  function buildReadTicks(m, mine) {
    const tick = document.createElement('span');
    const read = mine === false ? isMessageReadByMe(m) : isMessageRead(m);
    tick.className = 'msg-ticks' + (read ? ' read' : '');
    tick.textContent = read ? '\u2713\u2713' : '\u2713';
    let label;
    if (read) label = 'Прочитано';
    else label = mine === false ? 'Не прочитано' : 'Отправлено, не прочитано';
    tick.title = label;
    tick.setAttribute('aria-label', label);
    return tick;
  }

  function updatePinBar(list) {
    if (!els.pinBar) return;
    const pinned = (list || []).find((m) => m && m.pinned && !m.pending && !m.system);
    if (!pinned) {
      els.pinBar.hidden = true;
      delete els.pinBar.dataset.msgId;
      return;
    }
    els.pinBar.hidden = false;
    els.pinBar.dataset.msgId = pinned.id || '';
    const prefix = pinned.from === state.me ? 'Вы: ' : `${pinned.from}: `;
    let body = String(pinned.text || '').replace(/\s+/g, ' ').trim();
    if (!body && pinned.attachment) {
      body = pinned.attachment.kind === 'voice' ? 'Голосовое сообщение' : pinned.attachment.kind === 'circle' ? 'Видеокружок' : (pinned.attachment.name || 'Вложение');
    }
    if (els.pinBarText) els.pinBarText.textContent = prefix + body;
  }

  function scrollToMessage(id) {
    if (!id || !els.messages) return;
    const bubbles = els.messages.querySelectorAll('.msg[data-msg-id]');
    for (const b of bubbles) {
      if (b.dataset.msgId === id) {
        b.scrollIntoView({ block: 'center', behavior: 'smooth' });
        b.classList.remove('pin-flash');
        void b.offsetWidth;
        b.classList.add('pin-flash');
        setTimeout(() => b.classList.remove('pin-flash'), 1600);
        return;
      }
    }
  }

  function renderMessages() {
    closeMessageMenu();
    const box = els.messages;
    box.textContent = '';
    const peer = state.peer;
    const list = peer ? getMsgs(peerKey(peer)) : [];
    updatePinBar(list);

    if (!list.length) {
      if (els.pinBar) els.pinBar.hidden = true;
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
      const mine = m.from === state.me;
      let bubbleCls = 'msg ' + (mine ? 'out' : 'in') + (m.pending ? ' pending' : '');
      if (m.attachment && m.attachment.kind === 'circle' && !String(m.text || '').trim()) bubbleCls += ' circle-bubble';
      if (mine && !m.pending && m.id) bubbleCls += ' editable';
      if (state.editing && state.editing.id === m.id) bubbleCls += ' editing-msg';
      bubble.className = bubbleCls;
      if (m.id) bubble.dataset.msgId = m.id;
      if (peer && peer.type === 'group' && m.from !== state.me) {
        const author = document.createElement('div');
        author.className = 'msg-author';
        author.style.color = `hsl(${hashHue(m.from)} 78% 72%)`;
        setUserName(author, m.from);
        bubble.appendChild(author);
      }
      if (m.forwarded && m.forwarded.from) {
        const fwd = document.createElement('div');
        fwd.className = 'msg-fwd';
        fwd.textContent = `Переслано от ${m.forwarded.from}`;
        bubble.appendChild(fwd);
      }
      const text = document.createElement('div');
      text.className = 'msg-text';
      text.textContent = m.text || '';
      const meta = document.createElement('div');
      meta.className = 'msg-meta';
      const editedMark = m.edited ? ' · изменено' : '';
      if (m.from === state.me) {
        meta.textContent = fmtTime(m.ts) + editedMark + (m.pending ? ' · отправляется' : '');
        if (!m.pending) meta.appendChild(buildReadTicks(m, true));
      } else {
        meta.textContent = fmtTime(m.ts) + editedMark;
        meta.appendChild(buildReadTicks(m, false));
      }
      bubble.append(text);
      if (m.attachment) bubble.appendChild(buildAttachmentNode(m.attachment));
      bubble.append(meta);
      if (peer && peer.type === 'user' && m.from !== state.me) {
        bubble.prepend(makeAvatar(m.from));
      }
      box.appendChild(bubble);
    }
    box.scrollTop = box.scrollHeight;
  }

  function threadKeyForMsg(m) {
    if (!m) return null;
    if (m.groupId) return groupKey(m.groupId);
    const other = m.from === state.me ? m.to : m.from;
    return other ? userKey(other) : null;
  }

  function findMessageById(id) {
    if (!id) return null;
    for (const [key, list] of state.messages) {
      const idx = list.findIndex((m) => m.id === id);
      if (idx !== -1) return { msg: list[idx], key, idx };
    }
    return null;
  }

  function closeMessageMenu() {
    if (els.msgMenu) els.msgMenu.hidden = true;
  }

  function openMessageMenu(bubble, posX, posY) {
    if (!els.msgMenu) return;
    closeMessageMenu();
    closeChatMenu();
    const id = bubble.dataset.msgId;
    const item = findMessageById(id);
    if (!item || item.msg.pending) return;
    const m = item.msg;
    const mine = m.from === state.me;
    const menu = els.msgMenu;
    menu.textContent = '';
    const addItem = (icon, label, cls, fn) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      if (cls) btn.className = cls;
      const ico = document.createElement('span');
      ico.textContent = icon;
      const txt = document.createElement('span');
      txt.textContent = label;
      btn.append(ico, txt);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMessageMenu();
        fn();
      });
      menu.appendChild(btn);
    };
    if (m.text) addItem('📋', 'Копировать текст', '', () => copyText(m.text, 'Текст скопирован'));
    if (mine) addItem('✏️', 'Редактировать', '', () => startEditMessage(m));
    addItem('↪️', 'Переслать в другой чат', '', () => openForwardModal(m.id));
    if (state.peer) addItem('↩️', 'Переслать в этот же чат', '', () => sendForward(m.id, state.peer));
    if (m.pinned) {
      addItem('📍', 'Открепить сообщение', '', () => {
        if (!wsSend({ type: 'message-unpin', id: m.id })) showToast('Нет соединения с сервером');
      });
    } else {
      addItem('📌', 'Закрепить в чате', '', () => {
        if (!wsSend({ type: 'message-pin', id: m.id })) showToast('Нет соединения с сервером');
      });
    }
    if (mine) addItem('🗑', 'Удалить', 'msg-menu-delete', () => deleteMessage(m));
    menu.hidden = false;
    const mw = menu.offsetWidth || 220;
    const mh = menu.offsetHeight || 200;
    let left;
    let top;
    if (typeof posX === 'number' && typeof posY === 'number' && (posX || posY)) {
      left = posX;
      top = posY;
    } else {
      const rect = bubble.getBoundingClientRect();
      left = rect.left;
      top = rect.bottom + 6;
    }
    left = Math.min(Math.max(8, left), Math.max(8, window.innerWidth - mw - 8));
    if (top + mh > window.innerHeight - 8) top = Math.max(8, top - mh);
    menu.style.left = left + 'px';
    menu.style.top = top + 'px';
  }

  function startEditMessage(m) {
    if (!m || m.pending || m.from !== state.me) return;
    const key = threadKeyForMsg(m);
    if (!key) return;
    state.editing = { id: m.id, key, hadAttachment: !!m.attachment };
    els.input.value = m.text || '';
    autosize();
    setEmojiPanel(false);
    if (els.editBar) els.editBar.hidden = false;
    if (els.chatView) els.chatView.classList.add('editing');
    els.input.placeholder = 'Новое сообщение…';
    els.input.focus();
    try { els.input.setSelectionRange(els.input.value.length, els.input.value.length); } catch (e) { /* ok */ }
    renderMessages();
  }

  function cancelEditMessage(keepInput) {
    if (!state.editing) return;
    state.editing = null;
    if (els.editBar) els.editBar.hidden = true;
    if (els.chatView) els.chatView.classList.remove('editing');
    if (!keepInput) {
      els.input.value = '';
      autosize();
    }
    if (state.peer) renderPeerHeader();
    renderMessages();
  }

  function sendEditMessage() {
    const ed = state.editing;
    if (!ed) return;
    const text = els.input.value.trim();
    const item = findMessageById(ed.id);
    const hasAtt = !!(item && item.msg.attachment);
    if (!text && !hasAtt) { showToast('Текст сообщения пуст'); return; }
    if (!wsSend({ type: 'message-edit', id: ed.id, text })) {
      showToast('Нет соединения — сообщение не отправлено');
      return;
    }
    state.editing = null;
    if (els.editBar) els.editBar.hidden = true;
    if (els.chatView) els.chatView.classList.remove('editing');
    els.input.value = '';
    autosize();
    if (state.peer) renderPeerHeader();
    renderMessages();
  }

  function deleteMessage(m) {
    if (!m || m.pending || m.from !== state.me) return;
    if (!window.confirm('Удалить это сообщение?')) return;
    if (!wsSend({ type: 'message-delete', id: m.id })) {
      showToast('Нет соединения с сервером');
    }
  }

  function onMessageEdited(m) {
    const key = threadKeyForMsg(m);
    if (!key) return;
    const list = getMsgs(key);
    const idx = list.findIndex((x) => x.id === m.id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], text: m.text, edited: m.edited, attachment: m.attachment || list[idx].attachment };
    }
    if (state.editing && state.editing.id === m.id && m.from === state.me) {
      state.editing = null;
      if (els.editBar) els.editBar.hidden = true;
      if (els.chatView) els.chatView.classList.remove('editing');
      els.input.value = '';
      autosize();
      if (state.peer) renderPeerHeader();
    }
    if (state.peer && peerKey(state.peer) === key) renderMessages();
  }

  function onMessageDeleted(m) {
    const key = threadKeyForMsg(m);
    if (!key) return;
    const list = getMsgs(key);
    const idx = list.findIndex((x) => x.id === m.id);
    if (idx !== -1) list.splice(idx, 1);
    if (state.editing && state.editing.id === m.id) cancelEditMessage(true);
    if (state.peer && peerKey(state.peer) === key) renderMessages();
    renderUsers();
  }

  function fmtBytes(n) {
    const v = Number(n) || 0;
    if (v < 1024) return v + ' Б';
    if (v < 1024 * 1024) return (v / 1024).toFixed(1).replace('.', ',') + ' КБ';
    return (v / (1024 * 1024)).toFixed(1).replace('.', ',') + ' МБ';
  }

  const activeMedia = new Set();

  function stopOtherMedia(el) {
    for (const other of Array.from(activeMedia)) {
      if (other === el) continue;
      try { other.pause(); } catch (e) { /* ok */ }
    }
  }

  function fmtAudioDur(ms) {
    const total = Math.max(0, Math.round((Number(ms) || 0) / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return m + ':' + String(s).padStart(2, '0');
  }

  function buildVoiceNode(a) {
    const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
    const box = document.createElement('div');
    box.className = 'voice-msg';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'voice-play';
    btn.title = 'Слушать';
    btn.setAttribute('aria-label', 'Слушать голосовое сообщение');
    btn.innerHTML = ICON_PLAY;
    const body = document.createElement('div');
    body.className = 'voice-body';
    const wave = document.createElement('div');
    wave.className = 'voice-wave';
    let seed = 7;
    for (const ch of String(a.url || '?')) seed = (seed * 33 + ch.charCodeAt(0)) >>> 0;
    for (let i = 0; i < 26; i += 1) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      const bar = document.createElement('i');
      bar.style.height = (4 + (seed % 14)) + 'px';
      wave.appendChild(bar);
    }
    const time = document.createElement('div');
    time.className = 'voice-time';
    const totalDur = a.dur || 0;
    time.textContent = fmtAudioDur(totalDur);
    body.append(wave, time);
    const audio = document.createElement('audio');
    audio.preload = 'metadata';
    audio.src = a.url;
    box.append(btn, body, audio);
    activeMedia.add(audio);
    const showTime = () => {
      const cur = audio.currentTime || 0;
      const durMs = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration * 1000 : totalDur;
      if (cur > 0 || (audio.paused === false)) time.textContent = fmtAudioDur(cur * 1000) + ' / ' + fmtAudioDur(durMs);
      else time.textContent = fmtAudioDur(totalDur);
    };
    const sync = () => {
      const playing = !audio.paused && !audio.ended;
      box.classList.toggle('playing', playing);
      btn.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
      btn.title = playing ? 'Пауза' : 'Слушать';
    };
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (audio.paused || audio.ended) {
        stopOtherMedia(audio);
        if (audio.ended) { try { audio.currentTime = 0; } catch (err) { /* ok */ } }
        const p = audio.play();
        if (p && p.catch) p.catch(() => { showToast('Не удалось воспроизвести запись'); });
      } else {
        audio.pause();
      }
    });
    audio.addEventListener('play', sync);
    audio.addEventListener('pause', sync);
    audio.addEventListener('ended', () => { sync(); time.textContent = fmtAudioDur(totalDur); });
    audio.addEventListener('timeupdate', showTime);
    audio.addEventListener('loadedmetadata', showTime);
    return box;
  }

  function buildCircleNode(a) {
    const box = document.createElement('div');
    box.className = 'circle-msg';
    box.title = 'Нажмите, чтобы посмотреть кружок';
    const video = document.createElement('video');
    video.src = a.url;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.preload = 'metadata';
    const badge = document.createElement('div');
    badge.className = 'circle-msg-badge';
    badge.innerHTML = '<svg class="circle-msg-ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    box.append(video, badge);
    activeMedia.add(video);
    const sync = () => box.classList.toggle('playing', !video.paused && !video.ended);
    box.addEventListener('click', (e) => {
      e.stopPropagation();
      if (video.paused || video.ended) {
        stopOtherMedia(video);
        try { video.currentTime = 0; } catch (err) { /* ok */ }
        const p = video.play();
        if (p && p.catch) p.catch(() => { showToast('Не удалось воспроизвести кружок'); });
      } else {
        video.pause();
      }
    });
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    video.addEventListener('ended', sync);
    return box;
  }

  function buildAttachmentNode(a) {
    const wrap = document.createElement('div');
    wrap.className = 'msg-attachment';
    if (!a || !a.url) return wrap;
    if (a.kind === 'voice') {
      wrap.appendChild(buildVoiceNode(a));
      return wrap;
    }
    if (a.kind === 'circle') {
      wrap.appendChild(buildCircleNode(a));
      return wrap;
    }
    if (a.kind === 'image') {
      const img = document.createElement('img');
      img.className = 'msg-img';
      img.src = a.url;
      img.alt = a.name || 'Фото';
      img.loading = 'lazy';
      img.addEventListener('click', () => openImageViewer(a.url, a.name));
      wrap.appendChild(img);
    } else {
      const link = document.createElement('a');
      link.className = 'msg-file';
      link.href = a.url;
      link.download = a.name || 'файл';
      link.target = '_blank';
      link.rel = 'noopener';
      const ico = document.createElement('span');
      ico.className = 'msg-file-ico';
      const name = String(a.name || 'файл');
      const ext = name.indexOf('.') !== -1 ? name.split('.').pop() : 'файл';
      ico.textContent = String(ext || 'файл').slice(0, 4);
      const meta = document.createElement('span');
      meta.className = 'msg-file-meta';
      const nm = document.createElement('span');
      nm.className = 'msg-file-name';
      nm.textContent = name;
      const sz = document.createElement('span');
      sz.className = 'msg-file-size';
      sz.textContent = fmtBytes(a.size || 0);
      meta.append(nm, sz);
      link.append(ico, meta);
      wrap.appendChild(link);
    }
    return wrap;
  }

  function openImageViewer(url, name) {
    if (!els.imgViewer || !els.imgViewerImg) return;
    els.imgViewerImg.src = url;
    els.imgViewerImg.alt = name || 'Фото';
    if (els.imgViewerOpen) els.imgViewerOpen.href = url;
    els.imgViewer.hidden = false;
  }

  function closeImageViewer() {
    if (!els.imgViewer) return;
    els.imgViewer.hidden = true;
    if (els.imgViewerImg) els.imgViewerImg.src = '';
  }

  function onHistory(msg) {
    const key = msg.groupId ? groupKey(msg.groupId) : msg.with ? userKey(msg.with) : null;
    if (!key) return;
    const list = (msg.messages || []).map((m) => ({ ...m, pending: false, tempId: undefined }));
    if (state.typing && state.typing.key === key && list.length) clearTyping();
    state.messages.set(key, list);
    if (state.peer && peerKey(state.peer) === key) {
      renderMessages();
      if (!document.hidden) markRead(key);
    }
  }

  function onMessagesRead(msg) {
    const by = msg.by;
    const ids = Array.isArray(msg.ids) ? msg.ids : [];
    if (!by || !ids.length) return;
    const key = msg.groupId ? groupKey(msg.groupId) : (msg.with ? userKey(msg.with) : null);
    if (!key) return;
    const list = state.messages.get(key);
    if (!list) return;
    let changed = false;
    for (const m of list) {
      if (!m.id || !ids.includes(m.id)) continue;
      if (!Array.isArray(m.readBy)) m.readBy = [];
      if (!m.readBy.includes(by)) { m.readBy.push(by); changed = true; }
    }
    if (changed && state.peer && peerKey(state.peer) === key) renderMessages();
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
        if (state.soundOn) tone(880, 0.09, 0.04, 0, 'sine', 'notify');
      }
      if (state.peer && peerKey(state.peer) === key) renderMessages();
      renderUsers();
    }
  }

  function addUnread(key) {
    state.unread.set(key, (state.unread.get(key) || 0) + 1);
    saveUnread();
    updateTitleBadge();
  }

  const lastReadSent = new Map();

  function sendReadReceipt(key) {
    if (!state.ws || !state.me || !key) return;
    const now = Date.now();
    if (now - (lastReadSent.get(key) || 0) < 700) return;
    lastReadSent.set(key, now);
    if (key.startsWith('g:')) wsSend({ type: 'read', groupId: key.slice(2) });
    else if (key.startsWith('u:')) wsSend({ type: 'read', with: key.slice(2) });
  }

  function markThreadReadLocally(key) {
    const list = state.messages.get(key);
    if (!list || !list.length || !state.me) return false;
    let changed = false;
    for (const m of list) {
      if (!m || m.from === state.me || m.system || m.pending || !m.id) continue;
      if (!Array.isArray(m.readBy)) m.readBy = [];
      if (!m.readBy.includes(state.me)) {
        m.readBy.push(state.me);
        changed = true;
      }
    }
    return changed;
  }

  function markRead(key) {
    if ((state.unread.get(key) || 0) > 0) {
      state.unread.delete(key);
      saveUnread();
      updateTitleBadge();
    }
    const changed = markThreadReadLocally(key);
    sendReadReceipt(key);
    if (changed && state.peer && peerKey(state.peer) === key) renderMessages();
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
    if (state.editing) { sendEditMessage(); return; }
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

  function sendAttachmentMessage(attachment) {
    const peer = state.peer;
    if (!peer) return;
    if (state.editing) {
      state.editing = null;
      if (els.editBar) els.editBar.hidden = true;
      if (els.chatView) els.chatView.classList.remove('editing');
    }
    const key = peerKey(peer);
    const text = els.input.value.trim();
    const tempId = 't' + uuid();
    const payload = peer.type === 'group'
      ? { type: 'message', groupId: peer.id, text, attachment, tempId }
      : { type: 'message', to: peer.name, text, attachment, tempId };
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
      attachment,
      ts: Date.now(),
      tempId,
      pending: true,
    });
    els.input.value = '';
    autosize();
    renderMessages();
  }

  let uploadReqCounter = 0;
  let pendingUploadMeta = null;
  const UPLOAD_MAX_BYTES = 25 * 1024 * 1024;
  const PHOTO_MAX_SIDE = 1920;

  function canCompressImage(file) {
    if (!file || !file.type || file.type.indexOf('image/') !== 0) return false;
    return file.type !== 'image/gif';
  }

  function compressImageForUpload(file) {
    return new Promise((resolve) => {
      let url = '';
      let finished = false;
      const done = (value) => {
        if (finished) return;
        finished = true;
        if (url) { try { URL.revokeObjectURL(url); } catch (e) { /* ok */ } }
        resolve(value);
      };
      try { url = URL.createObjectURL(file); } catch (e) { done(null); return; }
      const img = new Image();
      img.onload = () => {
        try {
          const w0 = img.naturalWidth || img.width;
          const h0 = img.naturalHeight || img.height;
          if (!w0 || !h0) { done(null); return; }
          const scale = Math.min(1, PHOTO_MAX_SIDE / Math.max(w0, h0));
          const w = Math.max(1, Math.round(w0 * scale));
          const h = Math.max(1, Math.round(h0 * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) { done(null); return; }
          ctx.drawImage(img, 0, 0, w, h);
          let mime = 'image/jpeg';
          try {
            if (canvas.toDataURL('image/webp', 0.8).indexOf('data:image/webp') === 0) mime = 'image/webp';
          } catch (e) { /* ok */ }
          const finish = (blob) => {
            if (!blob) { done(null); return; }
            if (blob.size >= file.size && scale === 1) { done(null); return; }
            const reader = new FileReader();
            reader.onload = () => done({
              data: String(reader.result || ''),
              mime,
              name: (file.name || 'фото').replace(/\.[^.]+$/, '') + (mime === 'image/webp' ? '.webp' : '.jpg'),
            });
            reader.onerror = () => done(null);
            reader.readAsDataURL(blob);
          };
          canvas.toBlob(finish, mime, 0.82);
        } catch (e) { done(null); }
      };
      img.onerror = () => done(null);
      img.src = url;
    });
  }

  function uploadAndSend(file, asPhoto) {
    if (!file || !state.peer) return;
    if (state.uploadBusy) { showToast('Дождитесь окончания загрузки'); return; }
    const compressible = canCompressImage(file);
    if (!compressible && file.size > UPLOAD_MAX_BYTES) { showToast('Файл слишком большой — максимум 25 МБ'); return; }
    state.uploadBusy = true;
    showToast('Загрузка файла…', 1600);
    const sendUpload = (name, mime, data) => {
      if (!data) { state.uploadBusy = false; showToast('Пустой файл'); return; }
      uploadReqCounter += 1;
      const reqId = 'u' + uploadReqCounter + Date.now().toString(36);
      if (!wsSend({ type: 'upload', reqId, name, mime, data })) {
        state.uploadBusy = false;
        showToast('Нет соединения с сервером');
      }
    };
    const sendRawFile = () => {
      const reader = new FileReader();
      reader.onload = () => sendUpload(file.name || (asPhoto ? 'фото.png' : 'файл'), file.type || '', String(reader.result || ''));
      reader.onerror = () => { state.uploadBusy = false; showToast('Не удалось прочитать файл'); };
      reader.readAsDataURL(file);
    };
    if (compressible) {
      compressImageForUpload(file).then((prepared) => {
        if (prepared && prepared.data) { sendUpload(prepared.name, prepared.mime, prepared.data); return; }
        if (file.size > UPLOAD_MAX_BYTES) {
          state.uploadBusy = false;
          showToast('Файл слишком большой — максимум 25 МБ');
          return;
        }
        sendRawFile();
      }).catch(() => sendRawFile());
      return;
    }
    sendRawFile();
  }

  // --- Голосовые сообщения и видеокружки

  const VOICE_MAX_MS = 120000;
  const CIRCLE_MAX_MS = 60000;
  let voiceRec = null;
  let circleRec = null;

  function pickRecorderMime(kind) {
    if (typeof MediaRecorder === 'undefined') return '';
    const list = kind === 'voice'
      ? ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4']
      : ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
    for (const m of list) {
      try { if (MediaRecorder.isTypeSupported(m)) return m; } catch (e) { /* ok */ }
    }
    return '';
  }

  function mediaMimeExt(mime) {
    const m = String(mime || '').toLowerCase();
    if (m.includes('mp4')) return 'mp4';
    if (m.includes('ogg')) return 'ogg';
    if (m.includes('mpeg') || m.includes('mp3')) return 'mp3';
    if (m.includes('wav')) return 'wav';
    return 'webm';
  }

  function fmtRecTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function stopMediaStream(stream) {
    try { stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ok */ }
  }

  function setVoiceRecUi(active) {
    if (els.composer) els.composer.classList.toggle('recording', !!active);
    if (els.recBar) els.recBar.hidden = !active;
  }

  function uploadMediaBlob(blob, name, meta) {
    if (state.uploadBusy) { showToast('Дождитесь окончания загрузки'); return; }
    state.uploadBusy = true;
    pendingUploadMeta = meta || null;
    const reader = new FileReader();
    reader.onload = () => {
      uploadReqCounter += 1;
      const reqId = 'u' + uploadReqCounter + Date.now().toString(36);
      if (!wsSend({ type: 'upload', reqId, name, mime: blob.type || '', data: String(reader.result || '') })) {
        state.uploadBusy = false;
        pendingUploadMeta = null;
        showToast('Нет соединения с сервером');
      } else {
        showToast(meta && meta.kind === 'circle' ? 'Отправка кружка…' : 'Отправка голосового…', 1200);
      }
    };
    reader.onerror = () => {
      state.uploadBusy = false;
      pendingUploadMeta = null;
      showToast('Не удалось прочитать запись');
    };
    reader.readAsDataURL(blob);
  }

  function uploadVoiceBlob(blob, mime, durMs) {
    uploadMediaBlob(blob, 'voice.' + mediaMimeExt(mime), { kind: 'voice', dur: Math.min(durMs, VOICE_MAX_MS) });
  }

  function uploadCircleBlob(blob, mime, durMs) {
    uploadMediaBlob(blob, 'circle.' + mediaMimeExt(mime), { kind: 'circle', dur: Math.min(durMs, CIRCLE_MAX_MS) });
  }

  async function startVoiceRecording() {
    if (voiceRec || circleRec) return;
    if (!state.peer) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      showToast('Запись с микрофона не поддерживается в этом браузере');
      return;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (e) {
      showToast('Нет доступа к микрофону');
      return;
    }
    if (voiceRec || circleRec || !state.peer) { stopMediaStream(stream); return; }
    const mime = pickRecorderMime('voice');
    let recorder;
    try {
      recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    } catch (e) {
      stopMediaStream(stream);
      showToast('Не удалось начать запись');
      return;
    }
    const rec = { recorder, stream, chunks: [], t0: Date.now(), timer: null, canceled: false };
    voiceRec = rec;
    setEmojiPanel(false);
    recorder.addEventListener('dataavailable', (ev) => { if (ev.data && ev.data.size) rec.chunks.push(ev.data); });
    recorder.addEventListener('stop', () => {
      const dur = Date.now() - rec.t0;
      clearInterval(rec.timer);
      stopMediaStream(rec.stream);
      if (voiceRec === rec) voiceRec = null;
      setVoiceRecUi(false);
      if (rec.canceled) return;
      const type = String(recorder.mimeType || mime || 'audio/webm').split(';')[0] || 'audio/webm';
      const blob = new Blob(rec.chunks, { type });
      if (dur < 500 || !blob.size) { showToast('Слишком короткая запись'); return; }
      uploadVoiceBlob(blob, type, dur);
    });
    try { recorder.start(); } catch (e) { stopMediaStream(stream); voiceRec = null; showToast('Не удалось начать запись'); return; }
    setVoiceRecUi(true);
    if (els.recLabel) els.recLabel.textContent = 'Голосовое сообщение';
    if (els.recTime) els.recTime.textContent = '0:00';
    const tick = () => {
      const ms = Date.now() - rec.t0;
      if (els.recTime) els.recTime.textContent = fmtRecTime(ms / 1000);
      if (ms >= VOICE_MAX_MS) stopVoiceRecording(false);
    };
    rec.timer = setInterval(tick, 250);
  }

  function stopVoiceRecording(cancel) {
    const rec = voiceRec;
    if (!rec) return;
    rec.canceled = !!cancel;
    try { rec.recorder.stop(); } catch (e) { /* ok */ }
  }

  async function startCircleRecording() {
    if (voiceRec || circleRec) return;
    if (!state.peer) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      showToast('Запись видео не поддерживается в этом браузере');
      return;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 480 } },
        audio: true,
      });
    } catch (e) {
      showToast('Нет доступа к камере');
      return;
    }
    if (voiceRec || circleRec || !state.peer) { stopMediaStream(stream); return; }
    const mime = pickRecorderMime('circle');
    let recorder;
    try {
      recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    } catch (e) {
      stopMediaStream(stream);
      showToast('Не удалось начать запись');
      return;
    }
    const rec = { recorder, stream, chunks: [], t0: Date.now(), timer: null, canceled: false };
    circleRec = rec;
    setEmojiPanel(false);
    if (els.circleRecVideo) {
      try {
        els.circleRecVideo.srcObject = stream;
        els.circleRecVideo.muted = true;
        const p = els.circleRecVideo.play();
        if (p && p.catch) p.catch(() => {});
      } catch (e) { /* ok */ }
    }
    if (els.circleRec) els.circleRec.hidden = false;
    if (els.circleRecTime) els.circleRecTime.textContent = '0:00';
    recorder.addEventListener('dataavailable', (ev) => { if (ev.data && ev.data.size) rec.chunks.push(ev.data); });
    recorder.addEventListener('stop', () => {
      const dur = Date.now() - rec.t0;
      clearInterval(rec.timer);
      stopMediaStream(rec.stream);
      if (els.circleRecVideo) { try { els.circleRecVideo.srcObject = null; } catch (e) { /* ok */ } }
      if (els.circleRec) els.circleRec.hidden = true;
      if (circleRec === rec) circleRec = null;
      if (rec.canceled) return;
      const type = String(recorder.mimeType || mime || 'video/webm').split(';')[0] || 'video/webm';
      const blob = new Blob(rec.chunks, { type });
      if (dur < 600 || !blob.size) { showToast('Слишком короткая запись'); return; }
      uploadCircleBlob(blob, type, dur);
    });
    try { recorder.start(); } catch (e) { stopMediaStream(stream); circleRec = null; if (els.circleRec) els.circleRec.hidden = true; showToast('Не удалось начать запись'); return; }
    const tick = () => {
      const ms = Date.now() - rec.t0;
      if (els.circleRecTime) els.circleRecTime.textContent = fmtRecTime(ms / 1000);
      if (ms >= CIRCLE_MAX_MS) stopCircleRecording(false);
    };
    rec.timer = setInterval(tick, 250);
  }

  function stopCircleRecording(cancel) {
    const rec = circleRec;
    if (!rec) return;
    rec.canceled = !!cancel;
    try { rec.recorder.stop(); } catch (e) { /* ok */ }
  }

  function cancelRecordings() {
    if (voiceRec) stopVoiceRecording(true);
    if (circleRec) stopCircleRecording(true);
  }

  // --- Смайлики
  const EMOJI_LIST = ['😀','😃','😄','😁','😆','😅','😂','🤣','😊','😇','🙂','🙃','😉','😌','😍','🥰','😘','😗','😙','😚','😋','😛','😝','😜','🤪','🤨','🧐','🤓','😎','🤩','🥳','😏','😒','😞','😔','😟','😕','🙁','😣','😖','😫','😩','🥺','😢','😭','😤','😠','😡','🤬','🤯','😳','🥵','🥶','😱','😨','😰','😥','😓','🤗','🤔','🤭','🤫','🤥','😶','😐','😑','😬','🙄','😯','😦','😧','😮','😲','🥱','😴','🤤','😪','😵','🤐','🥴','🤢','🤮','🤧','😷','🤒','🤕','🤑','🤠','😈','👿','👹','👺','🤡','💩','👻','💀','👽','🤖','🎃','😺','😸','😹','😻','😼','😽','🙀','😿','😾','🙈','🙉','🙊','👋','🤚','🖐','✋','🖖','👌','✌','🤞','🤟','🤘','🤙','👈','👉','👆','👇','☝','👍','👎','✊','👊','🤛','🤜','👏','🙌','🤝','🙏','💪','✍','💅','👀','👁','👅','👄','💋','❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣️','💕','💞','💓','💗','💖','💘','💝','💟','☮️','✨','⭐','🌟','💫','⚡','🔥','💥','💫','💦','💨','🎉','🎊','🎈','🎁','🎂','🍰','🍕','🍔','🍟','🌮','🍿','🍩','🍪','☕','🍺','🍷','🥂','🎮','🎲','🎯','⚽','🏀','🎾','🏆','🎵','🎶','🎤','🎧','📷','📱','💻','💡','📌','📎','📝','✅','❌','❗','❓','💯','♟','♞','♛','♜','👑','🏰','🛡','⚔'];

  function buildEmojiPanel() {
    if (!els.emojiGrid || els.emojiGrid.childNodes.length) return;
    for (const e of EMOJI_LIST) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'emoji-btn';
      b.textContent = e;
      b.title = e;
      b.addEventListener('click', () => insertEmoji(e));
      els.emojiGrid.appendChild(b);
    }
  }

  function insertEmoji(e) {
    const ta = els.input;
    if (!ta) return;
    const start = ta.selectionStart != null ? ta.selectionStart : ta.value.length;
    const end = ta.selectionEnd != null ? ta.selectionEnd : ta.value.length;
    ta.value = ta.value.slice(0, start) + e + ta.value.slice(end);
    const pos = start + e.length;
    ta.focus();
    try { ta.setSelectionRange(pos, pos); } catch (err) { /* ok */ }
    autosize();
  }

  function setEmojiPanel(open) {
    if (!els.emojiPanel) return;
    els.emojiPanel.hidden = !open;
    if (els.btnEmoji) els.btnEmoji.classList.toggle('active', open);
    if (open) buildEmojiPanel();
  }

  if (els.btnEmoji) els.btnEmoji.addEventListener('click', () => setEmojiPanel(els.emojiPanel.hidden));
  if (els.emojiClose) els.emojiClose.addEventListener('click', () => setEmojiPanel(false));
  if (els.btnPhoto) els.btnPhoto.addEventListener('click', () => { if (els.photoInput) { els.photoInput.value = ''; els.photoInput.click(); } });
  if (els.btnFile) els.btnFile.addEventListener('click', () => { if (els.fileInput) { els.fileInput.value = ''; els.fileInput.click(); } });
  if (els.photoInput) els.photoInput.addEventListener('change', () => {
    const f = els.photoInput.files && els.photoInput.files[0];
    if (f) uploadAndSend(f, true);
  });
  if (els.fileInput) els.fileInput.addEventListener('change', () => {
    const f = els.fileInput.files && els.fileInput.files[0];
    if (f) uploadAndSend(f, false);
  });
  if (els.btnVoice) els.btnVoice.addEventListener('click', () => { startVoiceRecording(); });
  if (els.btnCircle) els.btnCircle.addEventListener('click', () => { startCircleRecording(); });
  if (els.recCancel) els.recCancel.addEventListener('click', () => stopVoiceRecording(true));
  if (els.recSend) els.recSend.addEventListener('click', () => stopVoiceRecording(false));
  if (els.circleRecStage) els.circleRecStage.addEventListener('click', () => stopCircleRecording(false));
  if (els.circleRecCancel) els.circleRecCancel.addEventListener('click', (e) => { e.stopPropagation(); stopCircleRecording(true); });
  if (els.imgViewerClose) els.imgViewerClose.addEventListener('click', closeImageViewer);
  if (els.imgViewer) els.imgViewer.addEventListener('click', (e) => { if (e.target === els.imgViewer) closeImageViewer(); });

  // Нажатие на аватарку открывает фото на весь экран только в открытом профиле человека
  document.addEventListener('click', (e) => {
    const av = e.target && e.target.closest ? e.target.closest('#profile-modal .avatar[data-avatar-user]') : null;
    if (!av) return;
    const name = av.dataset.avatarUser;
    const url = userAvatar(name);
    if (!url) return;
    e.preventDefault();
    e.stopPropagation();
    openImageViewer(url, name);
  }, true);
  document.addEventListener('click', (e) => {
    if (!els.emojiPanel || els.emojiPanel.hidden) return;
    if (els.emojiPanel.contains(e.target)) return;
    if (els.btnEmoji && els.btnEmoji.contains(e.target)) return;
    setEmojiPanel(false);
  });

  els.messages.addEventListener('contextmenu', (e) => {
    const bubble = e.target.closest ? e.target.closest('.msg[data-msg-id]') : null;
    if (!bubble) return;
    e.preventDefault();
    openMessageMenu(bubble, e.clientX, e.clientY);
  });

  let msgLongPressTimer = null;
  const cancelMsgLongPress = () => {
    if (msgLongPressTimer) {
      clearTimeout(msgLongPressTimer);
      msgLongPressTimer = null;
    }
  };
  els.messages.addEventListener('touchstart', (e) => {
    const bubble = e.target.closest ? e.target.closest('.msg[data-msg-id]') : null;
    if (!bubble || !e.touches || !e.touches.length) return;
    const touch = e.touches[0];
    cancelMsgLongPress();
    msgLongPressTimer = setTimeout(() => {
      msgLongPressTimer = null;
      openMessageMenu(bubble, touch.clientX, touch.clientY);
    }, 520);
  }, { passive: true });
  els.messages.addEventListener('touchend', cancelMsgLongPress, { passive: true });
  els.messages.addEventListener('touchmove', cancelMsgLongPress, { passive: true });
  els.messages.addEventListener('touchcancel', cancelMsgLongPress, { passive: true });

  document.addEventListener('click', (e) => {
    if (els.msgMenu && !els.msgMenu.hidden) {
      if (els.msgMenu.contains(e.target)) return;
      closeMessageMenu();
    }
    if (els.chatMenu && !els.chatMenu.hidden) {
      if (els.chatMenu.contains(e.target)) return;
      closeChatMenu();
    }
  });
  window.addEventListener('scroll', () => { closeMessageMenu(); closeChatMenu(); }, true);
  window.addEventListener('resize', () => { closeMessageMenu(); closeChatMenu(); });

  if (els.editCancel) els.editCancel.addEventListener('click', () => cancelEditMessage(false));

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
      .filter((u) => isFriend(u))
      .sort((a, b) => (Number(b.online) - Number(a.online)) || a.name.localeCompare(b.name, 'ru'));
    if (!friends.length) {
      const note = document.createElement('div');
      note.className = 'users-empty';
      note.textContent = 'Друзей пока нет. Найдите друга через поиск (полное имя или @юзернейм), отправьте заявку — после согласия его можно будет добавить в группу.';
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
      setUserName(name, u.name);
      const status = document.createElement('span');
      status.className = 'pick-status' + (u.online ? ' online' : '');
      status.textContent = userStatusText(u);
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
      .filter((u) => isFriend(u) && !g.members.includes(u.name))
      .sort((a, b) => (Number(b.online) - Number(a.online)) || a.name.localeCompare(b.name, 'ru'));
    if (!candidates.length) {
      const note = document.createElement('div');
      note.className = 'users-empty';
      note.textContent = 'Все ваши друзья уже в группе (или друзей пока нет). В группу можно добавлять только друзей.';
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
        setUserName(name, u.name);
        const status = document.createElement('span');
        status.className = 'pick-status' + (u.online ? ' online' : '');
        status.textContent = userStatusText(u);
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

  // ------------------------------------------------------------------ Свернуть звонок в угол

  function setCallMinimized(on) {
    state.callMinimized = !!on;
    if (els.callScreen) els.callScreen.classList.toggle('minimized', state.callMinimized);
    if (els.groupCall) els.groupCall.classList.toggle('minimized', state.callMinimized);
    document.body.classList.toggle('call-mini', state.callMinimized);
    if (els.btnRestoreCall) els.btnRestoreCall.hidden = !state.callMinimized;
    if (els.btnRestoreGroup) els.btnRestoreGroup.hidden = !state.callMinimized;
    if (state.callMinimized) closeMessageMenu();
    renderCallBanner();
  }

  if (els.btnMinimize) els.btnMinimize.addEventListener('click', (e) => { e.stopPropagation(); setCallMinimized(true); });
  if (els.btnGMinimize) els.btnGMinimize.addEventListener('click', (e) => { e.stopPropagation(); setCallMinimized(true); });
  if (els.btnRestoreCall) {
    els.btnRestoreCall.addEventListener('click', (e) => { e.stopPropagation(); setCallMinimized(false); });
  }
  if (els.btnRestoreGroup) {
    els.btnRestoreGroup.addEventListener('click', (e) => { e.stopPropagation(); setCallMinimized(false); });
  }
  if (els.callScreen) {
    els.callScreen.addEventListener('click', (e) => {
      if (!state.callMinimized) return;
      if (e.target.closest && e.target.closest('button')) return;
      setCallMinimized(false);
    });
  }
  if (els.groupCall) {
    els.groupCall.addEventListener('click', (e) => {
      if (!state.callMinimized) return;
      if (e.target.closest && e.target.closest('button')) return;
      setCallMinimized(false);
    });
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

  function armConnectTimeout(call) {
    clearTimeout(call.connectTimeout);
    call.connectTimeout = setTimeout(() => {
      if (state.call === call && call.status !== 'active') {
        showToast('Не удалось соединиться. Возможно, сеть блокирует соединение — попробуйте ещё раз.', 5000);
        endCall(true);
      }
    }, 20000);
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
      if (e.track.kind === 'video' && call.expectScreen) {
        call.expectScreen = false;
        call.remoteScreenStream = (e.streams && e.streams[0]) ? e.streams[0] : new MediaStream([e.track]);
        call.remoteScreenActive = true;
        setPersonalRemoteView(call);
        return;
      }
      let stream = e.streams && e.streams[0];
      if (!stream) {
        stream = call.remoteStream || new MediaStream();
        if (!stream.getTracks().includes(e.track)) stream.addTrack(e.track);
      }
      call.remoteStream = stream;
      setPersonalRemoteView(call);
      els.remoteVideo.muted = state.speakerOff;
      els.remoteVideo.play().catch(() => {});
      ensureRemoteVideoGain(call.peer);
    };

    const onPcState = () => {
      if (state.call !== call) return;
      const st = pc.connectionState || pc.iceConnectionState;
      if (st === 'connected') {
        if (call.status !== 'active') {
          call.status = 'active';
          call.startedAt = Date.now();
          clearTimeout(call.timeout);
          clearTimeout(call.connectTimeout);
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

    pc.onconnectionstatechange = onPcState;
    pc.oniceconnectionstatechange = onPcState;

    return pc;
  }

  function setPersonalRemoteView(call) {
    if (!call) return;
    const screen = call.remoteScreenActive && call.remoteScreenStream ? call.remoteScreenStream : null;
    if (screen) {
      const merged = new MediaStream();
      for (const t of screen.getVideoTracks()) merged.addTrack(t);
      if (call.remoteStream) for (const t of call.remoteStream.getAudioTracks()) merged.addTrack(t);
      els.remoteVideo.srcObject = merged;
      els.remoteVideo.classList.remove('audio-only');
      els.remotePlaceholder.hidden = true;
    } else {
      if (call.remoteStream) {
        if (els.remoteVideo.srcObject !== call.remoteStream) els.remoteVideo.srcObject = call.remoteStream;
        if (call.remoteStream.getVideoTracks().length > 0) {
          els.remoteVideo.classList.remove('audio-only');
          els.remotePlaceholder.hidden = true;
        } else {
          els.remoteVideo.classList.add('audio-only');
          els.remotePlaceholder.hidden = false;
        }
      } else if (els.remoteVideo.srcObject) {
        els.remoteVideo.srcObject = null;
        els.remoteVideo.classList.add('audio-only');
        els.remotePlaceholder.hidden = false;
      }
    }
    if (els.screenBadge) els.screenBadge.hidden = !screen;
    els.remoteVideo.muted = state.speakerOff;
    els.remoteVideo.play().catch(() => {});
  }

  function updateScreenButtons() {
    const pSharing = !!(state.call && state.call.sharing);
    const gSharing = !!(state.groupCall && state.groupCall.sharing);
    if (els.btnScreen) {
      els.btnScreen.classList.toggle('sharing', pSharing);
      els.btnScreen.title = pSharing ? 'Остановить демонстрацию экрана' : 'Показать экран';
      els.btnScreen.setAttribute('aria-label', pSharing ? 'Остановить демонстрацию экрана' : 'Показать экран');
    }
    if (els.btnGScreen) {
      els.btnGScreen.classList.toggle('sharing', gSharing);
      els.btnGScreen.title = gSharing ? 'Остановить демонстрацию экрана' : 'Показать экран';
      els.btnGScreen.setAttribute('aria-label', gSharing ? 'Остановить демонстрацию экрана' : 'Показать экран');
    }
  }

  async function toggleScreenShare() {
    const call = state.call;
    if (!call || !call.pc) return;
    if (call.sharing) { stopScreenShare(call); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      showToast('Захват экрана не поддерживается этим браузером', 3200);
      return;
    }
    let stream = null;
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
    } catch (e) {
      if (e && e.name === 'NotAllowedError') return;
      showToast('Не удалось начать демонстрацию экрана', 3200);
      return;
    }
    if (state.call !== call) { stopStream(stream); return; }
    const track = stream.getVideoTracks()[0];
    if (!track) { stopStream(stream); showToast('Не удалось захватить экран', 3000); return; }
    call.screenStream = stream;
    call.screenTrack = track;
    call.sharing = true;
    track.addEventListener('ended', () => { if (state.call === call && call.sharing) stopScreenShare(call); });
    try {
      call.screenSender = call.pc.addTrack(track, stream);
    } catch (e) {
      stopScreenShare(call);
      showToast('Не удалось отправить демонстрацию экрана', 3000);
      return;
    }
    // локальное превью показывает экран
    els.localVideo.hidden = false;
    els.localVideo.classList.remove('cam-off');
    els.localVideo.srcObject = stream;
    els.localVideo.muted = true;
    els.localVideo.play().catch(() => {});
    renegotiatePersonal(call, true);
    updateScreenButtons();
    showToast('Демонстрация экрана началась');
  }

  function restorePersonalLocalVideo(call) {
    const hasLocalVideo = !!(call.localStream && call.hasVideo && !call.camOff);
    els.localVideo.srcObject = hasLocalVideo ? call.localStream : null;
    els.localVideo.hidden = call.media !== 'video' || !hasLocalVideo;
    if (hasLocalVideo) els.localVideo.play().catch(() => {});
  }

  function stopScreenShare(call) {
    if (!call || !call.sharing) return;
    call.sharing = false;
    const sender = call.screenSender;
    const stream = call.screenStream;
    const track = call.screenTrack;
    call.screenSender = null;
    call.screenStream = null;
    call.screenTrack = null;
    if (sender) { try { call.pc.removeTrack(sender); } catch (e) { /* ok */ } }
    try { if (track) track.stop(); } catch (e) { /* ok */ }
    try { if (stream) stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ok */ }
    restorePersonalLocalVideo(call);
    renegotiatePersonal(call, false);
    updateScreenButtons();
    showToast('Демонстрация экрана остановлена');
  }

  async function renegotiatePersonal(call, screenFlag) {
    const pc = call && call.pc;
    if (!pc) return;
    if (!state.ws || state.ws.readyState !== WebSocket.OPEN) return;
    if (pc.signalingState !== 'stable') { call.renegotiatePending = true; return; }
    try {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      wsSend({
        type: 'call-offer',
        to: call.peer,
        callId: call.id,
        media: call.media,
        renegotiate: true,
        screen: !!screenFlag,
        sdp: pc.localDescription,
      });
    } catch (e) { /* ok */ }
  }

  async function onCallRenegotiateOffer(msg) {
    const call = state.call;
    if (!call || call.id !== msg.callId) return;
    try {
      call.expectScreen = msg.screen === true;
      await call.pc.setRemoteDescription(msg.sdp);
      flushIce(call);
      if (msg.screen === false) {
        call.remoteScreenActive = false;
        call.remoteScreenStream = null;
        setPersonalRemoteView(call);
      }
      const answer = await call.pc.createAnswer();
      await call.pc.setLocalDescription(answer);
      wsSend({
        type: 'call-answer',
        to: msg.from,
        callId: call.id,
        renegotiate: true,
        sdp: call.pc.localDescription,
      });
      if (call.renegotiatePending && call.pc.signalingState === 'stable') {
        call.renegotiatePending = false;
        renegotiatePersonal(call, call.sharing);
      }
    } catch (e) { /* ok */ }
  }

  function showCallScreen(call) {
    if (state.callMinimized) setCallMinimized(false);
    els.callScreen.hidden = false;
    document.body.classList.add('in-call');
    if (els.screenBadge) els.screenBadge.hidden = !call.remoteScreenActive;
    updateScreenButtons();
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
    ensureRemoteVideoGain(call.peer);
    applySpeakerState();
    setCallStatus(call);
    clearInterval(call.timerInt);
    call.timerInt = setInterval(() => { if (state.call === call) setCallStatus(call); }, 500);
  }

  function stopCallMedia(call) {
    clearTimeout(call.timeout);
    clearTimeout(call.connectTimeout);
    clearInterval(call.timerInt);
    if (call.screenStream) stopStream(call.screenStream);
    call.screenStream = null;
    call.screenTrack = null;
    call.screenSender = null;
    call.sharing = false;
    call.remoteScreenStream = null;
    call.remoteScreenActive = false;
    call.expectScreen = false;
    if (els.screenBadge) els.screenBadge.hidden = true;
    updateScreenButtons();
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
    if (state.callMinimized) setCallMinimized(false);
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
      const active = activeGroupCall(g.id);
      if (active) {
        // В группе уже идёт звонок — присоединяемся к нему, а не создаём второй
        await joinOngoingGroupCall(g.id);
        return;
      }
      openCallPicker({ mode: 'start', media, groupId: g.id });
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
      sharing: false,
      screenStream: null,
      screenTrack: null,
      screenSender: null,
      remoteScreenStream: null,
      remoteScreenActive: false,
      expectScreen: false,
      renegotiatePending: false,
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
      sharing: false,
      screenStream: null,
      screenTrack: null,
      screenSender: null,
      remoteScreenStream: null,
      remoteScreenActive: false,
      expectScreen: false,
      renegotiatePending: false,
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
        return;
      }
      armConnectTimeout(call);
    } catch (e) {
      showToast('Не удалось принять звонок');
      endCall(true);
    }
  }

  async function onCallAnswer(msg) {
    const call = state.call;
    if (!call || call.id !== msg.callId) return;
    if (msg.renegotiate) {
      if (call.pc.signalingState !== 'have-local-offer') return;
      try {
        await call.pc.setRemoteDescription(msg.sdp);
        flushIce(call);
        if (call.renegotiatePending && call.pc.signalingState === 'stable') {
          call.renegotiatePending = false;
          renegotiatePersonal(call, call.sharing);
        }
      } catch (e) { /* ok */ }
      return;
    }
    if (call.direction !== 'out') return;
    clearTimeout(call.timeout);
    call.status = 'connecting';
    try {
      await call.pc.setRemoteDescription(msg.sdp);
      flushIce(call);
      setCallStatus(call);
      armConnectTimeout(call);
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
    else if (msg.reason === 'blocked') showToast('Звонок невозможен: переписка заблокирована');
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
  if (els.btnScreen) els.btnScreen.addEventListener('click', toggleScreenShare);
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
    updateGroupScreenBadge(gc);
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

    const volBadge = document.createElement('div');
    volBadge.className = 'tile-vol';
    volBadge.hidden = true;

    el.append(video, ph, label, chip, volBadge);
    if (user !== state.me) {
      el.title = 'Правая кнопка мыши — настроить звук этого участника (только для себя)';
      el.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openCallVolMenu(user, e.clientX, e.clientY);
      });
    }
    return el;
  }

  function applyGroupTile(el, t) {
    const isMe = t.user === state.me;
    const video = el.querySelector('.tile-video');
    const ph = el.querySelector('.tile-placeholder');
    const label = el.querySelector('.tile-label');
    const chip = el.querySelector('.tile-chip');
    const volBadge = el.querySelector('.tile-vol');

    label.textContent = isMe ? `${t.user} (вы${t.listener ? ', слушатель' : ''})` : t.user;
    if (volBadge) {
      const vol = isMe ? 100 : getUserVolume(t.user);
      volBadge.hidden = vol === 100;
      volBadge.textContent = vol === 0 ? '🔇 выкл' : '🔊 ' + vol + '%';
    }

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
    if (state.callMinimized) setCallMinimized(false);
    els.groupCall.hidden = false;
    document.body.classList.add('in-call');
    if (els.groupScreenBadge) els.groupScreenBadge.hidden = true;
    updateScreenButtons();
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
    if (gc.screenStream) stopStream(gc.screenStream);
    gc.screenStream = null;
    gc.screenTrack = null;
    gc.sharing = false;
    stopStream(gc.localStream);
    gc.localStream = null;
    els.groupGrid.textContent = '';
    els.groupCall.hidden = true;
    els.groupCallHint.hidden = true;
    if (els.groupScreenBadge) els.groupScreenBadge.hidden = true;
    updateScreenButtons();
    if (state.callMinimized) setCallMinimized(false);
    document.body.classList.remove('in-call');
  }

  function groupLeaveCall(sendSignal) {
    const gc = state.groupCall;
    if (!gc) return;
    state.groupCall = null;
    if (sendSignal) {
      removeGroupCallEntry(gc.groupId, gc.callId);
      wsSend({ type: 'group-call-leave', groupId: gc.groupId, callId: gc.callId });
    }
    stopGroupCallMedia(gc);
    closeCallVolMenu();
    renderCallBanner();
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
      screenSender: null,
      expectScreen: false,
      screenActive: false,
      screenStream: null,
      audioEl: document.createElement('audio'),
      streamEl: document.createElement('video'),
    };
    ps.audioEl.autoplay = true;
    ps.audioEl.hidden = true;
    ps.audioEl.setAttribute('playsinline', '');
    ps.audioEl.muted = state.speakerOff;
    ps.streamEl.muted = true;
    document.body.appendChild(ps.audioEl);
    attachAudioGain(ps.audioEl, ps, peer);

    pc.onicecandidate = (e) => {
      if (e.candidate) {
        wsSend({ type: 'ice', to: peer, callId: gc.callId, groupId: gc.groupId, candidate: e.candidate });
      }
    };

    pc.ontrack = (e) => {
      if (e.track.kind === 'video' && ps.expectScreen) {
        ps.expectScreen = false;
        ps.screenStream = (e.streams && e.streams[0]) ? e.streams[0] : new MediaStream([e.track]);
        ps.screenActive = true;
        const stile = gc.tiles.get(peer);
        if (stile) {
          stile.stream = ps.screenStream;
          stile.video = true;
          stile.screen = true;
        }
        renderGroupGrid(gc);
        return;
      }
      let stream = e.streams && e.streams[0];
      if (!stream) {
        stream = ps.remoteStream || new MediaStream();
        if (!stream.getTracks().includes(e.track)) stream.addTrack(e.track);
      }
      ps.remoteStream = stream;
      ps.audioEl.srcObject = stream;
      ps.streamEl.srcObject = stream;
      ps.audioEl.play().catch(() => {});
      applyUserVolume(peer, ps);
      const tile = gc.tiles.get(peer);
      if (tile) {
        tile.stream = (ps.screenActive && ps.screenStream) ? ps.screenStream : stream;
        tile.video = stream.getVideoTracks().length > 0 || !!(ps.screenActive && ps.screenStream);
        tile.audio = stream.getAudioTracks().length > 0;
        tile.screen = !!ps.screenActive;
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

  function attachGroupOfferMedia(ps, gc) {
    attachLocalMedia(ps.pc, gc.localStream, gc.media);
    if (gc.sharing && gc.screenTrack) {
      try { ps.screenSender = ps.pc.addTrack(gc.screenTrack, gc.screenStream); } catch (e) { ps.screenSender = null; }
    }
  }

  async function createOfferTo(gc, peer) {
    const ps = makeGroupPC(gc, peer);
    attachGroupOfferMedia(ps, gc);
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
        screen: !!(gc.sharing && gc.screenTrack),
        sdp: ps.pc.localDescription,
      });
    } catch (e) { /* соединение не удалось; плитка останется в статусе подключения */ }
  }

  function flushGroupIce(ps) {
    const queued = ps.pendingIce.splice(0);
    for (const c of queued) ps.pc.addIceCandidate(c).catch(() => {});
  }

  async function startGroupCall(media, invited, groupId) {
    const g = state.groups.get(groupId || (state.peer && state.peer.type === 'group' ? state.peer.id : null));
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
      sharing: false,
      screenStream: null,
      screenTrack: null,
      startedAt: Date.now(),
      status: 'active',
      timerInt: null,
      meTile: null,
    };
    state.groupCall = gc;
    showGroupCallScreen(gc);

    const payload = { type: 'group-call-start', groupId: g.id, callId, media };
    if (Array.isArray(invited)) payload.invite = invited;
    if (!wsSend(payload)) {
      state.groupCall = null;
      stopGroupCallMedia(gc);
      showToast('Нет соединения с сервером');
    }
    renderCallBanner();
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
    if (state.groupCall && state.groupCall.callId === msg.callId) return;
    const gid = msg.groupId;
    const media0 = msg.media === 'video' ? 'video' : 'audio';
    const prev = (state.groupCalls.get(gid) || []).filter((c) => c.callId !== msg.callId);
    prev.push({
      callId: msg.callId,
      groupId: gid,
      media: media0,
      joined: Array.isArray(msg.members) && msg.members.length ? msg.members : (msg.from ? [msg.from] : []),
      invited: [],
      from: msg.from,
      startedAt: Date.now(),
    });
    state.groupCalls.set(gid, prev);
    if (state.peer && state.peer.type === 'group' && state.peer.id === gid) renderCallBanner();
    renderUsers();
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
    const media = inc.media === 'video' ? 'video' : 'audio';
    const mediaInfo = await acquireLocalMedia(media);
    if (state.groupCall || state.call) {
      stopStream(mediaInfo.stream);
      wsSend({ type: 'group-call-leave', groupId: inc.groupId, callId: inc.callId });
      return;
    }
    if (state.incoming && state.incoming.isGroup && state.incoming.callId === inc.callId) hideIncoming(false);
    const g = state.groups.get(inc.groupId);
    const gc = {
      callId: inc.callId,
      groupId: inc.groupId,
      groupName: g ? g.name : inc.groupName || 'Группа',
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
      sharing: false,
      screenStream: null,
      screenTrack: null,
      startedAt: Date.now(),
      status: 'active',
      timerInt: null,
      meTile: null,
    };
    state.groupCall = gc;
    showGroupCallScreen(gc);
    wsSend({ type: 'group-call-join', groupId: inc.groupId, callId: inc.callId, media });
    renderCallBanner();
  }

  async function joinOngoingGroupCall(groupId) {
    if (state.call || state.groupCall) { showToast('Вы уже в звонке'); return; }
    const g = state.groups.get(groupId);
    if (!g) return;
    const call = activeGroupCall(groupId);
    if (!call) {
      showToast('Звонок уже завершён');
      renderCallBanner();
      return;
    }
    await joinGroupCall({
      isGroup: true,
      groupId,
      groupName: g.name,
      callId: call.callId,
      from: call.from,
      media: call.media || 'audio',
      members: call.joined || [],
    });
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
    renderCallBanner();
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
    renderCallBanner();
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
    renderCallBanner();
    if (groupCallMembers(gc).length <= 1) showToast('Все остальные вышли из звонка — вы в звонке один');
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
    if (msg.groupId && msg.callId) removeGroupCallEntry(msg.groupId, msg.callId);
    if (state.peer && state.peer.type === 'group' && state.peer.id === msg.groupId) renderCallBanner();
    renderUsers();
  }

  // ---- активные звонки группы: кто в звонке, кого пригласили — для баннера «Присоединиться» и списка чатов ----

  function activeGroupCall(gid) {
    const list = state.groupCalls.get(gid);
    if (!list || !list.length) return null;
    let best = list[0];
    for (const c of list) if ((c.startedAt || 0) >= (best.startedAt || 0)) best = c;
    return best;
  }

  function removeGroupCallEntry(gid, callId) {
    const list = (state.groupCalls.get(gid) || []).filter((c) => c.callId !== callId);
    if (list.length) state.groupCalls.set(gid, list);
    else state.groupCalls.delete(gid);
  }

  function onGroupCallState(msg) {
    if (!msg || !msg.groupId || !msg.callId) return;
    const gid = msg.groupId;
    const list = (state.groupCalls.get(gid) || []).filter((c) => c.callId !== msg.callId);
    if (Array.isArray(msg.joined) && msg.joined.length) {
      list.push({
        callId: msg.callId,
        groupId: gid,
        media: msg.media === 'video' ? 'video' : 'audio',
        joined: msg.joined.slice(),
        invited: Array.isArray(msg.invited) ? msg.invited.slice() : [],
        from: msg.from,
        startedAt: msg.startedAt || 0,
      });
    }
    if (list.length) state.groupCalls.set(gid, list);
    else state.groupCalls.delete(gid);
    if (state.peer && state.peer.type === 'group' && state.peer.id === gid) renderCallBanner();
    renderUsers();
  }

  function onGroupCallList(msg) {
    if (!msg || !msg.groupId) return;
    const gid = msg.groupId;
    const list = (msg.calls || [])
      .filter((c) => c && c.callId && Array.isArray(c.joined) && c.joined.length)
      .map((c) => ({
        callId: c.callId,
        groupId: gid,
        media: c.media === 'video' ? 'video' : 'audio',
        joined: c.joined.slice(),
        invited: Array.isArray(c.invited) ? c.invited.slice() : [],
        from: c.from,
        startedAt: c.startedAt || 0,
      }));
    if (list.length) state.groupCalls.set(gid, list);
    else state.groupCalls.delete(gid);
    if (state.peer && state.peer.type === 'group' && state.peer.id === gid) renderCallBanner();
    renderUsers();
  }

  function onGroupCallInviteOk(msg) {
    const names = Array.isArray(msg.invited) ? msg.invited : [];
    if (names.length) showToast(`Приглашены в звонок: ${names.join(', ')}`);
    else showToast('Все выбранные уже в звонке или приглашены');
  }

  function renderCallBanner() {
    const bar = els.callBanner;
    if (!bar) return;
    const peer = state.peer;
    if (!peer || peer.type !== 'group') { bar.hidden = true; return; }
    const call = activeGroupCall(peer.id);
    if (!call) { bar.hidden = true; return; }
    const g = state.groups.get(peer.id);
    if (!g) { bar.hidden = true; return; }
    const gc = state.groupCall;
    const inThis = !!(gc && gc.callId === call.callId);
    const busyOther = !!state.call || (!!gc && !inThis);
    let joined = call.joined || [];
    if (inThis) joined = groupCallMembers(gc);
    const total = joined.length;
    const others = joined.filter((n) => n !== state.me);
    const word = plural(total, 'участник', 'участника', 'участников');
    let text;
    if (inThis) {
      text = `Вы в звонке · ${total} ${word}${others.length ? ': ' + others.join(', ') : ''}`;
    } else if (busyOther) {
      text = `Идёт звонок (${total} ${word}) — вы сейчас в другом звонке`;
    } else {
      text = `Идёт групповой звонок · ${total} ${word}${others.length ? ': ' + others.join(', ') : ''}`;
    }
    els.callBannerText.textContent = text;
    if (els.callBannerJoin) {
      els.callBannerJoin.hidden = inThis || busyOther;
      els.callBannerJoin.disabled = inThis || busyOther;
    }
    if (els.callBannerLeave) els.callBannerLeave.hidden = !inThis;
    if (els.callBannerRestore) els.callBannerRestore.hidden = !(inThis && state.callMinimized);
    bar.hidden = false;
  }

  if (els.callBannerJoin) {
    els.callBannerJoin.addEventListener('click', () => {
      if (state.peer && state.peer.type === 'group') joinOngoingGroupCall(state.peer.id);
    });
  }
  if (els.callBannerLeave) els.callBannerLeave.addEventListener('click', () => groupLeaveCall(true));
  if (els.callBannerRestore) els.callBannerRestore.addEventListener('click', () => setCallMinimized(false));

  // ---- окно выбора: кому звонить в группе / кого добавить в идущий звонок ----

  function closeCallPicker() {
    if (els.callPickModal) els.callPickModal.hidden = true;
    state.callPick = null;
  }

  function openCallPicker(opts) {
    if (!els.callPickModal || !els.callPickMembers) return;
    const o = opts || {};
    const mode = o.mode === 'invite' ? 'invite' : 'start';
    const groupId = o.groupId || (state.peer && state.peer.type === 'group' ? state.peer.id : null);
    const g = state.groups.get(groupId);
    if (!g) return;
    const gc = state.groupCall;
    if (mode === 'invite' && (!gc || gc.groupId !== groupId)) return;
    const inCallSet = mode === 'invite' ? new Set(groupCallMembers(gc)) : new Set([state.me]);
    let invitedSet = new Set();
    if (mode === 'invite') {
      const list = state.groupCalls.get(groupId) || [];
      const entry = list.find((c) => c.callId === gc.callId);
      if (entry) invitedSet = new Set(entry.invited || []);
    }
    const candidates = g.members
      .filter((m) => m !== state.me && !inCallSet.has(m) && !invitedSet.has(m))
      .map((m) => state.users.get(m) || { name: m, online: false })
      .sort((a, b) => (Number(!!b.online) - Number(!!a.online)) || a.name.localeCompare(b.name, 'ru'));
    if (!candidates.length) {
      showToast(mode === 'invite' ? 'Все участники группы уже в звонке или приглашены' : 'В группе пока некому звонить');
      return;
    }
    state.callPick = { mode, media: o.media === 'video' ? 'video' : 'audio', groupId };
    if (mode === 'invite') {
      els.callPickTitle.textContent = 'Добавить в звонок';
      els.callPickHint.textContent = 'Кого добавить в идущий звонок';
      els.callPickStart.textContent = 'Добавить';
    } else {
      els.callPickTitle.textContent = state.callPick.media === 'video' ? 'Видеозвонок в группу' : 'Голосовой звонок в группу';
      els.callPickHint.textContent = 'Кому звонить';
      els.callPickStart.textContent = 'Позвонить';
    }
    els.callPickMembers.textContent = '';
    for (const u of candidates) {
      const label = document.createElement('label');
      label.className = 'pick-row';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = u.name;
      cb.className = 'pick-checkbox';
      cb.checked = mode === 'start' && !!u.online;
      const av = makeAvatar(u.name, !!u.online);
      av.style.width = '34px';
      av.style.height = '34px';
      av.style.fontSize = '14px';
      const name = document.createElement('span');
      name.className = 'pick-name';
      setUserName(name, u.name);
      const status = document.createElement('span');
      status.className = 'pick-status' + (u.online ? ' online' : '');
      status.textContent = u.online ? 'в сети' : userStatusText(u);
      label.append(cb, av, name, status);
      els.callPickMembers.appendChild(label);
    }
    els.callPickModal.hidden = false;
  }

  function submitCallPicker() {
    const pick = state.callPick;
    if (!pick || !els.callPickModal || els.callPickModal.hidden) return;
    const selected = [...els.callPickMembers.querySelectorAll('.pick-checkbox:checked')].map((cb) => cb.value);
    if (!selected.length) {
      showToast(pick.mode === 'invite' ? 'Выберите, кого добавить' : 'Выберите, кому звонить');
      return;
    }
    closeCallPicker();
    if (pick.mode === 'invite') {
      const gc = state.groupCall;
      if (!gc || gc.groupId !== pick.groupId) return;
      if (!wsSend({ type: 'group-call-invite', groupId: gc.groupId, callId: gc.callId, invite: selected })) {
        showToast('Нет соединения с сервером');
      }
      return;
    }
    startGroupCall(pick.media, selected, pick.groupId);
  }

  if (els.callPickClose) els.callPickClose.addEventListener('click', closeCallPicker);
  if (els.callPickCancel) els.callPickCancel.addEventListener('click', closeCallPicker);
  if (els.callPickModal) els.callPickModal.addEventListener('click', (e) => { if (e.target === els.callPickModal) closeCallPicker(); });
  if (els.callPickStart) els.callPickStart.addEventListener('click', submitCallPicker);
  if (els.callPickAll) els.callPickAll.addEventListener('click', () => { els.callPickMembers.querySelectorAll('.pick-checkbox').forEach((cb) => { cb.checked = true; }); });
  if (els.callPickNone) els.callPickNone.addEventListener('click', () => { els.callPickMembers.querySelectorAll('.pick-checkbox').forEach((cb) => { cb.checked = false; }); });
  if (els.btnGAdd) {
    els.btnGAdd.addEventListener('click', () => {
      const gc = state.groupCall;
      if (!gc) return;
      openCallPicker({ mode: 'invite', media: gc.media, groupId: gc.groupId });
    });
  }

  function handleGroupOffer(gc, msg) {
    if (!gc || gc.callId !== msg.callId || msg.from === state.me) return;
    const peer = msg.from;
    if (gc.peers.has(peer)) {
      // Пересогласование (демонстрация экрана) на уже установленном соединении
      if (!msg.renegotiate) return; // дубликат начального предложения — игнорируем
      const ep = gc.peers.get(peer);
      (async () => {
        try {
          ep.expectScreen = msg.screen === true;
          await ep.pc.setRemoteDescription(msg.sdp);
          flushGroupIce(ep);
          if (msg.screen === false) {
            ep.screenActive = false;
            ep.screenStream = null;
            const tile = gc.tiles.get(peer);
            if (tile) {
              tile.stream = ep.remoteStream;
              tile.video = !!(ep.remoteStream && ep.remoteStream.getVideoTracks().length > 0);
              tile.screen = false;
            }
            renderGroupGrid(gc);
          }
          const answer = await ep.pc.createAnswer();
          await ep.pc.setLocalDescription(answer);
          wsSend({
            type: 'call-answer',
            to: peer,
            callId: gc.callId,
            groupId: gc.groupId,
            renegotiate: true,
            screen: msg.screen === true,
            sdp: ep.pc.localDescription,
          });
        } catch (e) { /* ok */ }
      })();
      return;
    }
    if (!gc.pendingJoin.includes(peer)) gc.pendingJoin.push(peer);
    if (!gc.tiles.has(peer)) {
      gc.tiles.set(peer, { user: peer, status: 'connecting', stream: null, audio: false, video: false });
      if (!gc.order.includes(peer)) gc.order.push(peer);
    }
    (async () => {
      const ps = makeGroupPC(gc, peer);
      ps.expectScreen = msg.screen === true;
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
        if (gc.sharing && gc.screenTrack && ps.pc.signalingState === 'stable') {
          try { if (!ps.screenSender) ps.screenSender = ps.pc.addTrack(gc.screenTrack, gc.screenStream); } catch (e) { ps.screenSender = null; }
          renegotiateGroupPeer(gc, ps, true);
        }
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

  async function renegotiateGroupPeer(gc, ps, screenFlag) {
    if (!ps || !ps.pc) return;
    const pc = ps.pc;
    if (pc.signalingState !== 'stable') { ps.renegotiatePending = screenFlag; return; }
    try {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      wsSend({
        type: 'call-offer',
        to: ps.peer,
        callId: gc.callId,
        groupId: gc.groupId,
        media: gc.media,
        asInitiator: true,
        renegotiate: true,
        screen: !!screenFlag,
        sdp: pc.localDescription,
      });
    } catch (e) { /* ok */ }
  }

  function updateGroupScreenBadge(gc) {
    if (!els.groupScreenBadge) return;
    let any = false;
    if (gc) for (const ps of gc.peers.values()) if (ps.screenActive) { any = true; break; }
    els.groupScreenBadge.hidden = !any;
  }

  async function toggleGroupScreenShare() {
    const gc = state.groupCall;
    if (!gc) return;
    if (gc.sharing) { stopGroupScreenShare(gc); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      showToast('Захват экрана не поддерживается этим браузером', 3200);
      return;
    }
    let stream = null;
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
    } catch (e) {
      if (e && e.name === 'NotAllowedError') return;
      showToast('Не удалось начать демонстрацию экрана', 3200);
      return;
    }
    if (state.groupCall !== gc) { stopStream(stream); return; }
    const track = stream.getVideoTracks()[0];
    if (!track) { stopStream(stream); showToast('Не удалось захватить экран', 3000); return; }
    gc.screenStream = stream;
    gc.screenTrack = track;
    gc.sharing = true;
    track.addEventListener('ended', () => { if (state.groupCall === gc && gc.sharing) stopGroupScreenShare(gc); });
    for (const ps of gc.peers.values()) {
      try { ps.screenSender = ps.pc.addTrack(track, stream); } catch (e) { ps.screenSender = null; }
    }
    const mine = gc.tiles.get(state.me);
    if (mine) {
      mine.stream = stream;
      mine.video = true;
      mine.audio = gc.hasAudio && !gc.muted;
      mine.screen = true;
    }
    renderGroupGrid(gc);
    for (const ps of gc.peers.values()) {
      renegotiateGroupPeer(gc, ps, true);
    }
    updateScreenButtons();
    showToast('Демонстрация экрана началась');
  }

  function stopGroupScreenShare(gc) {
    if (!gc || !gc.sharing) return;
    gc.sharing = false;
    const stream = gc.screenStream;
    const track = gc.screenTrack;
    gc.screenStream = null;
    gc.screenTrack = null;
    for (const ps of gc.peers.values()) {
      const sender = ps.screenSender;
      ps.screenSender = null;
      if (sender) { try { ps.pc.removeTrack(sender); } catch (e) { /* ok */ } }
      renegotiateGroupPeer(gc, ps, false);
    }
    try { if (track) track.stop(); } catch (e) { /* ok */ }
    try { if (stream) stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ok */ }
    const mine = gc.tiles.get(state.me);
    if (mine) {
      mine.stream = gc.localStream;
      mine.video = gc.media === 'video' && gc.hasVideo && !gc.camOff;
      mine.audio = gc.hasAudio && !gc.muted;
      mine.screen = false;
    }
    renderGroupGrid(gc);
    updateScreenButtons();
    showToast('Демонстрация экрана остановлена');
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
  if (els.btnGScreen) els.btnGScreen.addEventListener('click', toggleGroupScreenShare);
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
    if (state.groupCall) wsSend({ type: 'group-call-leave', groupId: state.groupCall.groupId, callId: state.groupCall.callId });
    if (state.call) wsSend({ type: 'call-end', to: state.call.peer, callId: state.call.id });
    if (state.incoming) {
      if (state.incoming.isGroup) wsSend({ type: 'group-call-leave', groupId: state.incoming.groupId, callId: state.incoming.callId });
      else wsSend({ type: 'call-decline', to: state.incoming.from, callId: state.incoming.callId });
    }
  });

  // ------------------------------------------------------------------ Звук участников звонка (только для себя)

  function loadCallUserVolumes() {
    state.callUserVolumes = new Map();
    try {
      const raw = JSON.parse(localStorage.getItem(LS_CALL_USER_VOL) || '{}');
      if (raw && typeof raw === 'object') {
        for (const [name, v] of Object.entries(raw)) {
          const n = Number(v);
          if (Number.isFinite(n) && n >= 0 && n <= 200 && n !== 100) state.callUserVolumes.set(String(name), Math.round(n));
        }
      }
    } catch (e) { /* битые данные — игнорируем */ }
  }

  function saveCallUserVolumes() {
    const obj = {};
    for (const [name, v] of state.callUserVolumes) obj[name] = v;
    try { localStorage.setItem(LS_CALL_USER_VOL, JSON.stringify(obj)); } catch (e) { /* переполнено */ }
  }

  function getUserVolume(name) {
    const v = state.callUserVolumes.get(name);
    return Number.isFinite(v) ? v : 100;
  }

  function callAudioCtx() {
    if (state.audioCtx) return state.audioCtx;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      state.audioCtx = new Ctx();
    } catch (e) { state.audioCtx = null; }
    return state.audioCtx;
  }

  function resumeCallAudio() {
    const ctx = state.audioCtx;
    if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { /* ok */ } }
  }

  // Вешает на аудио-элемент собеседника регулятор громкости (WebAudio GainNode, чтобы можно было и громче 100%)
  function attachAudioGain(mediaEl, holder, key) {
    if (!mediaEl || !holder) return;
    holder.volumeEl = mediaEl;
    if (!holder.gainNode) {
      const ctx = callAudioCtx();
      if (ctx) {
        try {
          const src = ctx.createMediaElementSource(mediaEl);
          const gain = ctx.createGain();
          src.connect(gain);
          gain.connect(ctx.destination);
          holder.gainNode = gain;
        } catch (e) { holder.gainNode = null; }
      }
    }
    resumeCallAudio();
    applyUserVolume(key, holder);
  }

  function applyUserVolume(name, holder) {
    if (!holder) return;
    const mult = Math.max(0, Math.min(200, getUserVolume(name))) / 100;
    if (holder.gainNode) {
      try { holder.gainNode.gain.value = mult; } catch (e) { /* ok */ }
      if (holder.volumeEl) { try { holder.volumeEl.volume = 1; } catch (e) { /* ok */ } }
    } else if (holder.volumeEl) {
      try { holder.volumeEl.volume = Math.max(0, Math.min(1, mult)); } catch (e) { /* ok */ }
    }
  }

  function ensureRemoteVideoGain(peer) {
    if (!state.call || !peer) return;
    if (!state.call.audioGainHolder) state.call.audioGainHolder = {};
    attachAudioGain(els.remoteVideo, state.call.audioGainHolder, peer);
    resumeCallAudio();
  }

  function refreshTileVolBadges(name) {
    const grid = els.groupGrid;
    if (!grid) return;
    for (const el of [...grid.children]) {
      if (!el.dataset || el.dataset.user !== name) continue;
      const badge = el.querySelector('.tile-vol');
      if (!badge) continue;
      const vol = getUserVolume(name);
      badge.hidden = vol === 100;
      badge.textContent = vol === 0 ? '🔇 выкл' : '🔊 ' + vol + '%';
    }
  }

  function applyUserVolumeEverywhere(name) {
    const gc = state.groupCall;
    if (gc) {
      for (const ps of gc.peers.values()) if (ps.peer === name) applyUserVolume(name, ps);
    }
    const call = state.call;
    if (call && call.peer === name) ensureRemoteVideoGain(name);
    refreshTileVolBadges(name);
  }

  function setUserVolume(name, pct) {
    if (!name) return;
    const p = Math.max(0, Math.min(200, Math.round(Number(pct))));
    const val = Number.isFinite(p) ? p : 100;
    if (val === 100) state.callUserVolumes.delete(name);
    else state.callUserVolumes.set(name, val);
    saveCallUserVolumes();
    applyUserVolumeEverywhere(name);
    updateCallVolMenuUi();
  }

  function updateCallVolMenuUi() {
    const name = state.callVolTarget;
    if (!name || !els.callVolRange) return;
    const v = getUserVolume(name);
    if (document.activeElement !== els.callVolRange) els.callVolRange.value = String(v);
    if (els.callVolValue) els.callVolValue.textContent = v === 0 ? '0% (выкл)' : v + '%';
  }

  function closeCallVolMenu() {
    if (els.callVolMenu) els.callVolMenu.hidden = true;
    state.callVolTarget = null;
  }

  function openCallVolMenu(name, x, y) {
    if (!els.callVolMenu || !name) return;
    state.callVolTarget = name;
    closeMessageMenu();
    closeChatMenu();
    closeCallPicker();
    els.callVolTitle.textContent = 'Звук: ' + name;
    els.callVolMenu.hidden = false;
    updateCallVolMenuUi();
    const mw = els.callVolMenu.offsetWidth || 250;
    const mh = els.callVolMenu.offsetHeight || 160;
    const left = Math.min(Math.max(8, x), Math.max(8, window.innerWidth - mw - 8));
    const top = Math.min(Math.max(8, y), Math.max(8, window.innerHeight - mh - 8));
    els.callVolMenu.style.left = left + 'px';
    els.callVolMenu.style.top = top + 'px';
  }

  if (els.callVolRange) {
    els.callVolRange.addEventListener('input', () => {
      if (state.callVolTarget) setUserVolume(state.callVolTarget, els.callVolRange.value);
    });
  }
  if (els.callVolReset) els.callVolReset.addEventListener('click', () => { if (state.callVolTarget) setUserVolume(state.callVolTarget, 100); });
  if (els.callVolMinus) els.callVolMinus.addEventListener('click', () => { if (state.callVolTarget) setUserVolume(state.callVolTarget, getUserVolume(state.callVolTarget) - 10); });
  if (els.callVolPlus) els.callVolPlus.addEventListener('click', () => { if (state.callVolTarget) setUserVolume(state.callVolTarget, getUserVolume(state.callVolTarget) + 10); });
  document.addEventListener('pointerdown', (e) => {
    if (!els.callVolMenu || els.callVolMenu.hidden) return;
    if (e.target === els.callVolMenu || els.callVolMenu.contains(e.target)) return;
    closeCallVolMenu();
  }, true);
  window.addEventListener('resize', () => closeCallVolMenu());
  if (els.callScreen) {
    els.callScreen.addEventListener('contextmenu', (e) => {
      if (!state.call) return;
      if (e.target.closest && e.target.closest('button')) return;
      e.preventDefault();
      openCallVolMenu(state.call.peer, e.clientX, e.clientY);
    });
  }

  // ------------------------------------------------------------------ Темы и оформление
  const ACCENTS = [
    { id: 'blue', name: 'Синий', a: '#3390ec', b: '#5b82ff' },
    { id: 'green', name: 'Зелёный', a: '#3fa34d', b: '#5cc46b' },
    { id: 'purple', name: 'Фиолетовый', a: '#8774e1', b: '#a066ff' },
    { id: 'orange', name: 'Оранжевый', a: '#e8862e', b: '#f5a623' },
    { id: 'pink', name: 'Розовый', a: '#d6538a', b: '#f472b6' },
    { id: 'red', name: 'Красный', a: '#d64545', b: '#f2595e' },
    { id: 'cyan', name: 'Голубой', a: '#0e9fb5', b: '#22d3ee' },
    { id: 'teal', name: 'Морская волна', a: '#0f9d8f', b: '#2dd4bf' },
    { id: 'indigo', name: 'Индиго', a: '#4f46e5', b: '#7c6cff' },
    { id: 'magenta', name: 'Маджента', a: '#c026d3', b: '#e879f9' },
    { id: 'coral', name: 'Коралловый', a: '#ef5350', b: '#ff8a65' },
    { id: 'gold', name: 'Золотой', a: '#c98a12', b: '#f5b82e' },
    { id: 'lime', name: 'Лаймовый', a: '#5c9a1e', b: '#9ccc3f' },
    { id: 'graphite', name: 'Графит', a: '#475569', b: '#7a8ba3' },
  ];

  const THEME_IDS = ['dark', 'light', 'glass', 'midnight', 'ocean', 'forest', 'sunset', 'sakura', 'sepia'];

  function syncThemeControls() {
    if (els.themeGrid) {
      els.themeGrid.querySelectorAll('.theme-card').forEach((b) => {
        const on = b.dataset.theme === state.theme;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    if (els.accentRow) {
      els.accentRow.querySelectorAll('.accent-swatch').forEach((b) => {
        const on = b.dataset.accent === state.accent;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
  }

  function applyTheme(theme, accentId) {
    const t = THEME_IDS.includes(theme) ? theme : 'dark';
    const acc = ACCENTS.find((x) => x.id === accentId) || ACCENTS[0];
    state.theme = t;
    state.accent = acc.id;
    document.body.dataset.theme = t;
    document.documentElement.style.setProperty('--accent', acc.a);
    document.documentElement.style.setProperty('--accent-2', acc.b);
    try {
      localStorage.setItem(LS_THEME, t);
      localStorage.setItem(LS_ACCENT, acc.id);
    } catch (e) { /* хранилище недоступно */ }
    syncThemeControls();
  }

  function buildAccentRow() {
    if (!els.accentRow) return;
    els.accentRow.textContent = '';
    for (const acc of ACCENTS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'accent-swatch';
      b.dataset.accent = acc.id;
      b.title = acc.name;
      b.setAttribute('aria-label', `Цвет акцента: ${acc.name}`);
      b.style.background = `linear-gradient(135deg, ${acc.a}, ${acc.b})`;
      b.addEventListener('click', () => applyTheme(state.theme, acc.id));
      els.accentRow.appendChild(b);
    }
  }

  if (els.themeGrid) {
    els.themeGrid.querySelectorAll('.theme-card').forEach((b) => {
      b.addEventListener('click', () => applyTheme(b.dataset.theme, state.accent));
    });
  }

  // ------------------------------------------------------------------ Обои на фон

  const WALLPAPER_MAX_CHARS = 3000000;

  function syncWallpaperUi() {
    const on = !!state.wallpaper;
    document.body.classList.toggle('has-wallpaper', on);
    if (els.bgWallpaper) els.bgWallpaper.style.backgroundImage = on ? `url("${state.wallpaper}")` : '';
    if (els.wallpaperPreview) {
      els.wallpaperPreview.classList.toggle('has-img', on);
      els.wallpaperPreview.style.backgroundImage = on ? `url("${state.wallpaper}")` : '';
    }
    if (els.wallpaperRemove) els.wallpaperRemove.hidden = !on;
    if (els.wallpaperChoose) els.wallpaperChoose.textContent = on ? 'Сменить обои' : 'Выбрать обои';
  }

  function applyWallpaper(url) {
    state.wallpaper = url || null;
    syncWallpaperUi();
    setBgMode(bgMode);
  }

  function saveWallpaper(url) {
    try {
      if (url) localStorage.setItem(LS_WALLPAPER, url);
      else localStorage.removeItem(LS_WALLPAPER);
    } catch (e) {
      return false;
    }
    return true;
  }

  function clearWallpaper() {
    if (!state.wallpaper) return;
    saveWallpaper('');
    applyWallpaper('');
    showToast('Обои убраны');
  }

  function commitWallpaper(url) {
    if (!saveWallpaper(url)) {
      showToast('Не удалось сохранить обои — выберите картинку поменьше');
      return;
    }
    applyWallpaper(url);
    showToast('Обои установлены');
  }

  function handleWallpaperFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type)) { showToast('Выберите картинку'); return; }
    if (file.size > 25 * 1024 * 1024) { showToast('Файл слишком большой (до 25 МБ)'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result || '');
      if (!raw.startsWith('data:image/')) { showToast('Не удалось прочитать картинку'); return; }
      if (file.type === 'image/gif') {
        if (raw.length <= WALLPAPER_MAX_CHARS) commitWallpaper(raw);
        else showToast('Гифка слишком большая для обоев');
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const attempts = [
            { side: 1920, q: 0.82 },
            { side: 1600, q: 0.74 },
            { side: 1280, q: 0.66 },
            { side: 1024, q: 0.58 },
            { side: 800, q: 0.5 },
          ];
          const w0 = img.naturalWidth || img.width;
          const h0 = img.naturalHeight || img.height;
          if (!w0 || !h0) { showToast('Не удалось обработать картинку'); return; }
          let best = '';
          for (const at of attempts) {
            const k = Math.min(1, at.side / Math.max(w0, h0));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(w0 * k));
            canvas.height = Math.max(1, Math.round(h0 * k));
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            best = canvas.toDataURL('image/jpeg', at.q);
            if (best.length <= WALLPAPER_MAX_CHARS) break;
          }
          commitWallpaper(best);
        } catch (e) { showToast('Не удалось обработать картинку'); }
      };
      img.onerror = () => showToast('Не удалось открыть картинку');
      img.src = raw;
    };
    reader.onerror = () => showToast('Не удалось прочитать файл');
    reader.readAsDataURL(file);
  }

  if (els.wallpaperChoose && els.wallpaperInput) {
    els.wallpaperChoose.addEventListener('click', () => {
      els.wallpaperInput.value = '';
      els.wallpaperInput.click();
    });
    els.wallpaperInput.addEventListener('change', () => {
      const f = els.wallpaperInput.files && els.wallpaperInput.files[0];
      els.wallpaperInput.value = '';
      if (f) handleWallpaperFile(f);
    });
  }
  if (els.wallpaperRemove) els.wallpaperRemove.addEventListener('click', clearWallpaper);

  function applyFontSize(size) {
    const s = ['s', 'm', 'l'].includes(size) ? size : 'm';
    state.fontSize = s;
    document.body.dataset.font = s;
    try { localStorage.setItem(LS_FONT, s); } catch (e) { /* хранилище недоступно */ }
    if (els.fontSizeGrid) {
      els.fontSizeGrid.querySelectorAll('button').forEach((b) => {
        const on = b.dataset.fontsize === s;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
  }

  function syncNotificationControls() {
    if (els.setSound) els.setSound.checked = !!state.soundOn;
    if (els.setBadgeTitle) els.setBadgeTitle.checked = !!state.badgeTitle;
  }

  function syncSoundControls() {
    const nv = Math.round((Number(state.notifyVolume) || 0) * 100);
    const cv = Math.round((Number(state.callVolume) || 0) * 100);
    const wv = Math.round((Number(state.wheelVolume) || 0) * 100);
    if (els.volNotify) els.volNotify.value = String(nv);
    if (els.volNotifyVal) els.volNotifyVal.textContent = nv + '%';
    if (els.volWheel) els.volWheel.value = String(wv);
    if (els.volWheelVal) els.volWheelVal.textContent = wv + '%';
    if (els.volCall) els.volCall.value = String(cv);
    if (els.volCallVal) els.volCallVal.textContent = cv + '%';
    if (els.setRing) els.setRing.checked = !!state.ringOn;
  }

  function playTestNotify() {
    tone(880, 0.12, 0.07, 0, 'sine', 'notify');
    tone(1180, 0.14, 0.07, 0.15, 'sine', 'notify');
  }

  function playTestWheel() {
    const vol = Math.max(0, Math.min(1, Number(state.wheelVolume) || 0));
    if (vol <= 0) return;
    let delay = 0;
    let gap = 55;
    for (let i = 0; i < 10; i += 1) {
      tone(1250 + (i % 2) * 130, 0.035, 0.09 * vol, delay, 'square');
      delay += gap / 1000;
      gap *= 1.14;
    }
    tone(320, 0.09, 0.07 * vol, delay + 0.05, 'triangle');
  }

  function playTestRing() {
    tone(740, 0.16, 0.07, 0, 'sine', 'call');
    tone(920, 0.2, 0.07, 0.22, 'sine', 'call');
  }

  if (els.volNotify) {
    els.volNotify.addEventListener('input', () => {
      state.notifyVolume = Math.min(1, Math.max(0, Number(els.volNotify.value) / 100));
      if (els.volNotifyVal) els.volNotifyVal.textContent = els.volNotify.value + '%';
      try { localStorage.setItem(LS_VOL_NOTIFY, String(state.notifyVolume)); } catch (e) { /* ok */ }
    });
  }
  if (els.volWheel) {
    els.volWheel.addEventListener('input', () => {
      state.wheelVolume = Math.min(1, Math.max(0, Number(els.volWheel.value) / 100));
      if (els.volWheelVal) els.volWheelVal.textContent = els.volWheel.value + '%';
      try { localStorage.setItem(LS_VOL_WHEEL, String(state.wheelVolume)); } catch (e) { /* ok */ }
      applyWheelVolume();
    });
    els.volWheel.addEventListener('change', () => { playTestWheel(); });
  }
  if (els.soundTestWheel) els.soundTestWheel.addEventListener('click', playTestWheel);
  if (els.volCall) {
    els.volCall.addEventListener('input', () => {
      state.callVolume = Math.min(1, Math.max(0, Number(els.volCall.value) / 100));
      if (els.volCallVal) els.volCallVal.textContent = els.volCall.value + '%';
      try { localStorage.setItem(LS_VOL_CALL, String(state.callVolume)); } catch (e) { /* ok */ }
    });
    els.volCall.addEventListener('change', () => { playTestRing(); });
  }
  if (els.setRing) {
    els.setRing.addEventListener('change', () => {
      state.ringOn = !!els.setRing.checked;
      try { localStorage.setItem(LS_RING, state.ringOn ? '1' : '0'); } catch (e) { /* ok */ }
      if (!state.ringOn) stopRingtone();
    });
  }
  if (els.soundTestNotify) els.soundTestNotify.addEventListener('click', playTestNotify);
  if (els.soundTestCall) els.soundTestCall.addEventListener('click', playTestRing);

  if (els.fontSizeGrid) {
    els.fontSizeGrid.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => applyFontSize(b.dataset.fontsize));
    });
  }
  if (els.setSound) {
    els.setSound.addEventListener('change', () => {
      state.soundOn = !!els.setSound.checked;
      try { localStorage.setItem(LS_SOUND, state.soundOn ? '1' : '0'); } catch (e) { /* ok */ }
    });
  }
  if (els.setBadgeTitle) {
    els.setBadgeTitle.addEventListener('change', () => {
      state.badgeTitle = !!els.setBadgeTitle.checked;
      try { localStorage.setItem(LS_BADGE, state.badgeTitle ? '1' : '0'); } catch (e) { /* ok */ }
      updateTitleBadge();
    });
  }

  function copyText(text, okMessage) {
    const done = () => showToast(okMessage || 'Скопировано');
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        if (ok) done(); else showToast('Не удалось скопировать');
      } catch (e) { showToast('Не удалось скопировать'); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  function updateAboutStats() {
    if (!els.aboutStats) return;
    const friendsCount = [...state.users.values()].filter((u) => isFriend(u)).length;
    const groupsCount = state.groups.size;
    els.aboutStats.textContent = `Друзей: ${friendsCount} · Групп: ${groupsCount} · В сети: ${[...state.users.values()].filter((u) => u.online).length}`;
  }

  function resetAppearanceSettings() {
    applyTheme('dark', 'blue');
    applyFontSize('m');
    state.soundOn = true;
    state.badgeTitle = true;
    try {
      localStorage.setItem(LS_SOUND, '1');
      localStorage.setItem(LS_BADGE, '1');
    } catch (e) { /* ok */ }
    syncNotificationControls();
    updateTitleBadge();
    showToast('Настройки оформления сброшены');
  }

  if (els.profUsernameCopy) {
    els.profUsernameCopy.addEventListener('click', () => {
      const uname = (state.meProfile && state.meProfile.username) || els.profUsername.value;
      if (uname) copyText(uname, 'Юзернейм скопирован');
    });
  }
  if (els.aboutCopy) {
    els.aboutCopy.addEventListener('click', () => {
      const uname = (state.meProfile && state.meProfile.username) || els.aboutUsername.value;
      if (uname) copyText(uname, 'Юзернейм скопирован');
    });
  }
  if (els.aboutReset) {
    els.aboutReset.addEventListener('click', resetAppearanceSettings);
  }

  // ------------------------------------------------------------------ Профиль (карточка)
  let profileModalName = null;

  function openProfile(name) {
    if (!name) return;
    profileModalName = name;
    renderProfileModal();
    els.profileModal.hidden = false;
  }

  function closeProfile() {
    if (els.profileModal) els.profileModal.hidden = true;
    profileModalName = null;
  }

  function renderProfileModal() {
    const name = profileModalName;
    if (!name || !els.profileModal) return;
    const isMe = name === state.me;
    const p = isMe ? (state.meProfile || {}) : null;
    const u = isMe
      ? { online: true, bio: p.bio || '', avatar: p.avatar || '', username: p.username || '' }
      : state.users.get(name);
    if (!isMe && !u) { closeProfile(); return; }
    paintAvatar(els.profileAvatar, name, u.avatar || '');
    els.profileAvatar.dataset.avatarUser = name;
    setUserName(els.profileName, name);
    els.profileUsername.textContent = u.username || '';
    els.profileUsername.hidden = !u.username;
    const online = isMe || !!u.online;
    els.profileStatus.textContent = isMe ? 'это вы' : (online ? 'в сети' : offlineLabel(u));
    els.profileStatus.classList.toggle('offline', !online);
    const bio = (u.bio || '').trim();
    els.profileBio.textContent = bio || (isMe ? 'Описание не заполнено. Добавьте его в настройках.' : 'Описание не заполнено.');
    els.profileBio.classList.toggle('empty', !bio);
    renderProfileAchievements(isMe, u);
    const friend = !isMe && isFriend(u);
    const incoming = !isMe && !friend ? findIncomingRequest(u) : null;
    const outgoing = !isMe && !friend && hasOutgoingRequest(u);
    els.profileAddFriend.hidden = isMe || friend || !!incoming;
    els.profileAddFriend.disabled = !!outgoing;
    els.profileAddFriend.textContent = outgoing ? 'Запрос отправлен' : 'Добавить в друзья';
    if (els.profileAcceptFriend) els.profileAcceptFriend.hidden = !incoming;
    if (els.profileDeclineFriend) els.profileDeclineFriend.hidden = !incoming;
    const blocked = !isMe && isUserBlocked(name);
    els.profileMessage.hidden = isMe || !friend || blocked;
    els.profileCall.hidden = isMe || !friend || blocked;
    els.profileRemoveFriend.hidden = isMe || !friend;
    els.profileEdit.hidden = !isMe;
    els.profileCall.disabled = !online;
    if (blocked) els.profileAddFriend.hidden = true;
    if (els.profileBlock) {
      els.profileBlock.hidden = isMe;
      els.profileBlock.textContent = blocked ? 'Разблокировать' : 'Заблокировать';
      els.profileBlock.classList.toggle('danger', !blocked);
      els.profileBlock.classList.toggle('primary', blocked);
    }
  }

  function refreshProfileIfOpen() {
    if (els.profileModal && !els.profileModal.hidden) renderProfileModal();
  }

  els.profileClose.addEventListener('click', closeProfile);
  els.profileModal.addEventListener('click', (e) => { if (e.target === els.profileModal) closeProfile(); });
  els.profileMessage.addEventListener('click', () => {
    const name = profileModalName;
    if (!name) return;
    closeProfile();
    openChat({ type: 'user', name });
  });
  els.profileCall.addEventListener('click', () => {
    const name = profileModalName;
    if (!name) return;
    const u = state.users.get(name);
    if (!u || !u.online) { showToast(`${name} сейчас не в сети`); return; }
    closeProfile();
    openChat({ type: 'user', name });
    setTimeout(() => startCall('audio'), 60);
  });
  els.profileAddFriend.addEventListener('click', () => {
    const name = profileModalName;
    const u = name ? state.users.get(name) : null;
    if (u && u.username) addFriendByUsername(u.username);
    else showToast('У пользователя нет юзернейма');
  });
  if (els.profileAcceptFriend) {
    els.profileAcceptFriend.addEventListener('click', () => {
      const name = profileModalName;
      const u = name ? state.users.get(name) : null;
      if (u && u.username) acceptFriendRequest(u.username);
    });
  }
  if (els.profileDeclineFriend) {
    els.profileDeclineFriend.addEventListener('click', () => {
      const name = profileModalName;
      const u = name ? state.users.get(name) : null;
      if (u && u.username) declineFriendRequest(u.username);
    });
  }
  els.profileRemoveFriend.addEventListener('click', () => {
    const name = profileModalName;
    const u = name ? state.users.get(name) : null;
    if (u && u.username) wsSend({ type: 'friend-remove', username: u.username });
  });
  els.profileEdit.addEventListener('click', () => {
    closeProfile();
    openSettings('profile');
  });
  if (els.profileBlock) {
    els.profileBlock.addEventListener('click', () => {
      const name = profileModalName;
      const u = name ? state.users.get(name) : null;
      if (!u || !u.username) { showToast('У пользователя нет юзернейма'); return; }
      const blocked = isUserBlocked(name);
      if (!wsSend({ type: blocked ? 'unblock' : 'block', username: u.username })) showToast('Нет соединения с сервером');
    });
  }

  // ------------------------------------------------------------------ Архив, закрепление, блокировка, пересылка (кнопки)

  if (els.btnArchive) {
    els.btnArchive.addEventListener('click', () => {
      if (!state.peer) return;
      const key = peerKey(state.peer);
      toggleArchive(key, !state.archived.has(key));
    });
  }
  if (els.pinBar) {
    els.pinBar.addEventListener('click', (e) => {
      if (e.target.closest && e.target.closest('#pin-bar-unpin')) return;
      if (els.pinBar.dataset.msgId) scrollToMessage(els.pinBar.dataset.msgId);
    });
  }
  if (els.pinBarUnpin) {
    els.pinBarUnpin.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = els.pinBar ? els.pinBar.dataset.msgId : '';
      if (id && !wsSend({ type: 'message-unpin', id })) showToast('Нет соединения с сервером');
    });
  }
  if (els.blockedNoteUnblock) {
    els.blockedNoteUnblock.addEventListener('click', () => {
      const peer = state.peer;
      const u = peer && peer.type === 'user' ? state.users.get(peer.name) : null;
      if (u && u.username) wsSend({ type: 'unblock', username: u.username });
    });
  }
  if (els.forwardClose) els.forwardClose.addEventListener('click', closeForwardModal);
  if (els.forwardModal) els.forwardModal.addEventListener('click', (e) => { if (e.target === els.forwardModal) closeForwardModal(); });

  // ------------------------------------------------------------------ Участники группы
  let membersGroupId = null;

  function openGroupMembers(gid) {
    const g = state.groups.get(gid);
    if (!g || !els.membersModal) return;
    membersGroupId = gid;
    renderGroupMembers();
    els.membersModal.hidden = false;
  }

  function closeGroupMembers() {
    if (els.membersModal) els.membersModal.hidden = true;
    membersGroupId = null;
  }

  function renderGroupMembers() {
    const g = membersGroupId ? state.groups.get(membersGroupId) : null;
    if (!g || !els.membersList) { closeGroupMembers(); return; }
    const members = Array.isArray(g.members) ? g.members.slice() : [];
    if (els.membersTitle) els.membersTitle.textContent = `Участники группы «${g.name}»`;
    if (els.membersSub) els.membersSub.textContent = `${members.length} ${plural(members.length, 'участник', 'участника', 'участников')}`;
    const rows = members.map((name) => {
      const u = state.users.get(name) || { name, online: false };
      return { name, u, creator: g.createdBy === name };
    });
    rows.sort((a, b) => (Number(b.creator) - Number(a.creator)) || (Number(!!b.u.online) - Number(!!a.u.online)) || a.name.localeCompare(b.name, 'ru'));
    els.membersList.textContent = '';
    for (const row of rows) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'member-row';
      item.dataset.name = row.name;
      const av = document.createElement('div');
      av.className = 'avatar';
      paintAvatar(av, row.name, row.u.avatar || '');
      if (row.u.online) addDot(av, true);
      const meta = document.createElement('div');
      meta.className = 'member-meta';
      const nm = document.createElement('div');
      nm.className = 'member-name';
      setUserName(nm, row.name, row.name === state.me ? ' (вы)' : '');
      const sub = document.createElement('div');
      sub.className = 'member-sub';
      sub.textContent = [row.u.username || '', row.u.online ? 'в сети' : 'не в сети'].filter(Boolean).join(' · ');
      meta.append(nm, sub);
      item.append(av, meta);
      if (row.creator) {
        const badge = document.createElement('span');
        badge.className = 'member-badge';
        badge.textContent = 'создатель';
        item.appendChild(badge);
      }
      item.addEventListener('click', () => {
        const name = row.name;
        closeGroupMembers();
        if (name !== state.me) openProfile(name);
      });
      els.membersList.appendChild(item);
    }
  }

  if (els.membersClose) els.membersClose.addEventListener('click', closeGroupMembers);
  if (els.membersModal) els.membersModal.addEventListener('click', (e) => { if (e.target === els.membersModal) closeGroupMembers(); });

  els.peerOpenProfile.addEventListener('click', () => {
    if (!state.peer) return;
    if (state.peer.type === 'group') openGroupMembers(state.peer.id);
    else openProfile(state.peer.name);
  });

  // ------------------------------------------------------------------ Настройки (как в Telegram)
  function fillProfileForm() {
    const p = state.meProfile || { name: state.me || '', username: '', email: '', bio: '', avatar: '' };
    if (els.profName) els.profName.value = p.name || '';
    if (els.profUsername) els.profUsername.value = p.username || '';
    if (els.profEmail) els.profEmail.value = p.email || '';
    if (els.profBio) els.profBio.value = p.bio || '';
    if (els.aboutUsername) els.aboutUsername.value = p.username || '';
    updateBioCount();
    updateAboutStats();
    syncNotificationControls();
    const preview = state.pendingAvatar !== undefined ? state.pendingAvatar : (p.avatar || '');
    paintAvatar(els.profAvatarPreview, state.me, preview);
    paintAvatar(els.settingsAvatar, state.me, preview);
  }

  function updateBioCount() {
    if (els.profBioCount && els.profBio) els.profBioCount.textContent = String(els.profBio.value.length);
  }

  // ------------------------------------------------------------------ Админ-панель (только для администратора)
  function adminReset() {
    state.adminUsersList = [];
    state.adminUser = null;
    state.adminDialogsList = [];
    state.adminThread = null;
    if (els.adminTab && !state.isAdmin) els.adminTab.hidden = true;
    if (els.bukhichTab && !state.isAdmin) els.bukhichTab.hidden = true;
    if (els.slotAdmin777 && !state.isAdmin) els.slotAdmin777.hidden = true;
    if (els.slotAdminBtns && !state.isAdmin) els.slotAdminBtns.hidden = true;
    renderAdminAll();
  }

  function loadAdminUsers() {
    if (!state.isAdmin) return;
    wsSend({ type: 'admin-users' });
  }

  function onAdminUsers(msg) {
    if (!state.isAdmin) return;
    state.adminUsersList = Array.isArray(msg.users) ? msg.users : [];
    if (state.adminUser && !state.adminUsersList.some((u) => u.name === state.adminUser)) {
      state.adminUser = null;
      state.adminDialogsList = [];
      state.adminThread = null;
    }
    renderAdminAll();
  }

  function renderAdminUsers() {
    const box = els.adminUsers;
    if (!box) return;
    box.textContent = '';
    const list = state.adminUsersList || [];
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'admin-empty';
      empty.textContent = 'Пока нет пользователей';
      box.appendChild(empty);
      return;
    }
    for (const u of list) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'admin-user' + (state.adminUser === u.name ? ' active' : '');
      item.dataset.name = u.name;
      const av = document.createElement('div');
      av.className = 'avatar';
      paintAvatar(av, u.name, u.avatar || '');
      if (u.online) addDot(av, true);
      const meta = document.createElement('div');
      meta.className = 'admin-user-meta';
      const nm = document.createElement('div');
      nm.className = 'admin-user-name';
      setUserName(nm, u.name);
      const sub = document.createElement('div');
      sub.className = 'admin-user-sub';
      sub.textContent = [u.username || '', u.online ? 'в сети' : 'не в сети'].filter(Boolean).join(' · ');
      meta.append(nm, sub);
      item.append(av, meta);
      item.addEventListener('click', () => selectAdminUser(u.name));
      box.appendChild(item);
    }
  }

  function selectAdminUser(name) {
    if (!state.isAdmin || !name) return;
    state.adminUser = name;
    state.adminDialogsList = [];
    state.adminThread = null;
    renderAdminAll();
    wsSend({ type: 'admin-dialogs', user: name });
  }

  function onAdminDialogs(msg) {
    if (!state.isAdmin || state.adminUser !== msg.user) return;
    state.adminDialogsList = Array.isArray(msg.dialogs) ? msg.dialogs : [];
    state.adminThread = null;
    renderAdminAll();
  }

  function renderAdminDialogs() {
    const box = els.adminDialogs;
    if (!box) return;
    box.textContent = '';
    const list = state.adminDialogsList || [];
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'admin-empty';
      empty.textContent = 'Переписок нет';
      box.appendChild(empty);
      return;
    }
    for (const d of list) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'admin-dialog';
      const title = document.createElement('div');
      title.className = 'admin-dialog-name';
      title.textContent = d.kind === 'group' ? `${d.name} · группа (${d.members})` : d.with;
      const sub = document.createElement('div');
      sub.className = 'admin-dialog-sub';
      const last = String(d.lastText || '').replace(/\s+/g, ' ').trim().slice(0, 90);
      sub.textContent = `${d.lastTs ? fmtTime(d.lastTs) + ' · ' : ''}${last}`;
      const cnt = document.createElement('div');
      cnt.className = 'admin-dialog-count';
      cnt.textContent = String(d.count || 0);
      item.append(title, sub, cnt);
      item.addEventListener('click', () => openAdminThread(d));
      box.appendChild(item);
    }
  }

  function openAdminThread(d) {
    if (!state.isAdmin || !state.adminUser || !d) return;
    state.adminThread = d;
    renderAdminMain();
    if (els.adminMessages) {
      els.adminMessages.textContent = '';
      const wait = document.createElement('div');
      wait.className = 'admin-empty';
      wait.textContent = 'Загрузка…';
      els.adminMessages.appendChild(wait);
    }
    if (d.kind === 'group') wsSend({ type: 'admin-messages', user: state.adminUser, groupId: d.id });
    else wsSend({ type: 'admin-messages', user: state.adminUser, with: d.with });
  }

  function onAdminMessages(msg) {
    if (!state.isAdmin) return;
    const t = state.adminThread;
    if (!t || state.adminUser !== msg.user) return;
    if (t.kind === 'group' ? msg.groupId !== t.id : msg.with !== t.with) return;
    t.messages = Array.isArray(msg.messages) ? msg.messages : [];
    renderAdminThreadMessages(t.messages);
  }

  function renderAdminThreadMessages(list) {
    const box = els.adminMessages;
    if (!box) return;
    box.textContent = '';
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'admin-empty';
      empty.textContent = 'Сообщений нет';
      box.appendChild(empty);
      return;
    }
    const thread = state.adminThread;
    let lastDay = '';
    for (const m of list) {
      const dk = dayKey(m.ts);
      if (dk !== lastDay) {
        const sep = document.createElement('div');
        sep.className = 'admin-day';
        sep.textContent = dayLabel(m.ts);
        box.appendChild(sep);
        lastDay = dk;
      }
      const row = document.createElement('div');
      if (m.system) {
        row.className = 'admin-msg system';
        row.textContent = m.text || '';
        box.appendChild(row);
        continue;
      }
      row.className = 'admin-msg' + (thread && m.from === state.adminUser ? ' from-user' : '');
      const head = document.createElement('div');
      head.className = 'admin-msg-head';
      const who = document.createElement('span');
      who.className = 'admin-msg-author';
      who.style.color = `hsl(${hashHue(m.from)} 78% 62%)`;
      setUserName(who, m.from || '—');
      const when = document.createElement('span');
      when.className = 'admin-msg-time';
      when.textContent = fmtTime(m.ts) + (m.edited ? ' · изменено' : '');
      head.append(who, when);
      row.appendChild(head);
      if (m.text) {
        const text = document.createElement('div');
        text.className = 'admin-msg-text';
        text.textContent = m.text;
        row.appendChild(text);
      }
      if (m.attachment) row.appendChild(buildAttachmentNode(m.attachment));
      box.appendChild(row);
    }
    box.scrollTop = box.scrollHeight;
  }

  function renderAdminMain() {
    if (!els.adminNote) return;
    const hasUser = !!state.adminUser;
    els.adminNote.hidden = hasUser;
    if (!hasUser) {
      els.adminNote.textContent = 'Выберите пользователя слева.';
      els.adminDialogs.hidden = true;
      els.adminThread.hidden = true;
      return;
    }
    const thread = state.adminThread;
    els.adminDialogs.hidden = !!thread;
    els.adminThread.hidden = !thread;
    if (thread && els.adminThreadTitle) {
      els.adminThreadTitle.textContent = thread.kind === 'group'
        ? `Группа «${thread.name}»`
        : `${state.adminUser} ↔ ${thread.with}`;
    }
  }

  function renderAdminAll() {
    if (!els.adminUsers) return;
    renderAdminUsers();
    renderAdminDialogs();
    renderAdminMain();
  }

  if (els.adminThreadBack) {
    els.adminThreadBack.addEventListener('click', () => {
      state.adminThread = null;
      renderAdminMain();
    });
  }

  const SETTINGS_TABS_META = {
    profile: { color: '#3b82f6', sub: 'Имя, фото, описание' },
    appearance: { color: '#8b5cf6', sub: 'Тема, фон, шрифт' },
    notifications: { color: '#ef4444', sub: 'Звуки и уведомления' },
    sound: { color: '#f59e0b', sub: 'Громкость и мелодия' },
    security: { color: '#64748b', sub: 'Пароль и вход' },
    calls: { color: '#22c55e', sub: 'Микрофон, камера, TURN' },
    chess: { color: '#0ea5e9', sub: 'Партии с ботом и друзьями' },
    wheel: { color: '#6366f1', sub: 'Крути колесо и выигрывай' },
    casino: { color: '#dc2626', sub: 'Рычаг и джекпот 777' },
    achievements: { color: '#eab308', sub: 'Награды за действия' },
    bukhich: { color: '#470075', sub: '' },
    admin: { color: '#14b8a6', sub: '' },
    about: { color: '#38bdf8', sub: 'Версия и статистика' },
  };

  function upgradeSettingsTabs() {
    document.querySelectorAll('.settings-tab').forEach((tab) => {
      if (tab.dataset.upgraded) return;
      tab.dataset.upgraded = '1';
      const meta = SETTINGS_TABS_META[tab.dataset.section]
        || (tab.id === 'logout' ? { color: '#ef4444', sub: 'Выйти из аккаунта' } : { color: '#64748b', sub: '' });
      const svg = tab.querySelector('svg');
      const imgIc = tab.querySelector(':scope > img');
      const label = tab.querySelector(':scope > span');
      const tile = document.createElement('span');
      tile.className = 'settings-tile';
      tile.style.setProperty('--tile', meta.color);
      if (svg) {
        svg.setAttribute('width', '22');
        svg.setAttribute('height', '22');
        tile.appendChild(svg);
      } else if (imgIc) {
        tile.appendChild(imgIc);
      }
      const text = document.createElement('span');
      text.className = 'settings-tab-text';
      const title = document.createElement('span');
      title.className = 'settings-tab-title';
      if (label) title.textContent = label.textContent;
      const sub = document.createElement('span');
      sub.className = 'settings-tab-sub';
      sub.textContent = meta.sub;
      text.append(title, sub);
      if (label) label.remove();
      tab.insertBefore(tile, tab.firstChild);
      tab.appendChild(text);
    });
  }

  function setSettingsSection(section) {
    const allowed = ['profile', 'appearance', 'notifications', 'sound', 'security', 'calls', 'chess', 'wheel', 'casino', 'achievements', 'about'];
    if (state.isAdmin) allowed.push('admin', 'bukhich');
    const sec = allowed.includes(section) ? section : 'profile';
    state.settingsSection = sec;
    els.settingsTabs.forEach((t) => t.classList.toggle('active', t.dataset.section === sec));
    els.settingsPanes.forEach((p) => { p.hidden = p.dataset.pane !== sec; });
    if (sec !== 'calls') stopCallTest();
    if (sec === 'about') updateAboutStats();
    if (sec === 'appearance') applyFontSize(state.fontSize);
    if (sec === 'chess') renderChessPane();
    if (sec === 'wheel') { drawWheel(); renderWheelLegend(); }
    if (sec === 'casino') initSlotMachine();
    if (sec === 'sound') syncSoundControls();
    if (sec === 'achievements') renderAchievementsPane();
    if (sec === 'profile') renderSettingsProfileAch();
    if (sec === 'admin') { renderAdminAll(); loadAdminUsers(); }
    const swin = els.settingsModal ? els.settingsModal.querySelector('.settings-window') : null;
    if (swin) swin.classList.toggle('bukhich-wide', sec === 'bukhich');
    if (window.Bukhich) window.Bukhich.setVisible(sec === 'bukhich');
  }

  function openSettings(section) {
    if (!state.me) return;
    state.pendingAvatar = undefined;
    if (els.profSavedNote) els.profSavedNote.hidden = true;
    if (els.pwNote) { els.pwNote.hidden = true; els.pwNote.classList.remove('error'); }
    if (els.pwOld) els.pwOld.value = '';
    if (els.pwNew) els.pwNew.value = '';
    if (els.pwNew2) els.pwNew2.value = '';
    setUserName(els.settingsMeName, state.me);
    fillProfileForm();
    setSettingsSection(section || state.settingsSection || 'profile');
    syncThemeControls();
    applyFontSize(state.fontSize);
    syncNotificationControls();
    renderCallIceInfo();
    renderChessPane();
    els.settingsModal.hidden = false;
    if (state.settingsSection === 'profile') {
      paintAvatar(els.settingsAvatar, state.me);
    }
  }

  function closeSettings() {
    if (els.settingsModal) els.settingsModal.hidden = true;
    const swin = els.settingsModal ? els.settingsModal.querySelector('.settings-window') : null;
    if (swin) swin.classList.remove('bukhich-wide');
    if (window.Bukhich) window.Bukhich.setVisible(false);
    stopCallTest();
    if (state.wheelSpinning) {
      state.wheelSpinning = false;
      stopWheelSpinSound();
      if (state.wheelSpinTimer) { clearTimeout(state.wheelSpinTimer); state.wheelSpinTimer = null; }
      if (els.wheelDisc) els.wheelDisc.style.transition = 'none';
    }
  }

  els.settingsTabs.forEach((t) => t.addEventListener('click', () => setSettingsSection(t.dataset.section)));
  els.settingsClose.addEventListener('click', closeSettings);
  els.settingsModal.addEventListener('click', (e) => { if (e.target === els.settingsModal) closeSettings(); });
  els.btnSettings.addEventListener('click', () => openSettings('profile'));
  els.meRow.addEventListener('click', () => openSettings('profile'));
  els.profileAvatar.addEventListener('click', () => { if (profileModalName === state.me) openSettings('profile'); });

  els.profBio.addEventListener('input', updateBioCount);

  els.profAvatarBtn.addEventListener('click', () => { els.profAvatarInput.value = ''; els.profAvatarInput.click(); });
  els.profAvatarRemove.addEventListener('click', () => {
    state.pendingAvatar = '';
    paintAvatar(els.profAvatarPreview, state.me, '');
    paintAvatar(els.settingsAvatar, state.me, '');
  });
  els.profAvatarInput.addEventListener('change', () => {
    const file = els.profAvatarInput.files && els.profAvatarInput.files[0];
    els.profAvatarInput.value = '';
    if (!file) return;
    if (!/^image\//.test(file.type)) { showToast('Выберите картинку'); return; }
    if (file.size > 10 * 1024 * 1024) { showToast('Файл слишком большой (до 10 МБ)'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const size = 160;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
          const sx = ((img.naturalWidth || img.width) - side) / 2;
          const sy = ((img.naturalHeight || img.height) - side) / 2;
          ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
          state.pendingAvatar = canvas.toDataURL('image/jpeg', 0.82);
          paintAvatar(els.profAvatarPreview, state.me, state.pendingAvatar);
          paintAvatar(els.settingsAvatar, state.me, state.pendingAvatar);
        } catch (e) { showToast('Не удалось обработать фото'); }
      };
      img.onerror = () => showToast('Не удалось открыть картинку');
      img.src = String(reader.result || '');
    };
    reader.onerror = () => showToast('Не удалось прочитать файл');
    reader.readAsDataURL(file);
  });

  const NAME_RE_JS = /^[A-Za-zА-Яа-яЁё0-9 _.\-]{2,24}$/;

  els.profSave.addEventListener('click', () => {
    if (!state.me) return;
    const newName = els.profName.value.trim();
    if (!NAME_RE_JS.test(newName)) {
      showToast('Имя: 2–24 символа (буквы, цифры, пробел, _ . -)');
      return;
    }
    els.profName.value = newName;
    const msg = { type: 'profile-update', name: newName, bio: els.profBio.value };
    if (state.pendingAvatar !== undefined) msg.avatar = state.pendingAvatar;
    if (!wsSend(msg)) { showToast('Нет соединения с сервером'); return; }
    if (els.profSavedNote) els.profSavedNote.hidden = true;
  });

  function onProfileUpdated(msg) {
    if (!msg || !msg.name) return;
    const u = state.users.get(msg.name);
    if (u) {
      u.bio = msg.bio || '';
      u.avatar = msg.avatar || '';
      if (msg.username) u.username = msg.username;
    }
    if (state.meProfile) {
      const prevAvatar = state.meProfile.avatar || '';
      const prevBio = (state.meProfile.bio || '').trim();
      const nextAvatar = msg.avatar || '';
      const nextBio = (msg.bio || '').trim();
      if (nextAvatar && nextAvatar !== prevAvatar) unlockAchievement('avatar_changed');
      if (nextBio && !prevBio) unlockAchievement('bio_written');
    }
    if (msg.name === state.me && state.meProfile) {
      state.meProfile.bio = msg.bio || '';
      state.meProfile.avatar = msg.avatar || '';
      if (msg.username) state.meProfile.username = msg.username;
      state.pendingAvatar = undefined;
      if (els.settingsModal && !els.settingsModal.hidden) fillProfileForm();
      if (els.profSavedNote) {
        els.profSavedNote.hidden = false;
        clearTimeout(state.profSavedTimer);
        state.profSavedTimer = setTimeout(() => { els.profSavedNote.hidden = true; }, 2000);
      }
    }
    paintAvatar(els.meAvatar, state.me);
    renderUsers();
    renderPeerHeader();
    refreshProfileIfOpen();
    updateAboutStats();
  }

  function onNameChanged(msg) {
    if (!msg || !msg.name) return;
    if (state.meProfile) state.meProfile.name = msg.name;
    showToast(`Имя изменено на «${msg.name}»`);
    closeSettings();
    setTimeout(() => location.reload(), 700);
  }

  function onFriendsUpdated(msg) {
    state.friends = new Set((msg && msg.friends) || []);
    if (state.friends.size > 0) unlockAchievement('first_friend');
    refreshProfileIfOpen();
    renderUsers();
    updateAboutStats();
  }

  function onPasswordChanged() {
    if (els.pwOld) els.pwOld.value = '';
    if (els.pwNew) els.pwNew.value = '';
    if (els.pwNew2) els.pwNew2.value = '';
    if (els.pwNote) {
      els.pwNote.textContent = 'Пароль изменён';
      els.pwNote.classList.remove('error');
      els.pwNote.hidden = false;
    }
    showToast('Пароль изменён');
  }

  function onPasswordError(error) {
    const text = error === 'bad_password' ? 'Неверный текущий пароль' : error === 'weak_password' ? 'Новый пароль — минимум 4 символа' : 'Не удалось сменить пароль';
    if (els.pwNote) {
      els.pwNote.textContent = text;
      els.pwNote.classList.add('error');
      els.pwNote.hidden = false;
    }
    showToast(text);
  }

  if (els.pwSave) {
    els.pwSave.addEventListener('click', () => {
      if (!state.me) return;
      const oldPassword = els.pwOld.value;
      const newPassword = els.pwNew.value;
      if (!oldPassword) { onPasswordError('bad_password'); return; }
      if (!newPassword || newPassword.length < 4) { onPasswordError('weak_password'); return; }
      if (newPassword !== els.pwNew2.value) {
        if (els.pwNote) {
          els.pwNote.textContent = 'Пароли не совпадают';
          els.pwNote.classList.add('error');
          els.pwNote.hidden = false;
        }
        return;
      }
      if (!wsSend({ type: 'change-password', oldPassword, newPassword })) showToast('Нет соединения с сервером');
    });
  }

  // ------------------------------------------------------------------ Шахматы
  const Chess = window.KulebakaChess;
  const CHESS_GLYPHS = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
  const CHESS_PROMO_NAMES = { q: 'Ферзь', r: 'Ладья', b: 'Слон', n: 'Конь' };
  const CHESS_LEVELS = { easy: 'Лёгкий', medium: 'Средний', hard: 'Сложный' };
  const CHESS_REASONS = {
    checkmate: 'мат',
    stalemate: 'пат',
    fifty: 'правило 50 ходов',
    material: 'недостаточно материала',
    resign: 'сдача',
    agreement: 'по согласию сторон',
  };
  const CHESS_ERRORS = {
    not_found: 'Партия не найдена',
    self: 'Нельзя пригласить самого себя',
    not_friend: 'Приглашать в шахматы можно только друзей',
    not_invited: 'Это приглашение не для вас',
    not_active: 'Партия уже завершена',
    not_player: 'Вы не участник этой партии',
    not_your_turn: 'Сейчас ход соперника',
    bad_move: 'Такой ход невозможен',
    no_offer: 'Соперник не предлагал ничью',
  };

  function chessSettingsOpen() {
    return !!(els.settingsModal && !els.settingsModal.hidden && state.settingsSection === 'chess');
  }

  function renderChessIfOpen() {
    renderChessWindow();
    if (chessSettingsOpen()) renderChessPane();
  }

  function renderChessWindow() {
    if (!els.chessWindow) return;
    const g = state.chess;
    const minimized = !!(g && state.chessMinimized);
    if ((!g || minimized) && state.chessFullscreen) setChessFullscreen(false);
    els.chessWindow.hidden = !g || minimized;
    if (els.chessChip) {
      els.chessChip.hidden = !minimized;
      if (minimized && els.chessChipText) {
        els.chessChipText.textContent = g.mode === 'bot' ? 'Шахматы с ботом' : `Шахматы с ${g.opponent}`;
      }
    }
    if (g && !minimized) renderChessPlay();
  }

  // Полноэкранный режим окна шахмат (занимает весь экран поверх чата и звонков)
  function setChessFullscreen(on) {
    const next = !!on;
    if (state.chessFullscreen === next) return;
    state.chessFullscreen = next;
    if (els.chessWindow) els.chessWindow.classList.toggle('fullscreen', next);
    if (els.chessFs) {
      els.chessFs.title = next ? 'Выйти из полноэкранного режима' : 'На весь экран';
      els.chessFs.setAttribute('aria-label', next ? 'Выйти из полноэкранного режима шахмат' : 'Развернуть шахматы на весь экран');
      els.chessFs.classList.toggle('active', next);
    }
    if (!next) applyChessWinPos();
  }

  function toggleChessFullscreen() {
    if (!state.chess) return;
    if (state.chessMinimized) {
      state.chessMinimized = false;
      renderChessIfOpen();
    }
    setChessFullscreen(!state.chessFullscreen);
  }

  function openChessWindow() {
    if (!state.chess) return;
    state.chessMinimized = false;
    if (els.emojiPanel && !els.emojiPanel.hidden) setEmojiPanel(false);
    if (els.settingsModal && !els.settingsModal.hidden) closeSettings();
    renderChessIfOpen();
    if (!state.chessFullscreen) applyChessWinPos();
  }

  function minimizeChessWindow() {
    if (!state.chess) return;
    setChessFullscreen(false);
    state.chessMinimized = true;
    renderChessIfOpen();
  }

  function closeChessWindow() {
    setChessFullscreen(false);
    state.chess = null;
    state.chessMinimized = false;
    renderChessIfOpen();
  }

  function pickChessBotColor() {
    const pref = state.chessBotColor;
    if (pref === 'b') return 'b';
    if (pref === 'random') return Math.random() < 0.5 ? 'w' : 'b';
    return 'w';
  }

  function renderChessPane() {
    if (!Chess) return;
    if (els.chessBotLevel) {
      els.chessBotLevel.querySelectorAll('button').forEach((b) => {
        b.classList.toggle('active', b.dataset.level === state.chessBotLevel);
      });
    }
    if (els.chessBotColor) {
      els.chessBotColor.querySelectorAll('button').forEach((b) => {
        b.classList.toggle('active', b.dataset.color === state.chessBotColor);
      });
    }
    renderChessSetup();
  }

  function renderChessSetup() {
    const g = state.chess;
    if (els.chessActiveRow) {
      els.chessActiveRow.hidden = !g;
      if (g && els.chessActiveText) {
        const who = g.mode === 'bot' ? ` с ботом (${CHESS_LEVELS[g.level] || g.level})` : ` с ${g.opponent}`;
        let st = '';
        if (g.over) st = 'партия завершена';
        else if (g.mode === 'bot' && g.thinking) st = 'бот думает…';
        else st = g.state.turn === g.color ? 'ваш ход' : 'ход соперника';
        els.chessActiveText.textContent = `Партия${who} · ${st}`;
      }
    }
    renderChessFriends();
    renderChessInvites();
    renderChessGames();
  }

  function chessRow(avatarName, online, nameText, subText) {
    const row = document.createElement('div');
    row.className = 'chess-row';
    row.appendChild(makeAvatar(avatarName, !!online));
    const meta = document.createElement('div');
    meta.className = 'chess-row-meta';
    const n = document.createElement('div');
    n.className = 'chess-row-name';
    n.textContent = nameText;
    const s = document.createElement('div');
    s.className = 'chess-row-sub';
    s.textContent = subText;
    meta.append(n, s);
    row.appendChild(meta);
    return row;
  }

  function renderChessFriends() {
    if (!els.chessFriends) return;
    els.chessFriends.textContent = '';
    const friends = [...state.users.values()]
      .filter((u) => isFriend(u))
      .sort((a, b) => (Number(b.online) - Number(a.online)) || a.name.localeCompare(b.name, 'ru'));
    if (!friends.length) {
      const empty = document.createElement('div');
      empty.className = 'chess-empty';
      empty.textContent = 'Друзей пока нет. Найдите друга по имени или @юзернейму в поиске чата, добавьте в друзья — и приглашайте его в шахматы.';
      els.chessFriends.appendChild(empty);
      return;
    }
    for (const u of friends) {
      const row = chessRow(u.name, u.online, u.name, `${u.username || ''}${u.username ? ' · ' : ''}${userStatusText(u)}`);
      const select = document.createElement('select');
      select.className = 'chess-color-select';
      select.title = 'Каким цветом вы играете';
      [['random', 'Случайно'], ['w', 'Я белыми'], ['b', 'Я чёрными']].forEach(([val, label]) => {
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = label;
        select.appendChild(opt);
      });
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn primary';
      btn.textContent = 'Пригласить';
      btn.addEventListener('click', () => {
        if (!u.username) { showToast('У пользователя нет юзернейма'); return; }
        if (!wsSend({ type: 'chess-invite', username: u.username, color: select.value })) {
          showToast('Нет соединения с сервером');
          return;
        }
        btn.disabled = true;
        setTimeout(() => { btn.disabled = false; }, 1200);
      });
      row.append(select, btn);
      els.chessFriends.appendChild(row);
    }
  }

  function renderChessInvites() {
    if (!els.chessInvites) return;
    els.chessInvites.textContent = '';
    const invites = [...state.chessGames.values()]
      .filter((g) => g.status === 'waiting' && g.inviteTo === state.me)
      .sort((a, b) => (b.updated || 0) - (a.updated || 0));
    if (!invites.length) {
      const empty = document.createElement('div');
      empty.className = 'chess-empty';
      empty.textContent = 'Входящих приглашений нет.';
      els.chessInvites.appendChild(empty);
      return;
    }
    for (const g of invites) {
      const myColor = g.white === state.me ? 'w' : 'b';
      const from = g.inviter || (g.white === state.me ? g.black : g.white);
      const row = chessRow(from, true, `${from} приглашает в шахматы`, `Вы играете ${myColor === 'w' ? 'белыми' : 'чёрными'}`);
      const btns = document.createElement('div');
      btns.className = 'chess-row-btns';
      const accept = document.createElement('button');
      accept.type = 'button';
      accept.className = 'btn primary';
      accept.textContent = 'Принять';
      accept.addEventListener('click', () => {
        if (!wsSend({ type: 'chess-accept', gameId: g.id })) showToast('Нет соединения с сервером');
      });
      const decline = document.createElement('button');
      decline.type = 'button';
      decline.className = 'btn';
      decline.textContent = 'Отклонить';
      decline.addEventListener('click', () => {
        if (!wsSend({ type: 'chess-decline', gameId: g.id })) { showToast('Нет соединения с сервером'); return; }
        state.chessGames.delete(g.id);
        renderChessIfOpen();
      });
      btns.append(accept, decline);
      row.appendChild(btns);
      els.chessInvites.appendChild(row);
    }
  }

  function renderChessGames() {
    if (!els.chessGames) return;
    els.chessGames.textContent = '';
    const mine = [...state.chessGames.values()]
      .filter((g) => g.white === state.me || g.black === state.me)
      .filter((g) => !(g.status === 'waiting' && g.inviteTo === state.me))
      .sort((a, b) => (b.updated || 0) - (a.updated || 0))
      .slice(0, 8);
    if (!mine.length) {
      const empty = document.createElement('div');
      empty.className = 'chess-empty';
      empty.textContent = 'Партий с друзьями пока нет.';
      els.chessGames.appendChild(empty);
      return;
    }
    for (const g of mine) {
      const myColor = g.white === state.me ? 'w' : 'b';
      const opp = g.white === state.me ? g.black : g.white;
      let sub = '';
      if (g.status === 'waiting') sub = 'приглашение отправлено — ждём ответа';
      else if (g.status === 'active') sub = `партия идёт · ${g.turn === myColor ? 'ваш ход' : 'ход соперника'}`;
      else {
        const reason = (g.result && CHESS_REASONS[g.result.reason]) || '';
        if (g.result && g.result.winner === myColor) sub = `вы победили${reason ? ' — ' + reason : ''}`;
        else if (g.result && g.result.winner) sub = `вы проиграли${reason ? ' — ' + reason : ''}`;
        else sub = `ничья${reason ? ' — ' + reason : ''}`;
      }
      const row = chessRow(opp, false, `Партия с ${opp}`, `${sub} · вы ${myColor === 'w' ? 'белыми' : 'чёрными'}`);
      const btns = document.createElement('div');
      btns.className = 'chess-row-btns';
      if (g.status === 'active') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn primary';
        btn.textContent = 'Продолжить';
        btn.addEventListener('click', () => startChessFriend(g));
        btns.appendChild(btn);
      } else if (g.status === 'waiting') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn';
        btn.textContent = 'Отменить';
        btn.addEventListener('click', () => {
          if (!wsSend({ type: 'chess-cancel', gameId: g.id })) { showToast('Нет соединения с сервером'); return; }
          state.chessGames.delete(g.id);
          renderChessIfOpen();
        });
        btns.appendChild(btn);
      }
      if (btns.childNodes.length) row.appendChild(btns);
      els.chessGames.appendChild(row);
    }
  }

  function startChessBot(level) {
    if (!Chess) { showToast('Шахматный движок не загрузился'); return; }
    const lvl = ['easy', 'medium', 'hard'].includes(level) ? level : state.chessBotLevel;
    state.chessBotLevel = lvl;
    try { localStorage.setItem('kulebaka_chess_level', lvl); } catch (e) { /* ok */ }
    const myColor = pickChessBotColor();
    const g = {
      mode: 'bot',
      level: lvl,
      color: myColor,
      gameId: null,
      opponent: 'Бот',
      state: Chess.initialState(),
      history: [],
      lastMove: null,
      over: false,
      reason: '',
      winner: null,
      selected: null,
      legal: [],
      pendingPromotion: null,
      thinking: false,
      drawOffer: null,
      lastAnim: null,
    };
    // Если играем чёрными — первый ход за ботом (белые)
    if (g.state.turn !== g.color) g.thinking = true;
    state.chess = g;
    openChessWindow();
    if (state.chess === g && !g.over && g.mode === 'bot' && g.state.turn !== g.color) scheduleChessBot(g);
  }

  function startChessFriend(game) {
    if (!Chess || !game) return;
    const myColor = game.white === state.me ? 'w' : 'b';
    const opp = game.white === state.me ? game.black : game.white;
    const moves = Array.isArray(game.moves) ? game.moves : [];
    const last = moves.length ? moves[moves.length - 1] : null;
    state.chess = {
      mode: 'friend',
      color: myColor,
      opponent: opp,
      gameId: game.id,
      state: Chess.parseFEN(game.fen || Chess.START_FEN),
      history: moves.map((m) => ({ san: m.san || '', move: m })),
      lastMove: last ? { from: last.from, to: last.to } : null,
      over: game.status === 'over',
      reason: (game.result && game.result.reason) || '',
      winner: game.result ? game.result.winner : null,
      selected: null,
      legal: [],
      pendingPromotion: null,
      thinking: false,
      drawOffer: game.drawOffer === state.me ? 'me' : (game.drawOffer ? 'opp' : null),
      lastAnim: null,
    };
    openChessWindow();
  }

  function syncChessFriend(game, record) {
    if (!Chess || !game || !record) return;
    const moves = Array.isArray(record.moves) ? record.moves : [];
    const last = moves.length ? moves[moves.length - 1] : null;
    game.state = Chess.parseFEN(record.fen || Chess.START_FEN);
    game.history = moves.map((m) => ({ san: m.san || '', move: m }));
    game.lastMove = last ? { from: last.from, to: last.to } : null;
    game.selected = null;
    game.legal = [];
    game.pendingPromotion = null;
    game.over = record.status === 'over';
    game.reason = (record.result && record.result.reason) || '';
    game.winner = record.result ? record.result.winner : null;
    game.drawOffer = record.drawOffer === state.me ? 'me' : (record.drawOffer ? 'opp' : null);
  }

  function onChessGame(msg) {
    const game = msg && msg.game;
    if (!game || !game.id) return;
    state.chessGames.set(game.id, game);
    const me = state.me;
    const mine = game.white === me || game.black === me;
    const opp = game.white === me ? game.black : game.white;
    if (mine && game.status === 'active') {
      if (!state.chess) {
        startChessFriend(game);
        showToast(`Партия с ${opp} началась — ваш ход`);
      } else if (state.chess.mode === 'friend' && state.chess.gameId === game.id) {
        syncChessFriend(state.chess, game);
      } else {
        showToast(`Партия с ${opp} началась. Откройте её в настройках → Шахматы`, 4200);
      }
    } else if (mine && game.status === 'waiting' && game.inviteTo === me) {
      showToast(`${game.inviter || opp} приглашает в шахматы`, 4200);
    }
    renderChessIfOpen();
  }

  function onChessInvite(msg) {
    const game = msg && msg.game;
    if (!game || !game.id) return;
    state.chessGames.set(game.id, game);
    showToast(`${msg.from || game.inviter || 'Друг'} приглашает в шахматы — откройте Настройки → Шахматы`, 4200);
    renderChessIfOpen();
  }

  function updateChessGameFromMove(msg) {
    const gg = state.chessGames.get(msg.gameId);
    if (!gg) return;
    const mv = msg.move;
    if (mv) {
      gg.moves = Array.isArray(gg.moves) ? gg.moves : [];
      const last = gg.moves[gg.moves.length - 1];
      if (!last || last.from !== mv.from || last.to !== mv.to || last.san !== mv.san || (last.promotion || null) !== (mv.promotion || null)) {
        gg.moves.push(mv);
      }
    }
    if (msg.fen) gg.fen = msg.fen;
    if (msg.turn) gg.turn = msg.turn;
    if (msg.status === 'over') { gg.status = 'over'; gg.result = msg.result || gg.result; }
    gg.updated = Math.floor(Date.now() / 1000);
  }

  function onChessMove(msg) {
    updateChessGameFromMove(msg);
    if (msg.ack && msg.by === state.me) return;
    const g = state.chess;
    if (!g || g.mode !== 'friend' || g.gameId !== msg.gameId) {
      showToast(`${msg.by || 'Соперник'} сделал(а) ход в шахматах`, 3500);
      renderChessIfOpen();
      return;
    }
    applyRemoteChessMove(g, msg);
  }

  function applyRemoteChessMove(g, msg) {
    const mv = msg.move || {};
    let next = g.state;
    const legal = Chess.generateLegalMoves(next);
    const promo = mv.promotion ? String(mv.promotion).toUpperCase() : null;
    const match = legal.find((m) => m.from === mv.from && m.to === mv.to && (m.promotion || null) === promo);
    if (match) next = Chess.makeMove(next, match);
    else if (msg.fen) next = Chess.parseFEN(msg.fen);
    else return;
    if (match) {
      g.lastAnim = {
        from: mv.from,
        to: mv.to,
        capturedSquare: match.capturedSquare === undefined ? null : match.capturedSquare,
        castle: match.castle || null,
        color: g.color === 'w' ? 'b' : 'w',
      };
    }
    g.state = next;
    g.history.push({ san: mv.san || '', move: mv });
    g.lastMove = { from: mv.from, to: mv.to };
    g.selected = null;
    g.legal = [];
    g.pendingPromotion = null;
    g.drawOffer = null;
    if (msg.status === 'over' || msg.result) {
      g.over = true;
      g.reason = (msg.result && msg.result.reason) || '';
      g.winner = msg.result ? msg.result.winner : null;
    } else {
      const st = Chess.gameStatus(next);
      if (st.over) { g.over = true; g.reason = st.reason; g.winner = st.winner; }
    }
    renderChessIfOpen();
  }

  function onChessOver(msg) {
    const gg = state.chessGames.get(msg.gameId);
    if (gg) {
      gg.status = 'over';
      gg.result = msg.result || gg.result;
    }
    const g = state.chess;
    if (g && g.mode === 'friend' && g.gameId === msg.gameId) {
      g.over = true;
      g.reason = (msg.result && msg.result.reason) || '';
      g.winner = msg.result ? msg.result.winner : null;
      g.drawOffer = null;
      g.selected = null;
      g.legal = [];
      renderChessIfOpen();
    }
  }

  function onChessDrawOffer(msg) {
    const g = state.chess;
    if (g && g.mode === 'friend' && g.gameId === msg.gameId) {
      g.drawOffer = 'opp';
      renderChessIfOpen();
    }
    showToast(`${msg.from || 'Соперник'} предлагает ничью в шахматах`, 4200);
  }

  function commitChessMove(g, move) {
    if (!Chess || !g || g.over || !move) return;
    const moverColor = g.state.turn;
    const san = Chess.toSAN(g.state, move);
    const next = Chess.makeMove(g.state, move);
    if (!next) return;
    g.lastAnim = {
      from: move.from,
      to: move.to,
      capturedSquare: move.capturedSquare === undefined ? null : move.capturedSquare,
      castle: move.castle || null,
      color: moverColor,
    };
    g.state = next;
    g.history.push({ san, move });
    g.lastMove = { from: move.from, to: move.to };
    g.selected = null;
    g.legal = [];
    g.pendingPromotion = null;
    const st = Chess.gameStatus(next);
    if (st.over) {
      g.over = true;
      g.reason = st.reason;
      g.winner = st.winner;
    }
    if (g.mode === 'friend') {
      const gg = state.chessGames.get(g.gameId);
      if (gg) {
        gg.moves = Array.isArray(gg.moves) ? gg.moves : [];
        gg.moves.push({ from: move.from, to: move.to, promotion: move.promotion ? move.promotion.toLowerCase() : null, san, by: state.me });
        gg.fen = Chess.toFEN(next);
        gg.turn = next.turn;
        if (st.over) { gg.status = 'over'; gg.result = { winner: st.winner, reason: st.reason }; }
        gg.updated = Math.floor(Date.now() / 1000);
      }
      if (!wsSend({
        type: 'chess-move',
        gameId: g.gameId,
        from: move.from,
        to: move.to,
        promotion: move.promotion ? move.promotion.toLowerCase() : null,
        san,
        fen: Chess.toFEN(next),
        over: st.over ? { over: true, reason: st.reason, winner: st.winner } : null,
      })) {
        showToast('Нет соединения с сервером — ход не отправлен');
      }
    }
    if (!g.over && g.mode === 'bot') scheduleChessBot(g);
    renderChessIfOpen();
  }

  function scheduleChessBot(g) {
    if (!Chess || !g || g.mode !== 'bot' || g.over) return;
    if (g.state.turn === g.color) return;
    g.thinking = true;
    renderChessIfOpen();
    setTimeout(() => {
      if (state.chess !== g) return;
      let mv = null;
      try { mv = Chess.chooseBotMove(g.state, g.level); } catch (e) { mv = null; }
      g.thinking = false;
      if (state.chess !== g) return;
      if (!mv) {
        const st = Chess.gameStatus(g.state);
        if (st.over) { g.over = true; g.reason = st.reason; g.winner = st.winner; }
        renderChessIfOpen();
        return;
      }
      commitChessMove(g, mv);
    }, 260);
  }

  function findKingSquare(st, white) {
    const king = white ? 'K' : 'k';
    for (let i = 0; i < 64; i += 1) if (st.board[i] === king) return i;
    return -1;
  }

  function onChessSquareClick(sq) {
    const g = state.chess;
    if (!g || !Chess) return;
    if (g.over || g.pendingPromotion) return;
    if (g.mode === 'bot' && g.thinking) return;
    if (g.state.turn !== g.color) return;
    if (g.selected === sq) {
      g.selected = null;
      g.legal = [];
      renderChessPlay();
      return;
    }
    if (g.selected !== null) {
      const targets = (g.legal || []).filter((m) => m.to === sq);
      if (targets.length) {
        if (targets.some((m) => m.promotion)) {
          g.pendingPromotion = { from: g.selected, to: sq, moves: targets };
          renderChessPlay();
          return;
        }
        commitChessMove(g, targets[0]);
        return;
      }
    }
    const p = g.state.board[sq];
    const mine = !!p && ((p === p.toUpperCase()) === (g.color === 'w'));
    if (mine) {
      g.selected = sq;
      g.legal = Chess.generateLegalMoves(g.state, sq);
    } else {
      g.selected = null;
      g.legal = [];
    }
    renderChessPlay();
  }

  const CHESS_SVG_DEFS = `
  <svg id="chess-svg-defs" xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">
    <defs>
      <symbol id="ch-p" viewBox="0 0 45 45">
        <g stroke="var(--pc-out)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
          <path fill="var(--pc-body)" d="M22.5 5.9a6.1 6.1 0 0 1 5.7 8.3c-.7 1.9-2 3.1-3.1 4.3 1.9 3.1 3.6 6.9 4.4 11.1H15.5c.8-4.2 2.5-8 4.4-11.1-1.1-1.2-2.4-2.4-3.1-4.3A6.1 6.1 0 0 1 22.5 5.9z"/>
          <path fill="var(--pc-body)" d="M10.2 37.2h24.6c1.3 0 2.3 1 2.3 2.3v1.2H7.9v-1.2c0-1.3 1-2.3 2.3-2.3z"/>
          <path fill="none" stroke="var(--pc-hi)" stroke-width="1.7" d="M18.1 12.2a4.6 4.6 0 0 1 3.4-1.9"/>
          <path fill="none" stroke="var(--pc-deco)" stroke-width="1.3" d="M15.5 37.2v3.5"/>
        </g>
      </symbol>
      <symbol id="ch-r" viewBox="0 0 45 45">
        <g stroke="var(--pc-out)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
          <path fill="var(--pc-body)" d="M10.4 8.2h5.6v4.4h3.6V8.2h5.8v4.4h3.6V8.2h5.6v9.1h-3.2v12.1h3.2l2.6 7.4H8L10.6 29.4h3.2V17.3h-3.4z"/>
          <path fill="var(--pc-body)" d="M7.2 36.6h30.6c1.3 0 2.3 1 2.3 2.3v1.1H4.9v-1.1c0-1.3 1-2.3 2.3-2.3z"/>
          <path fill="none" stroke="var(--pc-deco)" stroke-width="1.3" d="M13.8 17.3h17.4M12.2 29.4h20.6"/>
        </g>
      </symbol>
      <symbol id="ch-b" viewBox="0 0 45 45">
        <g stroke="var(--pc-out)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
          <circle cx="22.5" cy="5.7" r="2.5" fill="var(--pc-body)"/>
          <path fill="var(--pc-body)" d="M22.5 8.7c-5.1 2.8-8.2 7.6-8.2 12.3 0 4 2.1 7.3 5.4 9.6h5.6c3.3-2.3 5.4-5.6 5.4-9.6 0-4.7-3.1-9.5-8.2-12.3z"/>
          <path fill="none" stroke="var(--pc-deco)" stroke-width="1.7" d="M18.4 22.2l8.4-5.9"/>
          <path fill="none" stroke="var(--pc-hi)" stroke-width="1.6" d="M17.6 17.8c1.2-1.7 2.8-3 4.5-3.9"/>
          <path fill="var(--pc-body)" d="M13.1 29.9h18.8c.9 0 1.5.7 1.5 1.5v1.7H11.6v-1.7c0-.8.6-1.5 1.5-1.5z"/>
          <path fill="var(--pc-body)" d="M8.2 33.1h28.6l1.5 6.4H6.7z"/>
        </g>
      </symbol>
      <symbol id="ch-q" viewBox="0 0 45 45">
        <g stroke="var(--pc-out)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
          <path fill="var(--pc-body)" d="M8.4 11.8l4 15.6h20.2l4-15.6-6.1 5.8-4-11.1-4 10.1-4-10.1-4 11.1z"/>
          <circle cx="8" cy="10.2" r="2.6" fill="var(--pc-body)"/>
          <circle cx="15.7" cy="7.3" r="2.5" fill="var(--pc-body)"/>
          <circle cx="22.5" cy="5.7" r="2.8" fill="var(--pc-body)"/>
          <circle cx="29.3" cy="7.3" r="2.5" fill="var(--pc-body)"/>
          <circle cx="37" cy="10.2" r="2.6" fill="var(--pc-body)"/>
          <path fill="var(--pc-body)" d="M12.5 27.4h20c.9 0 1.5.7 1.5 1.5v1.8H11v-1.8c0-.8.6-1.5 1.5-1.5z"/>
          <path fill="var(--pc-body)" d="M8.8 31.7h27.4l1.7 7.6H7.1z"/>
          <path fill="none" stroke="var(--pc-deco)" stroke-width="1.3" d="M12.5 34.4h20"/>
        </g>
      </symbol>
      <symbol id="ch-n" viewBox="0 0 45 45">
        <g stroke="var(--pc-out)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
          <path fill="var(--pc-body)" d="M12.8 37.2c-.3-4.4.8-8.4 4.1-11.6-4.2.4-7.9-1-9.4-4.2-1.3-2.9-.3-6.7 2.8-9.4 2.5-2.1 4.9-3.1 6.4-5.6l1.4-2.7 2 2.7c5.9.5 10.2 3.6 12.1 8.5 1.9 4.8 1 10.2-2.4 14.9l-1.1 7.4z"/>
          <path fill="var(--pc-body)" d="M8.4 36.6h28.8c1.3 0 2.3 1 2.3 2.3v1.1H6.1v-1.1c0-1.3 1-2.3 2.3-2.3z"/>
          <circle cx="16.7" cy="18.6" r="1.5" fill="var(--pc-out)" stroke="none"/>
          <circle cx="12.7" cy="23.4" r="0.9" fill="var(--pc-out)" stroke="none"/>
          <path fill="none" stroke="var(--pc-deco)" stroke-width="1.4" d="M22.6 11.4c4.9 2.1 7.9 6.2 8.7 11.7"/>
        </g>
      </symbol>
    </defs>
  </svg>`;

  function ensureChessDefs() {
    if (!document.getElementById('chess-svg-defs')) {
      const box = document.createElement('div');
      box.innerHTML = CHESS_SVG_DEFS.trim();
      document.body.appendChild(box.firstChild);
    }
  }

  function chessPieceNode(p) {
    const white = p === p.toUpperCase();
    const type = p.toLowerCase();
    const span = document.createElement('span');
    span.className = 'pc ' + (white ? 'pc-w' : 'pc-b');
    if (type === 'k') {
      span.classList.add('pc-king');
      const img = document.createElement('img');
      img.src = white ? 'img/chess/king-w.png' : 'img/chess/king-b.png';
      img.alt = '';
      img.draggable = false;
      span.appendChild(img);
    } else {
      ensureChessDefs();
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 45 45');
      svg.setAttribute('aria-hidden', 'true');
      const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', '#ch-' + type);
      svg.appendChild(use);
      span.appendChild(svg);
    }
    return span;
  }

  function flyChessPiece(el, fromRect) {
    if (!el || !el.animate) return;
    const toRect = el.getBoundingClientRect();
    if (!fromRect.width || !toRect.width) return;
    const dx = fromRect.left - toRect.left;
    const dy = fromRect.top - toRect.top;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
    el.animate(
      [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }],
      { duration: 200, easing: 'cubic-bezier(0.22, 0.8, 0.32, 1)' }
    );
  }

  function spawnChessGhost(rect, html) {
    if (!rect || !rect.width) return;
    const ghost = document.createElement('div');
    ghost.className = 'chess-ghost';
    ghost.style.left = rect.left + 'px';
    ghost.style.top = rect.top + 'px';
    ghost.style.width = rect.width + 'px';
    ghost.style.height = rect.height + 'px';
    ghost.innerHTML = html;
    document.body.appendChild(ghost);
    if (ghost.animate) {
      ghost.animate(
        [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(0.45)' }],
        { duration: 210, easing: 'ease-out' }
      ).onfinish = () => ghost.remove();
    } else {
      setTimeout(() => ghost.remove(), 210);
    }
  }

  function renderChessPlay() {
    const g = state.chess;
    if (!g || !els.chessWindow) return;
    if (els.chessTitle) {
      els.chessTitle.textContent = g.mode === 'bot'
        ? `Шахматы с ботом (${CHESS_LEVELS[g.level] || g.level})`
        : `Шахматы с ${g.opponent}`;
    }
    renderChessStatus(g);
    renderChessBoard(g);
    renderChessPromo(g);
    renderChessMoves(g);
    if (els.chessResign) els.chessResign.hidden = g.over;
    if (els.chessDraw) els.chessDraw.hidden = g.over || g.mode === 'bot';
    if (els.chessRematch) els.chessRematch.hidden = !g.over;
    if (els.chessDrawOffer) {
      const showOffer = !g.over && g.mode === 'friend' && !!g.drawOffer;
      els.chessDrawOffer.hidden = !showOffer;
      if (showOffer) {
        const meOffered = g.drawOffer === 'me';
        if (els.chessDrawOfferText) {
          els.chessDrawOfferText.textContent = meOffered
            ? 'Вы предложили ничью — ждём ответа соперника'
            : 'Соперник предлагает ничью';
        }
        if (els.chessDrawAccept) els.chessDrawAccept.hidden = meOffered;
        if (els.chessDrawDecline) els.chessDrawDecline.hidden = meOffered;
      }
    }
  }

  function renderChessStatus(g) {
    if (g && g.over && g.winner && g.color) {
      if (g.winner === g.color) unlockAchievement('chess_win');
      else unlockAchievement('chess_lose');
    }
    if (!els.chessStatus) return;
    let text = '';
    let cls = '';
    if (g.over) {
      const reason = CHESS_REASONS[g.reason] || '';
      if (!g.winner) {
        text = `Ничья${reason ? ' — ' + reason : ''}`;
        cls = 'draw';
      } else if (g.winner === g.color) {
        text = `Вы победили${reason ? ' — ' + reason : ''}!`;
        cls = 'win';
      } else {
        text = `Вы проиграли${reason ? ' — ' + reason : ''}`;
        cls = 'lose';
      }
    } else if (g.mode === 'bot' && g.thinking) {
      text = 'Бот думает…';
    } else if (g.state.turn === g.color) {
      text = `Ваш ход (${g.color === 'w' ? 'белые' : 'чёрные'})`;
    } else {
      text = `Ход соперника (${g.color === 'w' ? 'чёрные' : 'белые'})`;
    }
    if (!g.over && Chess && Chess.inCheck(g.state, g.state.turn === 'w')) {
      text += g.state.turn === g.color ? ' · Вам шах!' : ' · Сопернику шах!';
    }
    els.chessStatus.textContent = text;
    els.chessStatus.className = 'chess-status' + (cls ? ' ' + cls : '');
  }

  function renderChessBoard(g) {
    if (!els.chessBoard) return;
    const anim = g.lastAnim;
    g.lastAnim = null;
    let animInfo = null;
    if (anim && !els.chessBoard.hidden) {
      const q = (sq) => els.chessBoard.querySelector(`.chess-sq[data-sq="${sq}"] .pc`);
      const fromEl = q(anim.from);
      const capSq = anim.capturedSquare;
      let ghost = null;
      if (capSq !== null && capSq !== undefined) {
        const capEl = q(capSq);
        if (capEl) {
          const r = capEl.getBoundingClientRect();
          if (r.width) ghost = { rect: r, html: capEl.outerHTML };
        }
      }
      let rookFrom = null;
      let rookToSq = null;
      if (anim.castle) {
        const white = anim.color === 'w';
        const rookFromSq = anim.castle === 'K' ? (white ? 63 : 7) : (white ? 56 : 0);
        rookToSq = anim.castle === 'K' ? (white ? 61 : 5) : (white ? 59 : 3);
        const rookEl = q(rookFromSq);
        if (rookEl) {
          const r = rookEl.getBoundingClientRect();
          if (r.width) rookFrom = r;
        }
      }
      const fromRect = fromEl ? fromEl.getBoundingClientRect() : null;
      animInfo = { fromRect: fromRect && fromRect.width ? fromRect : null, ghost, rookFrom, rookToSq, toSq: anim.to };
      if (ghost) spawnChessGhost(ghost.rect, ghost.html);
    }
    els.chessBoard.textContent = '';
    const flip = g.color === 'b';
    const targets = new Map();
    if (!g.over && g.selected !== null) {
      for (const m of g.legal || []) if (!targets.has(m.to)) targets.set(m.to, true);
    }
    const checkSq = !g.over && Chess.inCheck(g.state, g.state.turn === 'w')
      ? findKingSquare(g.state, g.state.turn === 'w')
      : -1;
    for (let row = 0; row < 8; row += 1) {
      for (let col = 0; col < 8; col += 1) {
        const r = flip ? 7 - row : row;
        const c = flip ? 7 - col : col;
        const sq = r * 8 + c;
        const p = g.state.board[sq];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chess-sq' + ((r + c) % 2 ? ' dark' : '');
        btn.dataset.sq = String(sq);
        btn.setAttribute('aria-label', Chess.squareName(sq));
        if (g.lastMove && (g.lastMove.from === sq || g.lastMove.to === sq)) btn.classList.add('last');
        if (g.selected === sq) btn.classList.add('selected');
        if (checkSq === sq) btn.classList.add('check');
        if (targets.has(sq)) {
          const mark = document.createElement('span');
          mark.className = p ? 'ring' : 'dot';
          btn.appendChild(mark);
        }
        if (p) btn.appendChild(chessPieceNode(p));
        if (row === 7) {
          const f = document.createElement('span');
          f.className = 'coord-file';
          f.textContent = 'abcdefgh'[c];
          btn.appendChild(f);
        }
        if (col === 0) {
          const rk = document.createElement('span');
          rk.className = 'coord-rank';
          rk.textContent = String(8 - r);
          btn.appendChild(rk);
        }
        els.chessBoard.appendChild(btn);
      }
    }
    if (animInfo) {
      const q = (sq) => els.chessBoard.querySelector(`.chess-sq[data-sq="${sq}"] .pc`);
      if (animInfo.fromRect) flyChessPiece(q(animInfo.toSq), animInfo.fromRect);
      if (animInfo.rookFrom && animInfo.rookToSq !== null) flyChessPiece(q(animInfo.rookToSq), animInfo.rookFrom);
    }
  }

  function renderChessPromo(g) {
    if (!els.chessPromo || !els.chessPromoCard) return;
    if (!g.pendingPromotion) {
      els.chessPromo.hidden = true;
      return;
    }
    els.chessPromo.hidden = false;
    els.chessPromoCard.textContent = '';
    const colorChar = g.color === 'w' ? 'Q' : 'q';
    for (const letter of ['q', 'r', 'b', 'n']) {
      const b = document.createElement('button');
      b.type = 'button';
      b.title = CHESS_PROMO_NAMES[letter];
      b.setAttribute('aria-label', CHESS_PROMO_NAMES[letter]);
      b.appendChild(chessPieceNode(letter === 'q' ? colorChar : (g.color === 'w' ? letter.toUpperCase() : letter)));
      b.addEventListener('click', () => {
        const pm = g.pendingPromotion;
        if (!pm) return;
        const mv = pm.moves.find((m) => (m.promotion || '').toLowerCase() === letter);
        if (mv) commitChessMove(g, mv);
      });
      els.chessPromoCard.appendChild(b);
    }
  }

  function renderChessMoves(g) {
    if (!els.chessMoves) return;
    els.chessMoves.textContent = '';
    if (!g.history.length) {
      const empty = document.createElement('span');
      empty.className = 'mv-empty';
      empty.textContent = 'Ходов пока нет — начните партию.';
      els.chessMoves.appendChild(empty);
      return;
    }
    for (let i = 0; i < g.history.length; i += 2) {
      const pair = document.createElement('span');
      pair.className = 'mv-pair';
      const num = document.createElement('span');
      num.className = 'mv-num';
      num.textContent = `${i / 2 + 1}.`;
      pair.appendChild(num);
      const w = document.createElement('span');
      w.textContent = g.history[i] ? g.history[i].san : '';
      pair.appendChild(w);
      if (g.history[i + 1]) {
        const b = document.createElement('span');
        b.textContent = g.history[i + 1].san;
        pair.appendChild(b);
      }
      els.chessMoves.appendChild(pair);
    }
    els.chessMoves.scrollTop = els.chessMoves.scrollHeight;
  }

  // Перетаскивание фигур и плавные ходы
  let chessDrag = null;
  let chessSuppressClickUntil = 0;

  function clearChessDragVisual(drag) {
    if (!drag) return;
    if (drag.el) {
      drag.el.classList.remove('pc-drag');
      drag.el.style.transform = '';
      const sqEl = drag.el.closest ? drag.el.closest('.chess-sq') : null;
      if (sqEl) sqEl.classList.remove('dragging');
    }
    if (els.chessBoard) {
      els.chessBoard.classList.remove('dragging-piece');
      els.chessBoard.querySelectorAll('.droptarget').forEach((el) => el.classList.remove('droptarget'));
    }
  }

  if (els.chessBoard) {
    els.chessBoard.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const btn = e.target.closest ? e.target.closest('.chess-sq') : null;
      if (!btn) return;
      const g = state.chess;
      if (!g || !Chess || g.over || g.pendingPromotion) return;
      if (g.mode === 'bot' && g.thinking) return;
      if (g.state.turn !== g.color) return;
      const sq = Number(btn.dataset.sq);
      const p = g.state.board[sq];
      const mine = !!p && ((p === p.toUpperCase()) === (g.color === 'w'));
      if (!mine) return;
      if (g.selected !== sq) {
        g.selected = sq;
        g.legal = Chess.generateLegalMoves(g.state, sq);
        chessSuppressClickUntil = Date.now() + 300;
        renderChessPlay();
      }
      const freshBtn = els.chessBoard.querySelector(`.chess-sq[data-sq="${sq}"]`);
      const pieceEl = freshBtn ? freshBtn.querySelector('.pc') : null;
      if (!pieceEl) return;
      chessDrag = { sq, el: pieceEl, startX: e.clientX, startY: e.clientY, active: false, pid: e.pointerId };
    });

    window.addEventListener('pointermove', (e) => {
      if (!chessDrag || (chessDrag.pid !== undefined && e.pointerId !== chessDrag.pid)) return;
      const dx = e.clientX - chessDrag.startX;
      const dy = e.clientY - chessDrag.startY;
      if (!chessDrag.active) {
        if (Math.hypot(dx, dy) < 6) return;
        chessDrag.active = true;
        chessDrag.el.classList.add('pc-drag');
        const sqEl = chessDrag.el.closest ? chessDrag.el.closest('.chess-sq') : null;
        if (sqEl) sqEl.classList.add('dragging');
        els.chessBoard.classList.add('dragging-piece');
      }
      chessDrag.el.style.transform = `translate(${dx}px, ${dy}px) scale(1.12)`;
      const under = document.elementFromPoint(e.clientX, e.clientY);
      const overBtn = under && under.closest ? under.closest('.chess-sq') : null;
      els.chessBoard.querySelectorAll('.droptarget').forEach((el) => { if (el !== overBtn) el.classList.remove('droptarget'); });
      if (overBtn && overBtn !== btnOf(chessDrag.sq)) overBtn.classList.add('droptarget');
    });

    function btnOf(sq) {
      return els.chessBoard.querySelector(`.chess-sq[data-sq="${sq}"]`);
    }

    const endChessDrag = (e, cancelled) => {
      if (!chessDrag) return;
      if (!chessDrag.active) {
        if (cancelled) chessDrag = null;
        return;
      }
      const drag = chessDrag;
      chessDrag = null;
      chessSuppressClickUntil = Date.now() + 300;
      clearChessDragVisual(drag);
      if (cancelled) return;
      const g = state.chess;
      if (!g) return;
      const under = document.elementFromPoint(e.clientX, e.clientY);
      const targetBtn = under && under.closest ? under.closest('.chess-sq') : null;
      if (!targetBtn) return;
      const toSq = Number(targetBtn.dataset.sq);
      if (toSq === drag.sq) return;
      const targets = (g.legal || []).filter((m) => m.to === toSq);
      if (!targets.length) return;
      if (targets.some((m) => m.promotion)) {
        g.pendingPromotion = { from: drag.sq, to: toSq, moves: targets };
        renderChessPlay();
        return;
      }
      commitChessMove(g, targets[0]);
    };
    window.addEventListener('pointerup', (e) => endChessDrag(e, false));
    window.addEventListener('pointercancel', (e) => endChessDrag(e, true));

    els.chessBoard.addEventListener('click', (e) => {
      if (Date.now() < chessSuppressClickUntil) { chessSuppressClickUntil = 0; return; }
      const btn = e.target.closest ? e.target.closest('.chess-sq') : null;
      if (!btn) return;
      onChessSquareClick(Number(btn.dataset.sq));
    });
  }

  // Плавающее окно: перемещение мышью/пальцем и запоминание позиции
  function applyChessWinPos() {
    const win = els.chessWindow;
    if (!win || win.hidden) return;
    if (state.chessFullscreen) return;
    const pos = state.chessWinPos;
    if (!pos) {
      win.style.left = '';
      win.style.top = '';
      win.style.right = '';
      win.style.bottom = '';
      return;
    }
    const w = win.offsetWidth || 360;
    const h = win.offsetHeight || 480;
    const maxL = Math.max(0, window.innerWidth - w);
    const maxT = Math.max(0, window.innerHeight - Math.min(h, window.innerHeight));
    const left = Math.min(Math.max(0, pos.left), maxL);
    const top = Math.min(Math.max(0, pos.top), maxT);
    win.style.left = left + 'px';
    win.style.top = top + 'px';
    win.style.right = 'auto';
    win.style.bottom = 'auto';
  }

  function moveChessWinTo(left, top) {
    const win = els.chessWindow;
    if (!win) return;
    const maxL = Math.max(0, window.innerWidth - win.offsetWidth);
    const maxT = Math.max(0, window.innerHeight - Math.min(win.offsetHeight, window.innerHeight));
    const l = Math.min(Math.max(0, left), maxL);
    const t = Math.min(Math.max(0, top), maxT);
    win.style.left = l + 'px';
    win.style.top = t + 'px';
    win.style.right = 'auto';
    win.style.bottom = 'auto';
    state.chessWinPos = { left: l, top: t };
  }

  let chessWinDrag = null;
  if (els.chessWinHead) {
    els.chessWinHead.addEventListener('pointerdown', (e) => {
      if (e.target.closest && e.target.closest('button')) return;
      if (!els.chessWindow || els.chessWindow.hidden) return;
      if (state.chessFullscreen) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const rect = els.chessWindow.getBoundingClientRect();
      chessWinDrag = { dx: e.clientX - rect.left, dy: e.clientY - rect.top, pid: e.pointerId };
      els.chessWinHead.classList.add('dragging');
      try { els.chessWinHead.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
      e.preventDefault();
    });
    els.chessWinHead.addEventListener('pointermove', (e) => {
      if (!chessWinDrag || e.pointerId !== chessWinDrag.pid) return;
      moveChessWinTo(e.clientX - chessWinDrag.dx, e.clientY - chessWinDrag.dy);
    });
    const endWinDrag = (e) => {
      if (!chessWinDrag) return;
      chessWinDrag = null;
      els.chessWinHead.classList.remove('dragging');
      try { els.chessWinHead.releasePointerCapture(e.pointerId); } catch (err) { /* ok */ }
      try {
        if (state.chessWinPos) localStorage.setItem('kulebaka_chess_win', JSON.stringify(state.chessWinPos));
      } catch (err) { /* ok */ }
    };
    els.chessWinHead.addEventListener('pointerup', endWinDrag);
    els.chessWinHead.addEventListener('pointercancel', endWinDrag);
  }
  window.addEventListener('resize', () => { if (state.chess && !state.chessMinimized) applyChessWinPos(); });

  if (els.chessBotLevel) {
    els.chessBotLevel.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        state.chessBotLevel = b.dataset.level;
        try { localStorage.setItem('kulebaka_chess_level', state.chessBotLevel); } catch (e) { /* ok */ }
        els.chessBotLevel.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x.dataset.level === state.chessBotLevel));
      });
    });
  }
  if (els.chessBotColor) {
    els.chessBotColor.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        const c = ['w', 'b', 'random'].includes(b.dataset.color) ? b.dataset.color : 'w';
        state.chessBotColor = c;
        try { localStorage.setItem('kulebaka_chess_color', c); } catch (e) { /* ok */ }
        els.chessBotColor.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x.dataset.color === c));
      });
    });
  }
  if (els.chessBotStart) els.chessBotStart.addEventListener('click', () => startChessBot());
  if (els.chessBack) els.chessBack.addEventListener('click', closeChessWindow);
  if (els.chessMin) els.chessMin.addEventListener('click', minimizeChessWindow);
  if (els.chessFs) els.chessFs.addEventListener('click', toggleChessFullscreen);
  if (els.chessChip) {
    els.chessChip.addEventListener('click', () => {
      if (!state.chess) return;
      state.chessMinimized = false;
      renderChessIfOpen();
      applyChessWinPos();
    });
  }
  if (els.chessOpenWindow) els.chessOpenWindow.addEventListener('click', openChessWindow);
  if (els.chessResign) {
    els.chessResign.addEventListener('click', () => {
      const g = state.chess;
      if (!g || g.over) return;
      if (g.mode === 'bot') {
        g.over = true;
        g.reason = 'resign';
        g.winner = g.color === 'w' ? 'b' : 'w';
        g.drawOffer = null;
        renderChessIfOpen();
      } else if (!wsSend({ type: 'chess-resign', gameId: g.gameId })) {
        showToast('Нет соединения с сервером');
      }
    });
  }
  if (els.chessDraw) {
    els.chessDraw.addEventListener('click', () => {
      const g = state.chess;
      if (!g || g.over || g.mode !== 'friend' || g.drawOffer) return;
      if (!wsSend({ type: 'chess-draw-offer', gameId: g.gameId })) showToast('Нет соединения с сервером');
    });
  }
  if (els.chessRematch) {
    els.chessRematch.addEventListener('click', () => {
      const g = state.chess;
      if (!g) return;
      if (g.mode === 'bot') {
        startChessBot(g.level);
      } else {
        closeChessWindow();
        openSettings('chess');
      }
    });
  }
  if (els.chessDrawAccept) {
    els.chessDrawAccept.addEventListener('click', () => {
      const g = state.chess;
      if (!g || g.mode !== 'friend' || g.drawOffer !== 'opp') return;
      if (!wsSend({ type: 'chess-draw-accept', gameId: g.gameId })) showToast('Нет соединения с сервером');
    });
  }
  if (els.chessDrawDecline) {
    els.chessDrawDecline.addEventListener('click', () => {
      const g = state.chess;
      if (!g || g.mode !== 'friend' || g.drawOffer !== 'opp') return;
      if (!wsSend({ type: 'chess-draw-decline', gameId: g.gameId })) showToast('Нет соединения с сервером');
      g.drawOffer = null;
      renderChessIfOpen();
    });
  }
  try {
    const savedWin = JSON.parse(localStorage.getItem('kulebaka_chess_win') || 'null');
    if (savedWin && Number.isFinite(savedWin.left) && Number.isFinite(savedWin.top)) {
      state.chessWinPos = { left: savedWin.left, top: savedWin.top };
    }
  } catch (e) { /* ok */ }
  try {
    const savedLevel = localStorage.getItem('kulebaka_chess_level');
    if (['easy', 'medium', 'hard'].includes(savedLevel)) state.chessBotLevel = savedLevel;
    const savedColor = localStorage.getItem('kulebaka_chess_color');
    if (['w', 'b', 'random'].includes(savedColor)) state.chessBotColor = savedColor;
  } catch (e) { /* ok */ }

  // ------------------------------------------------------------------ 42колесо
  const WHEEL_PRIZES = [
    { id: 'screamer', title: 'Скример', label: 'СКРИМЕР', weight: 25, emoji: '😱', color: '#c92a2a', color2: '#8a1414', desc: 'Скример со звуком' },
    { id: 'medusa', title: 'Туса Медуза', label: 'ТУСА МЕДУЗА', weight: 15, emoji: '🪼', color: '#7b3fe4', color2: '#5323b0', desc: 'Песня «Туса Медуза»' },
    { id: 'spiders', title: 'Пауки', label: 'ПАУКИ', weight: 10, emoji: '🕷', color: '#34495e', color2: '#1f2a38', desc: 'Пауки бегают по экрану' },
    { id: 'elephant', title: 'Слон', label: 'СЛОН', weight: 10, emoji: '🐘', color: '#b0743f', color2: '#82502a', desc: 'Слон пробегает с топотом' },
    { id: 'close', title: 'Закрытие сайта', label: 'ЗАКРЫТИЕ', weight: 10, emoji: '💀', color: '#151a24', color2: '#000000', desc: 'Закрывает мессенджер' },
    { id: 'cats', title: 'Котики', label: 'КОТИКИ', weight: 30, emoji: '🐱', color: '#e67e22', color2: '#bd5f0c', desc: 'Одно из 5 видео с котиками' },
  ];
  const WHEEL_CATS = ['media/wheel/cat1.mp4', 'media/wheel/cat2.mp4', 'media/wheel/cat3.mp4', 'media/wheel/cat4.mp4', 'media/wheel/cat5.mp4'];
  const WHEEL_VOLUME = 0.9;
  const WHEEL_SPIN_MS = 4600;
  const WHEEL_SPIN_BEZIER = [0.14, 0.72, 0.12, 1];
  let wheelAudios = [];
  let wheelTimers = [];
  let wheelSpinRaf = null;

  function wheelRad(deg) {
    return (deg - 90) * Math.PI / 180;
  }

  function drawWheel() {
    const canvas = els.wheelCanvas;
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const R = size / 2 - 12;
    ctx.clearRect(0, 0, size, size);
    const total = WHEEL_PRIZES.reduce((sum, p) => sum + p.weight, 0);
    let start = 0;
    for (const p of WHEEL_PRIZES) {
      const sweep = (p.weight / total) * 360;
      const a0 = wheelRad(start);
      const a1 = wheelRad(start + sweep);
      const grad = ctx.createRadialGradient(cx, cy, R * 0.18, cx, cy, R);
      grad.addColorStop(0, p.color);
      grad.addColorStop(1, p.color2);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, a0, a1);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
      ctx.stroke();
      const mid = start + sweep / 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(wheelRad(mid));
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      const avail = Math.max(90, R - 34 - (R * 0.24 + 16));
      let fontSize = sweep < 42 ? 25 : 28;
      ctx.font = `800 ${fontSize}px "Segoe UI", Arial, sans-serif`;
      const nameWidth = ctx.measureText(p.label).width;
      if (nameWidth > avail) {
        fontSize = Math.max(13, Math.floor(fontSize * avail / nameWidth));
        ctx.font = `800 ${fontSize}px "Segoe UI", Arial, sans-serif`;
      }
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;
      ctx.fillText(p.label, R - 34, -13);
      ctx.font = `800 ${Math.max(12, Math.round(fontSize * 0.82))}px "Segoe UI", Arial, sans-serif`;
      ctx.fillStyle = '#ffe9a8';
      ctx.fillText(`${Math.round((p.weight / total) * 100)}%`, R - 34, 15);
      ctx.restore();
      start += sweep;
    }
    ctx.lineWidth = 18;
    ctx.strokeStyle = '#0b1220';
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#ffd54a';
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 24; i += 1) {
      const ang = (i / 24) * Math.PI * 2;
      const lx = cx + Math.cos(ang) * (R - 15);
      const ly = cy + Math.sin(ang) * (R - 15);
      ctx.beginPath();
      ctx.arc(lx, ly, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 ? '#ffd54a' : '#ffffff';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(8, 12, 22, 0.96)';
    ctx.fill();
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#ffd54a';
    ctx.stroke();
  }

  function renderWheelLegend() {
    if (!els.wheelLegend) return;
    els.wheelLegend.textContent = '';
    for (const p of WHEEL_PRIZES) {
      const row = document.createElement('div');
      row.className = 'wheel-legend-row';
      const sw = document.createElement('span');
      sw.className = 'wheel-legend-swatch';
      sw.style.background = `linear-gradient(135deg, ${p.color}, ${p.color2})`;
      const nm = document.createElement('span');
      nm.className = 'wheel-legend-name';
      nm.textContent = `${p.emoji} ${p.desc}`;
      const pct = document.createElement('span');
      pct.className = 'wheel-legend-pct';
      pct.textContent = `${p.weight}%`;
      row.append(sw, nm, pct);
      els.wheelLegend.appendChild(row);
    }
  }

  function wheelPickPrize() {
    const total = WHEEL_PRIZES.reduce((sum, p) => sum + p.weight, 0);
    let r = Math.random() * total;
    for (const p of WHEEL_PRIZES) {
      if (r < p.weight) return p;
      r -= p.weight;
    }
    return WHEEL_PRIZES[WHEEL_PRIZES.length - 1];
  }

  function wheelSectorCenter(index) {
    const total = WHEEL_PRIZES.reduce((sum, p) => sum + p.weight, 0);
    let start = 0;
    for (let i = 0; i < index; i += 1) start += (WHEEL_PRIZES[i].weight / total) * 360;
    const sweep = (WHEEL_PRIZES[index].weight / total) * 360;
    return start + sweep / 2;
  }

  function wheelLater(fn, ms) {
    const id = setTimeout(fn, ms);
    wheelTimers.push(id);
    return id;
  }

  function clearWheelTimers() {
    for (const id of wheelTimers) clearTimeout(id);
    wheelTimers = [];
  }

  function trackWheelAudio(audio) {
    if (audio) wheelAudios.push(audio);
    return audio;
  }

  function wheelSoundBlocked() {
    if (!state.wheelEffectActive) return;
    if (els.wheelFxSound) els.wheelFxSound.hidden = false;
  }

  function wheelVolume() {
    const nv = Number(state.wheelVolume);
    const scale = Number.isFinite(nv) ? Math.min(1, Math.max(0, nv)) : 1;
    return Math.max(0, Math.min(1, WHEEL_VOLUME * scale));
  }

  function applyWheelVolume() {
    const vol = wheelVolume();
    for (const a of wheelAudios) {
      try {
        const base = a.__wheelBase === undefined ? 1 : a.__wheelBase;
        a.volume = Math.max(0, Math.min(1, base * vol));
      } catch (e) { /* ok */ }
    }
    if (els.wheelFxVideo) {
      try { els.wheelFxVideo.volume = vol; } catch (e) { /* ok */ }
    }
    if (els.slotFxVideo) {
      try { els.slotFxVideo.volume = vol; } catch (e) { /* ok */ }
    }
    if (slotPushAudio) {
      try { slotPushAudio.volume = vol; } catch (e) { /* ok */ }
    }
  }

  function playWheelAudio(src, opts) {
    try {
      const o = opts || {};
      const a = new Audio(src);
      const baseVol = o.volume === undefined ? 1 : o.volume;
      a.__wheelBase = baseVol;
      a.volume = Math.max(0, Math.min(1, baseVol * wheelVolume()));
      a.loop = !!o.loop;
      trackWheelAudio(a);
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => wheelSoundBlocked());
      return a;
    } catch (e) {
      return null;
    }
  }

  // Звук вращения колеса: «тики» при прохождении каждого сектора мимо стрелки.
  // Кривая совпадает с CSS-переходом диска (cubic-bezier(0.14, 0.72, 0.12, 1)), поэтому тики замедляются вместе с колесом.
  function wheelBezier(p1, p2, t) {
    const c = 3 * p1;
    const b = 3 * (p2 - p1) - c;
    const a = 1 - c - b;
    return ((a * t + b) * t + c) * t;
  }

  function wheelBezierSlope(p1, p2, t) {
    const c = 3 * p1;
    const b = 3 * (p2 - p1) - c;
    const a = 1 - c - b;
    return (3 * a * t + 2 * b) * t + c;
  }

  function wheelBezierSolveX(x, x1, x2) {
    let t = x;
    for (let i = 0; i < 6; i += 1) {
      const dx = wheelBezier(x1, x2, t) - x;
      if (Math.abs(dx) < 0.0001) break;
      const d = wheelBezierSlope(x1, x2, t);
      if (Math.abs(d) < 0.0001) break;
      t = Math.min(1, Math.max(0, t - dx / d));
    }
    return Math.min(1, Math.max(0, t));
  }

  function wheelTick(strength) {
    const k = Number.isFinite(strength) ? Math.max(0.25, Math.min(1, strength)) : 1;
    tone(1250 + Math.random() * 220, 0.028, 0.06 * k, 0, 'triangle', 'wheel');
    tone(540 + Math.random() * 90, 0.04, 0.05 * k, 0.004, 'square', 'wheel');
  }

  function stopWheelSpinSound() {
    if (wheelSpinRaf) {
      cancelAnimationFrame(wheelSpinRaf);
      wheelSpinRaf = null;
    }
  }

  function startWheelSpinSound(startRot, finalRot) {
    stopWheelSpinSound();
    if (typeof requestAnimationFrame !== 'function') return;
    const [x1, y1, x2, y2] = WHEEL_SPIN_BEZIER;
    const total = finalRot - startRot;
    const sectorDeg = 360 / WHEEL_PRIZES.length;
    const t0 = performance.now();
    let lastSector = Math.floor(startRot / sectorDeg);
    const step = (now) => {
      if (!state.wheelSpinning) {
        wheelSpinRaf = null;
        return;
      }
      const u = Math.min(1, (now - t0) / WHEEL_SPIN_MS);
      const tx = wheelBezierSolveX(u, x1, x2);
      const progress = wheelBezier(y1, y2, tx);
      const speed = Math.max(0, wheelBezierSlope(y1, y2, tx));
      const angle = startRot + total * progress;
      const sector = Math.floor(angle / sectorDeg);
      if (sector !== lastSector) {
        lastSector = sector;
        wheelTick(0.45 + 0.55 * Math.min(1, speed / 2.2));
      }
      if (u < 1) wheelSpinRaf = requestAnimationFrame(step);
      else wheelSpinRaf = null;
    };
    wheelSpinRaf = requestAnimationFrame(step);
  }

  function resetWheelFx() {
    if (els.wheelFxSpiders) els.wheelFxSpiders.textContent = '';
    if (els.wheelFxElephant) els.wheelFxElephant.hidden = true;
    if (els.wheelFxMedusa) els.wheelFxMedusa.hidden = true;
    if (els.wheelFxClosed) els.wheelFxClosed.hidden = true;
    if (els.wheelFxSound) els.wheelFxSound.hidden = true;
    if (els.wheelFxVideo) {
      const v = els.wheelFxVideo;
      try { v.pause(); } catch (e) { /* ok */ }
      v.onended = null;
      v.removeAttribute('src');
      v.hidden = true;
      try { v.load(); } catch (e) { /* ok */ }
    }
    document.body.classList.remove('wheel-shake');
  }

  function endWheelEffect() {
    state.wheelEffectActive = false;
    stopWheelSpinSound();
    clearWheelTimers();
    for (const a of wheelAudios) {
      try { a.pause(); } catch (e) { /* ok */ }
    }
    wheelAudios = [];
    resetWheelFx();
    if (els.wheelFx) els.wheelFx.hidden = true;
    if (els.wheelSpin && !state.wheelSpinning) els.wheelSpin.disabled = false;
  }

  function playWheelVideo(src, isScreamer) {
    const v = els.wheelFxVideo;
    if (!v) return;
    v.hidden = false;
    v.className = 'wheel-fx-video' + (isScreamer ? ' screamer' : ' cats');
    v.src = src;
    v.currentTime = 0;
    v.volume = wheelVolume();
    v.onended = () => { if (state.wheelEffectActive) endWheelEffect(); };
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => wheelSoundBlocked());
  }

  function spawnSpider(box, W, H, delay) {
    const wrap = document.createElement('div');
    wrap.className = 'wheel-spider-wrap';
    const img = document.createElement('img');
    img.className = 'wheel-spider-img';
    img.src = 'media/wheel/spiders.png';
    img.alt = '';
    img.draggable = false;
    const size = 70 + Math.random() * 155;
    img.style.width = size + 'px';
    img.style.height = 'auto';
    wrap.appendChild(img);
    const side = Math.floor(Math.random() * 4);
    let x0;
    let y0;
    let x1;
    let y1;
    if (side === 0) {
      x0 = -size - 40; y0 = H * (0.05 + Math.random() * 0.9);
      x1 = W + 40; y1 = H * (0.05 + Math.random() * 0.9);
    } else if (side === 1) {
      x0 = W + 40; y0 = H * (0.05 + Math.random() * 0.9);
      x1 = -size - 40; y1 = H * (0.05 + Math.random() * 0.9);
    } else if (side === 2) {
      x0 = W * (0.05 + Math.random() * 0.9); y0 = -size - 40;
      x1 = W * (0.05 + Math.random() * 0.9); y1 = H + 40;
    } else {
      x0 = W * (0.05 + Math.random() * 0.9); y0 = H + 40;
      x1 = W * (0.05 + Math.random() * 0.9); y1 = -size - 40;
    }
    const angle = Math.atan2(y1 - y0, x1 - x0);
    img.style.transform = `rotate(${angle}rad)`;
    box.appendChild(wrap);
    const dur = 1900 + Math.random() * 2500;
    const anim = wrap.animate(
      [{ transform: `translate(${x0}px, ${y0}px)` }, { transform: `translate(${x1}px, ${y1}px)` }],
      { duration: dur, delay, easing: 'linear', fill: 'both' }
    );
    anim.onfinish = () => wrap.remove();
    try {
      img.animate(
        [
          { transform: `rotate(${angle}rad) scale(1, 1)` },
          { transform: `rotate(${angle}rad) scale(1, 0.82)` },
          { transform: `rotate(${angle}rad) scale(1, 1)` },
        ],
        { duration: 170, iterations: Math.ceil((dur + delay) / 170) }
      );
    } catch (e) { /* ok */ }
  }

  function runWheelSpiders() {
    const box = els.wheelFxSpiders;
    if (!box) return;
    box.textContent = '';
    const W = Math.max(window.innerWidth, 320);
    const H = Math.max(window.innerHeight, 320);
    for (let i = 0; i < 30; i += 1) {
      spawnSpider(box, W, H, i * 110 + Math.random() * 130);
    }
    for (let k = 0; k < 13; k += 1) {
      wheelLater(() => playWheelAudio('media/wheel/spider.mp3', { volume: 1 }), 120 + k * 620 + Math.random() * 200);
    }
    wheelLater(() => { if (state.wheelEffectActive) endWheelEffect(); }, 9000);
  }

  function runWheelElephant() {
    const box = els.wheelFxElephant;
    if (!box) return;
    box.textContent = '';
    box.hidden = false;
    const herd = [
      { width: 'min(40vw, 460px)', delay: 0, dur: 7.2, z: 5 },
      { width: 'min(32vw, 370px)', delay: 0.3, dur: 7.7, z: 4 },
      { width: 'min(26vw, 300px)', delay: 0.65, dur: 6.9, z: 3 },
      { width: 'min(21vw, 240px)', delay: 1.0, dur: 7.9, z: 2 },
      { width: 'min(17vw, 195px)', delay: 1.3, dur: 7.4, z: 1 },
    ];
    let longest = 0;
    for (const h of herd) {
      const item = document.createElement('div');
      item.className = 'wheel-elephant-item';
      item.style.width = h.width;
      item.style.zIndex = String(h.z);
      item.style.animationDelay = h.delay + 's';
      item.style.animationDuration = h.dur + 's';
      const img = document.createElement('img');
      img.src = 'media/wheel/elephant.png';
      img.alt = '';
      img.draggable = false;
      item.appendChild(img);
      box.appendChild(item);
      longest = Math.max(longest, h.delay + h.dur);
    }
    const sndTimes = [0, 650, 1400, 2100, 2900, 3700, 4600, 5400, 6300, 7100, 7900];
    sndTimes.forEach((t, i) => {
      wheelLater(() => playWheelAudio(i % 2 ? 'media/wheel/elephant2.mp3' : 'media/wheel/elephant1.mp3', { volume: 1 }), t);
    });
    for (let t = 0; t < longest * 1000 - 500; t += 330) {
      wheelLater(() => {
        try { if (typeof tone === 'function') tone(62, 0.16, 0.29, 0, 'sine', 'wheel'); } catch (e) { /* ok */ }
        document.body.classList.add('wheel-shake');
        setTimeout(() => document.body.classList.remove('wheel-shake'), 150);
      }, 250 + t);
    }
    wheelLater(() => { if (state.wheelEffectActive) endWheelEffect(); }, Math.round(longest * 1000) + 700);
  }

  const WHEEL_ACHIEVEMENTS = {
    screamer: 'wheel_screamer',
    close: 'wheel_close',
    elephant: 'wheel_elephant',
    spiders: 'wheel_spiders',
    medusa: 'wheel_medusa',
    cats: 'wheel_cats',
  };

  function runWheelPrize(prize) {
    if (prize && WHEEL_ACHIEVEMENTS[prize.id]) unlockAchievement(WHEEL_ACHIEVEMENTS[prize.id]);
    state.wheelEffectActive = true;
    clearWheelTimers();
    wheelAudios = [];
    resetWheelFx();
    if (els.wheelFx) els.wheelFx.hidden = false;
    if (els.wheelSpin) els.wheelSpin.disabled = true;

    if (prize.id === 'close') {
      try { window.close(); } catch (e) { /* ok */ }
      wheelLater(() => {
        if (!state.wheelEffectActive) return;
        if (els.wheelFxClosed) els.wheelFxClosed.hidden = false;
      }, 500);
      return;
    }

    if (prize.id === 'screamer') {
      playWheelVideo('media/wheel/screamer.mp4', true);
      return;
    }
    if (prize.id === 'medusa') {
      if (els.wheelFxMedusa) els.wheelFxMedusa.hidden = false;
      const song = playWheelAudio('media/wheel/medusa.mp3', { volume: 1 });
      if (song) song.onended = () => { if (state.wheelEffectActive) endWheelEffect(); };
      return;
    }
    if (prize.id === 'spiders') {
      runWheelSpiders();
      return;
    }
    if (prize.id === 'elephant') {
      runWheelElephant();
      return;
    }
    if (prize.id === 'cats') {
      const pick = Math.min(WHEEL_CATS.length - 1, Math.floor(Math.random() * WHEEL_CATS.length));
      playWheelVideo(WHEEL_CATS[pick], false);
    }
  }

  function spinWheel() {
    if (state.wheelSpinning || state.wheelEffectActive) return;
    const disc = els.wheelDisc;
    if (!disc) return;
    state.wheelSpinning = true;
    if (els.wheelSpin) els.wheelSpin.disabled = true;
    if (els.wheelResult) { els.wheelResult.hidden = true; els.wheelResult.textContent = ''; }
    const prize = wheelPickPrize();
    const idx = WHEEL_PRIZES.indexOf(prize);
    const total = WHEEL_PRIZES.reduce((sum, p) => sum + p.weight, 0);
    const center = wheelSectorCenter(idx);
    const sweep = (prize.weight / total) * 360;
    const cur = state.wheelRotation || 0;
    const curMod = ((cur % 360) + 360) % 360;
    const need = ((-center - curMod) % 360 + 360) % 360;
    const jitter = (Math.random() - 0.5) * sweep * 0.62;
    const finalRot = cur + 360 * 6 + need + jitter;
    state.wheelRotation = finalRot;
    disc.style.transition = `transform ${WHEEL_SPIN_MS}ms cubic-bezier(0.14, 0.72, 0.12, 1)`;
    disc.style.transform = `rotate(${finalRot}deg)`;
    startWheelSpinSound(cur, finalRot);
    if (state.wheelSpinTimer) clearTimeout(state.wheelSpinTimer);
    state.wheelSpinTimer = setTimeout(() => {
      state.wheelSpinning = false;
      stopWheelSpinSound();
      if (els.wheelResult) {
        els.wheelResult.hidden = false;
        els.wheelResult.textContent = `Выпало: ${prize.emoji} ${prize.title}`;
      }
      runWheelPrize(prize);
    }, 4750);
  }

  if (els.wheelSpin) els.wheelSpin.addEventListener('click', spinWheel);
  if (els.wheelFxReopen) els.wheelFxReopen.addEventListener('click', () => location.reload());
  if (els.wheelFxSound) {
    els.wheelFxSound.addEventListener('click', () => {
      els.wheelFxSound.hidden = true;
      const v = els.wheelFxVideo;
      if (v && !v.hidden && v.getAttribute('src')) {
        const p = v.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
      for (const a of wheelAudios) {
        try { const p = a.play(); if (p && typeof p.catch === 'function') p.catch(() => {}); } catch (e) { /* ok */ }
      }
    });
  }
  drawWheel();
  renderWheelLegend();

  // ------------------------------------------------------------------ Казинак
  const SLOT_SYMBOLS = ['🍒', '🍋', '🍉', '🍍', '🍓', '7', '🔔', '💎'];
  const SLOT_FRUITS = ['🍒', '🍋', '🍉', '🍍', '🍓'];
  const SLOT_JACKPOT_CHANCE = 0.001;
  const SLOT_FRUIT_WIN_CHANCE = 0.12;
  const SLOT_BELL_CHANCE = 0.03;
  const SLOT_DIAMOND_CHANCE = 0.006;
  const SLOT_FRUIT_VIDEOS = [
    { webm: 'media/casino/fruits1.webm', mp4: 'media/casino/fruits1-fallback.mp4' },
    { webm: 'media/casino/fruits2.webm', mp4: 'media/casino/fruits2-fallback.mp4' },
  ];
  const SLOT_DIAMOND_VIDEO = { webm: 'media/casino/diamond.webm', mp4: 'media/casino/diamond-fallback.mp4' };
  const SLOT_DIAMOND_RAIN_AT = 8.3; // сек от начала видео: рука открывается и в ней появляется алмаз
  const SLOT_JACKPOT_VIDEO = 'media/casino/video777.mp4';
  let slotTimers = [];
  let slotFallTimer = null;
  let slotBusy = false;
  let slotFxActive = false;

  function slotVolume() {
    return wheelVolume();
  }

  let slotPushAudio = null;
  function slotPushSound() {
    try {
      if (!slotPushAudio) {
        slotPushAudio = new Audio('media/casino/lever-pull.mp3');
        slotPushAudio.preload = 'auto';
      }
      const a = slotPushAudio;
      a.volume = slotVolume();
      try { a.currentTime = 0; } catch (e) { /* ok */ }
      const pr = a.play();
      if (pr && typeof pr.catch === 'function') {
        pr.catch(() => {
          try {
            const clone = new Audio('media/casino/lever-pull.mp3');
            clone.volume = slotVolume();
            trackWheelAudio(clone);
            clone.play().catch(() => {});
          } catch (e) { /* ok */ }
        });
      }
    } catch (e) { /* звук не критичен */ }
  }

  let slotSpinSoundTimer = null;
  function stopSlotSpinSound() {
    if (slotSpinSoundTimer) { clearInterval(slotSpinSoundTimer); slotSpinSoundTimer = null; }
  }

  function startSlotSpinSound() {
    stopSlotSpinSound();
    const click = () => {
      try {
        const ctx = ensureAudio();
        if (!ctx) return;
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        const vol = slotVolume();
        if (vol <= 0.001) return;
        const t0 = ctx.currentTime;
        // мягкий деревянно-механический «тик» барабана (тон + короткий щелчок фильтром)
        const osc = ctx.createOscillator();
        const g2 = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(260 + Math.random() * 50, t0);
        osc.frequency.exponentialRampToValueAtTime(130, t0 + 0.035);
        g2.gain.setValueAtTime(0.12 * vol, t0);
        g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.045);
        osc.connect(g2).connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.05);
        tone(1900 + Math.random() * 300, 0.03, 0.025, 0, 'square', 'wheel');
      } catch (e) { /* ok */ }
    };
    click();
    slotSpinSoundTimer = setInterval(click, 72);
    slotTimers.push(setTimeout(stopSlotSpinSound, 420 + 2650 + 60));
  }

  function slotStopSound() {
    stopSlotSpinSound();
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const vol = slotVolume();
      if (vol <= 0.001) return;
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(150, t0);
      osc.frequency.exponentialRampToValueAtTime(58, t0 + 0.16);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.3 * vol, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
      osc.connect(g).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.23);
      const len = Math.floor(ctx.sampleRate * 0.05);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 900;
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.3 * vol, t0);
      src.connect(filt).connect(g2).connect(ctx.destination);
      src.start(t0);
    } catch (e) { /* ok */ }
  }

  function slotReelStopSound(index) {
    try {
      const base = 520 - index * 70;
      tone(base, 0.09, 0.08, 0, 'triangle', 'wheel');
      tone(base * 1.5, 0.1, 0.05, 0.02, 'sine', 'wheel');
      const ctx = ensureAudio();
      if (ctx) {
        const t0 = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, t0);
        osc.frequency.exponentialRampToValueAtTime(60, t0 + 0.1);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.2 * slotVolume(), t0 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);
        osc.connect(g).connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.15);
      }
    } catch (e) { /* ok */ }
  }

  function slotPickOutcome() {
    const r = Math.random();
    if (r < SLOT_JACKPOT_CHANCE) {
      return { type: '777', symbols: ['7', '7', '7'] };
    }
    if (r < SLOT_JACKPOT_CHANCE + SLOT_DIAMOND_CHANCE) {
      return { type: 'diamond', symbols: ['💎', '💎', '💎'] };
    }
    if (r < SLOT_JACKPOT_CHANCE + SLOT_DIAMOND_CHANCE + SLOT_BELL_CHANCE) {
      return { type: 'bell', symbols: ['🔔', '🔔', '🔔'] };
    }
    if (r < SLOT_JACKPOT_CHANCE + SLOT_DIAMOND_CHANCE + SLOT_BELL_CHANCE + SLOT_FRUIT_WIN_CHANCE) {
      const fruit = SLOT_FRUITS[Math.min(SLOT_FRUITS.length - 1, Math.floor(Math.random() * SLOT_FRUITS.length))] || SLOT_FRUITS[0];
      return { type: 'fruit', symbols: [fruit, fruit, fruit], fruit };
    }
    const pick = () => SLOT_SYMBOLS[Math.min(SLOT_SYMBOLS.length - 1, Math.floor(Math.random() * SLOT_SYMBOLS.length))];
    const a = pick();
    const b = pick();
    let c = pick();
    if (a === b && b === c) {
      c = SLOT_SYMBOLS[(SLOT_SYMBOLS.indexOf(c) + 1) % SLOT_SYMBOLS.length];
    }
    return { type: 'none', symbols: [a, b, c] };
  }

  function slotSymbolEl(sym) {
    const el = document.createElement('div');
    el.className = 'slot-symbol';
    if (sym === '7') {
      const img = document.createElement('img');
      img.className = 'slot-symbol-img';
      img.src = 'media/casino/seven.png';
      img.alt = '7';
      img.draggable = false;
      el.appendChild(img);
    } else {
      el.textContent = sym;
    }
    return el;
  }

  function slotSetStatic(symbols) {
    for (let i = 0; i < 3; i += 1) {
      const strip = $('slot-strip-' + i);
      if (!strip) continue;
      strip.style.transition = 'none';
      strip.style.transform = 'translateY(0)';
      strip.textContent = '';
      strip.appendChild(slotSymbolEl(symbols[i] || '🍒'));
    }
  }

  function initSlotMachine() {
    const strips = [$('slot-strip-0'), $('slot-strip-1'), $('slot-strip-2')];
    if (!strips[0] || !strips[1] || !strips[2]) return;
    if (!strips[0].childElementCount) {
      slotSetStatic(['🍒', '7', '🍋']);
    }
    if (els.slotLever && !slotBusy && !slotFxActive) els.slotLever.disabled = false;
  }

  function slotSpinReel(i, finalSymbol, duration) {
    const strip = $('slot-strip-' + i);
    const reel = $('slot-reel-' + i);
    if (!strip || !reel) return duration;
    const cell = reel.clientHeight || 170;
    const seq = [];
    const count = 16 + i * 5;
    for (let k = 0; k < count; k += 1) {
      seq.push(SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)] || SLOT_SYMBOLS[0]);
    }
    seq.push(finalSymbol);
    strip.textContent = '';
    for (const sym of seq) strip.appendChild(slotSymbolEl(sym));
    strip.style.transition = 'none';
    strip.style.transform = 'translateY(0)';
    void strip.offsetHeight;
    strip.style.transition = 'transform ' + duration + 'ms cubic-bezier(0.15, 0.78, 0.2, 1)';
    strip.style.transform = 'translateY(' + (-(count * cell)) + 'px)';
    return duration;
  }

  function pullSlotLever() {
    if (slotBusy || slotFxActive || !els.slotLever) return;
    if (!state.me) return;
    slotBusy = true;
    els.slotLever.disabled = true;
    els.slotLever.classList.remove('pulled');
    void els.slotLever.offsetWidth;
    els.slotLever.classList.add('pulled');
    slotPushSound();
    if (els.slotResult) { els.slotResult.hidden = true; els.slotResult.textContent = ''; }
    for (const t of slotTimers) clearTimeout(t);
    slotTimers = [];
    const outcome = slotPickOutcome();
    const durations = [1900, 2300, 2650];
    slotTimers.push(setTimeout(() => {
      startSlotSpinSound();
      for (let i = 0; i < 3; i += 1) slotSpinReel(i, outcome.symbols[i], durations[i]);
    }, 420));
    slotTimers.push(setTimeout(() => { slotReelStopSound(0); }, 420 + durations[0]));
    slotTimers.push(setTimeout(() => { slotReelStopSound(1); }, 420 + durations[1]));
    slotTimers.push(setTimeout(() => { slotReelStopSound(2); }, 420 + durations[2]));
    slotTimers.push(setTimeout(() => {
      if (els.slotLever) els.slotLever.classList.remove('pulled');
    }, 1260));
    slotTimers.push(setTimeout(() => {
      stopSlotSpinSound();
      slotStopSound();
      slotSetStatic(outcome.symbols);
      slotBusy = false;
      if (els.slotLever) els.slotLever.disabled = false;
      if (els.slotResult) {
        els.slotResult.hidden = false;
        if (outcome.type === '777') els.slotResult.textContent = '777 — ДЖЕКПОТ!';
        else if (outcome.type === 'diamond') els.slotResult.textContent = '💎 💎 💎 — АЛМАЗ! Редчайший выигрыш!';
        else if (outcome.type === 'bell') els.slotResult.textContent = '🔔 🔔 🔔 — КОЛОКОЛ!';
        else if (outcome.type === 'fruit') els.slotResult.textContent = outcome.fruit + ' ' + outcome.fruit + ' ' + outcome.fruit + ' — фруктовый выигрыш!';
        else els.slotResult.textContent = 'Ничего не выпало';
      }
      if (outcome.type === '777') { unlockAchievement('casino_777'); openSlotEffect('jackpot'); }
      else if (outcome.type === 'fruit') openSlotEffect('fruit');
      else if (outcome.type === 'bell') { unlockAchievement('casino_bell'); openSlotEffect('bell'); }
      else if (outcome.type === 'diamond') { unlockAchievement('casino_diamond'); openSlotEffect('diamond'); }
    }, 420 + 2650 + 100));
  }

  function slotStopFalling() {
    if (slotFallTimer) { clearInterval(slotFallTimer); slotFallTimer = null; }
    if (els.slotFxFall) els.slotFxFall.textContent = '';
  }

  function slotSpawnFallItem() {
    if (!els.slotFxFall) return;
    const isSeven = Math.random() < 0.5;
    const size = Math.round(26 + Math.random() * 30);
    let el;
    if (isSeven) {
      el = document.createElement('img');
      el.src = 'media/casino/seven.png';
      el.alt = '7';
      el.draggable = false;
      el.className = 'slot-fall-item slot-fall-seven';
      el.style.width = Math.round(size * 1.12) + 'px';
    } else {
      el = document.createElement('span');
      el.textContent = '₽';
      el.className = 'slot-fall-item slot-fall-coin';
      const coin = Math.round(size * 1.15);
      el.style.width = coin + 'px';
      el.style.height = coin + 'px';
      el.style.fontSize = Math.round(size * 0.62) + 'px';
    }
    el.style.left = Math.round(Math.random() * 100) + 'vw';
    el.style.animationDuration = (2.2 + Math.random() * 2.2).toFixed(2) + 's';
    el.style.setProperty('--dx', Math.round((Math.random() - 0.5) * 180) + 'px');
    el.style.setProperty('--rot', ((Math.random() < 0.5 ? -1 : 1) * Math.round(240 + Math.random() * 480)) + 'deg');
    el.addEventListener('animationend', () => { try { el.remove(); } catch (e) { /* ok */ } });
    els.slotFxFall.appendChild(el);
  }

  function startSlotFalling() {
    slotStopFalling();
    for (let i = 0; i < 14; i += 1) slotSpawnFallItem();
    slotFallTimer = setInterval(() => {
      if (!els.slotFxFall || els.slotFx.hidden) return;
      if (els.slotFxFall.childElementCount > 120) return;
      for (let i = 0; i < 2; i += 1) slotSpawnFallItem();
    }, 90);
  }

  let slotFxAudios = [];
  let slotBellRaf = null;

  function slotFxAudio(src, opts) {
    try {
      const o = opts || {};
      const a = new Audio(src);
      const baseVol = o.volume === undefined ? 1 : o.volume;
      a.__wheelBase = baseVol;
      a.volume = Math.max(0, Math.min(1, baseVol * slotVolume()));
      trackWheelAudio(a);
      slotFxAudios.push(a);
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      return a;
    } catch (e) {
      return null;
    }
  }

  function stopSlotFxAudios() {
    for (const a of slotFxAudios) {
      try { a.pause(); } catch (e) { /* ok */ }
    }
    slotFxAudios = [];
  }

  function stopSlotBellFx() {
    if (slotBellRaf) {
      cancelAnimationFrame(slotBellRaf);
      slotBellRaf = null;
    }
    if (els.slotBellFall) els.slotBellFall.textContent = '';
  }

  // Маленькие колокольчики сыплются сверху при каждом ударе колокола об стену
  function slotSpawnFallBell() {
    const box = els.slotBellFall;
    if (!box) return;
    const el = document.createElement('img');
    el.src = 'media/casino/bell.png';
    el.alt = '';
    el.draggable = false;
    el.className = 'slot-fall-bell';
    const size = Math.round(26 + Math.random() * 30);
    el.style.left = Math.round(Math.random() * 100) + 'vw';
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.setProperty('--fall', (1.9 + Math.random() * 1.6).toFixed(2) + 's');
    el.style.setProperty('--dx', Math.round((Math.random() - 0.5) * 120) + 'px');
    el.style.setProperty('--rot', ((Math.random() < 0.5 ? -1 : 1) * Math.round(180 + Math.random() * 300)) + 'deg');
    el.addEventListener('animationend', () => { try { el.remove(); } catch (e) { /* ok */ } });
    box.appendChild(el);
  }

  let slotGemRainTimer = null;
  let slotGemRainTimeouts = [];

  function slotSpawnGem() {
    const box = els.slotGemFall;
    if (!box) return;
    const spark = Math.random() < 0.3;
    const el = document.createElement(spark ? 'span' : 'img');
    if (spark) {
      el.textContent = Math.random() < 0.5 ? '✦' : '✧';
      el.className = 'slot-fall-gem slot-fall-spark';
    } else {
      el.src = 'media/casino/gem.png';
      el.alt = '';
      el.draggable = false;
      el.className = 'slot-fall-gem';
    }
    const size = Math.round(spark ? 18 + Math.random() * 26 : 24 + Math.random() * 42);
    el.style.left = Math.round(Math.random() * 100) + 'vw';
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.fontSize = Math.round(size * 0.9) + 'px';
    el.style.setProperty('--fall', (2.0 + Math.random() * 1.8).toFixed(2) + 's');
    el.style.setProperty('--dx', Math.round((Math.random() - 0.5) * 160) + 'px');
    el.style.setProperty('--rot', ((Math.random() < 0.5 ? -1 : 1) * Math.round(160 + Math.random() * 420)) + 'deg');
    el.style.setProperty('--glow', (0.6 + Math.random() * 0.4).toFixed(2));
    el.addEventListener('animationend', () => { try { el.remove(); } catch (e) { /* ok */ } });
    box.appendChild(el);
  }

  function startSlotGemRain() {
    const box = els.slotGemFall;
    if (!box || slotGemRainTimer) return;
    stopSlotGemRain();
    box.hidden = false;
    for (let i = 0; i < 18; i += 1) {
      const id = setTimeout(() => { if (slotFxActive) slotSpawnGem(); }, i * 45 + Math.random() * 60);
      slotGemRainTimeouts.push(id);
    }
    slotGemRainTimer = setInterval(() => {
      if (!slotFxActive) return;
      const n = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i += 1) slotSpawnGem();
    }, 100);
  }

  function stopSlotGemRain() {
    if (slotGemRainTimer) { clearInterval(slotGemRainTimer); slotGemRainTimer = null; }
    for (const id of slotGemRainTimeouts) clearTimeout(id);
    slotGemRainTimeouts = [];
    if (els.slotGemFall) {
      els.slotGemFall.hidden = true;
      els.slotGemFall.textContent = '';
    }
  }

  function slotBellHit() {
    slotFxAudio('media/casino/wall-hit.mp3', { volume: 1 });
    slotFxAudio('media/casino/bell.mp3', { volume: 1 });
    for (let i = 0; i < 7; i += 1) slotSpawnFallBell();
    if (els.slotBellStage) {
      els.slotBellStage.classList.remove('hit');
      void els.slotBellStage.offsetWidth;
      els.slotBellStage.classList.add('hit');
    }
    if (els.slotFx) {
      els.slotFx.classList.remove('bell-hit');
      void els.slotFx.offsetWidth;
      els.slotFx.classList.add('bell-hit');
    }
  }

  // Колокол: висит в воздухе (без башни), раскачивается как колокол на башне
  // и бьётся о левую и правую стенки экрана — каждый удар озвучен звоном и глухим стуком.
  function runSlotBell() {
    const stage = els.slotBellStage;
    const pivot = els.slotBellPivot;
    const img = els.slotBellImg;
    if (!stage || !pivot || !img) return;
    stopSlotBellFx();
    stage.hidden = false;
    const W = window.innerWidth || 1280;
    const H = window.innerHeight || 720;
    const size = Math.max(150, Math.min(300, Math.round(Math.min(W, H) * 0.34)));
    img.style.width = size + 'px';
    img.style.height = size + 'px';
    const half = size / 2;
    const minX = half + 4;
    const maxX = Math.max(minX, W - half - 4);
    const y = Math.round(H * 0.4);
    let x = W / 2;
    let dir = 1;
    let phase = 0;
    let hitKick = 0;
    let hitDir = 1;
    let last = performance.now();
    const t0 = last;
    const travel = Math.max(160, maxX - minX);
    const speed = travel / 1.1;
    const total = 8200;
    slotFxAudio('media/casino/bell.mp3', { volume: 1 });
    pivot.style.transform = `translate3d(${x.toFixed(1)}px, ${y}px, 0) translate(-50%, 0) rotate(0deg)`;
    const frame = (now) => {
      if (!slotFxActive) {
        slotBellRaf = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const elapsed = now - t0;
      x += dir * speed * dt;
      phase += dt * (Math.PI * 2 / 0.78);
      hitKick = Math.max(0, hitKick - dt * 3.2);
      if (x >= maxX) {
        x = maxX;
        dir = -1;
        hitDir = -1;
        hitKick = 1;
        slotBellHit();
      } else if (x <= minX) {
        x = minX;
        dir = 1;
        hitDir = 1;
        hitKick = 1;
        slotBellHit();
      }
      const rot = Math.sin(phase) * 22 + hitKick * hitDir * 16;
      pivot.style.transform = `translate3d(${x.toFixed(1)}px, ${y}px, 0) translate(-50%, 0) rotate(${rot.toFixed(2)}deg)`;
      if (elapsed >= total) {
        slotBellRaf = null;
        closeSlotEffect();
        return;
      }
      slotBellRaf = requestAnimationFrame(frame);
    };
    slotBellRaf = requestAnimationFrame(frame);
  }

  function closeSlotEffect() {
    if (!els.slotFx) return;
    slotStopFalling();
    stopSlotBellFx();
    stopSlotGemRain();
    stopSlotFxAudios();
    document.body.classList.remove('slot-shake');
    if (els.slotBellStage) {
      els.slotBellStage.hidden = true;
      els.slotBellStage.classList.remove('hit');
    }
    const v = els.slotFxVideo;
    if (v) {
      try { v.pause(); } catch (e) { /* ok */ }
      v.onended = null;
      v.onloadedmetadata = null;
      v.ontimeupdate = null;
      v.classList.remove('alpha-fallback');
      v.removeAttribute('src');
      v.textContent = '';
      v.hidden = false;
      try { v.load(); } catch (e) { /* ok */ }
    }
    els.slotFx.hidden = true;
    els.slotFx.classList.remove('fruit', 'jackpot', 'bell', 'diamond', 'bell-hit', 'rainbow-glow');
    slotFxActive = false;
    initSlotMachine();
  }

  function openSlotEffect(kind) {
    if (!els.slotFx || !els.slotFxVideo) return;
    closeSlotEffect();
    const v = els.slotFxVideo;
    slotFxActive = true;
    els.slotFx.hidden = false;
    const cls = kind === 'jackpot' ? 'jackpot' : kind === 'bell' ? 'bell' : kind === 'diamond' ? 'diamond' : 'fruit';
    els.slotFx.classList.add(cls);
    v.textContent = '';
    if (kind === 'bell') {
      v.hidden = true;
      runSlotBell();
      return;
    }
    v.hidden = false;
    if (kind === 'jackpot') {
      const src = document.createElement('source');
      src.src = SLOT_JACKPOT_VIDEO;
      src.type = 'video/mp4';
      v.appendChild(src);
      document.body.classList.add('slot-shake');
      els.slotFx.classList.add('rainbow-glow');
      startSlotFalling();
    } else if (kind === 'diamond') {
      const s1 = document.createElement('source');
      s1.src = SLOT_DIAMOND_VIDEO.webm;
      s1.type = 'video/webm';
      const s2 = document.createElement('source');
      s2.src = SLOT_DIAMOND_VIDEO.mp4;
      s2.type = 'video/mp4';
      v.appendChild(s1);
      v.appendChild(s2);
    } else {
      const pick = SLOT_FRUIT_VIDEOS[Math.floor(Math.random() * SLOT_FRUIT_VIDEOS.length)] || SLOT_FRUIT_VIDEOS[0];
      const s1 = document.createElement('source');
      s1.src = pick.webm;
      s1.type = 'video/webm';
      const s2 = document.createElement('source');
      s2.src = pick.mp4;
      s2.type = 'video/mp4';
      v.appendChild(s1);
      v.appendChild(s2);
    }
    v.onloadedmetadata = () => {
      if (kind !== 'fruit' && kind !== 'diamond') return;
      const src = v.currentSrc || '';
      v.classList.toggle('alpha-fallback', /\.mp4(\?|$)/i.test(src));
    };
    if (kind === 'diamond') {
      let rainStarted = false;
      v.ontimeupdate = () => {
        if (rainStarted || !slotFxActive) return;
        if (v.currentTime >= SLOT_DIAMOND_RAIN_AT) {
          rainStarted = true;
          startSlotGemRain();
        }
      };
    }
    v.onended = () => { closeSlotEffect(); };
    v.volume = wheelVolume();
    v.muted = false;
    try { v.currentTime = 0; } catch (e) { /* ok */ }
    try { v.load(); } catch (e) { /* ok */ }
    const p = v.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (!slotFxActive) return;
        try { v.muted = true; v.play().catch(() => {}); } catch (e) { /* ok */ }
      });
    }
  }

  function slotAdminTrigger777() {
    if (!state.isAdmin) return;
    if (slotBusy) return;
    unlockAchievement('casino_777');
    slotSetStatic(['7', '7', '7']);
    if (els.slotResult) {
      els.slotResult.hidden = false;
      els.slotResult.textContent = '777 — ДЖЕКПОТ!';
    }
    openSlotEffect('jackpot');
  }

  function slotAdminTriggerDiamond() {
    if (!state.isAdmin) return;
    if (slotBusy) return;
    unlockAchievement('casino_diamond');
    slotSetStatic(['💎', '💎', '💎']);
    if (els.slotResult) {
      els.slotResult.hidden = false;
      els.slotResult.textContent = '💎 💎 💎 — АЛМАЗ! Редчайший выигрыш!';
    }
    openSlotEffect('diamond');
  }

  function slotAdminTriggerBell() {
    if (!state.isAdmin) return;
    if (slotBusy) return;
    unlockAchievement('casino_bell');
    slotSetStatic(['🔔', '🔔', '🔔']);
    if (els.slotResult) {
      els.slotResult.hidden = false;
      els.slotResult.textContent = '🔔 🔔 🔔 — КОЛОКОЛ!';
    }
    openSlotEffect('bell');
  }

  if (els.slotLever) els.slotLever.addEventListener('click', pullSlotLever);
  if (els.slotFx) els.slotFx.addEventListener('click', closeSlotEffect);
  if (els.slotAdmin777) els.slotAdmin777.addEventListener('click', slotAdminTrigger777);
  if (els.slotAdminDiamond) els.slotAdminDiamond.addEventListener('click', slotAdminTriggerDiamond);
  if (els.slotAdminBell) els.slotAdminBell.addEventListener('click', slotAdminTriggerBell);
  initSlotMachine();

  // ------------------------------------------------------------------ Проверка микрофона/камеры в настройках
  let callTestStream = null;

  function stopCallTest() {
    if (callTestStream) {
      try { callTestStream.getTracks().forEach((t) => t.stop()); } catch (e) { /* уже остановлены */ }
      callTestStream = null;
    }
    if (els.callTestVideo) {
      els.callTestVideo.srcObject = null;
      els.callTestVideo.hidden = true;
    }
  }

  function renderCallIceInfo() {
    if (!els.callIceInfo) return;
    const urls = (state.iceServers || []).flatMap((s) => (Array.isArray(s.urls) ? s.urls : [s.urls])).filter(Boolean);
    els.callIceInfo.textContent = urls.length ? urls.join(', ') : 'не заданы';
  }

  async function runCallTest() {
    stopCallTest();
    els.callTestStatus.hidden = false;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      els.callTestStatus.textContent = 'Браузер не поддерживает доступ к камере и микрофону.';
      return;
    }
    els.callTestStatus.textContent = 'Запрашиваю доступ…';
    try {
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
      } catch (e) {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      }
      callTestStream = stream;
      const hasAudio = stream.getAudioTracks().length > 0;
      const hasVideo = stream.getVideoTracks().length > 0;
      els.callTestVideo.srcObject = stream;
      els.callTestVideo.muted = true;
      els.callTestVideo.hidden = !hasVideo;
      if (hasVideo) els.callTestVideo.play().catch(() => {});
      els.callTestStatus.textContent = `Микрофон: ${hasAudio ? 'доступен' : 'нет'} · Камера: ${hasVideo ? 'доступна' : 'нет'}`;
    } catch (e) {
      els.callTestStatus.textContent = 'Доступ к микрофону и камере запрещён или устройства не найдены. Звонок возможен в режиме слушателя.';
    }
  }

  els.btnCallTest.addEventListener('click', runCallTest);

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (state.chessFullscreen && state.chess && !state.chessMinimized) { setChessFullscreen(false); return; }
    if (els.callVolMenu && !els.callVolMenu.hidden) { closeCallVolMenu(); return; }
    if (els.callPickModal && !els.callPickModal.hidden) { closeCallPicker(); return; }
    if (els.msgMenu && !els.msgMenu.hidden) { closeMessageMenu(); return; }
    if (els.chatMenu && !els.chatMenu.hidden) { closeChatMenu(); return; }
    if (els.forwardModal && !els.forwardModal.hidden) { closeForwardModal(); return; }
    if (circleRec) { stopCircleRecording(true); return; }
    if (voiceRec) { stopVoiceRecording(true); return; }
    if (state.editing) { cancelEditMessage(false); return; }
    if (els.slotFx && !els.slotFx.hidden) { closeSlotEffect(); return; }
    if (state.wheelEffectActive) return;

    if (els.imgViewer && !els.imgViewer.hidden) { closeImageViewer(); return; }
    if (els.emojiPanel && !els.emojiPanel.hidden) { setEmojiPanel(false); return; }
    if (els.membersModal && !els.membersModal.hidden) { closeGroupMembers(); return; }
    if (els.profileModal && !els.profileModal.hidden) { closeProfile(); return; }
    if (els.settingsModal && !els.settingsModal.hidden) closeSettings();
  });

  // ------------------------------------------------------------------ Старт

  upgradeSettingsTabs();
  loadCallUserVolumes();
  buildAccentRow();
  try {
    state.soundOn = localStorage.getItem(LS_SOUND) !== '0';
    state.badgeTitle = localStorage.getItem(LS_BADGE) !== '0';
    const nv = parseFloat(localStorage.getItem(LS_VOL_NOTIFY));
    const cv = parseFloat(localStorage.getItem(LS_VOL_CALL));
    const wv = parseFloat(localStorage.getItem(LS_VOL_WHEEL));
    state.notifyVolume = Number.isFinite(nv) ? Math.min(1, Math.max(0, nv)) : 1;
    state.callVolume = Number.isFinite(cv) ? Math.min(1, Math.max(0, cv)) : 1;
    state.wheelVolume = Number.isFinite(wv) ? Math.min(1, Math.max(0, wv)) : 1;
    state.ringOn = localStorage.getItem(LS_RING) !== '0';
    applyFontSize(localStorage.getItem(LS_FONT) || 'm');
    applyTheme(localStorage.getItem(LS_THEME) || 'dark', localStorage.getItem(LS_ACCENT) || 'blue');
    applyWallpaper(localStorage.getItem(LS_WALLPAPER) || '');
  } catch (e) {
    applyTheme('dark', 'blue');
    applyFontSize('m');
  }
  syncNotificationControls();
  syncSoundControls();
  setInterval(() => {
    if (!state.me) return;
    renderUsers();
    renderPeerHeader();
    refreshProfileIfOpen();
    if (chessSettingsOpen()) renderChessPane();
  }, 30000);

  setBgMode('auth');
  document.addEventListener('pointerdown', resumeBgVideo, { passive: true });
  document.addEventListener('keydown', resumeBgVideo);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) resumeBgVideo(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || !state.peer || !state.me) return;
    markRead(peerKey(state.peer));
  });
  window.addEventListener('focus', () => {
    if (!state.peer || !state.me || document.hidden) return;
    markRead(peerKey(state.peer));
  });

  startMascot();
  setAuthMode('login');
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }
  loadConfig().then(() => {
    renderCallIceInfo();
    const saved = localStorage.getItem(LS_TOKEN);
    if (saved) {
      state.token = saved;
      state.pendingAuth = true;
      setAuthBusy(true);
      connect({ type: 'auth', token: saved });
    }
  });
})();
