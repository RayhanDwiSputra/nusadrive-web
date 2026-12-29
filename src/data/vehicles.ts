// DUMMY: ganti dengan GET /api/vehicles
import brio from '../assets/brio.jpg'
import civic from '../assets/civic.jpg'
import hrv from '../assets/hrv.jpg'
import zenix from '../assets/zenix.jpg'
import type { Category, Vehicle } from './types'

const baseFeatures = [
  'Asuransi perjalanan dasar',
  'Apple CarPlay & Android Auto',
  'Layanan darurat 24 jam',
  'Kabin steril sebelum serah terima',
]
const allBranches = ['kemang', 'senopati', 'pondok-indah', 'sudirman', 'bsd', 'dago']

export const categories: ('Semua' | Category)[] = ['Semua', 'City Car', 'MPV', 'SUV', 'Sedan']

export const vehicles: Vehicle[] = [
  {
    id: 'brio-rs', name: 'Honda Brio RS', fullName: 'Honda Brio RS', category: 'City Car', segment: 'City Car',
    year: 2025, seats: 5, transmission: 'Otomatis', highlight: 'Irit BBM', fuel: 'Bensin', luggage: 2,
    pricePerDay: 350_000, image: brio, heroImage: brio, rating: 4.8, reviews: 96, branchIds: allBranches,
    description: ['City car lincah dan irit untuk mobilitas harian di dalam kota. Mudah diparkir dan nyaman dikendarai di jalan padat.'],
    features: ['AC & Audio Bluetooth', 'Sensor Parkir', ...baseFeatures],
  },
  {
    id: 'innova-zenix', name: 'Innova Zenix Hybrid', fullName: 'Toyota Innova Zenix Hybrid', category: 'MPV', segment: 'MPV Keluarga',
    year: 2025, seats: 7, transmission: 'Otomatis', highlight: 'Hybrid', fuel: 'Hybrid', luggage: 4,
    pricePerDay: 650_000, image: zenix, heroImage: zenix, rating: 4.9, reviews: 128, branchIds: allBranches,
    description: [
      'Toyota Innova Zenix Hybrid menghadirkan kombinasi sempurna antara efisiensi bahan bakar teknologi hybrid generasi terbaru dan kenyamanan MPV keluarga kelas atas. Ditenagai mesin 2.0L Hybrid dengan transmisi e-CVT yang halus, mobil ini sangat hemat konsumsi BBM untuk mobilitas harian di dalam kota maupun perjalanan jarak jauh antarkota tanpa mengorbankan tenaga saat menanjak atau menyalip di jalan tol.',
      'Kabin dirancang ekstra lega dengan konfigurasi 7 penumpang, dilengkapi dua kursi captain seat di baris kedua yang memiliki sandaran tangan individual serta lorong tengah untuk akses mudah ke baris belakang. Suspensi yang empuk, peredaman kabin yang senyap, serta AC dual-zone dengan rear blower memastikan seluruh penumpang tetap rileks sepanjang perjalanan, baik untuk liburan keluarga, antar-jemput tamu VIP, maupun agenda perjalanan bisnis.',
      'Untuk kebutuhan barang bawaan, baris ketiga dapat dilipat rata 50:50 guna memperluas kapasitas bagasi dari 4 koper standar hingga 6 koper besar. Setiap unit NusaDrive diserahkan dalam kondisi bersih, steril, tangki penuh sesuai kesepakatan, serta dilengkapi kamera 360°, sensor parkir, dan konektivitas Apple CarPlay / Android Auto agar Anda dapat berkendara dengan tenang dan percaya diri.',
    ],
    features: ['AC Dual Zone & Rear Blower', 'Kamera 360° & Sensor Parkir', ...baseFeatures],
  },
  {
    id: 'hrv-se', name: 'Honda HR-V SE', fullName: 'Honda HR-V SE', category: 'SUV', segment: 'Compact SUV',
    year: 2025, seats: 5, transmission: 'Otomatis', highlight: 'Bagasi Luas', fuel: 'Bensin', luggage: 3,
    pricePerDay: 520_000, image: hrv, heroImage: hrv, rating: 4.8, reviews: 74,
    branchIds: ['kemang', 'pondok-indah', 'sudirman', 'bsd', 'dago'],
    description: ['SUV kompak dengan posisi duduk tinggi dan bagasi luas, cocok untuk perjalanan akhir pekan maupun agenda dalam kota.'],
    features: ['AC Dual Zone', 'Kamera Mundur & Sensor Parkir', ...baseFeatures],
  },
  {
    id: 'civic-rs', name: 'Honda Civic RS', fullName: 'Honda Civic RS', category: 'Sedan', segment: 'Executive Sedan',
    year: 2025, seats: 5, transmission: 'Otomatis', highlight: 'Kabin Senyap', fuel: 'Bensin', luggage: 3,
    pricePerDay: 850_000, image: civic, heroImage: civic, rating: 4.9, reviews: 52,
    branchIds: ['kemang', 'senopati', 'sudirman'],
    description: ['Sedan eksekutif dengan kabin senyap dan pengendalian presisi untuk kebutuhan bisnis maupun perjalanan pribadi.'],
    features: ['AC Dual Zone', 'Kamera Mundur & Sensor Parkir', ...baseFeatures],
  },
]

export const getVehicle = (id?: string) => vehicles.find((v) => v.id === id)
