#!/usr/bin/env python3
"""кулебяка — мессенджер с личными чатами, группами и WebRTC-звонками.

Один процесс обслуживает и статические файлы, и WebSocket-сигналинг.
Запуск:  python server.py   (порт задаётся переменной окружения PORT, по умолчанию 8000)
"""
import asyncio
import base64
import email.message
import hashlib
import json
import os
import pathlib
import re
import secrets
import smtplib
import ssl
import time
from urllib.parse import unquote, urlparse

from websockets.asyncio.server import serve
from websockets.datastructures import Headers
from websockets.exceptions import ConnectionClosed
from websockets.http11 import Response

BASE_DIR = pathlib.Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "public"
DATA_DIR = pathlib.Path(os.environ.get("DATA_DIR") or (BASE_DIR / "data"))
DB_FILE = DATA_DIR / "db.json"
MAILBOX_FILE = DATA_DIR / "mailbox.json"

HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "8000"))

MAX_HISTORY = 300
MAX_STORED_MESSAGES = 5000
MAX_TEXT = 4000
MAX_GROUP_NAME = 40
MAX_BIO = 200
MAX_AVATAR_LEN = 120_000
MAX_UPLOAD_BYTES = 25 * 1024 * 1024
UPLOAD_DIR = DATA_DIR / "uploads"
UPLOAD_IMAGE_EXTS = {"png", "jpg", "jpeg", "gif", "webp", "bmp"}
UPLOAD_MEDIA_EXTS = {
    "webm": "video/webm",
    "ogg": "audio/ogg",
    "mp3": "audio/mpeg",
    "m4a": "audio/mp4",
    "mp4": "video/mp4",
    "wav": "audio/wav",
}
UPLOAD_EXT_PATTERN = r"(?:png|jpe?g|gif|webp|bmp|webm|ogg|mp3|m4a|mp4|wav|bin)"
UPLOAD_NAME_RE = re.compile(r"^[0-9a-f]{24}\." + UPLOAD_EXT_PATTERN + r"$")
UPLOAD_URL_RE = re.compile(r"^/uploads/[0-9a-f]{24}\." + UPLOAD_EXT_PATTERN + r"$")
UPLOAD_MIME = {"png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg", "gif": "image/gif", "webp": "image/webp", "bmp": "image/bmp"}
AVATAR_RE = re.compile(r"^data:image/(?:png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$")
USERNAME_DIGITS = 8
RESERVED_USERNAMES = {"mitols": "@42424242"}
# Каталог достижений: id -> название и условие (иконки и тексты интерфейса — на клиенте)
ACHIEVEMENTS = {
    "chess_win": {"title": "да похоже ты Магнус", "desc": "Выиграй в шахматах"},
    "chess_lose": {"title": "падение королевства", "desc": "Проиграй в шахматах"},
    "wheel_screamer": {"title": "ааа вырубай", "desc": "Выбей скример в колесе"},
    "wheel_close": {"title": "тьма", "desc": "Выбей конец сайта в колесе"},
    "wheel_elephant": {"title": "вы видите слона в комнате?", "desc": "Выбей слонов в колесе"},
    "wheel_spiders": {"title": "милые создания", "desc": "Выбей пауков в колесе"},
    "wheel_medusa": {"title": "а типа туса джуса?", "desc": "Выбей тусу медузу в колесе"},
    "wheel_cats": {"title": "мяу", "desc": "Выбей котиков в колесе"},
    "casino_777": {"title": "777", "desc": "Выбей 777 в Казинаке"},
    "casino_diamond": {"title": "лазурит?", "desc": "Выбей алмаз в Казинаке"},
    "casino_bell": {"title": "услышал господь нас", "desc": "Выбей колокол в Казинаке"},
    "messages_100": {"title": "основа развития человека", "desc": "Напиши 100 сообщений"},
    "first_friend": {"title": "не один на свете", "desc": "Добавь первого друга"},
    "first_group": {"title": "коллектив", "desc": "Создай первую группу"},
    "avatar_changed": {"title": "перевоплощение", "desc": "Смени аватарку"},
    "bio_written": {"title": "Автобиография", "desc": "Напиши описание в профиле"},
    "bukhich_win": {"title": "алкоголик", "desc": "Выиграй в drunk god"},
    "bukhich_lose": {"title": "потерянная душа", "desc": "Проиграй в drunk god"},
    "bukhich_overdose": {"title": "передоз", "desc": "Проиграй, выпив Overkill"},
    "bukhich_overkill": {"title": "Overkill", "desc": "Выиграй, заставив выпить Overkill mitols"},
    "bukhich_broke": {"title": "без гроша", "desc": "Потрать все деньги в drunk god"},
    "bukhich_milk": {"title": "эликсир силы", "desc": "Выпей Молоко"},
}
MIN_PASSWORD = 4
MAX_PASSWORD = 128
NAME_RE = re.compile(r"^[A-Za-zА-Яа-яЁё0-9 _.\-]{2,24}$")
GROUP_NAME_RE = re.compile(r"^[A-Za-zА-Яа-яЁё0-9 _.\-!?()]{2,40}$")
EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$")

CODE_TTL = 15 * 60
CODE_MAX_ATTEMPTS = 5
MAILBOX_MAX = 50

# SMTP: если SMTP_HOST задан (или заполнен smtp.json) — письма уходят по-настоящему (см. README).
def load_smtp_settings():
    """Настройки почты из необязательного файла smtp.json рядом с server.py.

    Файл удобнее переменных окружения: его можно отредактировать и перезапустить
    сервер, не возясь с окружением. Переменные окружения имеют приоритет.
    """
    cfg = {}
    for candidate in (BASE_DIR / "smtp.json", DATA_DIR / "smtp.json"):
        try:
            # utf-8-sig — чтобы файл, сохранённый Блокнотом с BOM, тоже читался
            with open(candidate, encoding="utf-8-sig") as fh:
                data = json.load(fh)
            if isinstance(data, dict):
                cfg = data
                break
        except (OSError, ValueError):
            continue
    return cfg


_smtp_cfg = load_smtp_settings()
SMTP_HOST = os.environ.get("SMTP_HOST", "").strip() or str(_smtp_cfg.get("host", "")).strip()
SMTP_USER = os.environ.get("SMTP_USER", "").strip() or str(_smtp_cfg.get("user", "")).strip()
SMTP_PASS = os.environ.get("SMTP_PASS", "") or str(_smtp_cfg.get("pass", ""))
SMTP_FROM = os.environ.get("SMTP_FROM", "").strip() or str(_smtp_cfg.get("from", "")).strip() or SMTP_USER or "noreply@localhost"
_ssl_default = "1" if _smtp_cfg.get("ssl", True) else "0"
SMTP_SSL_FLAG = os.environ.get("SMTP_SSL", _ssl_default) != "0"
SMTP_PORT = int(os.environ.get("SMTP_PORT") or _smtp_cfg.get("port") or ("465" if SMTP_SSL_FLAG else "587"))
MAIL_LOCAL_PORT = int(os.environ.get("MAIL_LOCAL_PORT", "8025"))
DEV_EMAIL = os.environ.get("DEV_EMAIL", "1") != "0"
# NotiSend, Brevo (ex-Sendinblue) и SMTP2GO: отправка писем по HTTPS API. Нужны на
# хостингах вроде Render, где исходящие SMTP-порты 25/465/587 заблокированы.
NOTISEND_API_TOKEN = (os.environ.get("NOTISEND_API_TOKEN", "").strip() or str(_smtp_cfg.get("notisend_api_token", "")).strip())
BREVO_API_KEY = (os.environ.get("BREVO_API_KEY", "").strip() or str(_smtp_cfg.get("brevo_api_key", "")).strip())
SMTP2GO_API_KEY = (os.environ.get("SMTP2GO_API_KEY", "").strip() or str(_smtp_cfg.get("smtp2go_api_key", "")).strip())
MAIL_SENDER_EMAIL = (os.environ.get("MAIL_SENDER_EMAIL", "").strip() or SMTP_FROM)

# Ключи Brevo всегда начинаются с "xkeysib-". Если в BREVO_API_KEY лежит что-то
# другое (частая ошибка — туда вставляют токен NotiSend), считаем это токеном NotiSend.
if not NOTISEND_API_TOKEN and BREVO_API_KEY and not BREVO_API_KEY.startswith("xkeysib-"):
    NOTISEND_API_TOKEN = BREVO_API_KEY
    BREVO_API_KEY = ""

if NOTISEND_API_TOKEN:
    MAIL_MODE = "notisend"
elif SMTP2GO_API_KEY:
    MAIL_MODE = "smtp2go"
elif BREVO_API_KEY:
    MAIL_MODE = "brevo"
elif SMTP_HOST and SMTP_USER and SMTP_PASS:
    MAIL_MODE = "smtp"
else:
    if SMTP_HOST and not (SMTP_USER and SMTP_PASS):
        print("[mail] smtp.json: не заполнены логин или пароль приложения — писем наружу не будет, работает локальный ящик", flush=True)
    MAIL_MODE = "local" if DEV_EMAIL else "disabled"

CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".ico": "image/x-icon",
    ".webmanifest": "application/manifest+json",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".mp3": "audio/mpeg",
    ".ogg": "audio/ogg",
    ".wav": "audio/wav",
    ".m4a": "audio/mp4",
    ".woff2": "font/woff2",
    ".txt": "text/plain; charset=utf-8",
}
DEFAULT_TYPE = "application/octet-stream"


# --------------------------------------------------------------------------- БД

# На бесплатном хостинге (Render) диск эфемерный, поэтому состояние можно хранить
# в Postgres: если задана переменная DATABASE_URL, вся база (один JSON-документ)
# читается и пишется туда, а локальный data/db.json остаётся запасным вариантом.
DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
_pg_conn = None


def _pg_connect():
    global _pg_conn
    if _pg_conn is None or _pg_conn.closed:
        import psycopg

        _pg_conn = psycopg.connect(DATABASE_URL, autocommit=True, connect_timeout=10)
        with _pg_conn.cursor() as cur:
            cur.execute("CREATE TABLE IF NOT EXISTS state (id integer PRIMARY KEY, data text NOT NULL)")
            cur.execute(
                "CREATE TABLE IF NOT EXISTS uploads ("
                "id text PRIMARY KEY, data bytea NOT NULL, size integer NOT NULL, created bigint NOT NULL)"
            )
    return _pg_conn


def _pg_load():
    try:
        conn = _pg_connect()
        with conn.cursor() as cur:
            cur.execute("SELECT data FROM state WHERE id = 1")
            row = cur.fetchone()
        if row and row[0]:
            return json.loads(row[0])
    except Exception as exc:  # noqa: BLE001 — база может быть временно недоступна
        print(f"[db] не удалось прочитать состояние из Postgres: {exc}", flush=True)
    return None


def _pg_save(text):
    conn = _pg_connect()
    with conn.cursor() as cur:
        cur.execute(
            "INSERT INTO state (id, data) VALUES (1, %s) "
            "ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data",
            (text,),
        )


def _pg_upload_save(fname, raw):
    conn = _pg_connect()
    with conn.cursor() as cur:
        cur.execute(
            "INSERT INTO uploads (id, data, size, created) VALUES (%s, %s, %s, %s) "
            "ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, size = EXCLUDED.size, created = EXCLUDED.created",
            (fname, raw, len(raw), int(time.time())),
        )


def _pg_upload_load(fname):
    conn = _pg_connect()
    with conn.cursor() as cur:
        cur.execute("SELECT data FROM uploads WHERE id = %s", (fname,))
        row = cur.fetchone()
    if not row or row[0] is None:
        return None
    return bytes(row[0])


def normalize_db(data):
    if isinstance(data, dict) and isinstance(data.get("users"), dict) and isinstance(data.get("messages"), list):
        data.setdefault("groups", {})
        if not isinstance(data["groups"], dict):
            data["groups"] = {}
        data.setdefault("pending", {})
        if not isinstance(data["pending"], dict):
            data["pending"] = {}
        data.setdefault("chess", {})
        if not isinstance(data["chess"], dict):
            data["chess"] = {}
        return data
    return None


def load_db():
    if DATABASE_URL:
        data = normalize_db(_pg_load())
        if data is not None:
            return data
    try:
        with open(DB_FILE, encoding="utf-8") as fh:
            data = normalize_db(json.load(fh))
        if data is not None:
            return data
    except (OSError, ValueError):
        pass
    return {"users": {}, "messages": [], "groups": {}, "pending": {}, "chess": {}}


db = load_db()


def save_db():
    text = json.dumps(db, ensure_ascii=False)
    if DATABASE_URL:
        try:
            _pg_save(text)
            return
        except Exception as exc:  # noqa: BLE001
            print(f"[db] не удалось сохранить состояние в Postgres: {exc}", flush=True)
    try:
        DATA_DIR.mkdir(parents=True, exist_ok=True)
        tmp = DB_FILE.with_suffix(".tmp")
        tmp.write_text(text, encoding="utf-8")
        tmp.replace(DB_FILE)
    except OSError as exc:
        print(f"[db] не удалось сохранить db.json: {exc}", flush=True)


def hash_password(password, salt=None):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), bytes.fromhex(salt), 120_000).hex()
    return f"{salt}${digest}"


def verify_password(password, stored):
    try:
        salt, digest = stored.split("$", 1)
        expected = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), bytes.fromhex(salt), 120_000).hex()
    except (ValueError, TypeError):
        return False
    return secrets.compare_digest(expected, digest)


def find_user_key(name):
    return name.strip().casefold()


def find_user_by_email(email_addr):
    target = email_addr.strip().casefold()
    for entry in db["users"].values():
        if (entry.get("email") or "").casefold() == target and target:
            return entry
    return None


def email_taken(email_addr):
    return find_user_by_email(email_addr) is not None


def find_user_by_username(username):
    target = str(username or "").strip().casefold()
    if target and not target.startswith("@"):
        target = "@" + target
    if not target or target == "@":
        return None
    for entry in db["users"].values():
        if (entry.get("username") or "").casefold() == target:
            return entry
    return None


def gen_username():
    reserved = set(RESERVED_USERNAMES.values())
    for _ in range(200):
        uname = "@" + "".join(str(secrets.randbelow(10)) for _ in range(USERNAME_DIGITS))
        if uname in reserved:
            continue
        if find_user_by_username(uname) is None:
            return uname
    return "@" + secrets.token_hex(4)


def ensure_usernames():
    """Выдаёт @username всем пользователям без него; @42424242 закреплён за mitols."""
    changed = False
    for key, entry in db["users"].items():
        target = RESERVED_USERNAMES.get(key)
        if target and (entry.get("username") or "").casefold() != target.casefold():
            other = find_user_by_username(target)
            if other is not None and other is not entry:
                other["username"] = ""
            entry["username"] = target
            changed = True
    for entry in db["users"].values():
        uname = str(entry.get("username") or "").strip()
        if not uname.startswith("@") or len(uname) < 2:
            entry["username"] = gen_username()
            changed = True
        entry.setdefault("bio", "")
        if not isinstance(entry.get("friends"), list):
            entry["friends"] = []
            changed = True
        for field in ("friendRequests", "friendOut"):
            if not isinstance(entry.get(field), list):
                entry[field] = []
                changed = True
        if not isinstance(entry.get("achievements"), dict):
            entry["achievements"] = {}
            changed = True
    if changed:
        save_db()
        print("[db] юзернеймы пользователей обновлены", flush=True)


ensure_usernames()


def friend_usernames(entry):
    """Список юзернеймов друзей, отфильтрованный по существующим пользователям."""
    known = {e.get("username") for e in db["users"].values() if e.get("username")}
    out = []
    for uname in entry.get("friends", []) or []:
        if uname in known and uname not in out:
            out.append(uname)
    return out


def is_friend_of(entry, other):
    """Проверяет, что other — подтверждённый друг entry."""
    if not isinstance(entry, dict) or not isinstance(other, dict) or other is entry:
        return False
    uname = other.get("username") or ""
    return bool(uname) and uname in (entry.get("friends") or [])


def friend_requests_for(entry):
    """Входящие заявки в друзья: [{'username', 'name', 'avatar', 'bio'}]."""
    friends = set(entry.get("friends") or [])
    out = []
    seen = set()
    for uname in entry.get("friendRequests", []) or []:
        target = find_user_by_username(uname)
        if target is None or target is entry:
            continue
        tu = target.get("username") or ""
        if not tu or tu in friends or tu in seen:
            continue
        seen.add(tu)
        out.append({"username": tu, "name": target["name"], "avatar": target.get("avatar", ""), "bio": target.get("bio", "")})
    return out


def friend_out_for(entry):
    """Юзернеймы, которым я отправил(а) заявку и жду ответа."""
    friends = set(entry.get("friends") or [])
    out = []
    for uname in entry.get("friendOut", []) or []:
        target = find_user_by_username(uname)
        if target is None or target is entry:
            continue
        tu = target.get("username") or ""
        if tu and tu not in friends and tu not in out:
            out.append(tu)
    return out


def friend_requests_payload(entry):
    return {"type": "friend_requests_updated", "requests": friend_requests_for(entry), "outgoing": friend_out_for(entry)}


def blocked_list(entry):
    """Юзернеймы, которых пользователь заблокировал."""
    if not isinstance(entry, dict):
        return []
    lst = entry.get("blocked")
    if not isinstance(lst, list):
        lst = []
        entry["blocked"] = lst
    return lst


def blocked_names(entry):
    """Имена заблокированных пользователей (для интерфейса)."""
    out = []
    for uname in blocked_list(entry):
        target = find_user_by_username(uname)
        if target is not None and target["name"] not in out:
            out.append(target["name"])
    return out


def blocked_between(name_a, name_b):
    """True, если хотя бы один из двоих заблокировал другого."""
    if not name_a or not name_b or name_a == name_b:
        return False
    a = db["users"].get(find_user_key(name_a))
    b = db["users"].get(find_user_key(name_b))
    if a is None or b is None:
        return False
    ua = a.get("username") or ""
    ub = b.get("username") or ""
    if not ua or not ub:
        return False
    return ub in blocked_list(a) or ua in blocked_list(b)


def archived_list(entry):
    """Ключи чатов в архиве пользователя ('u:Имя' или 'g:gid')."""
    if not isinstance(entry, dict):
        return []
    lst = entry.get("archived")
    if not isinstance(lst, list):
        lst = []
        entry["archived"] = lst
    return lst


# ------------------------------------------------------------------------ Почта


def ensure_mailbox():
    try:
        with open(MAILBOX_FILE, encoding="utf-8") as fh:
            data = json.load(fh)
        if isinstance(data, list):
            return data
    except (OSError, ValueError):
        pass
    return []


def save_mailbox(items):
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    tmp = MAILBOX_FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps(items, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(MAILBOX_FILE)


def build_email(to_addr, subject, body):
    msg = email.message.EmailMessage()
    msg["From"] = SMTP_FROM
    msg["To"] = to_addr
    msg["Subject"] = subject
    msg.set_content(body)
    return msg


def write_local_mail(to_addr, subject, body):
    items = ensure_mailbox()
    items.append(
        {
            "to": to_addr,
            "from": SMTP_FROM,
            "subject": subject,
            "body": body,
            "ts": int(time.time() * 1000),
        }
    )
    del items[:-MAILBOX_MAX]
    save_mailbox(items)


def send_via_smtp(to_addr, subject, body):
    msg = build_email(to_addr, subject, body)
    if SMTP_SSL_FLAG:
        context = ssl.create_default_context()
        with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, timeout=15, context=context) as server:
            if SMTP_USER:
                server.login(SMTP_USER, SMTP_PASS)
            server.send_message(msg)
    else:
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=15) as server:
            server.starttls(context=ssl.create_default_context())
            if SMTP_USER:
                server.login(SMTP_USER, SMTP_PASS)
            server.send_message(msg)


_BREVO_SENDER = {"checked_at": 0.0, "email": ""}


def brevo_effective_sender():
    """Адрес отправителя для Brevo: заданный в настройках, если он подтверждён в аккаунте,
    иначе первый активный (verified) отправитель. Результат кешируется на 5 минут."""
    now = time.time()
    if now - _BREVO_SENDER["checked_at"] < 300 and _BREVO_SENDER["email"]:
        return _BREVO_SENDER["email"]
    chosen = ""
    try:
        import urllib.request

        req = urllib.request.Request(
            "https://api.brevo.com/v3/senders",
            headers={"api-key": BREVO_API_KEY, "Accept": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=10) as resp:
            sd = json.loads(resp.read().decode("utf-8"))
        active = [
            s.get("email")
            for s in (sd.get("senders") or [])
            if isinstance(s, dict) and s.get("active") and s.get("email")
        ]
        if MAIL_SENDER_EMAIL in active:
            chosen = MAIL_SENDER_EMAIL
        elif active:
            chosen = active[0]
    except Exception:  # noqa: BLE001 — при сбое остаёмся на адресе из настроек
        pass
    if chosen:
        _BREVO_SENDER["checked_at"] = now
        _BREVO_SENDER["email"] = chosen
        return chosen
    return MAIL_SENDER_EMAIL


def send_via_brevo(to_addr, subject, body):
    """Отправка письма через HTTPS API Brevo (работает там, где SMTP-порты закрыты)."""
    import urllib.error
    import urllib.request

    payload = json.dumps(
        {
            "sender": {"name": "кулебяка", "email": brevo_effective_sender()},
            "to": [{"email": to_addr}],
            "subject": subject,
            "textContent": body,
        },
        ensure_ascii=False,
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=payload,
        method="POST",
        headers={
            "api-key": BREVO_API_KEY,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            if resp.status not in (200, 201, 202):
                raise RuntimeError(f"Brevo HTTP {resp.status}")
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = ""
        try:
            detail = exc.read().decode("utf-8", "replace")[:400]
        except Exception:  # noqa: BLE001
            pass
        raise RuntimeError(f"Brevo HTTP {exc.code}: {detail}") from exc


LAST_MAIL_ERROR = ""


def send_via_smtp2go(to_addr, subject, body):
    """Отправка письма через HTTPS API SMTP2GO (free-тариф: 1000 писем в месяц)."""
    import urllib.error
    import urllib.request

    payload = json.dumps(
        {
            "api_key": SMTP2GO_API_KEY,
            "sender": MAIL_SENDER_EMAIL,
            "to": [to_addr],
            "subject": subject,
            "text_body": body,
        },
        ensure_ascii=False,
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://api.smtp2go.com/v3/email/send",
        data=payload,
        method="POST",
        headers={"Content-Type": "application/json", "Accept": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = ""
        try:
            detail = exc.read().decode("utf-8", "replace")[:400]
        except Exception:  # noqa: BLE001
            pass
        raise RuntimeError(f"SMTP2GO HTTP {exc.code}: {detail}") from exc
    result = data.get("data") if isinstance(data, dict) else None
    if isinstance(result, dict) and int(result.get("succeeded", 0)) >= 1:
        return data
    raise RuntimeError(f"SMTP2GO: {json.dumps(data, ensure_ascii=False)[:400]}")


def send_via_notisend(to_addr, subject, body):
    """Отправка письма через HTTPS API NotiSend (бесплатный тариф — база до 200 адресов)."""
    import urllib.error
    import urllib.request

    payload = json.dumps(
        {
            "from_email": MAIL_SENDER_EMAIL,
            "from_name": "кулебяка",
            "to": to_addr,
            "subject": subject,
            "text": body,
        },
        ensure_ascii=False,
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://api.notisend.ru/v1/email/messages",
        data=payload,
        method="POST",
        headers={
            "Authorization": f"Bearer {NOTISEND_API_TOKEN}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            data = json.loads(resp.read().decode("utf-8") or "{}")
    except urllib.error.HTTPError as exc:
        detail = ""
        try:
            detail = exc.read().decode("utf-8", "replace")[:400]
        except Exception:  # noqa: BLE001
            pass
        raise RuntimeError(f"NotiSend HTTP {exc.code}: {detail}") from exc
    if isinstance(data, dict) and data.get("id") is not None:
        return data
    raise RuntimeError(f"NotiSend: {json.dumps(data, ensure_ascii=False)[:400]}")


async def deliver_email(to_addr, subject, body):
    global LAST_MAIL_ERROR
    if MAIL_MODE == "notisend":
        for attempt in range(2):
            try:
                await asyncio.to_thread(send_via_notisend, to_addr, subject, body)
                LAST_MAIL_ERROR = ""
                return True
            except Exception as exc:  # noqa: BLE001 — сеть/API NotiSend
                LAST_MAIL_ERROR = f"NotiSend: {exc}"
                print(f"[mail] ошибка отправки (NotiSend) {to_addr}: {exc}", flush=True)
                if attempt == 0:
                    await asyncio.sleep(1.0)
        return False
    if MAIL_MODE == "smtp2go":
        for attempt in range(2):
            try:
                await asyncio.to_thread(send_via_smtp2go, to_addr, subject, body)
                LAST_MAIL_ERROR = ""
                return True
            except Exception as exc:  # noqa: BLE001 — сеть/API SMTP2GO
                LAST_MAIL_ERROR = f"SMTP2GO: {exc}"
                print(f"[mail] ошибка отправки (SMTP2GO) {to_addr}: {exc}", flush=True)
                if attempt == 0:
                    await asyncio.sleep(1.0)
        return False
    if MAIL_MODE == "brevo":
        for attempt in range(2):
            try:
                await asyncio.to_thread(send_via_brevo, to_addr, subject, body)
                LAST_MAIL_ERROR = ""
                return True
            except Exception as exc:  # noqa: BLE001 — сеть/API Brevo
                LAST_MAIL_ERROR = f"Brevo: {exc}"
                print(f"[mail] ошибка отправки (Brevo) {to_addr}: {exc}", flush=True)
                if attempt == 0:
                    await asyncio.sleep(1.0)
        return False
    if MAIL_MODE == "smtp":
        for attempt in range(2):
            try:
                await asyncio.to_thread(send_via_smtp, to_addr, subject, body)
                LAST_MAIL_ERROR = ""
                return True
            except Exception as exc:  # noqa: BLE001 — сеть/авторизация SMTP
                LAST_MAIL_ERROR = f"SMTP: {exc}"
                print(f"[mail] ошибка отправки {to_addr}: {exc}", flush=True)
                if attempt == 0:
                    await asyncio.sleep(1.0)
        return False
    write_local_mail(to_addr, subject, body)
    LAST_MAIL_ERROR = ""
    return True


def db_diag():
    """Состояние хранилища (используется ли Postgres и отвечает ли он)."""
    info = {"database_url_set": bool(DATABASE_URL)}
    if not DATABASE_URL:
        info["ok"] = None
        return info
    try:
        conn = _pg_connect()
        with conn.cursor() as cur:
            cur.execute("SELECT count(*) FROM state")
            info["rows"] = cur.fetchone()[0]
        info["ok"] = True
    except Exception as exc:  # noqa: BLE001
        info["ok"] = False
        info["error"] = f"{type(exc).__name__}: {exc}"
    return info


def smtp_diag():
    """Проверка настроек почты без отправки письма (для диагностики на хостинге)."""
    import socket

    if MAIL_MODE == "notisend":
        return {"mode": "notisend", "token_len": len(NOTISEND_API_TOKEN), "sender": MAIL_SENDER_EMAIL,
                "db": db_diag(), "last_mail_error": LAST_MAIL_ERROR, "ok": bool(NOTISEND_API_TOKEN)}

    if MAIL_MODE == "smtp2go":
        info = {"mode": "smtp2go", "api_key_len": len(SMTP2GO_API_KEY), "sender": MAIL_SENDER_EMAIL,
                "db": db_diag(), "last_mail_error": LAST_MAIL_ERROR, "ok": bool(SMTP2GO_API_KEY)}
        return info

    if MAIL_MODE == "brevo":
        info = {"mode": "brevo", "api_key_len": len(BREVO_API_KEY), "sender": MAIL_SENDER_EMAIL,
                "db": db_diag(), "last_mail_error": LAST_MAIL_ERROR}
        try:
            info["sender_effective"] = brevo_effective_sender()
            import urllib.error
            import urllib.request

            req = urllib.request.Request(
                "https://api.brevo.com/v3/account",
                headers={"api-key": BREVO_API_KEY, "Accept": "application/json"},
            )
            with urllib.request.urlopen(req, timeout=15) as resp:
                acc = json.loads(resp.read().decode("utf-8"))
            info["ok"] = True
            info["account_email"] = acc.get("email")
            plan = acc.get("plan")
            info["plan"] = plan[0].get("type") if isinstance(plan, list) and plan else plan
            senders = acc.get("senders")
            if isinstance(senders, list):
                info["senders"] = [s.get("email") for s in senders if isinstance(s, dict)]
            try:
                s_req = urllib.request.Request(
                    "https://api.brevo.com/v3/senders",
                    headers={"api-key": BREVO_API_KEY, "Accept": "application/json"},
                )
                with urllib.request.urlopen(s_req, timeout=15) as s_resp:
                    sd = json.loads(s_resp.read().decode("utf-8"))
                sl = sd.get("senders") if isinstance(sd, dict) else None
                if isinstance(sl, list):
                    info["senders_status"] = [
                        {"email": s.get("email"), "active": s.get("active")} for s in sl if isinstance(s, dict)
                    ]
            except Exception as exc:  # noqa: BLE001 — список отправителей не критичен для диагностики
                info["senders_error"] = f"{type(exc).__name__}: {exc}"
            try:
                ev_req = urllib.request.Request(
                    "https://api.brevo.com/v3/smtp/statistics/events?limit=10",
                    headers={"api-key": BREVO_API_KEY, "Accept": "application/json"},
                )
                with urllib.request.urlopen(ev_req, timeout=15) as ev_resp:
                    ev = json.loads(ev_resp.read().decode("utf-8"))
                events = ev.get("events") if isinstance(ev, dict) else None
                if isinstance(events, list):
                    info["events"] = [
                        {k: e.get(k) for k in ("email", "event", "reason", "subject", "date") if e.get(k) is not None}
                        for e in events[:10] if isinstance(e, dict)
                    ]
            except Exception as exc:  # noqa: BLE001 — журнал не критичен для диагностики
                info["events_error"] = f"{type(exc).__name__}: {exc}"
        except urllib.error.HTTPError as exc:
            detail = ""
            try:
                detail = exc.read().decode("utf-8", "replace")[:300]
            except Exception:  # noqa: BLE001
                pass
            info["ok"] = False
            info["error"] = f"HTTP {exc.code}: {detail}"
        except Exception as exc:  # noqa: BLE001
            info["ok"] = False
            info["error"] = f"{type(exc).__name__}: {exc}"
        return info

    info = {
        "mode": MAIL_MODE,
        "host": SMTP_HOST,
        "port": SMTP_PORT,
        "ssl": SMTP_SSL_FLAG,
        "user": SMTP_USER,
        "from": SMTP_FROM,
        "pass_len": len(SMTP_PASS),
        "db": db_diag(),
        "last_mail_error": LAST_MAIL_ERROR,
    }
    if MAIL_MODE != "smtp":
        info["ok"] = False
        info["error"] = "SMTP не настроен"
        return info
    # 1) что резолвится и доступен ли порт по каждому адресу (IPv4/IPv6)
    try:
        infos = socket.getaddrinfo(SMTP_HOST, SMTP_PORT, proto=socket.IPPROTO_TCP)
        info["dns"] = [
            {"family": "IPv6" if i[0] == socket.AF_INET6 else "IPv4", "addr": i[4][0]} for i in infos
        ]
        attempts = []
        for fam, _, _, _, sockaddr in infos[:4]:
            try:
                with socket.socket(fam, socket.SOCK_STREAM) as s:
                    s.settimeout(8)
                    s.connect(sockaddr)
                    attempts.append({"addr": sockaddr[0], "ok": True})
            except Exception as exc:  # noqa: BLE001
                attempts.append({"addr": sockaddr[0], "ok": False, "error": f"{type(exc).__name__}: {exc}"})
        info["tcp"] = attempts
    except Exception as exc:  # noqa: BLE001
        info["dns_error"] = f"{type(exc).__name__}: {exc}"
    # 2) доступен ли вообще исходящий HTTPS (порт 443) с хостинга
    try:
        import urllib.request

        with urllib.request.urlopen("https://api.brevo.com/v3/account", timeout=10) as resp:
            info["https_443"] = resp.status
    except Exception as exc:  # noqa: BLE001
        info["https_443"] = f"{type(exc).__name__}: {exc}"
    try:
        context = ssl.create_default_context()
        if SMTP_SSL_FLAG:
            with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, timeout=20, context=context) as server:
                server.ehlo()
                if SMTP_USER:
                    server.login(SMTP_USER, SMTP_PASS)
        else:
            with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=20) as server:
                server.ehlo()
                server.starttls(context=context)
                server.ehlo()
                if SMTP_USER:
                    server.login(SMTP_USER, SMTP_PASS)
        info["ok"] = True
    except Exception as exc:  # noqa: BLE001
        info["ok"] = False
        info["error"] = f"{type(exc).__name__}: {exc}"
    return info


def mail_body(code, name):
    return (
        "Здравствуйте!\n\n"
        f"Ваш код подтверждения почты для «кулебяка»: {code}\n\n"
        "Введите эти цифры в приложении «кулебяка», чтобы подтвердить, что почта ваша.\n"
        "Код действует 15 минут. Если вы не регистрировались — просто проигнорируйте письмо.\n"
    )


def make_code():
    return f"{secrets.randbelow(900000) + 100000:06d}"


def pending_key(email_addr):
    return email_addr.strip().casefold()


def purge_expired_pending():
    now = time.time()
    for key, rec in list(db["pending"].items()):
        if now > rec["expires"]:
            db["pending"].pop(key, None)


# --------------------------------------------------------------- Состояние сети

connections = {}  # каноническое имя -> websocket
conn_users = {}  # websocket -> каноническое имя
active_calls = {}  # callId -> {"caller": name, "callee": name}
group_calls = {}  # (groupId, callId) -> {"joined": set(), "invited": set(), "media": str}


def public_users():
    users = [
        {
            "name": entry["name"],
            "username": entry.get("username", ""),
            "online": entry["name"] in connections,
            "lastSeen": int(entry.get("lastSeen", 0) or 0),
            "bio": entry.get("bio", ""),
            "avatar": entry.get("avatar", ""),
            "admin": is_admin_entry(entry),
            "achievements": dict(entry.get("achievements") or {}),
            "badges": badges_list(entry),
        }
        for entry in db["users"].values()
    ]
    users.sort(key=lambda u: (not u["online"], u["name"].casefold()))
    return users


def public_groups(user=None):
    """Группы, видимые пользователю: только те, в которых он состоит (если user не задан — все)."""
    out = []
    for gid, g in db["groups"].items():
        if user is not None and user not in (g.get("members") or []):
            continue
        out.append(
            {
                "id": gid,
                "name": g["name"],
                "members": g["members"],
                "created": g.get("created", 0),
                "createdBy": g.get("createdBy", ""),
            }
        )
    out.sort(key=lambda g: g["name"].casefold())
    return out


def send_json_nowait(ws, data):
    """Планирует отправку JSON, не дожидаясь результата (используется в рассылках)."""
    async def _send():
        try:
            await ws.send(json.dumps(data, ensure_ascii=False))
        except ConnectionClosed:
            pass

    asyncio.create_task(_send())


def notify_user(name, payload):
    """Отправляет сообщение пользователю, если он сейчас онлайн."""
    ws_u = connections.get(name)
    if ws_u is not None:
        send_json_nowait(ws_u, payload)


async def send_json(ws, data):
    try:
        await ws.send(json.dumps(data, ensure_ascii=False))
    except ConnectionClosed:
        pass


async def broadcast_users(payload):
    raw = json.dumps(payload, ensure_ascii=False)
    for ws in list(connections.values()):
        try:
            await ws.send(raw)
        except ConnectionClosed:
            pass


async def broadcast_presence():
    await broadcast_users({"type": "presence_update", "users": public_users()})


def unread_counts_for(name):
    """Непрочитанные сообщения пользователя: {'u:Имя': n, 'g:gid': n}."""
    counts = {}
    for m in db["messages"]:
        if not isinstance(m, dict) or m.get("system"):
            continue
        frm = m.get("from")
        if frm == name:
            continue
        rb = m.get("readBy") or []
        if name in rb:
            continue
        gid = m.get("groupId")
        if gid:
            grp = db["groups"].get(gid)
            if not grp or name not in (grp.get("members") or []):
                continue
            key = "g:" + str(gid)
        else:
            if m.get("to") != name:
                continue
            key = "u:" + str(frm)
        counts[key] = counts.get(key, 0) + 1
    return counts


def award_achievement(entry, aid):
    """Выдаёт достижение пользователю (если ещё не выдано). Возвращает True при выдаче."""
    if not isinstance(entry, dict) or aid not in ACHIEVEMENTS:
        return False
    ach = entry.get("achievements")
    if not isinstance(ach, dict):
        ach = {}
        entry["achievements"] = ach
    if aid in ach:
        return False
    ach[aid] = int(time.time() * 1000)
    return True


MAX_NAME_BADGES = 1


def badges_list(entry):
    """Достижения, которые пользователь выбрал показывать значками рядом с ником (только полученные)."""
    if not isinstance(entry, dict):
        return []
    ach = entry.get("achievements") if isinstance(entry.get("achievements"), dict) else {}
    raw = entry.get("badges")
    if not isinstance(raw, list):
        return []
    out = []
    for aid in raw:
        if isinstance(aid, str) and aid in ACHIEVEMENTS and aid in ach and aid not in out:
            out.append(aid)
        if len(out) >= MAX_NAME_BADGES:
            break
    return out


async def handle_achievement(ws, me, msg):
    entry = db["users"].get(find_user_key(me))
    aid = str(msg.get("id") or "")
    if entry is None or aid not in ACHIEVEMENTS:
        return
    if award_achievement(entry, aid):
        save_db()
        await send_json(ws, {"type": "achievement_unlocked", "id": aid, "ts": entry["achievements"][aid]})
        await broadcast_presence()


async def handle_set_badges(ws, me, msg):
    """Пользователь выбирает, какие из полученных достижений показывать значками у ника."""
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        return
    raw = msg.get("ids")
    if not isinstance(raw, list):
        raw = []
    ach = entry.get("achievements") if isinstance(entry.get("achievements"), dict) else {}
    picked = []
    for aid in raw:
        if isinstance(aid, str) and aid in ACHIEVEMENTS and aid in ach and aid not in picked:
            picked.append(aid)
        if len(picked) >= MAX_NAME_BADGES:
            break
    entry["badges"] = picked
    save_db()
    await send_json(ws, {"type": "badges_updated", "badges": list(picked)})
    await broadcast_presence()


async def send_welcome(ws, entry):
    await send_json(
        ws,
        {
            "type": "welcome",
            "me": entry["name"],
            "email": entry.get("email", ""),
            "token": entry["token"],
            "profile": {
                "name": entry["name"],
                "username": entry.get("username", ""),
                "email": entry.get("email", ""),
                "bio": entry.get("bio", ""),
                "avatar": entry.get("avatar", ""),
            },
            "friends": friend_usernames(entry),
            "friendRequests": friend_requests_for(entry),
            "friendOut": friend_out_for(entry),
            "users": public_users(),
            "groups": public_groups(entry["name"]),
            "unread": unread_counts_for(entry["name"]),
            "achievements": dict(entry.get("achievements") or {}),
            "badges": badges_list(entry),
            "blocked": blocked_names(entry),
            "archived": list(archived_list(entry)),
            "chessGames": chess_games_for(entry["name"]),
            "admin": is_admin_entry(entry),
        },
    )


# --------------------------------------------------------------------- Авторизация


async def bind_connection(ws, entry):
    name = entry["name"]
    old = connections.get(name)
    if old is not None and old is not ws:
        connections[name] = ws
        await send_json(old, {"type": "auth_error", "error": "kicked"})
        await old.close(4000, "another device")
    else:
        connections[name] = ws
    conn_users[ws] = name


async def finish_verified_registration(ws, rec):
    name = rec["name"]
    key = find_user_key(name)
    if key in db["users"]:
        await send_json(ws, {"type": "auth_error", "error": "name_taken"})
        return None
    entry = {
        "name": name,
        "username": RESERVED_USERNAMES.get(key) or gen_username(),
        "email": rec["email"],
        "hash": hash_password(rec["password"]),
        "token": secrets.token_urlsafe(32),
        "created": int(time.time()),
        "bio": "",
        "avatar": "",
        "friends": [],
        "friendRequests": [],
        "friendOut": [],
    }
    db["users"][key] = entry
    db["pending"].pop(rec["email_cf"], None)
    save_db()
    await bind_connection(ws, entry)
    await send_welcome(ws, entry)
    await broadcast_presence()
    return entry["name"]


async def handle_auth(ws, msg):
    kind = msg.get("type")

    if kind == "register-start":
        name = str(msg.get("name", "")).strip()
        email_addr = str(msg.get("email", "")).strip().lower()
        password = str(msg.get("password", ""))
        if not NAME_RE.match(name):
            await send_json(ws, {"type": "auth_error", "error": "bad_name"})
            return None
        if not EMAIL_RE.match(email_addr) or len(email_addr) > 254:
            await send_json(ws, {"type": "auth_error", "error": "bad_email"})
            return None
        if not (MIN_PASSWORD <= len(password) <= MAX_PASSWORD):
            await send_json(ws, {"type": "auth_error", "error": "weak_password"})
            return None
        if find_user_key(name) in db["users"]:
            await send_json(ws, {"type": "auth_error", "error": "name_taken"})
            return None
        if email_taken(email_addr):
            await send_json(ws, {"type": "auth_error", "error": "email_taken"})
            return None
        purge_expired_pending()
        code = make_code()
        db["pending"][pending_key(email_addr)] = {
            "name": name,
            "email": email_addr,
            "email_cf": pending_key(email_addr),
            "password": password,
            "code": code,
            "attempts": 0,
            "expires": time.time() + CODE_TTL,
        }
        save_db()
        ok = await deliver_email(
            email_addr,
            f"Код подтверждения — кулебяка",
            mail_body(code, name),
        )
        if not ok:
            await send_json(ws, {"type": "auth_error", "error": "mail_failed"})
            return None
        payload = {
            "type": "code_sent",
            "email": email_addr,
            "name": name,
            "expiresIn": CODE_TTL,
        }
        if MAIL_MODE == "local":
            # Локальный демонстрационный режим: письмо открыто в /mailbox
            payload["devCode"] = code
        await send_json(ws, payload)
        return None

    if kind == "register-verify":
        email_addr = str(msg.get("email", "")).strip().lower()
        code = str(msg.get("code", "")).strip()
        rec = db["pending"].get(pending_key(email_addr))
        if rec is None:
            await send_json(ws, {"type": "auth_error", "error": "code_expired"})
            return None
        if time.time() > rec["expires"]:
            db["pending"].pop(pending_key(email_addr), None)
            save_db()
            await send_json(ws, {"type": "auth_error", "error": "code_expired"})
            return None
        if rec["attempts"] >= CODE_MAX_ATTEMPTS:
            db["pending"].pop(pending_key(email_addr), None)
            save_db()
            await send_json(ws, {"type": "auth_error", "error": "too_many_attempts"})
            return None
        if not secrets.compare_digest(rec["code"], code):
            rec["attempts"] += 1
            save_db()
            if rec["attempts"] >= CODE_MAX_ATTEMPTS:
                db["pending"].pop(pending_key(email_addr), None)
                save_db()
                await send_json(ws, {"type": "auth_error", "error": "too_many_attempts"})
            else:
                await send_json(ws, {"type": "auth_error", "error": "bad_code", "attemptsLeft": CODE_MAX_ATTEMPTS - rec["attempts"]})
            return None
        return await finish_verified_registration(ws, rec)

    if kind == "register":
        # Старый поток без почты: разрешаем только при отключённой почте (MAIL_MODE == "disabled")
        if MAIL_MODE != "disabled":
            await send_json(ws, {"type": "auth_error", "error": "email_required"})
            return None
        name = str(msg.get("name", "")).strip()
        password = str(msg.get("password", ""))
        if not NAME_RE.match(name):
            await send_json(ws, {"type": "auth_error", "error": "bad_name"})
            return None
        if not (MIN_PASSWORD <= len(password) <= MAX_PASSWORD):
            await send_json(ws, {"type": "auth_error", "error": "weak_password"})
            return None
        key = find_user_key(name)
        if key in db["users"]:
            await send_json(ws, {"type": "auth_error", "error": "name_taken"})
            return None
        entry = {
            "name": name,
            "email": "",
            "hash": hash_password(password),
            "token": secrets.token_urlsafe(32),
            "created": int(time.time()),
            "friends": [],
            "friendRequests": [],
            "friendOut": [],
        }
        db["users"][key] = entry
        save_db()
        await bind_connection(ws, entry)
        await send_welcome(ws, entry)
        await broadcast_presence()
        return entry["name"]

    if kind == "login":
        login_name = str(msg.get("name", "")).strip()
        password = str(msg.get("password", ""))
        entry = None
        if login_name:
            entry = db["users"].get(find_user_key(login_name))
            if entry is None and "@" in login_name:
                entry = find_user_by_email(login_name)
        if entry is None or not verify_password(password, entry["hash"]):
            await send_json(ws, {"type": "auth_error", "error": "bad_credentials"})
            return None
        await bind_connection(ws, entry)
        await send_welcome(ws, entry)
        await broadcast_presence()
        return entry["name"]

    if kind == "auth":
        token = str(msg.get("token", ""))
        entry = next(
            (e for e in db["users"].values() if token and secrets.compare_digest(e["token"], token)),
            None,
        )
        if entry is None:
            await send_json(ws, {"type": "auth_error", "error": "invalid_token"})
            return None
        await bind_connection(ws, entry)
        await send_welcome(ws, entry)
        await broadcast_presence()
        return entry["name"]

    return None


# ------------------------------------------------------------------- Переписка


def resolve_user(name):
    if not isinstance(name, str):
        return None
    entry = db["users"].get(find_user_key(name))
    return entry["name"] if entry else None


def resolve_group(group_id):
    if not isinstance(group_id, str):
        return None
    return db["groups"].get(group_id)


def store_message(rec):
    db["messages"].append(rec)
    if len(db["messages"]) > MAX_STORED_MESSAGES:
        del db["messages"][: len(db["messages"]) - MAX_STORED_MESSAGES]
    save_db()


def normalize_attachment(a):
    """Проверяет вложение сообщения: оно должно ссылаться на загруженный нами файл."""
    if not isinstance(a, dict):
        return None
    url = str(a.get("url") or "")
    if not UPLOAD_URL_RE.match(url):
        return None
    ext = url.rsplit(".", 1)[-1].lower()
    req_kind = str(a.get("kind") or "")
    if req_kind == "image" and ext in UPLOAD_IMAGE_EXTS:
        kind = "image"
    elif req_kind in ("voice", "circle") and ext in UPLOAD_MEDIA_EXTS:
        kind = req_kind
    else:
        kind = "file"
    name = str(a.get("name") or "файл").replace("\x00", "").strip()[:120] or "файл"
    try:
        size = max(0, min(int(a.get("size") or 0), MAX_UPLOAD_BYTES))
    except (TypeError, ValueError):
        size = 0
    mime = str(a.get("mime") or "")[:100]
    if kind == "image" and not mime:
        mime = UPLOAD_MIME.get(ext, "image/png")
    if kind in ("voice", "circle") and not mime:
        mime = UPLOAD_MEDIA_EXTS.get(ext, "application/octet-stream")
    out = {"url": url, "name": name, "size": size, "mime": mime, "kind": kind}
    if kind in ("voice", "circle"):
        try:
            dur = int(float(a.get("dur") or 0))
        except (TypeError, ValueError):
            dur = 0
        out["dur"] = max(0, min(dur, 600000))
    return out


def save_upload_file(entry, name, mime, data_url):
    """Сохраняет файл из data-URL в каталог загрузок; возвращает (attachment, error)."""
    name = str(name or "файл").replace("\x00", "").strip()[:120] or "файл"
    mime = str(mime or "").strip().lower()[:100]
    data = str(data_url or "")
    if not data:
        return None, "empty"
    if data.startswith("data:"):
        header, _, data = data.partition(",")
        if not mime and ";" in header:
            mime = header[5:].split(";")[0].strip().lower()
    try:
        raw = base64.b64decode(data, validate=True)
    except Exception:  # noqa: BLE001
        return None, "bad_data"
    if not raw:
        return None, "empty"
    if len(raw) > MAX_UPLOAD_BYTES:
        return None, "too_large"
    ext = name.rsplit(".", 1)[-1].lower() if "." in name else ""
    is_image = ext in UPLOAD_IMAGE_EXTS and (not mime or mime.startswith("image/"))
    is_media = ext in UPLOAD_MEDIA_EXTS and (
        not mime or mime.startswith("audio/") or mime.startswith("video/") or mime == "application/octet-stream"
    )
    stored_ext = ext if (is_image or is_media) else "bin"
    fid = secrets.token_hex(12)
    filename = fid + "." + stored_ext
    saved = False
    if DATABASE_URL:
        try:
            _pg_upload_save(filename, raw)
            saved = True
        except Exception as exc:  # noqa: BLE001
            print(f"[uploads] не удалось сохранить файл в Postgres: {exc}", flush=True)
    if not saved:
        try:
            UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
            (UPLOAD_DIR / filename).write_bytes(raw)
        except OSError:
            return None, "save_failed"
    if is_image:
        kind = "image"
        if not mime or not mime.startswith("image/"):
            mime = UPLOAD_MIME.get(ext, "image/png")
    elif is_media:
        # вид уточнит клиент при отправке сообщения: голосовое (voice) или кружок (circle)
        kind = "file"
        if not mime or mime == "application/octet-stream":
            mime = UPLOAD_MEDIA_EXTS.get(ext, "application/octet-stream")
    else:
        kind = "file"
        if not mime:
            mime = "application/octet-stream"
    return {"url": "/uploads/" + filename, "name": name, "size": len(raw), "mime": mime, "kind": kind}, None


async def handle_upload(ws, me, msg):
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        await send_json(ws, {"type": "upload_error", "reqId": msg.get("reqId"), "error": "not_found"})
        return
    attachment, error = save_upload_file(entry, msg.get("name"), msg.get("mime"), msg.get("data"))
    if error:
        await send_json(ws, {"type": "upload_error", "reqId": msg.get("reqId"), "error": error})
        return
    await send_json(ws, {"type": "upload_result", "reqId": msg.get("reqId"), "attachment": attachment})


def count_message_awards(me):
    """Считает отправленные сообщения пользователя; возвращает новые достижения по порогам."""
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        return []
    cnt = int(entry.get("msgCount") or 0) + 1
    entry["msgCount"] = cnt
    awarded = []
    if cnt >= 100 and award_achievement(entry, "messages_100"):
        awarded.append("messages_100")
    return awarded


async def announce_awards(ws, me, awards):
    if not awards:
        return
    ach = (db["users"].get(find_user_key(me)) or {}).get("achievements") or {}
    for aid in awards:
        await send_json(ws, {"type": "achievement_unlocked", "id": aid, "ts": ach.get(aid, 0)})
    await broadcast_presence()


async def handle_chat(ws, me, msg):
    kind = msg.get("type")

    if kind == "message":
        raw_text = msg.get("text")
        text = raw_text.strip()[:MAX_TEXT] if isinstance(raw_text, str) else ""
        attachment = normalize_attachment(msg.get("attachment"))
        if not text and attachment is None:
            return

        group = resolve_group(msg.get("groupId"))
        if group is not None:
            gid = msg.get("groupId")
            if me not in group["members"]:
                return
            awards = count_message_awards(me)
            rec = {
                "id": secrets.token_hex(8),
                "from": me,
                "to": None,
                "groupId": gid,
                "text": text,
                "ts": int(time.time() * 1000),
                "readBy": [],
            }
            if attachment is not None:
                rec["attachment"] = attachment
            store_message(rec)
            payload = json.dumps({"type": "message", **rec}, ensure_ascii=False)
            for member in group["members"]:
                mws = connections.get(member)
                if mws is None:
                    continue
                if member == me:
                    await send_json(mws, {"type": "message", **rec, "tempId": msg.get("tempId")})
                else:
                    try:
                        await mws.send(payload)
                    except ConnectionClosed:
                        pass
            await announce_awards(ws, me, awards)
            return

        to = resolve_user(msg.get("to"))
        if not to:
            return
        if to != me and blocked_between(me, to):
            await send_json(ws, {"type": "message_error", "error": "blocked", "tempId": msg.get("tempId"), "to": to})
            return
        awards = count_message_awards(me)
        rec = {
            "id": secrets.token_hex(8),
            "from": me,
            "to": to,
            "text": text,
            "ts": int(time.time() * 1000),
            "readBy": [],
        }
        if attachment is not None:
            rec["attachment"] = attachment
        store_message(rec)

        target_ws = connections.get(to)
        if target_ws is not None and to != me:
            await send_json(target_ws, {"type": "message", **rec})
        await send_json(ws, {"type": "message", **rec, "tempId": msg.get("tempId")})
        await announce_awards(ws, me, awards)
        return

    if kind in ("message-edit", "message-delete"):
        mid = str(msg.get("id") or "")
        rec = None
        for m in db["messages"]:
            if isinstance(m, dict) and m.get("id") == mid and not m.get("system"):
                rec = m
                break
        if rec is None:
            await send_json(ws, {"type": "message_error", "error": "not_found", "id": mid})
            return
        if rec.get("from") != me:
            await send_json(ws, {"type": "message_error", "error": "not_owner", "id": mid})
            return
        if kind == "message-edit":
            raw_text = msg.get("text")
            if not isinstance(raw_text, str):
                await send_json(ws, {"type": "message_error", "error": "empty", "id": mid})
                return
            text = raw_text.strip()[:MAX_TEXT]
            if not text and not rec.get("attachment"):
                await send_json(ws, {"type": "message_error", "error": "empty", "id": mid})
                return
            rec["text"] = text
            rec["edited"] = int(time.time() * 1000)
            save_db()
            payload = {"type": "message_edited", **rec}
        else:
            db["messages"].remove(rec)
            save_db()
            payload = {
                "type": "message_deleted",
                "id": rec["id"],
                "from": rec.get("from"),
                "to": rec.get("to"),
                "groupId": rec.get("groupId"),
            }
        targets = set()
        if rec.get("groupId"):
            group = resolve_group(rec.get("groupId"))
            if group is not None:
                targets.update(group["members"])
        else:
            if rec.get("to"):
                targets.add(rec["to"])
            if rec.get("from"):
                targets.add(rec["from"])
        for name in targets:
            tws = connections.get(name)
            if tws is not None:
                await send_json(tws, payload)
        return

    if kind in ("message-pin", "message-unpin"):
        mid = str(msg.get("id") or "")
        rec = None
        for m in db["messages"]:
            if isinstance(m, dict) and m.get("id") == mid and not m.get("system"):
                rec = m
                break
        if rec is None:
            await send_json(ws, {"type": "message_error", "error": "not_found", "id": mid})
            return
        gid = rec.get("groupId")
        if gid:
            grp = resolve_group(gid)
            allowed = grp is not None and me in (grp.get("members") or [])
        else:
            allowed = me in (rec.get("from"), rec.get("to"))
        if not allowed:
            await send_json(ws, {"type": "message_error", "error": "not_member", "id": mid})
            return

        def same_thread(m):
            if not isinstance(m, dict) or m.get("system"):
                return False
            if gid:
                return m.get("groupId") == gid
            if m.get("groupId"):
                return False
            return {m.get("from"), m.get("to")} == {rec.get("from"), rec.get("to")}

        if kind == "message-pin":
            ts = int(time.time() * 1000)
            for m in db["messages"]:
                if m is not rec and same_thread(m) and m.get("pinned"):
                    m.pop("pinned", None)
            rec["pinned"] = ts
            save_db()
            pinned_val = ts
        else:
            changed = False
            if rec.get("pinned"):
                rec.pop("pinned", None)
                changed = True
            if changed:
                save_db()
            pinned_val = 0
        payload = {
            "type": "message_pinned",
            "id": rec["id"],
            "groupId": gid,
            "from": rec.get("from"),
            "to": rec.get("to"),
            "pinned": pinned_val,
        }
        targets = set()
        if gid:
            grp = resolve_group(gid)
            if grp is not None:
                targets.update(grp["members"])
        else:
            for x in (rec.get("from"), rec.get("to")):
                if x:
                    targets.add(x)
        for name in targets:
            tws = connections.get(name)
            if tws is not None:
                send_json_nowait(tws, payload)
        return

    if kind == "forward":
        fwd_temp = msg.get("tempId")
        mid = str(msg.get("id") or "")
        orig = None
        for m in db["messages"]:
            if isinstance(m, dict) and m.get("id") == mid and not m.get("system"):
                orig = m
                break
        if orig is None:
            await send_json(ws, {"type": "message_error", "error": "not_found", "id": mid, "tempId": fwd_temp})
            return
        ogid = orig.get("groupId")
        if ogid:
            ogrp = resolve_group(ogid)
            allowed = ogrp is not None and me in (ogrp.get("members") or [])
        else:
            allowed = me in (orig.get("from"), orig.get("to"))
        if not allowed:
            await send_json(ws, {"type": "message_error", "error": "not_found", "id": mid, "tempId": fwd_temp})
            return
        fwd_text = str(orig.get("text") or "")[:MAX_TEXT]
        fwd_attachment = json.loads(json.dumps(orig["attachment"])) if orig.get("attachment") else None
        if not fwd_text and fwd_attachment is None:
            return
        base = {
            "id": secrets.token_hex(8),
            "from": me,
            "text": fwd_text,
            "ts": int(time.time() * 1000),
            "readBy": [],
            "forwarded": {"from": orig.get("from", ""), "ts": int(orig.get("ts") or 0)},
        }
        if fwd_attachment is not None:
            base["attachment"] = fwd_attachment
        tgroup = resolve_group(msg.get("groupId")) if msg.get("groupId") else None
        if msg.get("groupId"):
            if tgroup is None or me not in (tgroup.get("members") or []):
                await send_json(ws, {"type": "message_error", "error": "not_member", "id": mid, "tempId": fwd_temp})
                return
            rec = {**base, "to": None, "groupId": msg.get("groupId")}
            store_message(rec)
            payload = json.dumps({"type": "message", **rec}, ensure_ascii=False)
            for member in tgroup["members"]:
                mws = connections.get(member)
                if mws is None:
                    continue
                if member == me:
                    await send_json(mws, {"type": "message", **rec, "tempId": msg.get("tempId")})
                else:
                    try:
                        await mws.send(payload)
                    except ConnectionClosed:
                        pass
            return
        to = resolve_user(msg.get("to"))
        if not to:
            await send_json(ws, {"type": "message_error", "error": "not_found", "id": mid, "tempId": fwd_temp})
            return
        if to != me and blocked_between(me, to):
            await send_json(ws, {"type": "message_error", "error": "blocked", "tempId": fwd_temp, "to": to})
            return
        rec = {**base, "to": to}
        store_message(rec)
        target_ws = connections.get(to)
        if target_ws is not None and to != me:
            await send_json(target_ws, {"type": "message", **rec})
        await send_json(ws, {"type": "message", **rec, "tempId": msg.get("tempId")})
        return

    if kind == "history":
        group = resolve_group(msg.get("groupId"))
        if group is not None:
            gid = msg.get("groupId")
            if me not in group["members"]:
                return
            thread = [m for m in db["messages"] if m.get("groupId") == gid]
            await send_json(ws, {"type": "history", "groupId": gid, "messages": thread[-MAX_HISTORY:]})
            return

        peer = resolve_user(msg.get("with"))
        if not peer:
            return
        if peer == me:
            thread = [m for m in db["messages"] if not m.get("groupId") and m["from"] == me and m["to"] == me]
        else:
            thread = [
                m
                for m in db["messages"]
                if not m.get("groupId")
                and ((m["from"] == me and m["to"] == peer) or (m["from"] == peer and m["to"] == me))
            ]
        await send_json(ws, {"type": "history", "with": peer, "messages": thread[-MAX_HISTORY:]})
        return

    if kind == "read":
        group = resolve_group(msg.get("groupId"))
        if group is not None:
            gid = msg.get("groupId")
            if me not in group["members"]:
                return
            ids = []
            for m in db["messages"]:
                if not isinstance(m, dict) or m.get("groupId") != gid or m.get("from") == me or m.get("system"):
                    continue
                rb = m.get("readBy")
                if not isinstance(rb, list):
                    rb = []
                    m["readBy"] = rb
                if me not in rb:
                    rb.append(me)
                    ids.append(m.get("id"))
            if ids:
                save_db()
                payload = {"type": "messages_read", "groupId": gid, "by": me, "ids": ids}
                for member in group["members"]:
                    if member == me:
                        continue
                    mws = connections.get(member)
                    if mws is not None:
                        send_json_nowait(mws, payload)
            return
        peer = resolve_user(msg.get("with"))
        if not peer or peer == me:
            return
        ids = []
        for m in db["messages"]:
            if not isinstance(m, dict) or m.get("groupId") or m.get("to") != me or m.get("from") != peer:
                continue
            rb = m.get("readBy")
            if not isinstance(rb, list):
                rb = []
                m["readBy"] = rb
            if me not in rb:
                rb.append(me)
                ids.append(m.get("id"))
        if ids:
            save_db()
            pws = connections.get(peer)
            if pws is not None:
                send_json_nowait(pws, {"type": "messages_read", "with": me, "by": me, "ids": ids})
        return

    if kind == "typing":
        group = resolve_group(msg.get("groupId"))
        if group is not None:
            if me not in group["members"]:
                return
            payload = {"type": "group_typing", "groupId": msg.get("groupId"), "from": me}
            for member in group["members"]:
                if member == me:
                    continue
                mws = connections.get(member)
                if mws is not None:
                    send_json_nowait(mws, payload)
            return

        to = resolve_user(msg.get("to"))
        target_ws = connections.get(to) if to else None
        if target_ws is not None and to != me and not blocked_between(me, to):
            await send_json(target_ws, {"type": "typing", "from": me})


async def handle_chat_archive(ws, me, msg):
    """Добавляет чат в архив пользователя или убирает из него."""
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        return
    key = str(msg.get("key") or "")
    valid = False
    if key.startswith("u:"):
        name = key[2:]
        valid = name == me or resolve_user(name) is not None
    elif key.startswith("g:"):
        valid = resolve_group(key[2:]) is not None
    if not valid:
        return
    archived = archived_list(entry)
    want = bool(msg.get("archived"))
    changed = False
    if want and key not in archived:
        archived.append(key)
        changed = True
    if not want and key in archived:
        while key in archived:
            archived.remove(key)
        changed = True
    if changed:
        save_db()
    await send_json(ws, {"type": "archived_updated", "archived": list(archived)})


async def handle_block(ws, me, msg, block):
    """Блокирует или разблокирует пользователя."""
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        return
    target = find_user_by_username(msg.get("username"))
    if target is None or target is entry:
        await send_json(ws, {"type": "block_error", "error": "not_found"})
        return
    tun = target.get("username", "")
    mine = entry.get("username", "")
    lst = blocked_list(entry)
    changed = False
    if block:
        if tun and tun not in lst:
            lst.append(tun)
            changed = True
        for bucket, val in (
            (entry.get("friendRequests") or [], tun),
            (entry.get("friendOut") or [], tun),
            (target.get("friendRequests") or [], mine),
            (target.get("friendOut") or [], mine),
        ):
            while val in bucket:
                bucket.remove(val)
                changed = True
    else:
        while tun in lst:
            lst.remove(tun)
            changed = True
    if changed:
        save_db()
    await send_json(ws, {"type": "blocked_updated", "blocked": blocked_names(entry)})
    if changed:
        await send_json(ws, friend_requests_payload(entry))
        target_ws = connections.get(target["name"])
        if target_ws is not None:
            await send_json(target_ws, friend_requests_payload(target))


# ------------------------------------------------------------------------ Группы


async def notify_members(group, payload, exclude=None):
    raw = json.dumps(payload, ensure_ascii=False)
    for member in group["members"]:
        if member == exclude:
            continue
        mws = connections.get(member)
        if mws is not None:
            try:
                await mws.send(raw)
            except ConnectionClosed:
                pass


async def handle_group(ws, me, msg):
    kind = msg.get("type")
    # операции добавления/выхода возвращают подтверждение автору, чтобы клиент мог
    # отличить ответ на свой запрос от чужих уведомлений (потоковый WebSocket)
    if kind == "group-add":
        ok = await group_add_impl(ws, me, msg)
        if ok:
            await send_json(ws, {"type": "group_added", "groupId": msg.get("groupId"), "reqId": msg.get("reqId")})
        else:
            await send_json(ws, {"type": "group_error", "error": "not_member"})
        return
    if kind == "group-leave":
        await group_leave_impl(ws, me, msg)
        return

    if kind == "group-create":
        name = str(msg.get("name", "")).strip()
        if not GROUP_NAME_RE.match(name):
            await send_json(ws, {"type": "group_error", "error": "bad_group_name"})
            return
        raw_members = msg.get("members")
        if not isinstance(raw_members, list):
            raw_members = []
        creator = db["users"].get(find_user_key(me))
        members = [me]
        for raw_name in raw_members[:200]:
            resolved = resolve_user(raw_name)
            member_entry = db["users"].get(find_user_key(resolved)) if resolved else None
            if resolved and is_friend_of(creator, member_entry) and resolved not in members and resolved != me:
                members.append(resolved)
            if len(members) >= 100:
                break
        gid = "g" + secrets.token_hex(6)
        group = {
            "id": gid,
            "name": name,
            "members": members,
            "createdBy": me,
            "created": int(time.time()),
        }
        db["groups"][gid] = group
        save_db()
        public = {
            "id": gid,
            "name": name,
            "members": members,
            "created": group["created"],
            "createdBy": me,
        }
        payload = {"type": "group_created", "group": public}
        for member in members:
            mws = connections.get(member)
            if mws is not None:
                await send_json(mws, payload)
        await send_json(ws, {"type": "group_created", "group": public, "tempId": msg.get("tempId")})
        return


async def group_add_impl(ws, me, msg):
    group = resolve_group(msg.get("groupId"))
    if group is None or me not in group["members"]:
        return False
    raw_members = msg.get("members")
    if not isinstance(raw_members, list):
        return True
    actor = db["users"].get(find_user_key(me))
    added = []
    for raw_name in raw_members[:200]:
        resolved = resolve_user(raw_name)
        member_entry = db["users"].get(find_user_key(resolved)) if resolved else None
        if resolved and is_friend_of(actor, member_entry) and resolved not in group["members"]:
            group["members"].append(resolved)
            added.append(resolved)
        if len(group["members"]) >= 100:
            break
    if not added:
        return True
    save_db()
    public = {
        "id": group["id"],
        "name": group["name"],
        "members": group["members"],
        "created": group.get("created", 0),
        "createdBy": group.get("createdBy", ""),
    }
    await notify_members(group, {"type": "group_updated", "group": public})
    system = {
        "id": secrets.token_hex(8),
        "from": me,
        "to": None,
        "groupId": group["id"],
        "text": "Добавлен(а): " + ", ".join(added),
        "ts": int(time.time() * 1000),
        "system": True,
    }
    store_message(system)
    await notify_members(group, {"type": "message", **system})
    return True


async def group_leave_impl(ws, me, msg):
    group = resolve_group(msg.get("groupId"))
    if group is None or me not in group["members"]:
        await send_json(ws, {"type": "group_error", "error": "not_member"})
        return
    group["members"] = [m for m in group["members"] if m != me]
    if not group["members"]:
        db["groups"].pop(group["id"], None)
        save_db()
        await send_json(ws, {"type": "group_left", "groupId": group["id"]})
        return
    save_db()
    public = {
        "id": group["id"],
        "name": group["name"],
        "members": group["members"],
        "created": group.get("created", 0),
        "createdBy": group.get("createdBy", ""),
    }
    await send_json(ws, {"type": "group_left", "groupId": group["id"]})
    await notify_members(group, {"type": "group_left", "groupId": group["id"], "user": me})
    await notify_members(group, {"type": "group_updated", "group": public})
    system = {
        "id": secrets.token_hex(8),
        "from": me,
        "to": None,
        "groupId": group["id"],
        "text": f"{me} покинул(а) группу",
        "ts": int(time.time() * 1000),
        "system": True,
    }
    store_message(system)
    await notify_members(group, {"type": "message", **system})


# -------------------------------------------------------------------- Звонки


CALL_SIGNALS = {
    "call-offer",
    "call-answer",
    "ice",
    "call-decline",
    "call-end",
    "call-busy",
    "group-call-start",
    "group-call-join",
    "group-call-leave",
    "group-call-end",
    "group-call-invite",
    "group-call-list",
}

GROUP_CALL_KINDS = (
    "group-call-start",
    "group-call-join",
    "group-call-leave",
    "group-call-end",
    "group-call-invite",
    "group-call-list",
)


def group_call_state(call_id, rec, gid):
    """Публичное состояние группового звонка (кто в звонке, кого пригласили)."""
    return {
        "type": "group-call-state",
        "groupId": gid,
        "callId": call_id,
        "from": rec.get("from"),
        "media": rec.get("media", "audio"),
        "joined": sorted(rec["joined"]),
        "invited": sorted(rec["invited"]),
        "startedAt": rec.get("startedAt", 0),
    }


def broadcast_group_call_state(group, call_id, rec):
    """Сообщает всем участникам группы, что звонок идёт и кто в нём — чтобы могли зайти/выйти."""
    state_msg = group_call_state(call_id, rec, group["id"])
    for member in group["members"]:
        ws_m = connections.get(member)
        if ws_m is not None:
            send_json_nowait(ws_m, state_msg)


async def handle_call(ws, me, msg):
    kind = msg.get("type")

    if kind in GROUP_CALL_KINDS:
        group = resolve_group(msg.get("groupId"))
        call_id = msg.get("callId")
        if group is None or me not in group["members"]:
            await send_json(ws, {"type": "group_call_error", "callId": call_id, "error": "not_member"})
            return
        gid = group["id"]

        if kind == "group-call-list":
            active = []
            for (kg, kc), rec in group_calls.items():
                if kg == gid:
                    st = group_call_state(kc, rec, gid)
                    st["type"] = "group-call-info"
                    active.append(st)
            await send_json(ws, {"type": "group-call-list", "groupId": gid, "calls": active})
            return

        if not isinstance(call_id, str):
            await send_json(ws, {"type": "group_call_error", "callId": call_id, "error": "bad_call"})
            return

        key = (gid, call_id)
        now_ms = int(time.time() * 1000)

        if kind == "group-call-start":
            rec = group_calls.get(key)
            if rec is None:
                rec = {"joined": set(), "invited": set(), "media": "audio", "from": me, "startedAt": now_ms}
                group_calls[key] = rec
            joined = rec["joined"]
            invited = rec["invited"]
            media = msg.get("media", rec.get("media", "audio"))
            rec["media"] = media
            rec["from"] = me
            if not rec.get("startedAt"):
                rec["startedAt"] = now_ms
            joined.add(me)
            invited.discard(me)
            invite = msg.get("invite")
            if isinstance(invite, list):
                # звоним только выбранным участникам группы
                targets = {m for m in invite if isinstance(m, str) and m in group["members"] and m not in joined}
            else:
                # без списка приглашаем всю группу (как раньше)
                targets = {m for m in group["members"] if m not in joined}
            invited.update(targets)
            public = {"type": "group-call-started", "groupId": gid, "callId": call_id, "from": me,
                      "media": media, "members": sorted(joined)}
            for member in sorted(targets):
                if member != me:
                    notify_user(member, public)
            await send_json(ws, {"type": "group-call-start-ok", "groupId": gid, "callId": call_id,
                                 "members": sorted(joined), "media": media, "invited": sorted(invited)})
            broadcast_group_call_state(group, call_id, rec)
            return

        if kind == "group-call-invite":
            rec = group_calls.get(key)
            if rec is None or me not in rec["joined"]:
                await send_json(ws, {"type": "group_call_error", "callId": call_id,
                                     "error": "no_call" if rec is None else "not_in_call"})
                return
            joined = rec["joined"]
            invited = rec["invited"]
            names = msg.get("invite")
            newly = []
            if isinstance(names, list):
                for m in names:
                    if isinstance(m, str) and m in group["members"] and m not in joined and m not in invited:
                        invited.add(m)
                        newly.append(m)
            public = {"type": "group-call-started", "groupId": gid, "callId": call_id, "from": me,
                      "media": rec.get("media", "audio"), "members": sorted(joined)}
            for m in newly:
                notify_user(m, public)
            await send_json(ws, {"type": "group-call-invite-ok", "groupId": gid, "callId": call_id,
                                 "invited": newly, "members": sorted(joined)})
            broadcast_group_call_state(group, call_id, rec)
            return

        if kind == "group-call-join":
            rec = group_calls.get(key)
            if rec is None:
                await send_json(ws, {"type": "group_call_error", "callId": call_id, "error": "no_call"})
                return
            joined = rec["joined"]
            invited = rec["invited"]
            media = msg.get("media", rec.get("media", "audio"))
            rec["media"] = media
            joined.add(me)
            invited.discard(me)
            public = {"type": "group-call-member-joined", "groupId": gid, "callId": call_id, "user": me}
            for member in list(joined):
                if member != me:
                    notify_user(member, public)
            await send_json(ws, {"type": "group-call-joined", "groupId": gid, "callId": call_id,
                                 "members": sorted(joined), "media": media, "invited": sorted(invited)})
            broadcast_group_call_state(group, call_id, rec)
            return

        if kind == "group-call-leave":
            rec = group_calls.get(key)
            if rec is None:
                return
            joined = rec["joined"]
            invited = rec["invited"]
            joined.discard(me)
            invited.discard(me)
            public = {"type": "group-call-member-left", "groupId": gid, "callId": call_id, "user": me}
            for member in list(joined):
                notify_user(member, public)
            if not joined:
                ended = {"type": "group-call-ended", "groupId": gid, "callId": call_id, "from": me}
                for member in group["members"]:
                    if member != me:
                        notify_user(member, ended)
                group_calls.pop(key, None)
            else:
                broadcast_group_call_state(group, call_id, rec)
            return

        if kind == "group-call-end":
            rec = group_calls.pop(key, None)
            joined = rec["joined"] if rec else set()
            joined.discard(me)
            ended = {"type": "group-call-ended", "groupId": gid, "callId": call_id, "from": me}
            for member in group["members"]:
                if member != me:
                    notify_user(member, ended)
            return

    # точечные сигналы (личные и групповые пары)
    to = resolve_user(msg.get("to"))
    call_id = msg.get("callId")
    if not to or not isinstance(call_id, str):
        if kind == "call-offer":
            await send_json(ws, {"type": "call-failed", "callId": call_id, "reason": "not_found"})
        return

    target_ws = connections.get(to)

    if kind == "call-offer":
        if not msg.get("groupId"):
            if blocked_between(me, to):
                await send_json(ws, {"type": "call-failed", "to": to, "callId": call_id, "reason": "blocked"})
                return
            if target_ws is None:
                await send_json(ws, {"type": "call-failed", "to": to, "callId": call_id, "reason": "offline"})
                return
            if call_id not in active_calls:
                active_calls[call_id] = {"caller": me, "callee": to}
    elif kind in ("call-end", "call-decline", "call-busy") and not msg.get("groupId"):
        active_calls.pop(call_id, None)
    elif kind == "call-end" and msg.get("groupId"):
        # Клиент мог отправить завершение группового звонка в формате личного сигнала
        gkey = (msg.get("groupId"), call_id)
        rec = group_calls.pop(gkey, None)
        if rec is not None:
            ended = {"type": "group-call-ended", "groupId": msg.get("groupId"), "callId": call_id, "from": me}
            grp = resolve_group(msg.get("groupId"))
            members = grp["members"] if grp else sorted(rec["joined"] | rec["invited"])
            for member in list(members):
                if member != me:
                    notify_user(member, ended)
        return

    if target_ws is not None:
        await send_json(target_ws, {**msg, "from": me, "to": to})


def rename_user(entry, new_name):
    """Переименовывает пользователя, перенося все связи (подключения, группы, сообщения, звонки)."""
    old_name = entry["name"]
    old_key = find_user_key(old_name)
    new_key = find_user_key(new_name)
    if old_name == new_name:
        return
    entry["name"] = new_name
    if new_key != old_key:
        db["users"].pop(old_key, None)
        db["users"][new_key] = entry
    ws_old = connections.pop(old_name, None)
    if ws_old is not None:
        connections[new_name] = ws_old
    for sock, n in list(conn_users.items()):
        if n == old_name:
            conn_users[sock] = new_name
    for g in db["groups"].values():
        members = g.get("members") or []
        if old_name in members:
            g["members"] = [new_name if m == old_name else m for m in members]
        if g.get("createdBy") == old_name:
            g["createdBy"] = new_name
    for m in db["messages"]:
        if isinstance(m, dict):
            if m.get("from") == old_name:
                m["from"] = new_name
            if m.get("to") == old_name:
                m["to"] = new_name
    old_arch = "u:" + old_name
    new_arch = "u:" + new_name
    for other in db["users"].values():
        arch = other.get("archived")
        if isinstance(arch, list) and old_arch in arch:
            other["archived"] = [new_arch if k == old_arch else k for k in arch]
    for call in active_calls.values():
        if call.get("caller") == old_name:
            call["caller"] = new_name
        if call.get("callee") == old_name:
            call["callee"] = new_name
    for rec in group_calls.values():
        rec["joined"] = {new_name if n == old_name else n for n in rec.get("joined", set())}
        rec["invited"] = {new_name if n == old_name else n for n in rec.get("invited", set())}
        if rec.get("from") == old_name:
            rec["from"] = new_name
    for g in db.get("chess", {}).values():
        for field in ("white", "black", "inviter", "inviteTo", "drawOffer"):
            if g.get(field) == old_name:
                g[field] = new_name
        for m in g.get("moves", []):
            if isinstance(m, dict) and m.get("by") == old_name:
                m["by"] = new_name


async def handle_profile_update(ws, me, msg):
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        return
    old_name = entry["name"]
    renamed = False
    changed = False
    if "name" in msg:
        new_name = str(msg.get("name") or "").strip()
        if new_name != old_name:
            if not NAME_RE.match(new_name):
                await send_json(ws, {"type": "profile_error", "error": "bad_name"})
                return
            new_key = find_user_key(new_name)
            if new_key != find_user_key(old_name) and (new_key in db["users"] or new_key in RESERVED_USERNAMES):
                await send_json(ws, {"type": "profile_error", "error": "name_taken"})
                return
            rename_user(entry, new_name)
            renamed = True
            changed = True
    if "avatar" in msg:
        avatar = str(msg.get("avatar") or "").strip()
        if avatar == "":
            entry["avatar"] = ""
            changed = True
        elif len(avatar) <= MAX_AVATAR_LEN and AVATAR_RE.match(avatar):
            entry["avatar"] = avatar
            changed = True
        else:
            await send_json(ws, {"type": "profile_error", "error": "bad_avatar"})
            return
    if "bio" in msg:
        bio = str(msg.get("bio") or "").replace("\r\n", "\n").replace("\r", "\n").strip()[:MAX_BIO]
        if bio != entry.get("bio", ""):
            entry["bio"] = bio
            changed = True
    payload = {
        "type": "profile_updated",
        "name": entry["name"],
        "username": entry.get("username", ""),
        "bio": entry.get("bio", ""),
        "avatar": entry.get("avatar", ""),
    }
    if not changed:
        await send_json(ws, payload)
        return
    save_db()
    if renamed:
        await send_json(ws, {"type": "name_changed", "old": old_name, "name": entry["name"]})
    await broadcast_users(payload)
    if renamed:
        await broadcast_presence()


async def handle_change_password(ws, me, msg):
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        return
    old_pw = str(msg.get("oldPassword", ""))
    new_pw = str(msg.get("newPassword", ""))
    if not verify_password(old_pw, entry.get("hash", "")):
        await send_json(ws, {"type": "password_error", "error": "bad_password"})
        return
    if not (MIN_PASSWORD <= len(new_pw) <= MAX_PASSWORD):
        await send_json(ws, {"type": "password_error", "error": "weak_password"})
        return
    entry["hash"] = hash_password(new_pw)
    save_db()
    await send_json(ws, {"type": "password_changed"})


async def handle_friend_add(ws, me, msg):
    """Отправляет заявку в друзья. Если встречная заявка уже есть — сразу дружба."""
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        return
    target = find_user_by_username(msg.get("username"))
    if target is None:
        await send_json(ws, {"type": "friend_error", "error": "not_found"})
        return
    if target is entry:
        await send_json(ws, {"type": "friend_error", "error": "self"})
        return
    a = entry.get("username", "")
    b = target.get("username", "")
    if not a or not b:
        await send_json(ws, {"type": "friend_error", "error": "not_found"})
        return
    if blocked_between(entry["name"], target["name"]):
        await send_json(ws, {"type": "friend_error", "error": "blocked"})
        return
    fa = entry.setdefault("friends", [])
    fb = target.setdefault("friends", [])
    reqs_a = entry.setdefault("friendRequests", [])
    reqs_b = target.setdefault("friendRequests", [])
    out_a = entry.setdefault("friendOut", [])
    out_b = target.setdefault("friendOut", [])
    target_ws = connections.get(target["name"])

    if b in fa or a in fb:
        await send_json(ws, {"type": "friend_error", "error": "already_friends"})
        return

    # Встречная заявка: target уже отправлял(а) заявку мне (она лежит в моих входящих) -> сразу друзья
    if b in reqs_a:
        while b in reqs_a:
            reqs_a.remove(b)
        while a in out_b:
            out_b.remove(a)
        while b in out_a:
            out_a.remove(b)
        if b not in fa:
            fa.append(b)
        if a not in fb:
            fb.append(a)
        save_db()
        await send_json(ws, {"type": "friends_updated", "friends": friend_usernames(entry)})
        await send_json(ws, friend_requests_payload(entry))
        await send_json(ws, {"type": "friend_added", "by": target["name"], "self_action": True})
        if target_ws is not None:
            await send_json(target_ws, {"type": "friends_updated", "friends": friend_usernames(target)})
            await send_json(target_ws, friend_requests_payload(target))
            await send_json(target_ws, {"type": "friend_added", "by": entry["name"]})
        return

    if b in out_a:
        await send_json(ws, {"type": "friend_request_sent", "username": b, "to": target["name"], "already": True})
        await send_json(ws, friend_requests_payload(entry))
        return

    out_a.append(b)
    if a not in reqs_b:
        reqs_b.append(a)
    save_db()
    await send_json(ws, {"type": "friend_request_sent", "username": b, "to": target["name"]})
    await send_json(ws, friend_requests_payload(entry))
    if target_ws is not None:
        await send_json(target_ws, {"type": "friend_request", "from": entry["name"], "username": a})
        await send_json(target_ws, friend_requests_payload(target))


async def handle_friend_accept(ws, me, msg):
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        return
    target = find_user_by_username(msg.get("username"))
    if target is None or target is entry:
        await send_json(ws, {"type": "friend_error", "error": "not_found"})
        return
    a = entry.get("username", "")
    b = target.get("username", "")
    if not a or not b:
        await send_json(ws, {"type": "friend_error", "error": "not_found"})
        return
    reqs_a = entry.setdefault("friendRequests", [])
    if b not in reqs_a and b not in (entry.get("friends") or []):
        await send_json(ws, {"type": "friend_error", "error": "no_request"})
        return
    while b in reqs_a:
        reqs_a.remove(b)
    while a in (target.get("friendOut") or []):
        target["friendOut"].remove(a)
    while b in (entry.get("friendOut") or []):
        entry["friendOut"].remove(b)
    fa = entry.setdefault("friends", [])
    fb = target.setdefault("friends", [])
    if b not in fa:
        fa.append(b)
    if a not in fb:
        fb.append(a)
    save_db()
    await send_json(ws, {"type": "friends_updated", "friends": friend_usernames(entry)})
    await send_json(ws, friend_requests_payload(entry))
    await send_json(ws, {"type": "friend_added", "by": target["name"], "self_action": True})
    target_ws = connections.get(target["name"])
    if target_ws is not None:
        await send_json(target_ws, {"type": "friends_updated", "friends": friend_usernames(target)})
        await send_json(target_ws, friend_requests_payload(target))
        await send_json(target_ws, {"type": "friend_added", "by": entry["name"]})


async def handle_friend_decline(ws, me, msg):
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        return
    target = find_user_by_username(msg.get("username"))
    if target is None or target is entry:
        await send_json(ws, {"type": "friend_error", "error": "not_found"})
        return
    a = entry.get("username", "")
    b = target.get("username", "")
    reqs_a = entry.setdefault("friendRequests", [])
    if b not in reqs_a:
        await send_json(ws, {"type": "friend_error", "error": "no_request"})
        return
    while b in reqs_a:
        reqs_a.remove(b)
    while a in (target.get("friendOut") or []):
        target["friendOut"].remove(a)
    save_db()
    await send_json(ws, friend_requests_payload(entry))
    target_ws = connections.get(target["name"])
    if target_ws is not None:
        await send_json(target_ws, {"type": "friend_requests_updated", "requests": friend_requests_for(target), "outgoing": friend_out_for(target)})
        await send_json(target_ws, {"type": "friend_request_declined", "by": entry["name"], "username": a})


async def handle_friend_remove(ws, me, msg):
    entry = db["users"].get(find_user_key(me))
    if entry is None:
        return
    target = find_user_by_username(msg.get("username"))
    if target is None or target is entry:
        await send_json(ws, {"type": "friend_error", "error": "not_found"})
        return
    a = entry.get("username", "")
    b = target.get("username", "")
    changed = False
    if b in entry.get("friends", []):
        entry["friends"].remove(b)
        changed = True
    if a in target.get("friends", []):
        target["friends"].remove(a)
        changed = True
    for bucket, val in ((entry.get("friendRequests") or [], b), (entry.get("friendOut") or [], b), (target.get("friendRequests") or [], a), (target.get("friendOut") or [], a)):
        while val in bucket:
            bucket.remove(val)
            changed = True
    if changed:
        save_db()
    await send_json(ws, {"type": "friends_updated", "friends": friend_usernames(entry)})
    await send_json(ws, friend_requests_payload(entry))
    target_ws = connections.get(target["name"])
    if target_ws is not None:
        await send_json(target_ws, {"type": "friends_updated", "friends": friend_usernames(target)})
        await send_json(target_ws, friend_requests_payload(target))


# ------------------------------------------------------------------------- Шахматы

CHESS_START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
CHESS_LEVELS = ("easy", "medium", "hard")
CHESS_PROMOTIONS = ("q", "r", "b", "n")


def chess_prune():
    """Убирает старые завершённые и просроченные партии, чтобы база не росла."""
    chess = db.setdefault("chess", {})
    now = time.time()
    changed = False
    for gid, g in list(chess.items()):
        status = g.get("status")
        updated = g.get("updated", 0)
        if status == "over" and now - updated > 24 * 3600:
            chess.pop(gid, None)
            changed = True
        elif status == "waiting" and now - updated > 7 * 24 * 3600:
            chess.pop(gid, None)
            changed = True
    if changed:
        save_db()


def public_chess_game(g):
    return {
        "id": g["id"],
        "white": g["white"],
        "black": g["black"],
        "inviter": g.get("inviter", ""),
        "inviteTo": g.get("inviteTo", ""),
        "status": g["status"],
        "fen": g.get("fen", CHESS_START_FEN),
        "turn": g.get("turn", "w"),
        "moves": g.get("moves", []),
        "result": g.get("result"),
        "drawOffer": g.get("drawOffer"),
        "created": g.get("created", 0),
        "updated": g.get("updated", 0),
    }


def chess_games_for(name):
    out = []
    for g in db.get("chess", {}).values():
        if name in (g.get("white"), g.get("black")):
            out.append(public_chess_game(g))
    out.sort(key=lambda x: -x.get("updated", 0))
    return out[:20]


def chess_color_of(g, name):
    if g.get("white") == name:
        return "w"
    if g.get("black") == name:
        return "b"
    return None


async def send_to_name(name, payload):
    target_ws = connections.get(name)
    if target_ws is not None:
        await send_json(target_ws, payload)


async def handle_chess(ws, me, msg):
    kind = msg.get("type")
    chess_prune()
    chess = db.setdefault("chess", {})

    if kind == "chess-invite":
        entry = db["users"].get(find_user_key(me))
        if entry is None:
            return
        target = find_user_by_username(msg.get("username"))
        if target is None:
            await send_json(ws, {"type": "chess_error", "error": "not_found"})
            return
        if target is entry:
            await send_json(ws, {"type": "chess_error", "error": "self"})
            return
        if (target.get("username") or "").casefold() not in {u.casefold() for u in friend_usernames(entry)}:
            await send_json(ws, {"type": "chess_error", "error": "not_friend"})
            return
        color = msg.get("color")
        if color not in ("w", "b", "random"):
            color = "random"
        if color == "random":
            color = secrets.choice(("w", "b"))
        other = target["name"]
        now = int(time.time())
        gid = "ch" + secrets.token_hex(8)
        g = {
            "id": gid,
            "white": me if color == "w" else other,
            "black": other if color == "w" else me,
            "inviter": me,
            "inviteTo": other,
            "status": "waiting",
            "fen": CHESS_START_FEN,
            "turn": "w",
            "moves": [],
            "result": None,
            "drawOffer": None,
            "created": now,
            "updated": now,
        }
        chess[gid] = g
        save_db()
        pub = public_chess_game(g)
        await send_json(ws, {"type": "chess_game", "game": pub})
        await send_to_name(other, {"type": "chess_invite", "game": pub, "from": me})
        return

    if kind == "chess-accept":
        g = chess.get(msg.get("gameId"))
        if g is None:
            await send_json(ws, {"type": "chess_error", "error": "not_found"})
            return
        if g.get("inviteTo") != me or g.get("status") != "waiting":
            await send_json(ws, {"type": "chess_error", "error": "not_invited"})
            return
        g["status"] = "active"
        g["updated"] = int(time.time())
        save_db()
        pub = public_chess_game(g)
        for name in {g["white"], g["black"]}:
            await send_to_name(name, {"type": "chess_game", "game": pub})
        return

    if kind == "chess-decline":
        g = chess.get(msg.get("gameId"))
        if g is None or g.get("inviteTo") != me or g.get("status") != "waiting":
            await send_json(ws, {"type": "chess_error", "error": "not_found"})
            return
        chess.pop(g["id"], None)
        save_db()
        await send_to_name(g["inviter"], {"type": "chess_invite_declined", "gameId": g["id"], "by": me})
        return

    if kind == "chess-cancel":
        g = chess.get(msg.get("gameId"))
        if g is None or g.get("inviter") != me or g.get("status") != "waiting":
            await send_json(ws, {"type": "chess_error", "error": "not_found"})
            return
        chess.pop(g["id"], None)
        save_db()
        await send_to_name(g["inviteTo"], {"type": "chess_invite_cancelled", "gameId": g["id"], "by": me})
        return

    if kind == "chess-move":
        g = chess.get(msg.get("gameId"))
        if g is None:
            await send_json(ws, {"type": "chess_error", "error": "not_found"})
            return
        if g.get("status") != "active":
            await send_json(ws, {"type": "chess_error", "error": "not_active"})
            return
        my_color = chess_color_of(g, me)
        if my_color is None:
            await send_json(ws, {"type": "chess_error", "error": "not_player"})
            return
        if g.get("turn") != my_color:
            await send_json(ws, {"type": "chess_error", "error": "not_your_turn"})
            return
        try:
            from_sq = int(msg.get("from"))
            to_sq = int(msg.get("to"))
        except (TypeError, ValueError):
            await send_json(ws, {"type": "chess_error", "error": "bad_move"})
            return
        if not (0 <= from_sq < 64 and 0 <= to_sq < 64) or from_sq == to_sq:
            await send_json(ws, {"type": "chess_error", "error": "bad_move"})
            return
        promo = msg.get("promotion")
        if promo is not None:
            promo = str(promo).lower()
            if promo not in CHESS_PROMOTIONS:
                await send_json(ws, {"type": "chess_error", "error": "bad_move"})
                return
        san = str(msg.get("san") or "")[:16]
        fen = str(msg.get("fen") or "")[:160]
        over = msg.get("over") if isinstance(msg.get("over"), dict) else None
        move = {"from": from_sq, "to": to_sq, "promotion": promo, "san": san, "by": me}
        g.setdefault("moves", []).append(move)
        if fen:
            g["fen"] = fen
        g["turn"] = "b" if g.get("turn") == "w" else "w"
        g["updated"] = int(time.time())
        g["drawOffer"] = None
        status = "active"
        result = None
        if over and over.get("over"):
            winner = over.get("winner")
            if winner not in ("w", "b"):
                winner = None
            g["status"] = "over"
            g["result"] = {"winner": winner, "reason": str(over.get("reason") or "")[:24]}
            status = "over"
            result = g["result"]
        save_db()
        payload = {
            "type": "chess_move",
            "gameId": g["id"],
            "move": move,
            "fen": g.get("fen"),
            "turn": g.get("turn"),
            "status": status,
            "result": result,
            "by": me,
        }
        await send_to_name(g["white"] if my_color == "b" else g["black"], payload)
        await send_json(ws, {**payload, "ack": True})
        return

    if kind == "chess-resign":
        g = chess.get(msg.get("gameId"))
        if g is None or g.get("status") != "active":
            await send_json(ws, {"type": "chess_error", "error": "not_active"})
            return
        my_color = chess_color_of(g, me)
        if my_color is None:
            await send_json(ws, {"type": "chess_error", "error": "not_player"})
            return
        g["status"] = "over"
        g["result"] = {"winner": "b" if my_color == "w" else "w", "reason": "resign"}
        g["updated"] = int(time.time())
        save_db()
        payload = {"type": "chess_over", "gameId": g["id"], "result": g["result"], "by": me}
        for name in {g["white"], g["black"]}:
            await send_to_name(name, payload)
        return

    if kind in ("chess-draw-offer", "chess-draw-accept", "chess-draw-decline"):
        g = chess.get(msg.get("gameId"))
        if g is None or g.get("status") != "active":
            await send_json(ws, {"type": "chess_error", "error": "not_active"})
            return
        my_color = chess_color_of(g, me)
        if my_color is None:
            await send_json(ws, {"type": "chess_error", "error": "not_player"})
            return
        opponent = g["black"] if my_color == "w" else g["white"]
        if kind == "chess-draw-offer":
            g["drawOffer"] = me
            g["updated"] = int(time.time())
            save_db()
            await send_to_name(opponent, {"type": "chess_draw_offer", "gameId": g["id"], "from": me})
            await send_json(ws, {"type": "chess_draw_offered", "gameId": g["id"]})
        elif kind == "chess-draw-accept":
            if not g.get("drawOffer") or g.get("drawOffer") == me:
                await send_json(ws, {"type": "chess_error", "error": "no_offer"})
                return
            g["status"] = "over"
            g["result"] = {"winner": None, "reason": "agreement"}
            g["drawOffer"] = None
            g["updated"] = int(time.time())
            save_db()
            payload = {"type": "chess_over", "gameId": g["id"], "result": g["result"], "by": me}
            for name in {g["white"], g["black"]}:
                await send_to_name(name, payload)
        else:
            g["drawOffer"] = None
            g["updated"] = int(time.time())
            save_db()
            await send_to_name(opponent, {"type": "chess_draw_declined", "gameId": g["id"], "by": me})
        return

    if kind == "chess-sync":
        g = chess.get(msg.get("gameId"))
        if g is None or chess_color_of(g, me) is None:
            await send_json(ws, {"type": "chess_error", "error": "not_found"})
            return
        await send_json(ws, {"type": "chess_game", "game": public_chess_game(g)})
        return


# ------------------------------------------------------------------------ Админ
# Доступ только у одного аккаунта: mitols с юзернеймом @42424242.
# Все админ-запросы строго на чтение: ничего не меняют в базе, никого не уведомляют.

ADMIN_NAME_KEY = "mitols"
ADMIN_USERNAME = "@42424242"


def is_admin_entry(entry):
    if not isinstance(entry, dict):
        return False
    if find_user_key(str(entry.get("name") or "")) == ADMIN_NAME_KEY:
        return True
    return (str(entry.get("username") or "")).casefold() == ADMIN_USERNAME


def is_admin_name(name):
    return is_admin_entry(db["users"].get(find_user_key(str(name or ""))))


def admin_users_payload():
    out = []
    for entry in db["users"].values():
        name = entry["name"]
        out.append(
            {
                "name": name,
                "username": entry.get("username", ""),
                "email": entry.get("email", ""),
                "avatar": entry.get("avatar", ""),
                "online": name in connections,
                "lastSeen": int(entry.get("lastSeen", 0) or 0),
                "created": int(entry.get("created", 0) or 0),
                "friends": len(entry.get("friends") or []),
                "admin": is_admin_entry(entry),
            }
        )
    out.sort(key=lambda u: u["name"].casefold())
    return out


def admin_last_text(m):
    text = str(m.get("text") or "").strip()
    if text:
        return text
    att = m.get("attachment") or {}
    if isinstance(att, dict) and att:
        return "📎 " + str(att.get("name") or "вложение")
    return ""


def admin_dialogs_payload(user):
    dialogs = {}
    for m in db["messages"]:
        if not isinstance(m, dict):
            continue
        ts = int(m.get("ts") or 0)
        gid = m.get("groupId")
        if gid:
            grp = db["groups"].get(gid) or {}
            members = grp.get("members") or []
            if user not in members and m.get("from") != user:
                continue
            key = "g:" + str(gid)
            d = dialogs.get(key)
            if d is None:
                d = dialogs[key] = {
                    "kind": "group",
                    "id": gid,
                    "name": grp.get("name") or "Группа",
                    "members": len(members),
                    "count": 0,
                    "lastTs": 0,
                    "lastText": "",
                }
            d["count"] += 1
            if ts >= d["lastTs"]:
                d["lastTs"] = ts
                d["lastText"] = admin_last_text(m)
            continue
        frm, to = m.get("from"), m.get("to")
        if frm == user and to and to != user:
            other = to
        elif to == user and frm and frm != user:
            other = frm
        else:
            continue
        key = "u:" + other
        d = dialogs.get(key)
        if d is None:
            d = dialogs[key] = {
                "kind": "user",
                "with": other,
                "name": other,
                "count": 0,
                "lastTs": 0,
                "lastText": "",
            }
        d["count"] += 1
        if ts >= d["lastTs"]:
            d["lastTs"] = ts
            d["lastText"] = admin_last_text(m)
    out = list(dialogs.values())
    out.sort(key=lambda d: (-d["lastTs"], str(d.get("name") or "").casefold()))
    return out


def admin_thread_messages(user, peer=None, group_id=None, limit=500):
    out = []
    if group_id:
        for m in db["messages"]:
            if isinstance(m, dict) and m.get("groupId") == group_id:
                out.append(m)
    elif peer:
        for m in db["messages"]:
            if not isinstance(m, dict) or m.get("groupId"):
                continue
            a, b = m.get("from"), m.get("to")
            if (a == user and b == peer) or (a == peer and b == user):
                out.append(m)
    out.sort(key=lambda m: int(m.get("ts") or 0))
    return out[-limit:]


async def handle_admin(ws, me, msg):
    if not is_admin_name(me):
        await send_json(ws, {"type": "admin_error", "error": "forbidden"})
        return
    kind = msg.get("type")
    if kind == "admin-users":
        await send_json(ws, {"type": "admin_users", "users": admin_users_payload()})
        return
    user = resolve_user(msg.get("user"))
    if not user:
        await send_json(ws, {"type": "admin_error", "error": "not_found"})
        return
    if kind == "admin-dialogs":
        await send_json(ws, {"type": "admin_dialogs", "user": user, "dialogs": admin_dialogs_payload(user)})
        return
    if kind == "admin-messages":
        group_id = msg.get("groupId")
        if group_id:
            if resolve_group(group_id) is None:
                await send_json(ws, {"type": "admin_error", "error": "not_found"})
                return
            gid = str(group_id)
            msgs = admin_thread_messages(user, group_id=gid)
            await send_json(ws, {"type": "admin_messages", "user": user, "kind": "group", "groupId": gid, "messages": msgs})
            return
        peer = resolve_user(msg.get("with"))
        if not peer or peer == user:
            await send_json(ws, {"type": "admin_error", "error": "not_found"})
            return
        msgs = admin_thread_messages(user, peer=peer)
        await send_json(ws, {"type": "admin_messages", "user": user, "kind": "user", "with": peer, "messages": msgs})


async def handle_message(ws, me, msg):
    kind = msg.get("type")
    if kind == "upload":
        await handle_upload(ws, me, msg)
        return
    if kind == "achievement-unlock":
        await handle_achievement(ws, me, msg)
        return
    if kind == "set-badges":
        await handle_set_badges(ws, me, msg)
        return
    if isinstance(kind, str) and kind.startswith("admin-"):
        await handle_admin(ws, me, msg)
        return
    if kind in ("message", "history", "typing", "read", "message-edit", "message-delete", "message-pin", "message-unpin", "forward"):
        await handle_chat(ws, me, msg)
    elif kind == "chat-archive":
        await handle_chat_archive(ws, me, msg)
    elif kind in ("block", "unblock"):
        await handle_block(ws, me, msg, kind == "block")
    elif kind in ("group-create", "group-add", "group-leave"):
        await handle_group(ws, me, msg)
    elif kind == "profile-update":
        await handle_profile_update(ws, me, msg)
    elif kind == "change-password":
        await handle_change_password(ws, me, msg)
    elif kind == "friend-add":
        await handle_friend_add(ws, me, msg)
    elif kind == "friend-accept":
        await handle_friend_accept(ws, me, msg)
    elif kind == "friend-decline":
        await handle_friend_decline(ws, me, msg)
    elif kind == "friend-remove":
        await handle_friend_remove(ws, me, msg)
    elif kind in ("chess-invite", "chess-accept", "chess-decline", "chess-cancel", "chess-move", "chess-resign",
                  "chess-draw-offer", "chess-draw-accept", "chess-draw-decline", "chess-sync"):
        await handle_chess(ws, me, msg)
    elif kind in CALL_SIGNALS:
        await handle_call(ws, me, msg)


async def handle(ws):
    try:
        async for raw in ws:
            try:
                msg = json.loads(raw)
            except ValueError:
                continue
            if not isinstance(msg, dict):
                continue
            current = conn_users.get(ws)
            if current is None:
                await handle_auth(ws, msg)
                continue
            await handle_message(ws, current, msg)
    except ConnectionClosed:
        pass
    finally:
        name = conn_users.get(ws)
        if name is not None and connections.get(name) is ws:
            del connections[name]
            conn_users.pop(ws, None)
            gone_entry = db["users"].get(find_user_key(name))
            if gone_entry is not None:
                gone_entry["lastSeen"] = int(time.time())
                save_db()
            for call_id, call in list(active_calls.items()):
                if name in (call["caller"], call["callee"]):
                    active_calls.pop(call_id, None)
                    other = call["callee"] if call["caller"] == name else call["caller"]
                    other_ws = connections.get(other)
                    if other_ws is not None:
                        await send_json(other_ws, {"type": "call-end", "from": name, "callId": call_id, "reason": "disconnected"})
            for key, rec in list(group_calls.items()):
                gid, call_id = key
                joined = rec["joined"]
                invited = rec["invited"]
                group = resolve_group(gid)
                members = group["members"] if group is not None else sorted(joined | invited)
                if name not in joined:
                    if name in invited:
                        invited.discard(name)
                        if group is not None:
                            broadcast_group_call_state(group, call_id, rec)
                    if not joined and not invited:
                        group_calls.pop(key, None)
                    continue
                joined.discard(name)
                invited.discard(name)
                public = {"type": "group-call-member-left", "groupId": gid, "callId": call_id, "user": name}
                for member in list(joined):
                    other_ws = connections.get(member)
                    if other_ws is not None:
                        send_json_nowait(other_ws, public)
                if not joined:
                    ended = {"type": "group-call-ended", "groupId": gid, "callId": call_id, "from": name}
                    for member in list(members):
                        if member == name:
                            continue
                        other_ws = connections.get(member)
                        if other_ws is not None:
                            send_json_nowait(other_ws, ended)
                    group_calls.pop(key, None)
                elif group is not None:
                    broadcast_group_call_state(group, call_id, rec)
            await broadcast_presence()


# ------------------------------------------------------------------- HTTP / ICE


def ice_servers():
    stun = os.environ.get(
        "STUN_URL",
        "stun:stun.l.google.com:19302,stun:stun1.l.google.com:19302,stun:stun2.l.google.com:19302,"
        "stun:stun.cloudflare.com:3478,stun:stun.sipnet.ru:3478,stun:stun.sipnet.ru:3479",
    )
    servers = [{"urls": [u.strip() for u in stun.split(",") if u.strip()]}]
    turn = os.environ.get("TURN_URL", "").strip()
    turn_user = os.environ.get("TURN_USER", "").strip()
    turn_pass = os.environ.get("TURN_PASS", "").strip()
    if not turn:
        servers.append(
            {
                "urls": [
                    "turn:eu-central.turnix.io:3478?transport=udp",
                    "turn:eu-central.turnix.io:3478?transport=tcp",
                    "turns:eu-central.turnix.io:443?transport=udp",
                    "turns:eu-central.turnix.io:443?transport=tcp",
                ],
                "username": "2756f008-173a-4aa8-ae2c-abd3d7ca612e",
                "credential": "e1b10cc7efc7be616be0f5b920fa2308",
            }
        )
        return servers
    servers.append(
        {
            "urls": [u.strip() for u in turn.split(",") if u.strip()],
            "username": turn_user,
            "credential": turn_pass,
        }
    )
    return servers


def http_response(status, reason, body=b"", content_type="text/plain; charset=utf-8", extra=None):
    headers = [("Content-Type", content_type), ("Content-Length", str(len(body))), ("Cache-Control", "no-cache")]
    if extra:
        headers.extend(extra)
    return Response(status, reason, Headers(headers), body)


def html_escape(text):
    return (
        str(text)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def mailbox_page():
    items = ensure_mailbox()
    if not items:
        body = "<p>Писем пока нет. Зарегистрируйтесь — и письмо с кодом появится здесь.</p>"
    else:
        parts = []
        for item in reversed(items):
            parts.append(
                "<article class='mail'>"
                f"<div class='meta'><span>{html_escape(item.get('to', ''))}</span>"
                f"<time>{time.strftime('%H:%M:%S', time.localtime(item.get('ts', 0) / 1000))}</time></div>"
                f"<div class='subj'>{html_escape(item.get('subject', ''))}</div>"
                f"<pre>{html_escape(item.get('body', ''))}</pre>"
                "</article>"
            )
        body = "".join(parts)
    html = f"""<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Локальная почта — кулебяка</title>
<style>
body{{font-family:Segoe UI,system-ui,Arial,sans-serif;background:#0a1120;color:#e9effc;margin:0;padding:24px}}
h1{{font-size:20px;margin:0 0 6px}}
.hint{{color:#8c9dbd;font-size:13px;margin:0 0 18px;line-height:1.5}}
article.mail{{background:#121e36;border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:14px 16px;margin-bottom:12px;max-width:680px}}
.meta{{display:flex;justify-content:space-between;gap:10px;color:#8c9dbd;font-size:12.5px;flex-wrap:wrap}}
.subj{{font-weight:650;margin:6px 0 8px}}
pre{{white-space:pre-wrap;word-break:break-word;font-size:14px;line-height:1.45;margin:0}}
</style></head><body><h1>Локальная почта кулебяка</h1>
<p class="hint">Демонстрационный почтовый ящик: сюда попадают письма, пока не настроена настоящая отправка (SMTP). Это имитация почты для проверки регистрации.</p>
{body}</body></html>"""
    return html.encode("utf-8")


async def process_request(connection, request):
    path = urlparse(request.path).path
    is_upgrade = "websocket" in (request.headers.get("Upgrade") or "").lower()

    if path == "/ws":
        return None

    if is_upgrade:
        return http_response(404, "Not Found", b"Not Found")

    if path == "/health":
        return http_response(200, "OK", b"ok")

    if path == "/api/config":
        body = json.dumps({"iceServers": ice_servers(), "mailMode": MAIL_MODE}).encode("utf-8")
        return http_response(200, "OK", body, "application/json; charset=utf-8", [("Cache-Control", "no-store")])

    if path == "/api/mail-diag":
        body = json.dumps(smtp_diag(), ensure_ascii=False).encode("utf-8")
        return http_response(200, "OK", body, "application/json; charset=utf-8", [("Cache-Control", "no-store")])

    if path == "/api/mailbox":
        body = json.dumps({"messages": list(reversed(ensure_mailbox()))}, ensure_ascii=False).encode("utf-8")
        return http_response(200, "OK", body, "application/json; charset=utf-8", [("Cache-Control", "no-store")])

    if path == "/mailbox":
        return http_response(200, "OK", mailbox_page(), "text/html; charset=utf-8")

    if path.startswith("/uploads/"):
        fname = path[len("/uploads/"):]
        if not UPLOAD_NAME_RE.match(fname):
            return http_response(404, "Not Found", b"Not Found")
        target = UPLOAD_DIR / fname
        try:
            body = target.read_bytes() if target.is_file() else None
        except OSError:
            body = None
        if body is None and DATABASE_URL:
            try:
                body = _pg_upload_load(fname)
            except Exception as exc:  # noqa: BLE001
                print(f"[uploads] не удалось прочитать файл из Postgres: {exc}", flush=True)
                body = None
        if body is None:
            return http_response(404, "Not Found", b"Not Found")
        ext = fname.rsplit(".", 1)[-1].lower()
        if ext in UPLOAD_IMAGE_EXTS:
            return http_response(200, "OK", body, UPLOAD_MIME.get(ext, "application/octet-stream"),
                                 [("X-Content-Type-Options", "nosniff")])
        if ext in UPLOAD_MEDIA_EXTS:
            return http_response(200, "OK", body, UPLOAD_MEDIA_EXTS[ext],
                                 [("X-Content-Type-Options", "nosniff")])
        return http_response(200, "OK", body, "application/octet-stream",
                             [("X-Content-Type-Options", "nosniff"),
                              ("Content-Disposition", f'attachment; filename="{fname}"')])

    rel = "index.html" if path in ("", "/") else unquote(path).lstrip("/")
    try:
        target = (PUBLIC_DIR / rel).resolve()
        target.relative_to(PUBLIC_DIR.resolve())
    except (ValueError, OSError):
        return http_response(403, "Forbidden", b"Forbidden")

    if not target.is_file():
        return http_response(404, "Not Found", b"Not Found")

    try:
        body = target.read_bytes()
    except OSError:
        return http_response(500, "Internal Server Error", b"Internal Server Error")

    ctype = CONTENT_TYPES.get(target.suffix.lower(), DEFAULT_TYPE)
    rng = request.headers.get("Range")
    if rng and rng.startswith("bytes="):
        spec = rng[6:].split(",")[0].strip()
        start_s, _, end_s = spec.partition("-")
        total = len(body)
        try:
            if start_s == "":
                length = int(end_s)
                start = max(0, total - length)
                end = total - 1
            else:
                start = int(start_s)
                end = int(end_s) if end_s else total - 1
            if start < 0 or start > end or start >= total:
                raise ValueError
            end = min(end, total - 1)
        except ValueError:
            return Response(
                416,
                "Range Not Satisfiable",
                Headers([("Content-Range", f"bytes */{total}"), ("Content-Length", "0")]),
                b"",
            )
        chunk = body[start:end + 1]
        headers = [
            ("Content-Type", ctype),
            ("Content-Length", str(len(chunk))),
            ("Content-Range", f"bytes {start}-{end}/{total}"),
            ("Accept-Ranges", "bytes"),
            ("Cache-Control", "no-cache"),
        ]
        return Response(206, "Partial Content", Headers(headers), chunk)

    return http_response(200, "OK", body, ctype, [("Accept-Ranges", "bytes")])


async def main():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    purge_expired_pending()
    async with serve(
        handle,
        HOST,
        PORT,
        process_request=process_request,
        ping_interval=20,
        ping_timeout=30,
        max_size=40 * 1024 * 1024,
    ):
        mode_text = {
            "notisend": f"NotiSend API (от {MAIL_SENDER_EMAIL})",
            "brevo": f"Brevo API (от {MAIL_SENDER_EMAIL})",
            "smtp2go": f"SMTP2GO API (от {MAIL_SENDER_EMAIL})",
            "smtp": f"SMTP {SMTP_HOST}",
            "local": f"локальная почта → http://localhost:{PORT}/mailbox",
            "disabled": "почта отключена",
        }[MAIL_MODE]
        print(f"кулебяка запущен: http://localhost:{PORT}  (порт {PORT}, слушаю {HOST}; почта: {mode_text})", flush=True)
        await asyncio.Future()


if __name__ == "__main__":
    import sys

    if len(sys.argv) >= 3 and sys.argv[1] == "--test-mail":
        to_addr = sys.argv[2]
        if MAIL_MODE not in ("smtp", "brevo", "smtp2go", "notisend"):
            print("Почта не настроена: заполните smtp.json (host, user, pass) или NOTISEND_API_TOKEN / BREVO_API_KEY / SMTP2GO_API_KEY и повторите.", flush=True)
            raise SystemExit(2)
        try:
            subject = "Тест почты — кулебяка"
            body = "Это тестовое письмо от «кулебяка». Если вы его видите — отправка почты настроена."
            if MAIL_MODE == "notisend":
                send_via_notisend(to_addr, subject, body)
                print(f"Письмо отправлено на {to_addr} (NotiSend API, от {MAIL_SENDER_EMAIL})", flush=True)
            elif MAIL_MODE == "smtp2go":
                send_via_smtp2go(to_addr, subject, body)
                print(f"Письмо отправлено на {to_addr} (SMTP2GO API, от {MAIL_SENDER_EMAIL})", flush=True)
            elif MAIL_MODE == "brevo":
                send_via_brevo(to_addr, subject, body)
                print(f"Письмо отправлено на {to_addr} (Brevo API, от {MAIL_SENDER_EMAIL})", flush=True)
            else:
                send_via_smtp(to_addr, subject, body)
                print(f"Письмо отправлено на {to_addr} (сервер {SMTP_HOST}:{SMTP_PORT})", flush=True)
        except Exception as exc:  # noqa: BLE001
            print(f"Не удалось отправить письмо: {exc}", flush=True)
            raise SystemExit(1)
    else:
        try:
            asyncio.run(main())
        except KeyboardInterrupt:
            pass
