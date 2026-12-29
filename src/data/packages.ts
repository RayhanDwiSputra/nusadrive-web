// DUMMY: aturan tarif — server harus menghitung ulang semua harga
export const SERVICE_FEE = 25_000
export const DELIVERY_FEE = 75_000
export const DRIVER_FEE_PER_DAY = 200_000 // tidak ada di dokumen UI, angka asumsi
export const PROMOS: Record<string, number> = { NUSA50: 50_000 } // nilai potongan asumsi

export const rentalPackages = [
  { id: 'harian', title: 'Paket Harian', text: 'Sewa 24 jam penuh dengan pilihan lepas kunci atau sopir. Cocok untuk agenda dalam kota dan akhir pekan.', note: 'Mulai Rp 350.000/hari', action: 'Lihat Unit', days: 1 },
  { id: 'mingguan', title: 'Paket Mingguan', text: 'Hemat 15% untuk durasi 7 hari. Sudah termasuk layanan antar-jemput kendaraan gratis di area cabang.', note: 'Hemat 15% total tarif', action: 'Pilih Paket', days: 7 },
  { id: 'bulanan', title: 'Paket Bulanan', text: 'Solusi mobilitas jangka panjang dan korporat dengan potongan hingga 25%, servis berkala, serta unit pengganti.', note: 'Hemat hingga 25%', action: 'Hubungi Cabang', days: 30 },
]

export const discountRate = (days: number) => (days >= 30 ? 0.25 : days >= 7 ? 0.15 : 0)
