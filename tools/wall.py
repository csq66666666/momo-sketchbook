"""Optional guestbook WSGI app and local moderation tools. Keep the database outside the web root."""
import argparse
import html
import json
import os
import sqlite3
from contextlib import closing
from pathlib import Path
from wsgiref.simple_server import make_server


def connect():
    path = Path(os.environ["WALL_DB"])
    if not path.is_absolute():
        raise ValueError("WALL_DB must be an absolute path outside the public directory")
    db = sqlite3.connect(path)
    db.execute("""CREATE TABLE IF NOT EXISTS notes(
        id INTEGER PRIMARY KEY AUTOINCREMENT, body TEXT NOT NULL,
        approved INTEGER NOT NULL DEFAULT 0, created TEXT DEFAULT CURRENT_TIMESTAMP)""")
    return db


def valid(note):
    if not isinstance(note, dict) or set(note) != {"text", "name", "color", "strokes"}:
        return False
    for key, limit in (("text", 72), ("name", 15)):
        val = note[key]
        if not isinstance(val, str) or len(val) > limit or any(ord(c) < 32 and c != "\n" for c in val):
            return False
        val.encode("utf8")
    lines = note["strokes"]
    if type(note["color"]) is not int or not 0 <= note["color"] <= 3:
        return False
    if not isinstance(lines, list) or len(lines) > 100 or not (lines or note["text"].strip()):
        return False
    count = 0
    for line in lines:
        if not isinstance(line, list) or not line or len(line) % 2:
            return False
        count += len(line)
        if count > 6000 or any(type(n) is not int or not 0 <= n <= (300 if i % 2 else 720)
                               for i, n in enumerate(line)):
            return False
    return True


def app(env, start):
    def reply(status, data):
        body = json.dumps(data, ensure_ascii=False).encode("utf8")
        start(status, [("Content-Type", "application/json; charset=utf-8"), ("Cache-Control", "no-store"),
                       ("X-Content-Type-Options", "nosniff"), ("Content-Length", str(len(body)))])
        return [body]

    if env["PATH_INFO"] != "/api/wall":
        return reply("404 Not Found", {})
    if env["REQUEST_METHOD"] == "GET":
        with closing(connect()) as db:
            rows = db.execute("SELECT id,body FROM notes WHERE approved=1 ORDER BY id DESC LIMIT 60")
            return reply("200 OK", {"notes": [dict(json.loads(body), id=f"shared-{i}") for i, body in rows]})
    if env["REQUEST_METHOD"] != "POST":
        return reply("405 Method Not Allowed", {})
    if env.get("CONTENT_TYPE", "").split(";")[0].lower() != "application/json":
        return reply("415 Unsupported Media Type", {})
    try:
        length = int(env.get("CONTENT_LENGTH") or 0)
        if not 0 < length <= 32768:
            return reply("413 Payload Too Large", {})
        note = json.loads(env["wsgi.input"].read(length).decode("utf8"))
        if not valid(note):
            raise ValueError
    except (ValueError, RecursionError):
        return reply("400 Bad Request", {})
    with closing(connect()) as db, db:
        db.execute("BEGIN IMMEDIATE")
        if db.execute("SELECT count(*) FROM notes WHERE approved=0").fetchone()[0] >= 200:
            return reply("429 Too Many Requests", {})
        db.execute("INSERT INTO notes(body) VALUES (?)", (json.dumps(note, ensure_ascii=False),))
    return reply("202 Accepted", {"pending": True})


def review(db):
    print('<!doctype html><meta charset="utf-8"><title>Guestbook</title>')
    for key, body, approved, created in db.execute("SELECT * FROM notes ORDER BY id DESC"):
        note = json.loads(body)
        print(f"<hr><b>#{key} · {'公开' if approved else '待审核'} · {created} UTC</b>")
        print("<p>", html.escape(note["name"]), " — ", html.escape(note["text"]), "</p>")
        if note["strokes"]:
            print('<svg width="360" viewBox="0 0 720 300" fill="none" stroke="black" stroke-width="5" stroke-linecap="round">')
            for line in note["strokes"]:
                print('<polyline points="' + " ".join(map(str, line+line[-2:])) + '"/>')
            print("</svg>")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=["serve", "review", "approve", "delete"])
    parser.add_argument("id", nargs="?", type=int)
    args = parser.parse_args()
    if args.action == "serve":
        with make_server("127.0.0.1", 8791, app) as server:
            server.serve_forever()
    else:
        with closing(connect()) as db, db:
            if args.action == "review":
                review(db)
            elif args.id is None:
                parser.error("Supply a note ID")
            else:
                sql = "DELETE FROM notes WHERE id=?" if args.action == "delete" else "UPDATE notes SET approved=1 WHERE id=?"
                if not db.execute(sql, (args.id,)).rowcount:
                    parser.error("Unknown note ID")
