import { useState } from 'react'
import { MdQrCode2 } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { getBranch } from '../../data/branches'
import type { Order } from '../../data/types'
import { getVehicle } from '../../data/vehicles'
import { rupiah, tanggal } from '../../lib/format'
import { Modal, Segmented } from '../ui'

const statusStyle = {
  menunggu: ['Menunggu Bayar', 'bg-warn-soft text-warn'],
  siap: ['Siap Diambil', 'bg-cyan text-teal'],
  selesai: ['Selesai', 'bg-soft text-success'],
  batal: ['Dibatalkan', 'bg-soft text-muted'],
} as const

export const isActive = (o: Order) => o.status === 'siap' || (o.status === 'menunggu' && (o.expiresAt ?? Infinity) > Date.now())

export default function OrdersCard({ full = false, onHistory }: { full?: boolean; onHistory?: () => void }) {
  const { orders } = useApp()
  const [tab, setTab] = useState<'aktif' | 'riwayat'>('aktif')
  const [voucher, setVoucher] = useState<Order | null>(null)
  const list = orders.filter((o) => (full && tab === 'riwayat' ? !isActive(o) : isActive(o)))

  return (
    <section className="card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">{full ? 'Pesanan saya' : 'Reservasi aktif'}</h2>
          <p className="text-xs text-muted">Jadwal pengambilan armada terdekat Anda.</p>
        </div>
        {full
          ? <Segmented label="Jenis pesanan" value={tab} onChange={setTab} options={[{ value: 'aktif', label: 'Aktif' }, { value: 'riwayat', label: 'Riwayat' }]} />
          : <button type="button" className="link text-xs" onClick={onHistory}>Riwayat Lengkap</button>}
      </div>

      {!list.length && (
        <div className="mt-4 rounded-2xl border border-dashed border-field p-8 text-center">
          <p className="font-semibold">{tab === 'riwayat' && full ? 'Belum ada riwayat sewa' : 'Belum ada reservasi aktif'}</p>
          <Link to="/#armada" className="btn-primary mt-3 text-xs">Lihat Armada</Link>
        </div>
      )}

      <ul className="mt-4 space-y-3">
        {list.map((o) => {
          const v = getVehicle(o.vehicleId)!
          const [label, tone] = statusStyle[o.status === 'menunggu' && !isActive(o) ? 'batal' : o.status]
          return (
            <li key={o.id} className="flex flex-col gap-4 rounded-2xl border border-field/60 bg-bg p-4 sm:flex-row sm:items-center">
              <img src={v.image} alt="" className="h-16 w-24 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="flex flex-wrap items-center gap-2 text-xs"><span className="font-mono text-navy">{o.id}</span><span className={`rounded-full px-2 py-0.5 font-bold ${tone}`}>{label}</span></p>
                <p className="font-display font-semibold">{v.fullName}</p>
                <p className="text-xs text-muted">{tanggal(o.startDate)} – {tanggal(o.endDate)} • {o.delivery ? 'Diantar' : getBranch(o.branchId)?.name} • {rupiah(o.total)}</p>
              </div>
              {o.status === 'siap' && <button type="button" className="btn-primary text-xs" onClick={() => setVoucher(o)}><MdQrCode2 className="size-4" /> Lihat E-Voucher</button>}
              {o.status === 'menunggu' && isActive(o) && <Link to={`/pembayaran/${o.id}`} className="btn-primary text-xs">Bayar</Link>}
            </li>
          )
        })}
      </ul>

      {voucher && (
        <Modal title="E-Voucher" onClose={() => setVoucher(null)}>
          <div className="text-center">
            <MdQrCode2 className="mx-auto size-40" />
            <p className="font-mono text-lg font-bold">{voucher.id}</p>
            <p className="text-sm">{getVehicle(voucher.vehicleId)?.fullName}</p>
            <p className="text-xs text-muted">{tanggal(voucher.startDate)} – {tanggal(voucher.endDate)} • {getBranch(voucher.branchId)?.name}</p>
            <p className="mt-3 text-xs text-muted">Contoh tampilan. Tunjukkan bersama e-KTP saat serah terima.</p>
          </div>
        </Modal>
      )}
    </section>
  )
}
