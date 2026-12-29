# NusaDrive Rental Mobil (frontend)

Vite + React + TypeScript + Tailwind CSS v4 + Leaflet. Spesifikasi UI: `docs/UI_NUSADRIVE.docx`.

## Menjalankan

Butuh Node.js 22.12 atau lebih baru.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # cek TypeScript + build produksi ke dist/
```

Akun demo: tombol Google/Apple, atau email valid + password minimal 6 karakter.
Akun baru lewat Sign Up berstatus KYC belum terverifikasi (tombol "Setujui (simulasi)" ada di tab Verifikasi KYC).
Kode promo: `NUSA50`.

Reset data demo: hapus `localStorage` situs di DevTools.

## Login Google & Apple

Tanpa konfigurasi, kedua tombol memakai akun demo. Login email/password masih simulasi.

### Google (gratis)

1. Buka https://console.firebase.google.com, buat project (Google Analytics boleh dimatikan).
2. **Authentication > Sign-in method > Google > Enable**, pilih email dukungan, Save.
3. **Project settings > General > Your apps > Web (`</>`)**, daftarkan app, salin nilai `firebaseConfig`.
4. Salin `.env.example` menjadi `.env.local`, isi nilainya (tanpa tanda kutip).
5. Jalankan ulang `npm run dev`, buka lewat `http://localhost:5173`.

Saat di-deploy, tambahkan domainnya di **Authentication > Settings > Authorized domains**.

### Apple (perlu Apple Developer Program, berbayar tahunan)

1. Di Apple Developer: buat App ID (aktifkan Sign in with Apple), Services ID, dan Key.
2. Di Services ID, daftarkan domain `PROJECT_ID.firebaseapp.com` dan Return URL `https://PROJECT_ID.firebaseapp.com/__/auth/handler`.
3. Di Firebase aktifkan provider **Apple**, isi Services ID, Team ID, Key ID, dan private key.

Private key (`.p8`) hanya ditempel di Firebase Console. Jangan simpan di folder proyek.

## Struktur

```
src/
  assets/       gambar yang dipotong dari dokumen UI
  data/         armada, cabang & koordinat, paket & tarif, user/KYC/riwayat (dummy)
  context/      AppContext: sesi, pencarian, pesanan (localStorage)
  lib/          format tanggal/rupiah, jarak, perhitungan harga
  components/   Navbar, Footer, SatelliteMap, BranchSection, VehicleCard,
                CheckoutSummary, KYCStatusBadge, AuthLayout, ui, profile/*
  pages/        Home, VehicleDetail, Login, SignUp, ForgotPassword,
                Checkout, PaymentPending, Profile
```

## Siap disambungkan ke backend

| Bagian | Sekarang | Ganti dengan |
|---|---|---|
| Login, Google/Apple, daftar, lupa password | menerima input valid apa pun | API auth + OAuth; proteksi rute di server |
| Armada & ketersediaan cabang | `data/vehicles.ts` | `GET /vehicles` |
| Cabang, jumlah unit, koordinat, jarak | `data/branches.ts` | `GET /branches` |
| Harga, diskon, promo | `lib/pricing.ts`, `data/packages.ts` | dihitung ulang di server |
| Pesanan, VA, QRIS, status bayar | `AppContext`, tombol simulasi | payment gateway + webhook |
| KYC | file tidak diunggah | upload aman + verifikasi |
| Alamat, ganti password, SSO tertaut | state sementara | API akun |

## Asumsi (tidak ada di dokumen UI, mohon dicek)

- Biaya sopir Rp 200.000/hari.
- `NUSA50` memotong Rp 50.000.
- Diskon 15% mulai 7 hari, 25% mulai 30 hari; antar-jemput gratis mulai 7 hari.
- Ketersediaan unit per cabang, koordinat cabang, serta rating mobil selain Innova.

## Catatan

- Peta memakai tile Esri World Imagery (satelit + label) dan OpenStreetMap (mode Peta). Cek ketentuan pemakaian keduanya sebelum produksi.
- Jika di-deploy sebagai SPA (mis. Vercel), tambahkan rewrite semua rute ke `/index.html`.
