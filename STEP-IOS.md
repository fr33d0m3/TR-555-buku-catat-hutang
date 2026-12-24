# 🍎 STEP-IOS — TR555 di iPhone (Edisi-PWA)

**Prinsip:** `buku555-app.html` **TAK DIUBAH** (satu sumber kebenaran). PWA = sarung (wrapper + manifest + service worker). PIN berjalan di **`https://` sahaja** (secure context). **Add to Home Screen** = app standalone, selamat dari ITP 7-hari Safari.

> **VERSI SEMASA: v4.9.10 (CACHE `buku555-v4.9.10`)** — 🔍 Cari/Tapis + 👁 Pandang Sandaran + ✕ batal bayaran + 🛡 audit: jambatan hutang auto-batal, anti-bypass kelulusan, XSS-secure. Repo GitHub = sumber hidup.

## Fail di host (8)

| Fail | Fungsi |
|---|---|
| `index.html` | Sarung PWA (jangan sunting) |
| `buku555-app.html` | **App — salinan eksak** (salin dari sumber setiap update) |
| `manifest.webmanifest` | Nama/ikon/standalone |
| `sw.js` | Offline cache — **naikkan `CACHE` setiap update** |
| `icon-512/192/180.png` | Ikon telaga |
| `pintu-ilmu-bisnes-2.html` | **TR Market hub** — dibuka dari butang 🏪 dalam app (Kalkulator · Semak tunai · Buku · Sokong) |
| `buat-qr.py` | Jana QR |

## LANGKAH A0 — Host SUDAH SIAP ✅

Repo `fr33d0m3/TR-555-buku-catat-hutang` · Pages: **https://fr33d0m3.github.io/TR-555-buku-catat-hutang/**

**Update versi (2 fail):**
1. `buku555-app.html` — Add file → Upload → replace → Commit
2. `sw.js` (CACHE dinaikkan)
3. Selesai — kawan buka balik app → versi baru (data kekal)

## LANGKAH C — iPhone kawan (7 tap, tiada App Store)

1. **Kamera/Safari** → buka link (atau scan QR)
2. Butang **Share** (↑) → **Add to Home Screen**
3. Nama "TR555" → **Add** → buka dari Home Screen = app penuh
4. Set **PIN** (AES-256, sama mcm Android)
5. App **KOSONG** = betul (privasi!)

## LANGKAH D — Pindah data Android → iPhone

1. Android: **⬇ Sandaran** → fail JSON (simpan tempat selamat!)
2. Hantar ke iPhone (AirDrop / WhatsApp diri sendiri)
3. iPhone: **⬆ Pulih** → rekod + hutang masuk (dedupe selamat) → set PIN baru

## LANGKAH E — QR

```
python3 buat-qr.py "https://fr33d0m3.github.io/TR-555-buku-catat-hutang/"
```
→ `qr-buku555.png` — hantar/cetak; kawan scan terus.

## JAGA-JAGA

- **Data ikut origin** — pindah host = sandaran dulu (data tak ikut domain)
- **Offline kekal** — selepas kunjungan pertama, sifar rangkaian
- **Sandaran mingguan KEKAL** — localStorage tetap; sandaran = kunci pemulihan PIN
- **Penyata WhatsApp** — clipboard SUDAH dibenarkan dalam wrapper
