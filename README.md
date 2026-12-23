# 📒 TR555 · Telaga Rahmat — Edisi-PWA

Buku kedai offline: tunai · hutang piutang · audit integriti 🛡 · kunci PIN AES-256.
**Satu fail HTML. Tiada server. Tiada akaun. Tiada permission internet.**


### Pasang di Android
1.Buka Releases dan download apk :- https://github.com/fr33d0m3/TR-555-buku-catat-hutang/releases/download/v4.8.4/buku555-release.apk
## Pasang di iPhone (tiada App Store)
## 🎬 Demo sikit nak penuh (8 minit)

![](tr555-demo-full.mp4)
<img src="rect1.png" width="220" alt="QR TR555">
1. Buka link halaman ini di **Safari** (atau scan QR)
2. Butang **Share** (↑ kotak) → **Add to Home Screen**
3. Buka "TR555" dari Home Screen → app penuh
4. Set **PIN** dalam app (data disulitkan dalam peranti)

Kawan dapat app **KOSONG** — data peribadi anda kekal dalam telefon anda sahaja.
Pindah dari Android? ⬇ Sandaran (JSON) → hantar ke iPhone → ⬆ Pulih.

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
