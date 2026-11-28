# Statistika Kita

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/haryatijos-9/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/haryatijos-9/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**Statistika Kita** — situs statistik nasional Indonesia dari sudut kehidupan sehari-hari:
harga pangan pokok, UMP 38 provinsi, biaya hidup per kota, tarif transportasi,
dan statistik digital. Setiap angka membawa sumber dan tahunnya.

## Isi situs

- **Beranda** — kartu ringkasan (penduduk, inflasi, kemiskinan, pengangguran, pengguna internet, UMP tertinggi) plus grafik UMP tertinggi dan harga pangan termahal.
- **Harga Pangan** — 14 bahan pokok (PIHPS Bank Indonesia & BPS, 2025), bisa dicari dan diurutkan, plus keranjang belanja bulanan keluarga 4 orang.
- **Upah Minimum** — UMP 2025 di 38 provinsi (Permenaker No. 16/2024), grafik tertinggi/terendah, tabel yang bisa dicari dan diurutkan.
- **Biaya Hidup** — indeks biaya hidup 10 kota (Numbeo 2025) dan tarif BBM, KRL, TransJakarta, MRT, ojek online.
- **Digital** — pengguna internet, media sosial, dan kecepatan unduh (APJII & DataReportal 2024).
- **Banding Provinsi** — pilih dua provinsi; situs membandingkan UMP dikurangi keranjang bahan pokok.
- **Sumber** — semua sumber data, tahun, dan catatan cara membaca angka.

## Cara menjalankan

Situs statis tanpa build step dan tanpa permintaan jaringan saat dibuka
(semua data tersimpan lokal di `app/data.js`):

```sh
node serve.ts        # lalu buka http://localhost:8080
```

## Penyerahan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output dan menulis
`dossier.json` dengan `vendor/makefun-frontend.ts` dari kit.

## Lisensi

MIT — lihat `LICENSE`.
