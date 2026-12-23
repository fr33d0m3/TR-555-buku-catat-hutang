# 🍎 STEP-IOS — TR555 di iPhone (Edisi-PWA) — plan tersimpan kini SIAP

**Prinsip yang dikekalkan:** `buku555-app.html` **TAK DIUBAH** (satu sumber kebenaran). Edisi-PWA ialah *sarung* — wrapper + manifest + service worker. PIN berjalan di **`https://` atau `localhost` sahaja** (secure context — `file://` mati senyap). PWA **Add to Home Screen** = app standalone, **TIDAK kena padam 7-hari ITP** Safari.

## Fail dalam `tapak/pwa/` (7 fail — salin SEMUA ke host)

| Fail | Fungsi |
|---|---|
| `index.html` | Sarung PWA (manifest + apple-tags + iframe buku + SW register) |
| `buku555-app.html` | **App v4.8 — salinan eksak, jangan sunting** (copy semula selepas setiap update) |
| `manifest.webmanifest` | Nama/ikon/standalone |
| `sw.js` | Cache-first offline — **naikkan `CACHE='buku555-v4.9.0'` setiap update** |
| `icon-512.png` / `icon-192.png` / `icon-180.png` | Ikon (teal/oren Telaga Rahmat) |
| `buat-qr.py` | Jana QR untuk link (sebelah kawan scan) |

## LANGKAH A — Hidupkan host https (pilih SATU)

**A1 · GitHub Pages (paling mudah, percuma):**
1. Daftar/buka github.com → **New repository** (cth `buku555`) — boleh Private? Pages perlukan **Public** pada plan free
2. Upload 7 fail di atas ke repo (folder root)
3. Settings → Pages → Source: `main` branch → Save
4. Dapat: `https://USERNAME.github.io/buku555/` — buka, app muncul

**A2 · Host sendiri (VM Odyssey / VPS — pilihan anda yang lebih "sendiri"):**
- Caddy (auto-HTTPS, 2 baris config):
  ```
  buku.domain-anda.com {
      root * /var/www/buku555
      file_server
  }
  ```
- UJIAN DAHULU di localhost (VM Odyssey): `python3 -m http.server 8000 --bind 0.0.0.0` → `http://localhost:8000/pwa/` → **PIN jalan di localhost** (secure context) — sesuai uji sebelum terbit.

⚠️ **Notasi pemilikan data:** localStorage ikut **origin** (domain). Kawan simpan data di `nama.github.io` → kalau pindah host lain, data TIDAK ikut — backup dulu (⬇ Sandaran). Beritahu kawan.

## LANGKAH B — Uji sebelum sebar

1. Buka URL di Chrome/Safari desktop → app keluar
2. **Set PIN** → kunci → buka → pastikan PIN jalan (WebCrypto aktif = secure context betul)
3. Matikan wifi → buka balik → app masih jalan (**offline = SW cache**)

## LANGKAH C — iPhone kawan (7 tap, Tiada App Store)

1. **Kamera/Safari** → buka link (atau scan QR dari Langkah E)
2. Butang **Share** (kotak dengan anak panah ↑)
3. **Add to Home Screen**
4. Nama "TR555" → **Add**
5. Buka **dari Home Screen** → jadi app penuh (tiada bar Safari)
6. Dalam app: set **PIN** (kunci ikut AES-256, sama mcm Android)
7. Kawan dapat app **KOSONG** — itu betul (privasi!) — demo pakai sandaran JSON

## LANGKAH D — Pindah data Android → iPhone (untuk anda sendiri)

1. Android: **⬇ Sandaran** → fail JSON (plaintext — simpan tempat selamat!)
2. Hantar ke iPhone (AirDrop / WhatsApp diri sendiri)
3. iPhone: buka Buku555 (PWA) → **⬆ Pulih** → pilih fail → rekod + hutang masuk (gabung selamat, dedupe by id)
4. Set PIN baru di iPhone

## LANGKAH E — QR

```
python3 buat-qr.py "https://USERNAME.github.io/buku555/"
```
→ `qr-buku555.png` — hantar/cetak; kawan scan terus sampai ke app.

## JAGA-JAGA (jujur, macam biasa)

- **Update**: ganti `buku555-app.html` di host + **naikkan nombor CACHE dalam `sw.js`** → kawan tutup & buka balik app → versi baru
- **Kekal offline**: selepas kunjungan pertama, SW cache — tiada internet diperlukan, tiada apa dihantar (sifar rangkaian kekal)
- **Penyata WhatsApp** di iPhone: butang Salin perlukan `allow="clipboard-write"` — SUDAH ada dalam wrapper
- **Disiplin sandaran mingguan KEKAL** — PWA pun, data tetap localStorage; sandaran = kunci pemulihan (PIN terlupa → pulih = buka)
- **Bukan App Store** — tiada RM99/tahun, tiada review, tiada Apple Developer. Kalau satu hari nak App Store = projek lain (babi besar, tak disyorkan)
