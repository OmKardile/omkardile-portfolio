#!/usr/bin/env python3
"""capture-for-pages.py — screenshot the /for/* detail pages for visual audit.

Desktop (1280) and phone (375) for every seeded slug, full page.
Evidence goes to download/for-pages-evidence/.
"""

import pathlib
import sys

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3000"
OUT = ROOT / "download" / "for-pages-evidence"
OUT.mkdir(parents=True, exist_ok=True)

SLUGS = ["zoho-books", "razorpay"]
VIEWPORTS = [("desktop", 1280, 900), ("phone", 375, 720)]

with sync_playwright() as p:
    browser = p.chromium.launch()
    for slug in SLUGS:
        for name, w, h in VIEWPORTS:
            page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
            page.goto(f"{BASE}/for/{slug}", wait_until="networkidle")
            page.screenshot(path=str(OUT / f"{slug}-{name}.png"), full_page=True)
            print(f"{slug}-{name}.png")
            page.close()
    browser.close()
print(f"evidence: {OUT}")
