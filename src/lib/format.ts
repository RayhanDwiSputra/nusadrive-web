export const rupiah = (n: number) => `Rp ${n.toLocaleString('id-ID')}`
export const km = (n: number) => `${n.toLocaleString('id-ID', { maximumFractionDigits: n < 100 ? 1 : 0 })} km`

export const isoDate = (offsetDays = 0) => {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

export const tanggal = (iso: string) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'

export const dayCount = (start: string, end: string) =>
  Math.max(1, Math.round((Date.parse(end) - Date.parse(start)) / 86_400_000) || 1)

/** Jarak garis lurus (haversine), bukan jarak tempuh jalan */
export const distanceBetween = ([aLat, aLng]: [number, number], [bLat, bLng]: [number, number]) => {
  const r = Math.PI / 180
  const h =
    Math.sin(((bLat - aLat) * r) / 2) ** 2 +
    Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin(((bLng - aLng) * r) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(h))
}

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
export const isPhone = (s: string) => /^(\+62|62|0)8\d{7,12}$/.test(s.replace(/[\s-]/g, ''))
