export type Category = 'City Car' | 'MPV' | 'SUV' | 'Sedan'
export type Mode = 'lepas-kunci' | 'sopir'
export type Area = 'Jakarta Selatan' | 'Jakarta Pusat' | 'Tangerang' | 'Bandung'
export type KycStatus = 'verified' | 'pending' | 'unverified'

export interface Vehicle {
  id: string
  name: string
  fullName: string
  category: Category
  segment: string
  year: number
  seats: number
  transmission: string
  highlight: string
  fuel: string
  luggage: number
  pricePerDay: number
  image: string
  heroImage: string
  rating: number
  reviews: number
  branchIds: string[]
  description: string[]
  features: string[]
}

export interface Branch {
  id: string
  name: string
  short: string
  area: Area
  address: string
  hours: string
  units: number
  lat: number
  lng: number
  distanceKm: number
}

export interface Order {
  id: string
  vehicleId: string
  branchId: string
  mode: Mode
  startDate: string
  endDate: string
  delivery: string | null
  total: number
  method: string
  vaNumber?: string
  status: 'menunggu' | 'siap' | 'selesai' | 'batal'
  expiresAt?: number
}
