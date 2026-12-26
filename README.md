# 📒 TR555 · Telaga Rahmat — Edisi-PWA

Buku kedai offline: tunai · hutang piutang · pelaburan mudarabah 🤲 · audit integriti 🛡 · kunci PIN AES-256.
**Satu fail HTML. Tiada server. Tiada akaun. Tiada permission internet.**

<p align="center">
  <img src="rect1.png" alt="TR555 · scan QR di iPhone → Safari → Share → Add to Home Screen" width="340">
</p>

## Pasang di iPhone (tiada App Store)

1. Buka link halaman ini di **Safari** (atau scan QR)
2. Butang **Share** (↑ kotak) → **Add to Home Screen**
3. Buka "TR555" dari Home Screen → app penuh
4. Set **PIN** dalam app (data disulitkan dalam peranti)

Kawan dapat app **KOSONG** — data peribadi anda kekal dalam telefon anda sahaja.
Pindah dari Android? ⬇ Sandaran (JSON) → hantar ke iPhone → ⬆ Pulih.

## Pasang di Android (APK — penuh, luar PWA)

1. Buka tab **Releases** di repo ini → tap **`buku555-release.apk`** → Download
2. Buka fail yang dimuat turun → Android tanya sekali → **Benarkan install**
3. Ikon telaga muncul di launcher → buka → set **PIN**
4. Update versi baru? Pasang atas yang lama — **data kekal** (jangan uninstall!)

Edisi Android = app penuh (jambatan hutang-tunai, maker-checker, audit 🛡, CSV, penyata)
dengan sifar permission internet — sama falsafah, verifikasi bebas.

## Kandungan repo

| Fail | Fungsi |
|---|---|
| `index.html` | Sarung PWA (jangan sunting) |
| `pintu-ilmu-bisnes-2.html` | **TR Market hub** — dibuka dari butang 🏪 dalam app |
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

*Telaga Rahmat · buku555-app.html v5.1 (Android APK & PWA jalankan fail yang sama)*
