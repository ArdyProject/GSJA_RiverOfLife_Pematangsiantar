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
| Dokumentasi ibadah per tanggal | `data/dokumentasi.json` |
| Kontak WhatsApp | `data/kontak.json` |

Jika foto belum ada, website otomatis menampilkan `images/placeholder.svg`.
Gunakan JPG/PNG/WebP (HEIC tidak tampil di sebagian besar browser).
Aktifkan GitHub Pages: Settings > Pages > Deploy from a branch > main / (root).


## Pembaruan tampilan
- Hero menggunakan foto latar dengan overlay gelap agar judul tetap terbaca.
- Ayat harian mengambil ayat acak dari Bible API publik dan menyimpannya per tanggal di browser.
- Jika API tidak tersedia, situs menampilkan ayat cadangan.
- Tombol unduh tersedia pada foto galeri, warta, dan tampilan foto.
- Animasi scroll mencakup transisi section bergaya lembaran kertas serta kartu statistik yang muncul bertahap.
- Struktur statistik telah menggantikan visual bertema pohon.

https://ardyproject.github.io/GSJA_RiverOfLife_Pematangsiantar/

## Dokumentasi per tanggal
Tiap tanggal = satu album di `data/dokumentasi.json` (`album[]`: `tanggal` format YYYY-MM-DD, `judul`, `items[]`).
Foto disimpan di `images/fotodokumentasi/<YYYY-MM-DD>/`. Jumlah foto bebas (5 foto tampil 5 foto).
Yang tampil otomatis = album tanggal terbaru (<= hari ini). Jika belum ada album tanggal baru, tampilan tidak berubah. Album lama tetap bisa dibuka lewat tombol tanggal.

## Acara spesial
Edit `data/jadwal.json` bagian `spesial[]` (nama, mulai, selesai, lokasi, keterangan, foto, tampil_mulai).
Format waktu `YYYY-MM-DDTHH:MM`. Selama ada acara spesial aktif, timer di hero menampilkan acara itu (tampilan emas) dan jadwal rutin disembunyikan dari timer. Setelah selesai, otomatis kembali ke jadwal rutin. Acara juga muncul di section Jadwal. Kosongkan array / hapus objek untuk menonaktifkan.
