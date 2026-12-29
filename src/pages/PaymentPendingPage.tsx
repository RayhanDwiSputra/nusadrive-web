import { useEffect, useState } from 'react'
import { MdCheckCircle, MdHourglassTop, MdQrCode2 } from 'react-icons/md'
import { Link, Navigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import { useApp } from '../context/AppContext'
import { getBranch } from '../data/branches'
import { getVehicle } from '../data/vehicles'
import { rupiah, tanggal } from '../lib/format'

export default function PaymentPendingPage() {
  const { orderId } = useParams()
  const { orders, updateOrder } = useApp()
  const order = orders.find((o) => o.id === orderId)
  const [now, setNow] = useState(Date.now())
  const [copied, setCopied] = useState('')

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  if (!order) return <Navigate to="/akun?tab=pesanan" replace />

  const left = Math.max(0, (order.expiresAt ?? now) - now)
  const clock = [left / 3600_000, (left / 60_000) % 60, (left / 1000) % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':')
  const status = order.status === 'menunggu' && left === 0 ? 'batal' : order.status

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(order.vaNumber!)
      setCopied('Nomor disalin.')
    } catch {
      setCopied('Gagal menyalin, salin manual.')
    }
  }

  return (
    <>
      <Navbar />
      <main className="container-nd max-w-xl pt-10">
        <div className="card p-6 text-center sm:p-8">
          {status === 'menunggu' ? <MdHourglassTop className="mx-auto size-12 text-warn" /> : <MdCheckCircle className={`mx-auto size-12 ${status === 'batal' ? 'text-muted' : 'text-success'}`} />}
          <h1 className="mt-3 text-2xl font-bold">
            {status === 'menunggu' ? 'Menunggu pembayaran' : status === 'batal' ? 'Pesanan dibatalkan' : order.method === 'Bayar di Tempat' ? 'Pesanan dikonfirmasi' : 'Pembayaran berhasil'}
          </h1>
          <p className="mt-1 text-sm text-muted">Kode pesanan <span className="font-mono">{order.id}</span></p>

          {status === 'menunggu' && (
            <>
              <p className="mt-4 text-sm">Selesaikan dalam <b className="font-mono text-warn">{clock}</b></p>
              {order.vaNumber && (
                <div className="mt-4 rounded-2xl bg-soft p-4">
                  <p className="text-xs text-muted">{order.method}</p>
                  <p className="mt-1 font-mono text-xl font-bold break-all">{order.vaNumber}</p>
                  <button type="button" className="link text-xs" onClick={copy}>Salin Nomor</button>
                  <p role="status" className="text-xs text-success">{copied}</p>
                </div>
              )}
              {order.method === 'QRIS Instan' && (
                <div className="mx-auto mt-4 grid size-52 place-items-center rounded-2xl border border-dashed border-field bg-soft">
                  <div><MdQrCode2 className="mx-auto size-28 text-muted" /><p className="text-xs text-muted">Contoh QR (belum bisa dipindai)</p></div>
                </div>
              )}
            </>
          )}

          <dl className="mt-6 space-y-2 border-t border-line pt-4 text-left text-sm">
            {[
              ['Unit', getVehicle(order.vehicleId)?.fullName],
              ['Jadwal', `${tanggal(order.startDate)} – ${tanggal(order.endDate)}`],
              [order.delivery ? 'Diantar ke' : 'Ambil di', order.delivery ?? getBranch(order.branchId)?.name],
              ['Metode', order.method],
              ['Total', rupiah(order.total)],
            ].map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-muted">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}
          </dl>

          <div className="mt-6 flex flex-col gap-2">
            {status === 'menunggu' && (
              <>
                <button type="button" className="btn-primary" onClick={() => updateOrder(order.id, { status: 'siap' })}>Saya Sudah Bayar (simulasi)</button>
                <button type="button" className="btn-outline" onClick={() => window.confirm('Batalkan pesanan ini?') && updateOrder(order.id, { status: 'batal' })}>Batalkan Pesanan</button>
              </>
            )}
            <Link to="/akun?tab=pesanan" className={status === 'menunggu' ? 'link' : 'btn-primary'}>Lihat Pesanan Saya</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
