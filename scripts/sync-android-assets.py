#!/usr/bin/env python3
"""Copy the browser course into the Android WebView assets."""

from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
DESTINATION = ROOT / "android" / "app" / "src" / "main" / "assets" / "www"
FILES = (
    "index.html",
    "styles.css",
    "course-data.js",
    "app.js",
    "manifest.webmanifest",
    "sw.js",
    "icon.svg",
    "icon-192.png",
    "icon-512.png",
)

DESTINATION.mkdir(parents=True, exist_ok=True)
for filename in FILES:
    shutil.copy2(ROOT / filename, DESTINATION / filename)
    print(f"Copied {filename}")
