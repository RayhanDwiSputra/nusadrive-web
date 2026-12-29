// DUMMY: profil, KYC, dan riwayat contoh — ganti dengan API akun
import type { KycStatus, Order } from './types'

export interface User {
  name: string
  email: string
  phone: string
  emergency: { name: string; relation: string; phone: string }
  kyc: KycStatus
}

export const demoUser: User = {
  name: 'Raka Pratama',
  email: 'raka.pratama@gmail.com',
  phone: '0812-8840-3210',
  emergency: { name: 'Dina Kusuma', relation: 'Pasangan', phone: '0813-9921-4470' },
  kyc: 'verified',
}

export const demoKyc = {
  nik: '3174••••••••0004',
  sim: '9208-1142-008719',
  simValid: '18 Nov 2029',
}

const done = (id: string, vehicleId: string, branchId: string, startDate: string, endDate: string, total: number): Order => ({
  id, vehicleId, branchId, startDate, endDate, total, mode: 'lepas-kunci', delivery: null, method: 'QRIS', status: 'selesai',
})

export const demoOrders: Order[] = [
  { id: 'ND-2026-8492', vehicleId: 'innova-zenix', branchId: 'kemang', startDate: '2026-12-28', endDate: '2026-12-30', total: 1_325_000, mode: 'lepas-kunci', delivery: null, method: 'BCA Virtual Account', status: 'siap' },
  done('ND-2026-7710', 'brio-rs', 'senopati', '2026-10-03', '2026-10-05', 725_000),
  done('ND-2026-6120', 'hrv-se', 'kemang', '2026-08-15', '2026-08-16', 545_000),
  done('ND-2026-5034', 'civic-rs', 'sudirman', '2026-06-20', '2026-06-21', 875_000),
  done('ND-2026-3981', 'innova-zenix', 'pondok-indah', '2026-04-02', '2026-04-05', 1_975_000),
  done('ND-2026-2207', 'brio-rs', 'kemang', '2026-02-11', '2026-02-12', 375_000),
  done('ND-2026-1043', 'hrv-se', 'bsd', '2026-01-09', '2026-01-11', 1_065_000),
]
