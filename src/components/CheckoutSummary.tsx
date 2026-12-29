import { useState } from 'react'
import { MdLockOutline } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { PROMOS } from '../data/packages'
import type { Mode, Vehicle } from '../data/types'
import { rupiah } from '../lib/format'
import type { Quote } from '../lib/pricing'

interface Props {
  vehicle: Vehicle
  mode: Mode
  quote: Quote
  promo: string
  onPromo: (code: string) => void
  agreed: boolean
  onAgree: (v: boolean) => void
  agreeError?: string
  payLabel: string
}

const Row = ({ label, value, className = '' }: { label: string; value: string; className?: string }) => (
  <div className="flex justify-between gap-4 text-sm"><span className="text-muted">{label}</span><span className={className}>{value}</span></div>
)

export default function CheckoutSummary({ vehicle, mode, quote, promo, onPromo, agreed, onAgree, agreeError, payLabel }: Props) {
  const [code, setCode] = useState(promo)
  const [promoError, setPromoError] = useState('')

  const apply = () => {
    const c = code.trim().toUpperCase()
    if (!c) return setPromoError('Masukkan kode promo terlebih dahulu.')
    if (!(c in PROMOS)) return setPromoError('Kode promo tidak ditemukan.')
    setPromoError('')
    setCode(c)
    onPromo(c)
  }

  return (
    <aside className="card p-6 lg:sticky lg:top-6">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <h2 className="text-xl font-semibold">Ringkasan pesanan</h2>
        <span className="rounded-full bg-cyan px-2 py-0.5 text-xs font-bold text-teal">{mode === 'sopir' ? 'Dengan Sopir' : 'Lepas Kunci'}</span>
      </div>
      <div className="flex gap-4 border-b border-line py-5">
        <img src={vehicle.image} alt="" className="h-16 w-24 rounded-xl object-cover" />
        <div>
          <p className="font-display font-semibold">{vehicle.name}</p>
          <p className="text-xs text-muted">{vehicle.seats} Penumpang · {vehicle.transmission} · {quote.days} Hari</p>
          <Link to="/#armada" className="link text-xs">Ubah Unit</Link>
        </div>
      </div>
      <div className="border-b border-line py-4">
        <label className="label" htmlFor="promo">Kode promo / voucher</label>
        <div className="flex gap-2">
          <input id="promo" className="input" placeholder="Masukkan kode promo (mis. NUSA50)" value={code}
            onChange={(e) => { setCode(e.target.value); setPromoError(''); if (promo) onPromo('') }}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); apply() } }} />
          <button type="button" className="btn-outline bg-soft text-xs" onClick={apply}>Pakai</button>
        </div>
        {promoError && <p role="alert" className="mt-1 text-xs font-semibold text-danger">{promoError}</p>}
        {promo && <p role="status" className="mt-1 text-xs font-semibold text-success">Kode {promo} dipakai.</p>}
      </div>
      <div className="space-y-2 border-b border-line py-4">
        <Row label={`Sewa unit (${quote.days} hari × ${rupiah(quote.rate)})`} value={rupiah(quote.subtotal)} />
        {quote.packageDiscount > 0 && <Row label="Diskon paket" value={`− ${rupiah(quote.packageDiscount)}`} className="text-success" />}
        {quote.promoDiscount > 0 && <Row label={`Promo ${promo}`} value={`− ${rupiah(quote.promoDiscount)}`} className="text-success" />}
        <Row label="Asuransi perjalanan dasar" value="Termasuk" className="text-xs font-bold text-success" />
        <Row label="Biaya layanan & administrasi" value={rupiah(quote.serviceFee)} />
        <Row label="Biaya antar-jemput" value={rupiah(quote.deliveryFee)} />
      </div>
      <div className="flex items-center justify-between border-b border-line py-4">
        <span className="text-sm font-bold">Total pembayaran</span>
        <span className="font-display text-3xl font-bold text-navy">{rupiah(quote.total)}</span>
      </div>
      <label className="mt-3 flex gap-3 text-xs text-muted">
        <input type="checkbox" className="mt-0.5 size-4 accent-navy" checked={agreed} onChange={(e) => onAgree(e.target.checked)} />
        <span>Saya menyetujui Syarat & Ketentuan sewa, termasuk aturan {mode === 'sopir' ? 'layanan dengan sopir' : 'Lepas Kunci'} & pembatalan gratis hingga 24 jam sebelum jadwal pengambilan.</span>
      </label>
      {agreeError && <p role="alert" className="mt-1 text-xs font-semibold text-danger">{agreeError}</p>}
      <button type="submit" className="btn-primary mt-4 w-full py-4">{payLabel}</button>
      <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-muted"><MdLockOutline className="text-teal" /> Pembayaran aman & terverifikasi otomatis</p>
    </aside>
  )
}
