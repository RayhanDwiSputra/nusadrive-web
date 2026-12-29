import { DELIVERY_FEE, DRIVER_FEE_PER_DAY, PROMOS, SERVICE_FEE, discountRate } from '../data/packages'
import type { Mode, Vehicle } from '../data/types'
import { dayCount } from './format'

export const dailyRate = (v: Vehicle, mode: Mode) => v.pricePerDay + (mode === 'sopir' ? DRIVER_FEE_PER_DAY : 0)

export function quote(v: Vehicle, o: { mode: Mode; startDate: string; endDate: string; delivery: boolean; promo?: string }) {
  const days = dayCount(o.startDate, o.endDate)
  const rate = dailyRate(v, o.mode)
  const subtotal = rate * days
  const packageDiscount = Math.round(subtotal * discountRate(days))
  const promoDiscount = o.promo ? (PROMOS[o.promo] ?? 0) : 0
  // Paket mingguan ke atas: antar-jemput gratis
  const deliveryFee = o.delivery && days < 7 ? DELIVERY_FEE : 0
  const total = subtotal - packageDiscount - promoDiscount + SERVICE_FEE + deliveryFee
  return { days, rate, subtotal, packageDiscount, promoDiscount, serviceFee: SERVICE_FEE, deliveryFee, total }
}

export type Quote = ReturnType<typeof quote>
