#!/usr/bin/env python3
"""Browser smoke QA for the Nestlancer fixture prototype (Playwright, Python).

Checks every F03-F22 manifest route at 1440px and 390px: renders with exactly
one <h1>, no console/page errors, and no document-level horizontal overflow.

Usage (dev server must be running):
    npm run dev                      # in another terminal
    python3 scripts/qa-smoke.py      # QA_BASE_URL=http://127.0.0.1:5173/ python3 ...

If Playwright browsers live elsewhere, set PLAYWRIGHT_BROWSERS_PATH first
(e.g. PLAYWRIGHT_BROWSERS_PATH=/opt/playwright/browsers). Exit code is
non-zero if any route fails.
"""
import json
import os
import pathlib
import sys

from playwright.sync_api import sync_playwright

BASE = os.environ.get("QA_BASE_URL", "http://127.0.0.1:5173/")
ROOT = pathlib.Path(__file__).resolve().parent.parent
ROUTES = [(s["id"], s["route"]) for s in json.loads((ROOT / "design/screen-manifest.json").read_text())["screens"]]


def main() -> int:
    failures: list[str] = []
    errors: list[str] = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for name, w, h in [("desktop", 1440, 1000), ("phone", 390, 844)]:
            page = browser.new_page(viewport={"width": w, "height": h})
            page.on("console", lambda m: errors.append(f"[{name}] {m.type}: {m.text}") if m.type == "error" else None)
            page.on("pageerror", lambda e: errors.append(f"[{name}] PAGEERROR: {e}"))
            for fid, route in ROUTES:
                page.goto(BASE + "#" + route, wait_until="networkidle", timeout=30000)
                page.wait_for_timeout(350)
                info = page.evaluate(
                    """() => ({
                      h1: document.querySelectorAll('h1').length,
                      overflow: document.documentElement.scrollWidth - window.innerWidth,
                    })"""
                )
                ok = info["h1"] == 1 and info["overflow"] <= 1
                print(f"{'PASS' if ok else 'FAIL'} [{name}] {fid} {route} h1={info['h1']} overflow={info['overflow']}")
                if not ok:
                    failures.append(f"{name} {fid} {route}: h1={info['h1']} overflow={info['overflow']}")
            page.close()
        browser.close()
    if errors:
        print("\nConsole/page errors:")
        print("\n".join(errors))
        failures += errors
    print(f"\n{len(ROUTES) * 2} route/viewport checks, {len(failures)} failure(s).")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
