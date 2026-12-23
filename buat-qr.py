#!/usr/bin/env python3
"""Buat QR halaman PWA Buku555 — iPhone kamera scan terus buka.
Guna:  python3 buat-qr.py "https://URL-anda.com/pwa/"  ->  qr-buku555.png
(Linux: pip install segno · macOS: python3 -m pip install segno)
"""
import sys

try:
    import segno
except ImportError:
    sys.exit("Pasang dulu:  python3 -m pip install segno")

if len(sys.argv) < 2:
    sys.exit('Guna: python3 buat-qr.py "https://URL-anda.com/pwa/"')

url = sys.argv[1].rstrip("/")
if not url.startswith(("http://", "https://")):
    sys.exit("URL mesti bermula https:// (PIN perlukan secure context)")

segno.make(url, error="m").to_file("qr-buku555.png", scale=12, border=3, dark="#12151f", light="#fffdf7")
print("✓ qr-buku555.png — untuk", url)
