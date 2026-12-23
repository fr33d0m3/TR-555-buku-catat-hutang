# 📒 TR555 · Telaga Rahmat — Edisi-PWA

Buku kedai offline: tunai · hutang piutang · audit integriti 🛡 · kunci PIN AES-256.
**Satu fail HTML. Tiada server. Tiada akaun. Tiada permission internet.**


### Pasang di Android
1.Buka Releases dan download apk :- https://github.com/fr33d0m3/TR-555-buku-catat-hutang/releases/download/v4.8.4/buku555-release.apk
## 🎬 Demo penuh (8 minit) - 
https://github.com/fr33d0m3/TR-555-buku-catat-hutang/blob/main/tr555-demo-full.mp4
<video src="tr555-demo-full.mp4" controls width="320" preload="metadata"></video>

## Pasang di iPhone (tiada App Store)

![QR TR555](rect1.png)

1. Buka link halaman ini di **Safari** (atau scan QR)
2. Butang **Share** (↑ kotak) → **Add to Home Screen**
3. Buka "TR555" dari Home Screen → app penuh
4. Set **PIN** dalam app (data disulitkan dalam peranti)

## Kandungan repo

| Fail | Fungsi |
|---|---|
| `index.html` | Sarung PWA (jangan sunting) |
| `buku555-app.html` | **App — satu sumber kebenaran** (salinan eksak) |
| `manifest.webmanifest` | PWA manifest |
| `sw.js` | Offline cache — **naikkan `CACHE` nombor setiap update** |
| `icon-*.png` | Ikon |

## Update aplikasi

1. Ganti `buku555-app.html` dengan versi baru
2. Dalam `sw.js`: `CACHE = 'buku555-vX.Y.Z'` → naikkan nombor
3. Commit — pengguna buka app semula → versi baru (data kekal di telefon)

## Falsafah

Offline-first · sifar permission INTERNET · localStorage sahaja · tiada pihak ketiga ·
audit tamper-evident (🛡 Sahkan) · sandaran mingguan = kunci pemulihan PIN.
Data anda = milik anda. Fail anda = kebenaran anda.

*Telaga Rahmat · buku555-app.html v4.8 (Android APK & PWA jalankan fail yang sama)*
