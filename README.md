# Revotech ID Website

Landing page responsif untuk layanan servis laptop, printer, dan instalasi software. Dibangun menggunakan Next.js 14 dan siap di-deploy ke Vercel.

## Menjalankan di komputer

1. Install Node.js versi 18.17 atau lebih baru.
2. Buka folder proyek di VS Code.
3. Jalankan terminal:

```bash
npm install
npm run dev
```

4. Buka http://localhost:3000

## Mengaktifkan tombol konsultasi WhatsApp

Buat file `.env.local` di folder utama:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=628xxxxxxxxxx
```

Ganti nilainya dengan nomor WhatsApp bisnis dalam format kode negara tanpa tanda `+`, spasi, atau tanda baca. Contoh format Indonesia: `62` diikuti nomor telepon.

Untuk deployment Vercel, tambahkan variabel yang sama melalui Project Settings → Environment Variables, lalu lakukan redeploy.

## Deploy ke Vercel

1. Push seluruh isi folder ini ke repository GitHub.
2. Masuk ke https://vercel.com dan pilih Add New → Project.
3. Import repository `revotech-id`.
4. Framework Preset akan terdeteksi sebagai Next.js.
5. Klik Deploy.

## Catatan

- Form konsultasi membuka WhatsApp setelah nomor dikonfigurasi.
- Belum ada database, autentikasi admin, atau sistem antrean dinamis. Fitur-fitur tersebut dapat ditambahkan pada tahap berikutnya.
- Informasi alamat, jam operasional, dan nomor kontak masih perlu disesuaikan dengan data bisnis sebenarnya.
