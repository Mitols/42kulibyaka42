#!/usr/bin/env python3
"""E2E-тест «кулебяка» в реальном браузере (Edge).

Проверяет: регистрацию по почте с кодом (в т.ч. неверный код), личный чат, группы
(создание, добавление участника, выход), групповой голосовой и видеозвонок,
личные звонки, звонки БЕЗ микрофона и камеры (режим слушателя/наблюдателя),
кнопки звонка (микрофон, камера, звук, полный экран), историю после перезагрузки.

Запуск (сервер должен быть на http://localhost:8000):
    python tests/test_e2e.py [base_url]
"""
import json
import re
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8000").rstrip("/")
SUF = str(int(time.time() * 1000))[-6:]
PASSWORD = "test1234"
SHOTS = Path(tempfile.gettempdir()) / "gigatool" / "volna-shots"
SHOTS.mkdir(parents=True, exist_ok=True)

FAKE_ARGS = [
    "--use-fake-ui-for-media-stream",
    "--use-fake-device-for-media-stream",
    "--autoplay-policy=no-user-gesture-required",
]


def log(text):
    print(f"[e2e] {text}", flush=True)


def mailbox_code(email_addr, timeout=10):
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(BASE + "/api/mailbox", timeout=5) as r:
                data = json.loads(r.read().decode("utf-8"))
        except Exception:
            data = {"messages": []}
        for item in data.get("messages", []):
            if item.get("to", "").lower() == email_addr.lower():
                m = re.search(r"\b(\d{6})\b", item.get("body", ""))
                if m:
                    return m.group(1)
        time.sleep(0.2)
    raise AssertionError(f"письмо с кодом для {email_addr} не найдено в /api/mailbox")


class User:
    def __init__(self, browser, name, email, fake_media=True, test_wrong_code=False):
        self.name = name
        self.email = email
        perms = ["microphone", "camera"] if fake_media else []
        self.ctx = browser.new_context(permissions=perms, viewport={"width": 1280, "height": 800})
        if fake_media:
            self.ctx.grant_permissions(["microphone", "camera"], origin=BASE)
        self.page = self.ctx.new_page()
        self.errors = []
        self.page.on("pageerror", lambda e: self.errors.append(str(e)))
        self.page.on("console", lambda m: self.errors.append(m.text) if m.type == "error" else None)
        self.page.on("dialog", lambda d: d.accept())
        self.page.goto(BASE, wait_until="domcontentloaded")
        self.page.click("#tab-register")
        self.page.fill("#auth-name", name)
        self.page.fill("#auth-email", email)
        self.page.fill("#auth-password", PASSWORD)
        self.page.click("#auth-submit")
        self.page.wait_for_selector("#code-form:not([hidden])", timeout=10000)
        expect(self.page.locator("#code-email")).to_have_text(email.lower())
        if test_wrong_code:
            wrong = "000000" if mailbox_code(email) != "000000" else "111111"
            self.page.fill("#code-input", wrong)
            self.page.click("#code-submit")
            expect(self.page.locator("#code-error")).to_contain_text("Неверный код", timeout=5000)
            log("неверный код отклонён с сообщением")
        code = mailbox_code(email)
        self.page.fill("#code-input", code)
        self.page.click("#code-submit")
        self.page.wait_for_selector("#app:not([hidden])", timeout=10000)
        expect(self.page.locator("#me-name")).to_have_text(name)

    def add_friend_request(self, peer):
        page = self.page
        page.fill("#search", peer)
        row = page.locator("#users .user", has_text=peer).first
        row.wait_for(timeout=10000)
        add = row.locator("button.user-add")
        if add.count() > 0:
            add.click()
            expect(row.locator(".user-add.sent")).to_have_count(1, timeout=5000)
        page.fill("#search", "")

    def accept_friend_request(self, peer):
        page = self.page
        row = page.locator("#users .user-request", has_text=peer).first
        row.wait_for(timeout=10000)
        row.locator(".req-accept").click()
        expect(page.locator("#users .user-request", has_text=peer)).to_have_count(0, timeout=5000)

    def open_user(self, peer):
        page = self.page
        page.fill("#search", peer)
        row = page.locator("#users .user", has_text=peer).first
        row.wait_for(timeout=10000)
        add = row.locator("button.user-add")
        if add.count() > 0:
            add.click()
            expect(row.locator(".user-add.sent")).to_have_count(1, timeout=5000)
        page.fill("#search", "")
        page.locator("#users .user", has_text=peer).first.click()
        expect(self.page.locator("#peer-name")).to_have_text(peer)

    def open_group(self, group_name):
        self.page.locator(".user", has_text=group_name).first.click()
        expect(self.page.locator("#peer-name")).to_have_text(group_name)

    def close(self):
        self.ctx.close()


def wait_active(page, who=""):
    page.wait_for_function(
        "() => { const t = document.getElementById('call-timer').textContent.trim(); return /^\\d\\d:\\d\\d$/.test(t); }",
        timeout=30000,
    )
    log(f"звонок активен ({who})")


def remote_stats(page):
    return page.evaluate(
        """() => {
            const v = document.getElementById('remote-video');
            const s = v.srcObject;
            if (!s) return {total: 0, audio: 0, video: 0, w: 0, muted: v.muted, paused: v.paused};
            return {
                total: s.getTracks().length,
                audio: s.getAudioTracks().length,
                video: s.getVideoTracks().length,
                w: v.videoWidth,
                muted: v.muted,
                paused: v.paused,
            };
        }"""
    )


def wait_group_connected(page, my_name, expected, timeout=30000):
    page.wait_for_function(
        """([me, expected]) => {
            const tiles = [...document.querySelectorAll('#group-grid .tile')];
            const peers = tiles.filter(t => t.dataset.user !== me);
            if (peers.length < expected) return false;
            return peers.every(t => t.classList.contains('connected'));
        }""",
        arg=[my_name, expected],
        timeout=timeout,
    )


def group_peers(page, my_name):
    return page.evaluate(
        """(me) => {
            const out = {};
            for (const tile of document.querySelectorAll('#group-grid .tile')) {
                const user = tile.dataset.user;
                if (user === me) continue;
                const v = tile.querySelector('.tile-video');
                const chip = tile.querySelector('.tile-chip');
                const s = v.srcObject;
                out[user] = {
                    connected: tile.classList.contains('connected'),
                    videoHidden: v.hidden,
                    videoW: v.videoWidth || 0,
                    hasStream: !!s,
                    streamAudio: s ? s.getAudioTracks().length : 0,
                    streamVideo: s ? s.getVideoTracks().length : 0,
                    chipHidden: chip.hidden,
                    chipText: chip.textContent,
                };
            }
            return out;
        }""",
        my_name,
    )


def call_buttons_visible(page):
    for sel in ("#btn-mute", "#btn-speaker", "#btn-fullscreen", "#btn-hangup"):
        assert page.locator(sel).is_visible(), f"кнопка {sel} должна быть видна"
    return True


def group_call_buttons_visible(page):
    for sel in ("#btn-gmute", "#btn-gspeaker", "#btn-gfullscreen", "#btn-ghangup"):
        assert page.locator(sel).is_visible(), f"кнопка {sel} должна быть видна"
    return True


def main():
    n_a, n_b, n_c = f"Алина{SUF}", f"Борис{SUF}", f"Вера{SUF}"
    n_l = f"Лена{SUF}"
    e_a, e_b, e_c, e_l = f"alina{SUF}@example.com", f"boris{SUF}@example.com", f"vera{SUF}@example.com", f"lena{SUF}@example.com"
    group_name = f"Компания{SUF}"

    log(f"пользователи: {n_a}, {n_b}, {n_c} (с микрофоном/камерой) и {n_l} (без микрофона и камеры)")
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge", headless=True, args=FAKE_ARGS)
        # Браузер «без устройств»: без флагов фейковых медиа и без разрешений
        browser_plain = p.chromium.launch(channel="msedge", headless=True, args=["--autoplay-policy=no-user-gesture-required"])

        a = User(browser, n_a, e_a, fake_media=True, test_wrong_code=True)
        b = User(browser, n_b, e_b)
        c = User(browser, n_c, e_c)
        listener = User(browser_plain, n_l, e_l, fake_media=False)
        log("регистрация по почте с кодом из письма работает (в т.ч. повтор после неверного кода)")

        # --- присутствие, поиск по имени/@юзернейму и личный чат ---
        a.page.fill("#search", n_b)
        row_b = a.page.locator(".user", has_text=n_b).first
        row_b.wait_for(timeout=10000)
        expect(row_b.locator(".user-sub")).to_contain_text("@")
        expect(row_b.locator(".user-sub")).to_contain_text("в сети")
        a.page.fill("#search", "")
        # поиск работает только по полному имени или @юзернейму
        a.page.fill("#search", n_b[:4])
        expect(a.page.locator("#users .user", has_text=n_b)).to_have_count(0, timeout=3000)
        expect(a.page.locator("#users .users-empty")).to_be_visible()
        a.page.fill("#search", "")
        # заявка в друзья: Алина отправляет, Борис одобряет
        a.add_friend_request(n_b)
        expect(a.page.locator("#users .user", has_text=n_b)).to_have_count(0, timeout=500)
        b.accept_friend_request(n_a)
        a.page.locator("#users .user", has_text=n_b).first.wait_for(timeout=8000)
        a.open_user(n_b)
        b.open_user(n_a)
        a.page.fill("#input", "Привет, Борис!")
        a.page.press("#input", "Enter")
        expect(b.page.locator(".msg.in .msg-text")).to_have_text("Привет, Борис!", timeout=5000)
        expect(a.page.locator(".msg.out .msg-text")).to_have_text("Привет, Борис!")
        log("личный чат работает")

        # --- редактирование и удаление своих сообщений ---
        a.page.locator(".msg.out").first.click(button="right")
        expect(a.page.locator("#msg-menu")).to_be_visible()
        a.page.locator("#msg-menu button", has_text="Редактировать").click()
        expect(a.page.locator("#edit-bar")).to_be_visible()
        a.page.fill("#input", "Привет, Борис! (изменено)")
        a.page.press("#input", "Enter")
        expect(a.page.locator(".msg.out .msg-text")).to_have_text("Привет, Борис! (изменено)", timeout=5000)
        expect(b.page.locator(".msg.in .msg-text")).to_have_text("Привет, Борис! (изменено)", timeout=5000)
        expect(b.page.locator(".msg.in .msg-meta")).to_contain_text("изменено", timeout=5000)
        a.page.locator(".msg.out .msg-text").first.click(button="right")
        expect(a.page.locator("#msg-menu")).to_be_visible()
        a.page.locator("#msg-menu button", has_text="Удалить").click()
        expect(a.page.locator(".msg.out")).to_have_count(0, timeout=5000)
        expect(b.page.locator(".msg.in .msg-text")).to_have_count(0, timeout=5000)
        log("редактирование и удаление своих сообщений работает")

        # --- настройки звука ---
        a.page.click("#btn-settings")
        a.page.click('.settings-tab[data-section="sound"]')
        expect(a.page.locator("#vol-notify")).to_be_visible()
        a.page.evaluate("""() => { const el = document.getElementById('vol-notify'); el.value = '40'; el.dispatchEvent(new Event('input', {bubbles: true})); }""")
        val = a.page.evaluate("() => localStorage.getItem('kulebaka_vol_notify')")
        assert val == "0.4", val
        a.page.click("#sound-test-notify")
        expect(a.page.locator("#sound-test-notify")).to_be_visible()
        a.page.evaluate("""() => { const el = document.getElementById('vol-notify'); el.value = '100'; el.dispatchEvent(new Event('input', {bubbles: true})); }""")
        a.page.click("#settings-close")
        expect(a.page.locator("#settings-modal")).to_be_hidden()
        log("настройки звука сохраняются")

        # Алина и Лена — друзья (нужно для добавления Лены в группу)
        a.add_friend_request(n_l)
        listener.accept_friend_request(n_a)
        a.page.locator("#users .user", has_text=n_l).first.wait_for(timeout=8000)

        # --- группа: создание, добавление участника ---
        a.page.click("#btn-new-group")
        expect(a.page.locator("#group-modal")).to_be_visible()
        a.page.fill("#group-name", group_name)
        a.page.locator(".pick-row", has_text=n_b).locator(".pick-checkbox").check()
        a.page.click("#btn-group-create")
        a.page.wait_for_selector(f".user:has-text('{group_name}')")
        expect(a.page.locator("#peer-name")).to_have_text(group_name)
        b.page.wait_for_selector(f".user:has-text('{group_name}')")

        # кнопка «Добавить участника» в шапке группы
        a.page.click("#btn-group-add")
        expect(a.page.locator("#add-modal")).to_be_visible()
        a.page.locator("#add-members .pick-row", has_text=n_l).locator(".pick-checkbox").check()
        a.page.click("#btn-add-submit")
        expect(a.page.locator("#add-modal")).to_be_hidden()
        expect(a.page.locator("#peer-status")).to_contain_text("3 участника", timeout=5000)
        listener.page.wait_for_selector(f".user:has-text('{group_name}')", timeout=5000)
        log("группа создана, участник добавлен кнопкой «Добавить участника»")

        # сообщения в группу
        b.open_group(group_name)
        listener.open_group(group_name)
        a.page.fill("#input", "Всем привет в группе!")
        a.page.press("#input", "Enter")
        expect(b.page.locator(".msg.in .msg-text")).to_have_text("Всем привет в группе!", timeout=5000)
        expect(listener.page.locator(".msg.in .msg-text")).to_have_text("Всем привет в группе!", timeout=5000)
        expect(listener.page.locator(".msg.in .msg-author")).to_have_text(n_a)
        log("групповая переписка работает")

        # --- групповой ГОЛОСОВОЙ звонок: Алина + Борис + Лена (без микрофона!) ---
        a.page.click("#btn-call")
        # выбираем, кому именно звонить: открывается окно со списком участников группы
        expect(a.page.locator("#call-pick-modal")).to_be_visible(timeout=3000)
        expect(a.page.locator("#call-pick-title")).to_contain_text("Голосовой звонок")
        a.page.click("#call-pick-all")
        a.page.click("#call-pick-start")
        expect(a.page.locator("#call-pick-modal")).to_be_hidden()
        for u in (b, listener):
            expect(u.page.locator("#incoming")).to_be_visible(timeout=5000)
            expect(u.page.locator("#incoming-type")).to_contain_text("Групповой звонок")
            expect(u.page.locator(".incoming-note")).to_be_visible()
        b.page.click("#btn-accept")
        listener.page.click("#btn-accept")
        wait_group_connected(a.page, n_a, 2)
        wait_group_connected(b.page, n_b, 2)
        wait_group_connected(listener.page, n_l, 2)
        log("Лена приняла звонок без микрофона и камеры — она в звонке")

        # у Лены видна подсказка о режиме наблюдателя и все кнопки
        expect(listener.page.locator("#group-call-hint")).to_be_visible()
        expect(listener.page.locator("#group-call-hint")).to_contain_text("режиме наблюдателя")
        group_call_buttons_visible(listener.page)
        # Лена слышит Алину и Бориса: у неё есть аудиопотоки и <audio> с sound
        l_peers = group_peers(listener.page, n_l)
        log(f"плитки у Лены (без микрофона): { {k: (v['connected'], v['streamAudio'], v['streamVideo'], v['chipText']) for k, v in l_peers.items()} }")
        for n in (n_a, n_b):
            info = l_peers.get(n)
            assert info and info["connected"] and info["hasStream"] and info["streamAudio"] >= 1, (n, info)
        audio_ok = listener.page.evaluate(
            """() => [...document.querySelectorAll('audio')].filter(a => a.srcObject && a.srcObject.getAudioTracks().length && !a.muted).length"""
        )
        assert audio_ok >= 1, "у слушателя должен быть активный аудиопоток"
        # у Алины плитка Лены помечена как «наблюдатель»
        a_peers = group_peers(a.page, n_a)
        linfo = a_peers.get(n_l)
        assert linfo and linfo["connected"], linfo
        assert not linfo["chipHidden"] and linfo["chipText"] == "наблюдатель", linfo
        log("у остальных плитка Лены помечена «наблюдатель», Лена слышит всех")

        # кнопка микрофона у Лены не ломает звонок, показывает пояснение
        listener.page.click("#btn-gmute")
        expect(listener.page.locator("#toast")).to_contain_text("Микрофон недоступен", timeout=3000)
        assert "off" not in (listener.page.locator("#btn-gmute").get_attribute("class") or "")
        # звук звонка у Лены можно выключить и включить
        listener.page.click("#btn-gspeaker")
        assert "off" in (listener.page.locator("#btn-gspeaker").get_attribute("class") or "")
        muted_audio = listener.page.evaluate(
            "() => [...document.querySelectorAll('audio')].every(a => a.muted)"
        )
        assert muted_audio, "выключение звука должно мьютить все аудиопотоки"
        listener.page.click("#btn-gspeaker")
        assert "off" not in (listener.page.locator("#btn-gspeaker").get_attribute("class") or "")
        log("кнопки «микрофон» и «звук» в групповом звонке работают (включая слушателя)")
        listener.page.screenshot(path=str(SHOTS / "20-listener-group-call.png"))

        # mute/cam у обычного участника
        a.page.click("#btn-gmute")
        assert "off" in (a.page.locator("#btn-gmute").get_attribute("class") or "")
        a.page.click("#btn-gmute")
        assert "off" not in (a.page.locator("#btn-gmute").get_attribute("class") or "")

        # выходим: Алина выходит, у остальных её плитка исчезает; Борис выходит — Лена осталась одна,
        # звонок при этом продолжается (она может ждать остальных), и выходит сама
        a.page.click("#btn-ghangup")
        expect(a.page.locator("#group-call")).to_be_hidden(timeout=5000)
        for u in (b, listener):
            u.page.wait_for_function(
                "(name) => !document.querySelector(`#group-grid .tile[data-user=\"${name}\"]`)",
                arg=n_a,
                timeout=8000,
            )
            expect(u.page.locator("#group-call")).to_be_visible()
        # Алина видит в чате баннер идущего звонка и может вернуться в него
        expect(a.page.locator("#call-banner")).to_be_visible(timeout=5000)
        expect(a.page.locator("#call-banner-join")).to_be_visible()
        b.page.click("#btn-ghangup")
        expect(b.page.locator("#group-call")).to_be_hidden(timeout=5000)
        expect(listener.page.locator("#group-call")).to_be_visible()
        listener.page.click("#btn-ghangup")
        expect(listener.page.locator("#group-call")).to_be_hidden(timeout=5000)
        for u in (a, b, listener):
            expect(u.page.locator("#call-banner")).to_be_hidden(timeout=8000)
        log("групповой голосовой звонок с участником без микрофона работает, выходы обработаны")

        # --- ЛИЧНЫЙ ВИДЕОЗВОНОК: Алина (с камерой) звонит Лене (без камеры/микрофона) ---
        a.open_user(n_l)
        listener.open_user(n_a)
        a.page.click("#btn-video")
        expect(listener.page.locator("#incoming")).to_be_visible(timeout=5000)
        expect(listener.page.locator("#incoming-type")).to_have_text("Входящий видеозвонок")
        listener.page.click("#btn-accept")
        wait_active(a.page, n_a)
        wait_active(listener.page, n_l)
        listener.page.wait_for_function(
            "() => { const v = document.getElementById('remote-video'); return v && v.srcObject && v.videoWidth > 0; }",
            timeout=20000,
        )
        st_l = remote_stats(listener.page)
        st_a = remote_stats(a.page)
        log(f"Лена (без камеры) в видеозвонке видит Алину: {st_l}; у Алины: {st_a}")
        assert st_l["video"] >= 1 and st_l["audio"] >= 1 and st_l["w"] > 0, st_l
        assert st_l["muted"] is False, "звук собеседника не должен быть замьючен"
        expect(listener.page.locator("#call-hint")).to_be_visible()
        expect(listener.page.locator("#call-hint")).to_contain_text("только слушаете и смотрите")
        call_buttons_visible(listener.page)
        assert listener.page.locator("#local-video").is_hidden(), "у Лены нет своей камеры — превью скрыто"
        assert listener.page.locator("#btn-cam").is_visible(), "кнопка камеры всё равно есть"
        # камера/микрофон у Лены: кнопки есть, нажатие даёт пояснение
        listener.page.click("#btn-cam")
        expect(listener.page.locator("#toast")).to_contain_text("Камера недоступна", timeout=3000)
        assert a.page.locator("#remote-placeholder").is_visible(), "у Алины вместо видео Лены — аватар"
        # звук собеседника: выкл/вкл
        listener.page.click("#btn-speaker")
        assert remote_stats(listener.page)["muted"] is True
        listener.page.click("#btn-speaker")
        assert remote_stats(listener.page)["muted"] is False
        # полный экран доступен как кнопка (вызов не должен ронять страницу)
        listener.page.click("#btn-fullscreen")
        listener.page.wait_for_timeout(300)
        if listener.page.evaluate("() => !!document.fullscreenElement"):
            listener.page.click("#btn-fullscreen")
        listener.page.screenshot(path=str(SHOTS / "21-listener-video-call.png"))
        log("Лена без камеры и микрофона приняла видеозвонок: видит и слышит Алину, все кнопки на месте")

        # Лена завершает звонок
        listener.page.click("#btn-hangup")
        expect(a.page.locator("#call-screen")).to_be_hidden(timeout=5000)
        expect(listener.page.locator("#call-screen")).to_be_hidden(timeout=5000)
        log("Лена завершила видеозвонок")

        # --- ЛИЧНЫЙ ГОЛОСОВОЙ звонок от Лены (без микрофона) к Алине ---
        listener.page.click("#btn-call")
        expect(a.page.locator("#incoming")).to_be_visible(timeout=5000)
        a.page.click("#btn-accept")
        wait_active(listener.page, n_l)
        wait_active(a.page, n_a)
        # у Алины нет входящего звука от Лены, но соединение установлено; у Лены — звук Алины
        st_l2 = remote_stats(listener.page)
        assert st_l2["audio"] >= 1, st_l2
        expect(listener.page.locator("#call-hint")).to_be_visible()
        log("звонок от пользователя без микрофона соединяется: он слышит собеседника")
        listener.page.click("#btn-hangup")
        expect(a.page.locator("#call-screen")).to_be_hidden(timeout=5000)
        expect(listener.page.locator("#call-screen")).to_be_hidden(timeout=5000)

        # --- обычный личный звонок с микрофоном (регрессия) ---
        a.open_user(n_b)
        b.open_user(n_a)
        a.page.click("#btn-call")
        expect(b.page.locator("#incoming")).to_be_visible(timeout=5000)
        b.page.click("#btn-accept")
        wait_active(a.page, n_a)
        wait_active(b.page, n_b)
        st_a, st_b = remote_stats(a.page), remote_stats(b.page)
        assert st_a["audio"] >= 1 and st_b["audio"] >= 1, (st_a, st_b)
        assert a.page.locator("#remote-video").get_attribute("class").find("audio-only") >= 0
        call_buttons_visible(a.page)
        # сворачивание звонка в маленький квадратик и разворачивание
        a.page.click("#btn-minimize")
        expect(a.page.locator("#call-screen.minimized")).to_be_visible(timeout=3000)
        mini_box = a.page.locator("#call-screen").bounding_box()
        assert mini_box and mini_box["width"] <= 170 and mini_box["height"] <= 170, mini_box
        a.page.click("#btn-restore-call")
        expect(a.page.locator("#call-screen.minimized")).to_have_count(0, timeout=3000)
        log("звонок сворачивается в квадратик и разворачивается обратно")
        b.page.click("#btn-hangup")
        expect(a.page.locator("#call-screen")).to_be_hidden(timeout=5000)
        expect(b.page.locator("#call-screen")).to_be_hidden(timeout=5000)
        log("обычный личный звонок работает, кнопки на месте")

        # --- группа: Вера (обычный участник) выходит из группы кнопкой ---
        c.page.click("#btn-new-group")
        c.page.fill("#group-name", f"Временная{SUF}")
        c.page.click("#btn-group-create")
        c.page.wait_for_selector(f".user:has-text('Временная{SUF}')")
        # после создания открывается чат группы — проверим кнопку выхода
        expect(c.page.locator("#peer-name")).to_have_text(f"Временная{SUF}")
        c.page.click("#btn-group-leave")
        c.page.wait_for_function("(name) => ![...document.querySelectorAll('.user-name')].some(e => e.textContent === name)", arg=f"Временная{SUF}", timeout=5000)
        expect(c.page.locator("#chat-empty")).to_be_visible()
        log("кнопка «Выйти из группы» работает")

        # --- история группы после перезагрузки ---
        b.page.reload(wait_until="domcontentloaded")
        b.page.wait_for_selector("#app:not([hidden])", timeout=10000)
        b.open_group(group_name)
        texts = b.page.locator(".msg .msg-text").all_inner_texts()
        assert "Всем привет в группе!" in texts, texts
        log("история групповой переписки сохраняется после перезагрузки")

        # --- ошибки JS ---
        errors = []
        for u in (a, b, c, listener):
            errors += [e for e in u.errors if "favicon" not in e]
        if errors:
            raise AssertionError("Ошибки в консоли браузера: " + " | ".join(errors[:10]))
        log("ошибок JavaScript нет")

        a.page.screenshot(path=str(SHOTS / "22-final.png"))
        for u in (a, b, c, listener):
            u.close()
        browser.close()
        browser_plain.close()

    log("ALL E2E TESTS PASSED")
    log(f"скриншоты: {SHOTS}")


if __name__ == "__main__":
    main()
