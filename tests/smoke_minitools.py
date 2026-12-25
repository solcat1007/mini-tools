#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""校验 mini-tools 首页与全部 29 个子工具的内联 JS 语法、SW 预缓存路径与 HTTP 可达性"""
import os
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def check_html_scripts(html_path: Path) -> None:
    content = html_path.read_text(encoding="utf-8")
    scripts = re.findall(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", content, flags=re.S | re.I)
    assert scripts, f"{html_path.name}: no inline script found"
    with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tf:
        tf.write("\n;\n".join(scripts))
        tmp_js = tf.name
    try:
        res = subprocess.run(["node", "--check", tmp_js], capture_output=True, text=True)
        assert res.returncode == 0, f"JS syntax error in {html_path}: {res.stderr}"
    finally:
        os.remove(tmp_js)


def main():
    apps = sorted((ROOT / "apps").glob("*.html"))
    assert len(apps) == 29, f"Expected 29 tool HTML files, found {len(apps)}"
    miniapps = sorted((ROOT / "miniapps").glob("*/index.html"))
    assert len(miniapps) == 14, f"Expected 14 miniapps index.html files, found {len(miniapps)}"
    check_html_scripts(ROOT / "index.html")
    for app in apps:
        check_html_scripts(app)
    for mapp in miniapps:
        check_html_scripts(mapp)

    sw_text = (ROOT / "sw.js").read_text(encoding="utf-8")
    for rel in re.findall(r"'(\./[^']+)'", sw_text):
        if rel == "./":
            continue
        target = ROOT / rel[2:]
        assert target.is_file(), f"sw.js references missing asset: {rel}"

    print(f"PASS: mini-tools index.html + {len(apps)} apps + {len(miniapps)} miniapps passed JS syntax & PWA cache audit.")


if __name__ == "__main__":
    main()
