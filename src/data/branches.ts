// DUMMY: koordinat perkiraan — verifikasi di lapangan sebelum produksi
import type { Area, Branch } from './types'

export const branches: Branch[] = [
  { id: 'kemang', name: 'NusaDrive Kemang', short: 'Kemang', area: 'Jakarta Selatan', address: 'Jl. Kemang Raya No. 48, Jakarta Selatan', hours: '06.00 – 22.00 WIB', units: 14, lat: -6.2607, lng: 106.8134, distanceKm: 1.4 },
  { id: 'senopati', name: 'NusaDrive Senopati', short: 'Senopati', area: 'Jakarta Selatan', address: 'Jl. Senopati No. 72, Kebayoran Baru', hours: '07.00 – 21.00 WIB', units: 9, lat: -6.2355, lng: 106.8095, distanceKm: 2.8 },
  { id: 'pondok-indah', name: 'NusaDrive Pondok Indah', short: 'Pondok Indah', area: 'Jakarta Selatan', address: 'Jl. Metro Pondok Indah Blok BB-12', hours: '06.00 – 22.00 WIB', units: 11, lat: -6.2655, lng: 106.7842, distanceKm: 4.1 },
  { id: 'sudirman', name: 'NusaDrive Sudirman Hub', short: 'Sudirman Hub', area: 'Jakarta Pusat', address: 'Jl. Jend. Sudirman Kav. 52, Jakarta Pusat', hours: 'Buka 24 Jam', units: 18, lat: -6.2146, lng: 106.8201, distanceKm: 5.6 },
  { id: 'bsd', name: 'NusaDrive BSD City', short: 'BSD City', area: 'Tangerang', address: 'Jl. BSD Boulevard Utara No. 19, Tangerang', hours: '07.00 – 21.00 WIB', units: 12, lat: -6.3005, lng: 106.6525, distanceKm: 14.2 },
  { id: 'dago', name: 'NusaDrive Dago', short: 'Bandung Dago', area: 'Bandung', address: 'Jl. Ir. H. Juanda No. 104, Bandung', hours: '06.00 – 22.00 WIB', units: 10, lat: -6.8915, lng: 107.6131, distanceKm: 128 },
]

export const branchTabs: ('Terdekat' | Area)[] = ['Terdekat', 'Jakarta Selatan', 'Jakarta Pusat', 'Tangerang', 'Bandung']
export const defaultUserPosition: [number, number] = [-6.2487, 106.8128]
export const getBranch = (id?: string) => branches.find((b) => b.id === id)
