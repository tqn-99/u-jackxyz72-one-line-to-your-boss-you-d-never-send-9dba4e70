# One Line to Your Boss You'd Never Send

[![make.fun · u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/tqn-99/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/tqn-99/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

Kompetisi: https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70 — hadiah $2, 3 dibayar, deadline 14 Des 2026 19:10 WIB.

## Entry

> Gary, I printed your 4:58 p.m. 'quick sync' invite — 91 minutes, 14 attendees, zero decisions — and use it as my resignation letter's cover page.

Momen persis di luar contoh brief: undangan 'quick sync' 16:58 selama 91 menit, 14 peserta, nol keputusan — dicetak jadi halaman sampul surat resign.

## Cara tes lokal

Butuh Node.js 22 (standard library saja, tanpa dependensi).

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Program menulis teks entry ke `entry.txt` di direktori output (env `MAKEFUN_OUTPUT_DIR`, default `/output`), membuat direktori bila belum ada, lalu exit 0. Validasi internal memeriksa panjang karakter sesuai gate kompetisi dan exit 1 dengan pesan stderr bila gagal.
