# Modern Dark Cinematic Landing Page

Landing page React + Vite yang sudah dirapikan agar siap dipush ke GitHub dan deploy ke Vercel.

## Stack

- React 18
- Vite
- TypeScript
- Tailwind CSS 4
- Radix UI
- Motion
- Lucide React

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka alamat yang muncul di terminal, biasanya `http://localhost:5173`.

## Build production

```bash
npm run build
npm run preview
```

Hasil build akan masuk ke folder `dist`.

## Deploy ke GitHub

```bash
git init
git add .
git commit -m "Initial landing page"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

Ganti `USERNAME` dan `NAMA-REPO` sesuai akun GitHub kamu.

## Deploy ke Vercel

### Opsi 1: Dari dashboard Vercel

1. Push project ini ke GitHub.
2. Buka Vercel, pilih **Add New Project**.
3. Import repository GitHub tadi.
4. Pakai pengaturan berikut:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
5. Klik **Deploy**.

### Opsi 2: Dari terminal

```bash
npm i -g vercel
vercel
vercel --prod
```

## Catatan konfigurasi

File `vercel.json` sudah disiapkan untuk build Vite dan rewrite ke `index.html`, jadi routing frontend tidak pecah saat halaman direfresh.

Project asli berasal dari bundle Figma Make: https://www.figma.com/design/dAzrvOfwdct4k1c3CLDr8R/Modern-Dark-Cinematic-Landing-Page
