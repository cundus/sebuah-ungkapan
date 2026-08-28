# Sebuah Ungkapan

Aplikasi micro-blogging pribadi (ala Twitter/Threads) untuk satu pengguna — kamu.
Tulis catatan singkat, sunting, hapus. Bisa dibuka dari HP lewat browser.

**Stack:** Next.js 15 (App Router) · Prisma · Postgres (Prisma Postgres) · Tailwind

## Menjalankan secara lokal

```bash
npm install
npm run db:push      # buat tabel di database
npm run dev          # buka http://localhost:3000
```

Password login diambil dari `APP_PASSWORD` di file `.env`. Ganti dulu nilainya
sebelum dipakai.

## Konfigurasi (`.env`)

| Variabel        | Keterangan                                                        |
| --------------- | ---------------------------------------------------------------- |
| `DATABASE_URL`        | Connection string Postgres (sudah diisi).                        |
| `APP_PASSWORD`        | Password untuk masuk ke aplikasi. **Wajib diganti.**             |
| `AUTH_SECRET`         | String acak untuk menandatangani cookie sesi. Sudah digenerate.  |
| `NEXT_PUBLIC_SITE_URL` | URL publik situs untuk metadata SEO, canonical, sitemap, & Open Graph. Opsional di Vercel (default: domain produksi). |

## Deploy ke Vercel

1. Push folder ini ke sebuah repo GitHub (private).
2. Di Vercel: **New Project** → pilih repo tersebut.
3. Tambahkan Environment Variables: `DATABASE_URL`, `APP_PASSWORD`, `AUTH_SECRET`
   (nilai sama seperti di `.env`). Opsional: `NEXT_PUBLIC_SITE_URL` dengan domain
   final agar canonical & Open Graph memakai URL yang benar.
4. Deploy. Skema database terdorong otomatis lewat `prisma generate` saat build;
   untuk membuat/ubah tabel jalankan `npm run db:push` sekali dari lokal
   (sudah menunjuk ke database yang sama).

## Catatan keamanan

- Hanya ada satu "akun": siapa pun yang tahu `APP_PASSWORD` bisa masuk. Pakai
  password yang kuat.
- Cookie sesi `httpOnly`, `sameSite=lax`, berlaku 30 hari.
- `.env` tidak ikut ter-commit (lihat `.gitignore`).
