# GSJA River of Life Pematangsiantar

Website gereja (HTML + Tailwind CDN + JavaScript). Semua konten diedit lewat file JSON di folder `data/` (satu file per section). Gambar disimpan di `images/<nama_folder>/`.

| Section | File JSON |
|---|---|
| Menu, logo, footer | `data/site.json` |
| Hero, marquee, foto pendeta, background | `data/hero.json` |
| Warta jemaat (otomatis ganti tiap Senin) | `data/warta.json` |
| Pendeta + pohon statistik jemaat | `data/pendeta.json` |
| Jadwal ibadah (juga dipakai timer hero) | `data/jadwal.json` |
| Galeri gereja | `data/galeri.json` |
| Dokumentasi ibadah (grid 4x4) | `data/dokumentasi.json` |
| Kontak WhatsApp | `data/kontak.json` |

Jika foto belum ada, website otomatis menampilkan `images/placeholder.svg`.
Gunakan JPG/PNG/WebP (HEIC tidak tampil di sebagian besar browser).
Aktifkan GitHub Pages: Settings > Pages > Deploy from a branch > main / (root).
