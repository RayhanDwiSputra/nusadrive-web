<div align="center">

<img src="docs/banner.svg" alt="NusaDrive Rental Mobil" width="100%" />

### Sewa mobil lepas kunci atau dengan sopir, dari cabang terdekat 🚗

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-DD2C00?style=for-the-badge&logo=firebase&logoColor=white)

[Fitur](#-fitur) • [Tampilan](#-tampilan) • [Mulai](#-mulai-cepat) • [Struktur](#-struktur-proyek) • [Roadmap](#-roadmap-backend)

</div>

---

> [!NOTE]
> Proyek ini adalah **frontend**. Data, pembayaran, KYC, dan login email masih **simulasi**.

## ✨ Fitur

| | |
|---|---|
| 🚙 **Katalog armada** | Filter kategori dan mode Lepas Kunci / Dengan Sopir |
| 🛰️ **Peta cabang** | Satelit/Peta, fokus marker, lokasi saya, buka rute |
| 🧾 **Checkout** | Antar ke lokasi, promo, pilihan bank VA, validasi form |
| ⏳ **Status bayar** | Hitung mundur dan simulasi pembayaran |
| 👤 **Akun Saya** | Profil, KYC, pesanan, e-voucher, keamanan |
| 🔐 **Login Google** | Firebase Authentication (perlu konfigurasi) |

## 📸 Tampilan

<div align="center">
  <img src="docs/screenshots/beranda.png" alt="Beranda" width="49%" />
  <img src="docs/screenshots/detail.png" alt="Detail armada" width="49%" />
  <img src="docs/screenshots/checkout.png" alt="Checkout" width="49%" />
  <img src="docs/screenshots/akun.png" alt="Akun Saya" width="49%" />
</div>

## 🗺️ Alur Pemesanan

```mermaid
flowchart LR
  A([Beranda]) --> B[Pilih Mobil] --> C{Sudah login?}
  C -- Belum --> D[Masuk / Daftar] --> E[Checkout]
  C -- Sudah --> E
  E --> F[Pembayaran] --> G([E-Voucher])
```

## 🚀 Mulai Cepat

Butuh **Node.js 22.12+**.

```bash
git clone https://github.com/RayhanDwiSputra/nusadrive-web.git
cd nusadrive-web
npm install
npm run dev
```
Buka **https://localhost:5173**

## Atau jika ingin melihat tampilannya
Buka **https://nusadrive-web.vercel.app**


| Coba | Caranya |
|---|---|
| Akun demo | Email berformat benar + password minimal 6 karakter |
| Kode promo | `NUSA50` |
| Verifikasi KYC akun baru | Tab **Verifikasi KYC** → **Setujui (simulasi)** |
| Reset data | Hapus `localStorage` lewat DevTools |

<details>
<summary>💡 <b>PowerShell menolak perintah npm?</b></summary>
<br>

Gunakan `npm.cmd install` dan `npm.cmd run dev`, atau pakai Command Prompt.

</details>

## 🔐 Login Google & Apple

Tanpa konfigurasi, kedua tombol memakai akun demo.

<details>
<summary><b>Aktifkan Google (gratis)</b></summary>
<br>

1. Buat project di [Firebase Console](https://console.firebase.google.com).
2. **Authentication → Sign-in method → Google → Enable**, pilih email dukungan, **Save**.
3. **Project settings → General → Your apps → Web (`</>`)**, daftarkan app.
4. Salin `.env.example` menjadi `.env.local`, isi nilainya tanpa tanda kutip.
5. Jalankan ulang `npm run dev`.

Saat di-deploy, tambahkan domainnya di **Authentication → Settings → Authorized domains**.

</details>

<details>
<summary><b>Aktifkan Apple (perlu Apple Developer Program, berbayar)</b></summary>
<br>

1. Di Apple Developer, buat App ID (Sign in with Apple), Services ID, dan Key.
2. Daftarkan domain `PROJECT_ID.firebaseapp.com` dan Return URL `https://PROJECT_ID.firebaseapp.com/__/auth/handler`.
3. Di Firebase aktifkan provider **Apple**, isi Services ID, Team ID, Key ID, dan private key.

Private key (`.p8`) hanya ditempel di Firebase Console, jangan disimpan di proyek.

</details>

## 📁 Struktur Proyek

```
src/
├─ assets/       logo dan foto
├─ data/         armada, cabang, paket, user (dummy)
├─ context/      sesi, pencarian, pesanan
├─ lib/          auth, format, perhitungan harga
├─ components/   Navbar, Footer, SatelliteMap, VehicleCard, profile/*
└─ pages/        Home, Detail, Login, SignUp, Checkout, Payment, Profile
```

## 🔌 Roadmap Backend

| Bagian | Sekarang | Nanti |
|---|---|---|
| Autentikasi | Google via Firebase, email simulasi | API auth + proteksi di server |
| Armada & cabang | `src/data/` | `GET /vehicles`, `GET /branches` |
| Harga & promo | Dihitung di browser | Dihitung ulang di server |
| Pembayaran | Tombol simulasi | Payment gateway + webhook |
| KYC | File tidak diunggah | Upload aman + verifikasi |
| Profil & alamat | Disimpan sementara | API akun |

<details>
<summary><b>Asumsi data & catatan teknis</b></summary>
<br>

- Biaya sopir Rp 200.000/hari, `NUSA50` memotong Rp 50.000.
- Diskon 15% mulai 7 hari, 25% mulai 30 hari; antar-jemput gratis mulai 7 hari.
- Koordinat cabang, ketersediaan unit, dan rating adalah data contoh.
- Peta memakai Esri World Imagery dan OpenStreetMap, cek ketentuan pemakaiannya sebelum produksi.
- Deploy SPA (mis. Vercel) perlu rewrite semua rute ke `/index.html`.

</details>

---

<div align="center">

Dibuat oleh [**Rayhan Dwi Saputra**](https://github.com/RayhanDwiSputra) · Teknik Informatika UTB

⭐ Beri bintang kalau proyek ini membantu

</div>
