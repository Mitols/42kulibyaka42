#!/usr/bin/env python3
"""Смоук-тест протокола «кулебяка»: HTTP, регистрация по почте с кодом, чат, группы, сигналинг звонков."""
import asyncio
import base64
import json
import re
import sys
import time
import urllib.request

from websockets.asyncio.client import connect

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8000"
WS = BASE.replace("http://", "ws://").replace("https://", "wss://") + "/ws"

SUF = str(int(time.time() * 1000))[-7:]
A = f"Аня{SUF}"
B = f"Боб{SUF}"
C = f"Вера{SUF}"
A_LOW, B_LOW, C_LOW = A.lower(), B.lower(), C.lower()
EMAIL_A = f"anya{SUF}@example.com"
EMAIL_B = f"bob{SUF}@example.com"
EMAIL_C = f"vera{SUF}@example.com"
PASSWORD = "pass1234"


async def recv_json(ws, timeout=3):
    raw = await asyncio.wait_for(ws.recv(), timeout)
    return json.loads(raw)


async def recv_until(ws, kind, pred=None, timeout=3):
    while True:
        msg = await recv_json(ws, timeout)
        if msg.get("type") == kind and (pred is None or pred(msg)):
            return msg


async def recv_auth_result(ws, timeout=3):
    while True:
        msg = await recv_json(ws, timeout)
        if msg.get("type") in ("code_sent", "welcome", "auth_error"):
            return msg


def mailbox_code(email_addr, timeout=3):
    """Берём последнее письмо для адреса из локального почтового ящика (/api/mailbox)."""
    deadline = time.time() + timeout
    while time.time() < deadline:
        with urllib.request.urlopen(BASE + "/api/mailbox", timeout=5) as r:
            data = json.loads(r.read().decode("utf-8"))
        for item in data.get("messages", []):
            if item.get("to", "").lower() == email_addr.lower():
                m = re.search(r"\b(\d{6})\b", item.get("body", ""))
                if m:
                    return m.group(1)
        time.sleep(0.15)
    raise AssertionError(f"письмо с кодом для {email_addr} не найдено в локальной почте")


async def register(ws, name, email, password=PASSWORD):
    await ws.send(json.dumps({"type": "register-start", "name": name, "email": email, "password": password}))
    msg = await recv_auth_result(ws)
    assert msg["type"] == "code_sent", msg
    assert msg["email"] == email.lower(), msg
    code = mailbox_code(email)
    if "devCode" in msg:
        assert msg["devCode"] == code, (msg, code)
    await ws.send(json.dumps({"type": "register-verify", "email": email, "code": code}))
    welcome = await recv_until(ws, "welcome")
    assert welcome["me"] == name and welcome["email"] == email.lower(), welcome
    return welcome


async def main():
    # HTTP: страницы и почтовый ящик
    with urllib.request.urlopen(BASE + "/", timeout=5) as r:
        html = r.read().decode("utf-8")
        assert r.status == 200 and "кулебяка" in html, "название в index.html"
    with urllib.request.urlopen(BASE + "/health", timeout=5) as r:
        assert r.read() == b"ok"
    with urllib.request.urlopen(BASE + "/api/config", timeout=5) as r:
        cfg = json.loads(r.read())
        assert cfg["iceServers"] and cfg.get("mailMode") in ("local", "smtp", "disabled"), cfg
    with urllib.request.urlopen(BASE + "/mailbox", timeout=5) as r:
        assert r.status == 200 and "Локальная почта" in r.read().decode("utf-8")

    async with connect(WS) as alice, connect(WS) as bob, connect(WS) as vera:
        # --- регистрация Ани с кодом из почты ---
        await alice.send(json.dumps({"type": "register-start", "name": A, "email": EMAIL_A, "password": PASSWORD}))
        sent = await recv_auth_result(alice)
        assert sent["type"] == "code_sent", sent
        code = mailbox_code(EMAIL_A)

        # неверный код -> ошибка, попытки расходуются
        await alice.send(json.dumps({"type": "register-verify", "email": EMAIL_A, "code": "000000" if code != "000000" else "111111"}))
        bad = await recv_auth_result(alice)
        assert bad["type"] == "auth_error" and bad["error"] == "bad_code" and bad["attemptsLeft"] == 4, bad
        # код не из 6 цифр / не тот e-mail
        await alice.send(json.dumps({"type": "register-verify", "email": "nobody@example.com", "code": code}))
        exp = await recv_auth_result(alice)
        assert exp["error"] == "code_expired", exp
        # правильный код
        await alice.send(json.dumps({"type": "register-verify", "email": EMAIL_A.upper(), "code": code}))
        wa = await recv_until(alice, "welcome")
        assert wa["me"] == A and wa["email"] == EMAIL_A and wa["token"]
        alice_token = wa["token"]
        assert isinstance(wa["groups"], list)

        # повторная заявка с занятым именем / почтой / плохой почтой
        async with connect(WS) as temp:
            await temp.send(json.dumps({"type": "register-start", "name": A_LOW, "email": f"x{SUF}@example.com", "password": PASSWORD}))
            e1 = await recv_auth_result(temp)
            assert e1["error"] == "name_taken", e1
            await temp.send(json.dumps({"type": "register-start", "name": f"Temp{SUF}", "email": EMAIL_A, "password": PASSWORD}))
            e2 = await recv_auth_result(temp)
            assert e2["error"] == "email_taken", e2
            await temp.send(json.dumps({"type": "register-start", "name": f"Temp{SUF}", "email": "not-an-email", "password": PASSWORD}))
            e3 = await recv_auth_result(temp)
            assert e3["error"] == "bad_email", e3
            await temp.send(json.dumps({"type": "register", "name": f"Temp{SUF}", "password": PASSWORD}))
            e4 = await recv_auth_result(temp)
            assert e4["error"] == "email_required", e4
            # неверный пароль при входе
            await temp.send(json.dumps({"type": "login", "name": A, "password": "wrong"}))
            e5 = await recv_auth_result(temp)
            assert e5["error"] == "bad_credentials", e5

        wb = await register(bob, B, EMAIL_B)
        assert any(u["name"] == A and u["online"] for u in wb["users"]), wb
        p1 = await recv_until(alice, "presence_update", lambda m: any(u["name"] == B for u in m["users"]))
        assert any(u["name"] == B and u["online"] for u in p1["users"])
        wc = await register(vera, C, EMAIL_C)

        # --- юзернеймы и добавление в друзья ---
        assert isinstance(wa.get("profile"), dict) and re.match(r"^@\d{8}$", wa["profile"]["username"]), wa.get("profile")
        assert wa.get("friends") == [], wa
        uname_a = wa["profile"]["username"]
        uname_b = wb["profile"]["username"]
        assert uname_a != uname_b
        assert any(u["name"] == A and u.get("username") == uname_a for u in wb["users"]), wb["users"]
        uname_c = wc["profile"]["username"]
        # Заявка в друзья: Боб → Аня. Сразу в друзья не добавляет.
        await bob.send(json.dumps({"type": "friend-add", "username": uname_a}))
        sent = await recv_until(bob, "friend_request_sent")
        assert sent["username"] == uname_a and sent["to"] == A and not sent.get("already"), sent
        out_b = await recv_until(bob, "friend_requests_updated")
        assert uname_a in out_b["outgoing"] and out_b["requests"] == [], out_b
        req_a = await recv_until(alice, "friend_request")
        assert req_a["from"] == B and req_a["username"] == uname_b, req_a
        in_a = await recv_until(alice, "friend_requests_updated")
        assert any(r["username"] == uname_b and r["name"] == B for r in in_a["requests"]), in_a
        assert in_a["outgoing"] == [], in_a
        # повторная заявка не дублируется
        await bob.send(json.dumps({"type": "friend-add", "username": uname_a}))
        sent2 = await recv_until(bob, "friend_request_sent")
        assert sent2.get("already"), sent2
        await recv_until(bob, "friend_requests_updated")
        # пока заявка не одобрена — ещё не друзья, пригласить в шахматы нельзя
        await alice.send(json.dumps({"type": "chess-invite", "username": uname_b, "color": "w"}))
        ce_pending = await recv_until(alice, "chess_error")
        assert ce_pending["error"] == "not_friend", ce_pending
        # Аня одобряет заявку Боба
        await alice.send(json.dumps({"type": "friend-accept", "username": uname_b}))
        fa = await recv_until(alice, "friends_updated")
        assert uname_b in fa["friends"], fa
        fa_req = await recv_until(alice, "friend_requests_updated")
        assert fa_req["requests"] == [], fa_req
        added_a = await recv_until(alice, "friend_added")
        assert added_a.get("self_action") and added_a["by"] == B, added_a
        fb = await recv_until(bob, "friends_updated")
        assert uname_a in fb["friends"], fb
        out_b2 = await recv_until(bob, "friend_requests_updated")
        assert out_b2["outgoing"] == [], out_b2
        added_b = await recv_until(bob, "friend_added")
        assert added_b.get("by") == A and not added_b.get("self_action"), added_b
        # Вера → заявка Ане, Аня отклоняет
        await vera.send(json.dumps({"type": "friend-add", "username": uname_a}))
        await recv_until(vera, "friend_request_sent")
        await recv_until(vera, "friend_requests_updated")
        await recv_until(alice, "friend_request")
        await recv_until(alice, "friend_requests_updated")
        await alice.send(json.dumps({"type": "friend-decline", "username": uname_c}))
        declined_a = await recv_until(alice, "friend_requests_updated")
        assert declined_a["requests"] == [], declined_a
        await recv_until(vera, "friend_requests_updated")
        declined_v = await recv_until(vera, "friend_request_declined")
        assert declined_v["by"] == A and declined_v["username"] == uname_a, declined_v
        # отклонённую заявку нельзя принять
        await alice.send(json.dumps({"type": "friend-accept", "username": uname_c}))
        no_req = await recv_until(alice, "friend_error")
        assert no_req["error"] == "no_request", no_req
        # несуществующий юзернейм
        await bob.send(json.dumps({"type": "friend-add", "username": "@00000000"}))
        fe = await recv_until(bob, "friend_error")
        assert fe["error"] == "not_found", fe
        # Встречная заявка: Вера → Боб, затем Боб → Вера — сразу друзья
        await vera.send(json.dumps({"type": "friend-add", "username": uname_b}))
        await recv_until(vera, "friend_request_sent")
        await recv_until(vera, "friend_requests_updated")
        await recv_until(bob, "friend_request")
        await recv_until(bob, "friend_requests_updated")
        await bob.send(json.dumps({"type": "friend-add", "username": uname_c}))
        auto_b = await recv_until(bob, "friends_updated")
        assert uname_c in auto_b["friends"], auto_b
        await recv_until(bob, "friend_requests_updated")
        auto_added_b = await recv_until(bob, "friend_added")
        assert auto_added_b.get("self_action") and auto_added_b["by"] == C, auto_added_b
        auto_v = await recv_until(vera, "friends_updated")
        assert uname_b in auto_v["friends"], auto_v
        await recv_until(vera, "friend_requests_updated")
        auto_added_v = await recv_until(vera, "friend_added")
        assert not auto_added_v.get("self_action") and auto_added_v["by"] == B, auto_added_v

        # --- шахматы: приглашение друга, ходы, ничья, сдача ---
        # пригласить можно только друга
        await alice.send(json.dumps({"type": "chess-invite", "username": uname_c, "color": "w"}))
        ce = await recv_until(alice, "chess_error")
        assert ce["error"] == "not_friend", ce
        await alice.send(json.dumps({"type": "chess-invite", "username": "@00000000", "color": "w"}))
        ce_nf = await recv_until(alice, "chess_error")
        assert ce_nf["error"] == "not_found", ce_nf
        # приглашение Бобу: Аня белыми
        await alice.send(json.dumps({"type": "chess-invite", "username": uname_b, "color": "w"}))
        cg = await recv_until(alice, "chess_game")
        game = cg["game"]
        assert game["status"] == "waiting" and game["white"] == A and game["black"] == B, game
        inv_b = await recv_until(bob, "chess_invite")
        assert inv_b["game"]["id"] == game["id"] and inv_b["from"] == A, inv_b
        gid_chess = game["id"]
        # принять может только приглашённый
        await vera.send(json.dumps({"type": "chess-accept", "gameId": gid_chess}))
        ce_ni = await recv_until(vera, "chess_error")
        assert ce_ni["error"] == "not_invited", ce_ni
        await bob.send(json.dumps({"type": "chess-accept", "gameId": gid_chess}))
        cg_a = await recv_until(alice, "chess_game", lambda m: m["game"]["id"] == gid_chess and m["game"]["status"] == "active")
        cg_b = await recv_until(bob, "chess_game", lambda m: m["game"]["id"] == gid_chess and m["game"]["status"] == "active")
        assert cg_a["game"]["turn"] == "w" and cg_b["game"]["white"] == A, (cg_a, cg_b)
        # чужой ход: Боб чёрными, сейчас ход белых
        await bob.send(json.dumps({"type": "chess-move", "gameId": gid_chess, "from": 52, "to": 36}))
        ce2 = await recv_until(bob, "chess_error")
        assert ce2["error"] == "not_your_turn", ce2
        # недопустимые координаты
        await alice.send(json.dumps({"type": "chess-move", "gameId": gid_chess, "from": 99, "to": 36}))
        ce3 = await recv_until(alice, "chess_error")
        assert ce3["error"] == "bad_move", ce3
        # Аня ходит e2-e4 (52 -> 36), Боб получает ход
        fen_e4 = "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1"
        await alice.send(json.dumps({"type": "chess-move", "gameId": gid_chess, "from": 52, "to": 36, "promotion": None, "san": "e4", "fen": fen_e4}))
        ack = await recv_until(alice, "chess_move", lambda m: m.get("ack"))
        assert ack["gameId"] == gid_chess and ack["move"]["san"] == "e4", ack
        mv_b = await recv_until(bob, "chess_move", lambda m: m["gameId"] == gid_chess and not m.get("ack"))
        assert mv_b["move"]["from"] == 52 and mv_b["move"]["to"] == 36, mv_b
        assert mv_b["fen"] == fen_e4 and mv_b["turn"] == "b" and mv_b["status"] == "active", mv_b
        # ход не участника
        await vera.send(json.dumps({"type": "chess-move", "gameId": gid_chess, "from": 8, "to": 16}))
        ce_np = await recv_until(vera, "chess_error")
        assert ce_np["error"] == "not_player", ce_np
        # предложение ничьей и отказ
        await alice.send(json.dumps({"type": "chess-draw-offer", "gameId": gid_chess}))
        do_b = await recv_until(bob, "chess_draw_offer")
        assert do_b["gameId"] == gid_chess and do_b["from"] == A, do_b
        await recv_until(alice, "chess_draw_offered")
        await bob.send(json.dumps({"type": "chess-draw-decline", "gameId": gid_chess}))
        dd_a = await recv_until(alice, "chess_draw_declined")
        assert dd_a["by"] == B and dd_a["gameId"] == gid_chess, dd_a
        # синхронизация партии
        await bob.send(json.dumps({"type": "chess-sync", "gameId": gid_chess}))
        sync_b = await recv_until(bob, "chess_game", lambda m: m["game"]["id"] == gid_chess and m["game"]["status"] == "active")
        assert sync_b["game"]["moves"] and sync_b["game"]["moves"][0]["san"] == "e4", sync_b
        # сдача Боба: победа Ани
        await bob.send(json.dumps({"type": "chess-resign", "gameId": gid_chess}))
        over_a = await recv_until(alice, "chess_over", lambda m: m["gameId"] == gid_chess)
        over_b = await recv_until(bob, "chess_over", lambda m: m["gameId"] == gid_chess)
        assert over_a["result"] == {"winner": "w", "reason": "resign"}, over_a
        assert over_b["result"] == over_a["result"], over_b
        # ход в завершённой партии
        await alice.send(json.dumps({"type": "chess-move", "gameId": gid_chess, "from": 36, "to": 28}))
        ce_na = await recv_until(alice, "chess_error")
        assert ce_na["error"] == "not_active", ce_na
        # приглашение и отказ (случайный цвет)
        await alice.send(json.dumps({"type": "chess-invite", "username": uname_b, "color": "random"}))
        cg2 = await recv_until(alice, "chess_game", lambda m: m["game"]["status"] == "waiting")
        inv2 = await recv_until(bob, "chess_invite")
        assert inv2["game"]["id"] == cg2["game"]["id"], inv2
        assert {inv2["game"]["white"], inv2["game"]["black"]} == {A, B}, inv2
        await bob.send(json.dumps({"type": "chess-decline", "gameId": cg2["game"]["id"]}))
        dec = await recv_until(alice, "chess_invite_declined")
        assert dec["by"] == B and dec["gameId"] == cg2["game"]["id"], dec

        # --- личный чат ---
        await alice.send(json.dumps({"type": "message", "to": B_LOW, "text": "Привет, Боб!", "tempId": "t1"}))
        echo = await recv_until(alice, "message")
        assert echo["from"] == A and echo["to"] == B and echo["tempId"] == "t1", echo
        got = await recv_until(bob, "message")
        assert got["text"] == "Привет, Боб!" and got["from"] == A and got["id"] == echo["id"]

        await bob.send(json.dumps({"type": "typing", "to": A}))
        typ = await recv_until(alice, "typing")
        assert typ["from"] == B
        await bob.send(json.dumps({"type": "message", "to": A, "text": "Привет!", "tempId": "t2"}))
        got2 = await recv_until(alice, "message")
        assert got2["from"] == B and got2["text"] == "Привет!"

        await alice.send(json.dumps({"type": "history", "with": B}))
        hist = await recv_until(alice, "history")
        assert [m["text"] for m in hist["messages"]] == ["Привет, Боб!", "Привет!"], hist

        # --- редактирование и удаление своих сообщений ---
        msg_a = next(m for m in hist["messages"] if m["from"] == A)
        msg_b = next(m for m in hist["messages"] if m["from"] == B)
        await alice.send(json.dumps({"type": "message-edit", "id": msg_a["id"], "text": "Привет, Боб! (исправлено)"}))
        ed_a = await recv_until(alice, "message_edited", lambda m: m["id"] == msg_a["id"])
        assert ed_a["text"] == "Привет, Боб! (исправлено)" and ed_a.get("edited", 0) > 0, ed_a
        ed_b = await recv_until(bob, "message_edited", lambda m: m["id"] == msg_a["id"])
        assert ed_b["text"] == ed_a["text"] and ed_b["from"] == A, ed_b
        # чужое сообщение редактировать/удалять нельзя
        await bob.send(json.dumps({"type": "message-edit", "id": msg_a["id"], "text": "взлом"}))
        err1 = await recv_until(bob, "message_error")
        assert err1["error"] == "not_owner" and err1["id"] == msg_a["id"], err1
        await bob.send(json.dumps({"type": "message-delete", "id": msg_a["id"]}))
        err2 = await recv_until(bob, "message_error")
        assert err2["error"] == "not_owner", err2
        # пустой текст без вложения не принимается
        await alice.send(json.dumps({"type": "message-edit", "id": msg_a["id"], "text": "   "}))
        err3 = await recv_until(alice, "message_error")
        assert err3["error"] == "empty", err3
        # несуществующее сообщение
        await alice.send(json.dumps({"type": "message-delete", "id": "nope"}))
        err4 = await recv_until(alice, "message_error")
        assert err4["error"] == "not_found", err4
        # удаление своего сообщения — обоим приходит message_deleted
        await alice.send(json.dumps({"type": "message-delete", "id": msg_a["id"]}))
        del_a = await recv_until(alice, "message_deleted", lambda m: m["id"] == msg_a["id"])
        del_b = await recv_until(bob, "message_deleted", lambda m: m["id"] == msg_a["id"])
        assert del_a["groupId"] is None and del_b["from"] == A, (del_a, del_b)
        await alice.send(json.dumps({"type": "history", "with": B}))
        hist_del = await recv_until(alice, "history")
        texts_left = [m["text"] for m in hist_del["messages"]]
        assert "Привет, Боб! (исправлено)" not in texts_left and "Привет!" in texts_left, texts_left
        assert all(m["id"] != msg_a["id"] for m in hist_del["messages"]), hist_del
        # сообщение Боба осталось нетронутым
        assert any(m["id"] == msg_b["id"] for m in hist_del["messages"]), hist_del

        # --- загрузка фото и файлов, сообщения с вложениями ---
        png_b64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
        await alice.send(json.dumps({"type": "upload", "reqId": "u1", "name": "photo.png", "mime": "image/png", "data": "data:image/png;base64," + png_b64}))
        up = await recv_until(alice, "upload_result")
        assert up["reqId"] == "u1", up
        att_img = up["attachment"]
        assert att_img["kind"] == "image" and att_img["url"].startswith("/uploads/") and att_img["url"].endswith(".png"), att_img
        assert att_img["name"] == "photo.png" and att_img["size"] > 0, att_img
        with urllib.request.urlopen(BASE + att_img["url"], timeout=5) as r:
            assert r.status == 200 and r.read() == base64.b64decode(png_b64), "фото отдаётся по ссылке"
            assert (r.headers.get("Content-Type") or "").startswith("image/png"), r.headers.get("Content-Type")
        txt_b64 = base64.b64encode("привет, это файл".encode("utf-8")).decode("ascii")
        await bob.send(json.dumps({"type": "upload", "reqId": "u2", "name": "заметка.txt", "mime": "text/plain", "data": "data:text/plain;base64," + txt_b64}))
        up2 = await recv_until(bob, "upload_result")
        att_file = up2["attachment"]
        assert att_file["kind"] == "file" and att_file["url"].endswith(".bin"), att_file
        with urllib.request.urlopen(BASE + att_file["url"], timeout=5) as r:
            assert (r.headers.get("Content-Type") or "").startswith("application/octet-stream"), r.headers.get("Content-Type")
            assert "attachment" in (r.headers.get("Content-Disposition") or ""), r.headers.get("Content-Disposition")
            assert r.read() == "привет, это файл".encode("utf-8")
        # битые данные
        await alice.send(json.dumps({"type": "upload", "reqId": "u3", "name": "bad.png", "mime": "image/png", "data": "data:image/png;base64,@@@"}))
        ue = await recv_until(alice, "upload_error")
        assert ue["reqId"] == "u3" and ue["error"] == "bad_data", ue
        # сообщение с фото и подписью
        await alice.send(json.dumps({"type": "message", "to": B_LOW, "text": "Смотри фото", "attachment": att_img, "tempId": "att1"}))
        echo_att = await recv_until(alice, "message", lambda m: m.get("tempId") == "att1")
        assert echo_att["attachment"]["url"] == att_img["url"] and echo_att["text"] == "Смотри фото", echo_att
        got_att = await recv_until(bob, "message", lambda m: m.get("tempId") is None and m.get("text") == "Смотри фото")
        assert got_att["attachment"]["kind"] == "image" and got_att["attachment"]["url"] == att_img["url"], got_att
        # сообщение без текста, только файл
        await bob.send(json.dumps({"type": "message", "to": A, "text": "", "attachment": att_file, "tempId": "att2"}))
        got_file = await recv_until(alice, "message", lambda m: m.get("attachment", {}).get("url") == att_file["url"])
        assert got_file["text"] == "" and got_file["attachment"]["name"] == "заметка.txt", got_file
        # поддельная ссылка во вложении не проходит
        await alice.send(json.dumps({"type": "message", "to": B_LOW, "text": "", "attachment": {"url": "/etc/passwd", "kind": "image"}, "tempId": "att3"}))
        try:
            await recv_until(bob, "message", lambda m: m.get("tempId") == "att3" or (m.get("attachment") or {}).get("url") == "/etc/passwd", timeout=0.6)
            raise AssertionError("поддельное вложение не должно доставляться")
        except asyncio.TimeoutError:
            pass
        # история хранит вложения
        await alice.send(json.dumps({"type": "history", "with": B}))
        hist2 = await recv_until(alice, "history")
        att_msgs = [m for m in hist2["messages"] if m.get("attachment")]
        assert att_msgs and att_msgs[0]["attachment"]["url"] == att_img["url"], hist2
        # файл вне /uploads не отдаётся
        try:
            urllib.request.urlopen(BASE + "/uploads/..%2fserver.py", timeout=5)
            raise AssertionError("path traversal в /uploads должен быть запрещён")
        except urllib.error.HTTPError as e:
            assert e.code in (403, 404), e.code

        # --- группы: создание ---
        await alice.send(json.dumps({"type": "group-create", "name": "Наша компания", "members": [B_LOW, C_LOW, "нет такого"], "tempId": "g1"}))
        created_a = await recv_until(alice, "group_created")
        gid = created_a["group"]["id"]
        assert created_a["group"]["members"] == [A, B], created_a
        created_b = await recv_until(bob, "group_created")
        assert created_b["group"]["id"] == gid and created_b["group"]["members"] == [A, B]

        # не-участник не может писать в группу
        await vera.send(json.dumps({"type": "message", "groupId": gid, "text": "я не в группе", "tempId": "x1"}))
        await vera.send(json.dumps({"type": "history", "groupId": gid}))
        try:
            leak = await recv_until(vera, "message", timeout=0.6)
            raise AssertionError(f"Вера не должна получать доступ к группе: {leak}")
        except asyncio.TimeoutError:
            pass

        await alice.send(json.dumps({"type": "message", "groupId": gid, "text": "Всем привет!", "tempId": "g2"}))
        echo_g = await recv_until(alice, "message")
        assert echo_g["groupId"] == gid and echo_g["tempId"] == "g2", echo_g
        got_g = await recv_until(bob, "message")
        assert got_g["groupId"] == gid and got_g["text"] == "Всем привет!" and got_g["from"] == A

        await bob.send(json.dumps({"type": "typing", "groupId": gid}))
        gt = await recv_until(alice, "group_typing")
        assert gt["groupId"] == gid and gt["from"] == B

        await bob.send(json.dumps({"type": "history", "groupId": gid}))
        gh = await recv_until(bob, "history")
        assert gh["groupId"] == gid and [m["text"] for m in gh["messages"]] == ["Всем привет!"], gh

        # добавление участника
        await bob.send(json.dumps({"type": "group-add", "groupId": gid, "members": [C_LOW], "reqId": "r1"}))
        upd_a = await recv_until(alice, "group_updated", lambda m: m["group"]["members"] == [A, B, C])
        assert upd_a["group"]["id"] == gid
        upd_c = await recv_until(vera, "group_updated")
        assert upd_c["group"]["id"] == gid and C in upd_c["group"]["members"]
        sysmsg = await recv_until(vera, "message", lambda m: m.get("system"))
        assert sysmsg.get("system") and sysmsg["groupId"] == gid and C in sysmsg["text"], sysmsg
        added_ack = await recv_until(bob, "group_added")
        assert added_ack["groupId"] == gid and added_ack["reqId"] == "r1", added_ack

        await vera.send(json.dumps({"type": "message", "groupId": gid, "text": "Привет всем!", "tempId": "g3"}))
        await recv_until(vera, "message", lambda m: m.get("tempId") == "g3")
        got_v = await recv_until(alice, "message", lambda m: m.get("text") == "Привет всем!")
        assert got_v["from"] == C

        # --- групповой звонок (сигналинг) ---
        call_id = "gcall-1"
        await alice.send(json.dumps({"type": "group-call-start", "groupId": gid, "callId": call_id, "media": "video"}))
        ok = await recv_until(alice, "group-call-start-ok")
        assert ok["callId"] == call_id and ok["members"] == [A], ok
        inv_b = await recv_until(bob, "group-call-started")
        assert inv_b["callId"] == call_id and inv_b["from"] == A and inv_b["media"] == "video"
        inv_c = await recv_until(vera, "group-call-started")
        assert inv_c["callId"] == call_id

        # Боб присоединяется, Аня получает уведомление; сколько угодно "слушателей" не мешает
        await bob.send(json.dumps({"type": "group-call-join", "groupId": gid, "callId": call_id, "media": "video"}))
        jb = await recv_until(bob, "group-call-joined")
        assert sorted(jb["members"]) == sorted([A, B]), jb
        joined_b = await recv_until(alice, "group-call-member-joined")
        assert joined_b["user"] == B

        # pair A <-> B: offer/answer/ice с groupId
        await alice.send(json.dumps({"type": "call-offer", "to": B, "callId": call_id, "groupId": gid, "asInitiator": True, "sdp": {"type": "offer", "sdp": "a-offer"}}))
        offer_b = await recv_until(bob, "call-offer")
        assert offer_b["from"] == A and offer_b["groupId"] == gid and offer_b["sdp"]["sdp"] == "a-offer"
        await bob.send(json.dumps({"type": "call-answer", "to": A, "callId": call_id, "groupId": gid, "asInitiator": False, "sdp": {"type": "answer", "sdp": "b-answer"}}))
        ans_a = await recv_until(alice, "call-answer")
        assert ans_a["from"] == B and ans_a["groupId"] == gid and ans_a["sdp"]["sdp"] == "b-answer"
        await alice.send(json.dumps({"type": "ice", "to": B, "callId": call_id, "groupId": gid, "candidate": {"candidate": "cand-a"}}))
        ice_b = await recv_until(bob, "ice")
        assert ice_b["from"] == A and ice_b["groupId"] == gid and ice_b["candidate"]["candidate"] == "cand-a"

        # Вера присоединяется, затем выходит
        await vera.send(json.dumps({"type": "group-call-join", "groupId": gid, "callId": call_id, "media": "video"}))
        jc = await recv_until(vera, "group-call-joined")
        assert sorted(jc["members"]) == sorted([A, B, C]), jc
        b_sees_c = await recv_until(bob, "group-call-member-joined")
        assert b_sees_c["user"] == C
        await vera.send(json.dumps({"type": "group-call-leave", "groupId": gid, "callId": call_id}))
        left_a = await recv_until(alice, "group-call-member-left")
        assert left_a["user"] == C
        # Боб выходит, остаётся Аня — звонок ещё идёт, затем Аня завершает
        await bob.send(json.dumps({"type": "group-call-leave", "groupId": gid, "callId": call_id}))
        left_b = await recv_until(alice, "group-call-member-left", lambda m: m["user"] == B)
        assert left_b["callId"] == call_id
        await alice.send(json.dumps({"type": "group-call-leave", "groupId": gid, "callId": call_id}))

        # --- звонок отменён, пока приглашённые не ответили: им приходит group-call-ended ---
        cid2 = "gcall-2"
        await alice.send(json.dumps({"type": "group-call-start", "groupId": gid, "callId": cid2, "media": "audio"}))
        ok2 = await recv_until(alice, "group-call-start-ok")
        assert ok2["callId"] == cid2
        inv_b2 = await recv_until(bob, "group-call-started", lambda m: m["callId"] == cid2)
        inv_c2 = await recv_until(vera, "group-call-started", lambda m: m["callId"] == cid2)
        assert inv_b2["from"] == A and inv_c2["from"] == A
        await alice.send(json.dumps({"type": "group-call-leave", "groupId": gid, "callId": cid2}))
        ended_b = await recv_until(bob, "group-call-ended", lambda m: m["callId"] == cid2)
        ended_c = await recv_until(vera, "group-call-ended", lambda m: m["callId"] == cid2)
        assert ended_b["groupId"] == gid and ended_c["groupId"] == gid

        # --- звонок только выбранным участникам + вход/выход в идущий звонок в любое время ---
        cid3 = "gcall-3"
        await alice.send(json.dumps({"type": "group-call-start", "groupId": gid, "callId": cid3, "media": "audio", "invite": [B]}))
        ok3 = await recv_until(alice, "group-call-start-ok", lambda m: m.get("callId") == cid3)
        assert ok3["invited"] == [B], ok3
        inv_b3 = await recv_until(bob, "group-call-started", lambda m: m.get("callId") == cid3)
        assert inv_b3["from"] == A, inv_b3
        # Вере не звонили, но она получает состояние звонка (кто в звонке, кого пригласили)
        st_c = await recv_until(vera, "group-call-state", lambda m: m.get("callId") == cid3)
        assert st_c["joined"] == [A] and st_c["invited"] == [B], st_c
        # и может узнать про активный звонок запросом списка
        await vera.send(json.dumps({"type": "group-call-list", "groupId": gid}))
        lst = await recv_until(vera, "group-call-list")
        assert any(c["callId"] == cid3 and c["joined"] == [A] and c["invited"] == [B] for c in lst["calls"]), lst
        # Вера сама заходит в идущий звонок
        await vera.send(json.dumps({"type": "group-call-join", "groupId": gid, "callId": cid3, "media": "audio"}))
        jc3 = await recv_until(vera, "group-call-joined", lambda m: m.get("callId") == cid3)
        assert sorted(jc3["members"]) == sorted([A, C]), jc3
        await recv_until(alice, "group-call-member-joined", lambda m: m.get("callId") == cid3 and m["user"] == C)
        # Вера выходит — звонок продолжается, Аня видит обновлённое состояние
        await vera.send(json.dumps({"type": "group-call-leave", "groupId": gid, "callId": cid3}))
        await recv_until(alice, "group-call-member-left", lambda m: m.get("callId") == cid3 and m["user"] == C)
        st_a = await recv_until(alice, "group-call-state", lambda m: m.get("callId") == cid3 and m["joined"] == [A] and C not in m["invited"])
        assert st_a["invited"] == [B], st_a
        # Аня добавляет Веру в уже идущий звонок
        await alice.send(json.dumps({"type": "group-call-invite", "groupId": gid, "callId": cid3, "invite": [C]}))
        iok = await recv_until(alice, "group-call-invite-ok", lambda m: m.get("callId") == cid3)
        assert iok["invited"] == [C], iok
        inv_c3 = await recv_until(vera, "group-call-started", lambda m: m.get("callId") == cid3)
        assert inv_c3["from"] == A and inv_c3["callId"] == cid3, inv_c3
        # Снова добавить уже приглашённую Веру нельзя — список приглашённых не меняется
        await alice.send(json.dumps({"type": "group-call-invite", "groupId": gid, "callId": cid3, "invite": [C]}))
        iok2 = await recv_until(alice, "group-call-invite-ok", lambda m: m.get("callId") == cid3)
        assert iok2["invited"] == [], iok2
        # Аня завершает звонок — group-call-ended приходит всем участникам группы
        await alice.send(json.dumps({"type": "group-call-end", "groupId": gid, "callId": cid3}))
        for ws in (bob, vera):
            e3 = await recv_until(ws, "group-call-ended", lambda m: m.get("callId") == cid3)
            assert e3["groupId"] == gid, e3
        # вход в несуществующий звонок — ошибка no_call
        await bob.send(json.dumps({"type": "group-call-join", "groupId": gid, "callId": "no-such-call", "media": "audio"}))
        err_b = await recv_until(bob, "group_call_error", lambda m: m.get("callId") == "no-such-call")
        assert err_b["error"] == "no_call", err_b
        # приглашать в несуществующий звонок нельзя
        await bob.send(json.dumps({"type": "group-call-invite", "groupId": gid, "callId": "no-such-call", "invite": [C]}))
        err_b2 = await recv_until(bob, "group_call_error", lambda m: m.get("callId") == "no-such-call")
        assert err_b2["error"] == "no_call", err_b2

        # --- личный звонок (регрессия) ---
        await alice.send(json.dumps({"type": "call-offer", "to": B, "callId": "call-1", "media": "audio", "sdp": {"type": "offer", "sdp": "v=0"}}))
        off = await recv_until(bob, "call-offer")
        assert off["from"] == A and off["callId"] == "call-1" and not off.get("groupId")
        await bob.send(json.dumps({"type": "call-answer", "to": A, "callId": "call-1", "sdp": {"type": "answer", "sdp": "v=0"}}))
        ans = await recv_until(alice, "call-answer")
        assert ans["from"] == B and ans["callId"] == "call-1"
        await alice.send(json.dumps({"type": "call-end", "to": B, "callId": "call-1"}))
        end = await recv_until(bob, "call-end")
        assert end["from"] == A and end["callId"] == "call-1"

        # --- выход из группы ---
        await bob.send(json.dumps({"type": "group-leave", "groupId": gid}))
        left_b_self = await recv_until(bob, "group_left")
        assert left_b_self["groupId"] == gid
        upd_a2 = await recv_until(alice, "group_updated", lambda m: m["group"]["id"] == gid and m["group"]["members"] == [A, C])
        assert upd_a2["group"]["members"] == [A, C]
        sys_a = await recv_until(alice, "message", lambda m: m.get("text") == f"{B} покинул(а) группу")
        assert sys_a.get("system"), sys_a
        # Боб больше не может писать в группу
        await bob.send(json.dumps({"type": "message", "groupId": gid, "text": "я вышел", "tempId": "g4"}))
        try:
            await recv_until(alice, "message", pred=lambda m: m.get("text") == "я вышел", timeout=0.6)
            raise AssertionError("вышедший участник не должен писать в группу")
        except asyncio.TimeoutError:
            pass

        # --- вход по почте выкидывает старое соединение, возврат по токену ---
        async with connect(WS) as temp2:
            await temp2.send(json.dumps({"type": "login", "name": EMAIL_A, "password": PASSWORD}))
            wtemp = await recv_until(temp2, "welcome")
            assert wtemp["me"] == A and wtemp["email"] == EMAIL_A
            kicked = await recv_until(alice, "auth_error")
            assert kicked["error"] == "kicked", kicked
            async with connect(WS) as alice_token_conn:
                await alice_token_conn.send(json.dumps({"type": "auth", "token": alice_token}))
                wt = await recv_until(alice_token_conn, "welcome")
                assert wt["me"] == A and any(g["id"] == gid for g in wt["groups"]), wt

        # неверный токен
        async with connect(WS) as anon:
            await anon.send(json.dumps({"type": "auth", "token": "wrong-token"}))
            ae = await recv_until(anon, "auth_error")
            assert ae["error"] == "invalid_token"

        # нет доступа к файлам вне public
        try:
            urllib.request.urlopen(BASE + "/..%2fserver.py", timeout=5)
            raise AssertionError("path traversal должен быть запрещён")
        except urllib.error.HTTPError as e:
            assert e.code in (403, 404), e.code

    # Боб офлайн -> личный звонок получает call-failed; вход по почте снова
    await asyncio.sleep(0.2)
    async with connect(WS) as a4:
        await a4.send(json.dumps({"type": "login", "name": EMAIL_A, "password": PASSWORD}))
        w4 = await recv_until(a4, "welcome")
        assert w4["me"] == A and any(g["id"] == gid for g in w4["groups"]), w4
        # у отключившегося Боба есть время последнего визита (lastSeen)
        b_off = next(u for u in w4["users"] if u["name"] == B)
        assert b_off["online"] is False and b_off["lastSeen"] > 0, b_off
        await a4.send(json.dumps({"type": "call-offer", "to": B, "callId": "call-3", "media": "audio", "sdp": {}}))
        failed = await recv_until(a4, "call-failed")
        assert failed["reason"] == "offline", failed
        # имя группы с недопустимыми символами
        await a4.send(json.dumps({"type": "group-create", "name": "   "}))
        ge = await recv_until(a4, "group_error")
        assert ge["error"] == "bad_group_name", ge
        # группа только для приглашённых
        await a4.send(json.dumps({"type": "group-create", "name": "Закрытая", "members": []}))
        g2 = await recv_until(a4, "group_created")
        gid2 = g2["group"]["id"]
    async with connect(WS) as b4:
        await b4.send(json.dumps({"type": "login", "name": B, "password": PASSWORD}))
        await recv_until(b4, "welcome")
        await b4.send(json.dumps({"type": "message", "groupId": gid2, "text": "незваный", "tempId": "z1"}))
        await b4.send(json.dumps({"type": "history", "groupId": gid2}))
        await b4.send(json.dumps({"type": "group-add", "groupId": gid2, "members": [B]}))
        ge2 = await recv_until(b4, "group_error")
        assert ge2["error"] == "not_member", ge2
        await b4.send(json.dumps({"type": "group-leave", "groupId": gid2}))
        ge3 = await recv_until(b4, "group_error")
        assert ge3["error"] == "not_member", ge3

    # --- переименование и смена пароля ---
    new_b = f"Боб{SUF}Новый"
    async with connect(WS) as r1:
        await r1.send(json.dumps({"type": "login", "name": EMAIL_B, "password": PASSWORD}))
        wr = await recv_until(r1, "welcome")
        assert wr["me"] == B, wr
        await r1.send(json.dumps({"type": "profile-update", "name": new_b, "bio": "привет"}))
        nc = await recv_until(r1, "name_changed")
        assert nc["old"] == B and nc["name"] == new_b, nc
        upd = await recv_until(r1, "profile_updated")
        assert upd["name"] == new_b and upd["bio"] == "привет", upd
        # занятое имя
        await r1.send(json.dumps({"type": "profile-update", "name": A}))
        pe = await recv_until(r1, "profile_error")
        assert pe["error"] == "name_taken", pe
        # недопустимое имя
        await r1.send(json.dumps({"type": "profile-update", "name": "x"}))
        pe2 = await recv_until(r1, "profile_error")
        assert pe2["error"] == "bad_name", pe2
        # смена пароля: неверный старый и успешный
        await r1.send(json.dumps({"type": "change-password", "oldPassword": "wrong", "newPassword": "newpass1"}))
        perr = await recv_until(r1, "password_error")
        assert perr["error"] == "bad_password", perr
        await r1.send(json.dumps({"type": "change-password", "oldPassword": PASSWORD, "newPassword": "newpass1"}))
        pc = await recv_until(r1, "password_changed")
        assert pc["type"] == "password_changed"
    async with connect(WS) as r2:
        await r2.send(json.dumps({"type": "login", "name": new_b, "password": "newpass1"}))
        wr2 = await recv_until(r2, "welcome")
        assert wr2["me"] == new_b, wr2
        assert uname_a in wr2.get("friends", []), wr2.get("friends")
        assert wr2["profile"]["username"] == uname_b, wr2["profile"]

    print("ALL PROTOCOL TESTS PASSED")


asyncio.run(main())
