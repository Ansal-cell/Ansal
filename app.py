import os
import sqlite3

from flask import Flask, jsonify, request, send_from_directory

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "ctf.db")
FLAG = "flag{web_1_sqli}"

app = Flask(__name__, static_folder=None)

STATIC_FILES = {
    "index.html", "style.css", "script.js",
    "web1.html", "web1.css", "web1.js",
    "entry1.html",
}

FORBIDDEN = {"app.py", "ctf.db"}


def init_db():
    """每次启动重建数据库，保证练习环境干净可复现。"""
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute("DROP TABLE IF EXISTS users")
    cur.execute(
        "CREATE TABLE users ("
        "id INTEGER PRIMARY KEY AUTOINCREMENT, "
        "username TEXT NOT NULL, "
        "password TEXT NOT NULL, "
        "role TEXT NOT NULL)"
    )
    cur.executemany(
        "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
        [
            ("admin", "s3cr3t_p4ss", "admin"),
            ("guest", "guest123", "user"),
            ("alice", "alice_pwd", "user"),
        ],
    )
    conn.commit()
    conn.close()


def _safe_path(filename):
    """把 URL 路径规范化为 BASE_DIR 下的相对路径，防止目录穿越。"""
    normalized = os.path.normpath(filename).replace("\\", "/").lstrip("/")
    if normalized.startswith("..") or normalized in FORBIDDEN:
        return None
    return normalized


@app.route("/")
def home():
    """题库首页。"""
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/<path:filename>")
def static_file(filename):
    rel = _safe_path(filename)
    if rel is None:
        return "Not Found", 404

    if rel in STATIC_FILES:
        return send_from_directory(BASE_DIR, rel)

    full = os.path.join(BASE_DIR, rel)
    if os.path.isfile(full):
        inline_ext = (".html", ".css", ".js", ".png", ".jpg",
                      ".jpeg", ".gif", ".svg", ".ico", ".webp")
        as_attachment = not rel.lower().endswith(inline_ext)
        return send_from_directory(BASE_DIR, rel, as_attachment=as_attachment)
    return "Not Found", 404


@app.route("/download/<path:filename>")
def download(filename):
    """显式附件下载入口：可在 script.js 中把附件链接写成 /download/xxx。"""
    rel = _safe_path(filename)
    if rel is None:
        return "Not Found", 404
    full = os.path.join(BASE_DIR, rel)
    if os.path.isfile(full):
        return send_from_directory(BASE_DIR, rel, as_attachment=True)
    return "Not Found", 404


@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}
    username = str(data.get("username", ""))
    password = str(data.get("password", ""))

    sql = (
        "SELECT id, username, role FROM users "
        "WHERE username = '" + username + "' AND password = '" + password + "'"
    )

    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    try:
        cur.execute(sql)
        row = cur.fetchone()
    except sqlite3.Error as exc:
        conn.close()
        return jsonify(
            {"ok": False, "message": "数据库错误：" + str(exc), "sql": sql}
        ), 500
    conn.close()

    if row:
        return jsonify(
            {
                "ok": True,
                "user": row[1],
                "role": row[2],
                "flag": FLAG,
                "sql": sql,
            }
        )
    return jsonify(
        {"ok": False, "message": "用户名或密码错误", "sql": sql}
    ), 401


if __name__ == "__main__":
    init_db()
    print("=" * 60)
    print(" CTF GO · SQL 注入实验靶场已启动（附件下载已修复）")
    print(" 题库首页: http://127.0.0.1:5000/")
    print(" 注入页面: http://127.0.0.1:5000/web1.html")
    print("-" * 60)
    print("附件自检：以下文件必须和 app.py 放在同一个文件夹")
    for name in ("Crypto1.txt", "re1_check.htm", "Reverse1.txt"):
        found = os.path.isfile(os.path.join(BASE_DIR, name))
        print("  [%s] %s" % ("找到" if found else "缺失", name))
    print("=" * 60)
    app.run(host="127.0.0.1", port=5000, debug=False)
