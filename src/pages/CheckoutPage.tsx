import { useState, type FormEvent } from 'react'
import { MdAccountBalance, MdCreditCard, MdOutlinePayments, MdOutlineVerifiedUser, MdQrCode2 } from 'react-icons/md'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import CheckoutSummary from '../components/CheckoutSummary'
import Footer from '../components/Footer'
import { BackButton, Field, Segmented } from '../components/ui'
import { useApp } from '../context/AppContext'
import { branches } from '../data/branches'
import { DELIVERY_FEE } from '../data/packages'
import { getVehicle } from '../data/vehicles'
import { addDays, isEmail, isPhone, isoDate, km, rupiah, tanggal } from '../lib/format'
import { quote } from '../lib/pricing'

type Method = 'va' | 'qris' | 'kartu' | 'cod'
const methods = [
  { id: 'va', title: 'Virtual Account', text: 'Terverifikasi otomatis dalam hitungan detik', Icon: MdAccountBalance },
  { id: 'qris', title: 'QRIS Instan', text: 'Bayar via GoPay, OVO, Dana, atau m-banking', Icon: MdQrCode2 },
  { id: 'kartu', title: 'Kartu Kredit / Debit', text: 'Visa, Mastercard, dan JCB', Icon: MdCreditCard },
  { id: 'cod', title: 'Bayar di Tempat', text: 'Tunai atau kartu saat serah terima unit', Icon: MdOutlinePayments },
] as const
const banks = [
  { id: 'BCA', prefix: '39012' },
  { id: 'Mandiri', prefix: '88608' },
  { id: 'BNI', prefix: '98810' },
]

export default function CheckoutPage() {
  const [params] = useSearchParams()
  const vehicle = getVehicle(params.get('unit') ?? '')
  const navigate = useNavigate()
  const { user, search, setSearch, addOrder } = useApp()

  const [form, setForm] = useState({ name: user!.name, phone: user!.phone, email: user!.email, note: '', address: '' })
  const [delivery, setDelivery] = useState(false)
  const [editSchedule, setEditSchedule] = useState(false)
  const [time, setTime] = useState('09:00')
  const [method, setMethod] = useState<Method>('va')
  const [bank, setBank] = useState('BCA')
  const [promo, setPromo] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!vehicle) return <Navigate to="/#armada" replace />

  const q = quote(vehicle, { ...search, delivery, promo })
  const needsKyc = search.mode === 'lepas-kunci'
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value })
  const cls = (k: string) => `input ${errors[k] ? 'input-error' : ''}`

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (form.name.trim().length < 3) err.name = 'Isi nama lengkap sesuai KTP.'
    if (!isPhone(form.phone)) err.phone = 'Nomor WhatsApp tidak valid (contoh 0812-3456-7890).'
    if (!isEmail(form.email)) err.email = 'Format email tidak valid.'
    if (delivery && form.address.trim().length < 10) err.address = 'Tulis alamat pengantaran lengkap.'
    if (search.endDate <= search.startDate || search.startDate < isoDate(0)) err.schedule = 'Periksa tanggal ambil dan kembali.'
    if (!vehicle.branchIds.includes(search.branchId)) err.branch = 'Unit tidak tersedia di cabang ini.'
    if (needsKyc && user!.kyc !== 'verified') err.kyc = 'Lepas Kunci memerlukan KTP & SIM A terverifikasi.'
    if (!agreed) err.agreed = 'Centang persetujuan Syarat & Ketentuan untuk melanjutkan.'
    setErrors(err)
    if (Object.keys(err).length) {
      requestAnimationFrame(() => document.querySelector('[role="alert"]')?.scrollIntoView({ block: 'center' }))
      return
    }

    const id = `ND-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`
    const selectedBank = banks.find((b) => b.id === bank)!
    addOrder({
      id, vehicleId: vehicle.id, branchId: search.branchId, mode: search.mode,
      startDate: search.startDate, endDate: search.endDate, total: q.total,
      delivery: delivery ? form.address.trim() : null,
      method: method === 'va' ? `${bank} Virtual Account` : methods.find((m) => m.id === method)!.title,
      vaNumber: method === 'va' ? `${selectedBank.prefix}${form.phone.replace(/\D/g, '').slice(-10)}` : undefined,
      status: method === 'cod' ? 'siap' : 'menunggu',
      expiresAt: method === 'cod' ? undefined : Date.now() + 24 * 3600_000,
    })
    navigate(`/pembayaran/${id}`, { replace: true })
  }

  return (
    <>
      <main className="container-nd pt-8">
        <BackButton to={`/armada/${vehicle.id}`} />
        <h1 className="mt-6 text-3xl font-bold sm:text-4xl">Konfirmasi pemesanan & pembayaran</h1>
        <p className="mt-1 max-w-xl text-sm text-muted">Lengkapi data penyewa, jadwal pengambilan, dan metode pembayaran untuk mengunci jadwal armada Anda.</p>

        <form onSubmit={submit} noValidate className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="space-y-6">
            <section className="card space-y-4 p-6">
              <div>
                <h2 className="text-xl font-semibold">1. Data penyewa</h2>
                <p className="text-xs text-muted">Pastikan nama sesuai dengan KTP dan SIM A aktif untuk verifikasi serah terima.</p>
              </div>
              {needsKyc && (
                <div className={`flex flex-wrap items-center gap-2 rounded-xl border px-4 py-2 text-xs ${user!.kyc === 'verified' ? 'border-teal/30 bg-cyan/30' : 'border-warn/30 bg-warn-soft'}`}>
                  <MdOutlineVerifiedUser className="size-4 text-teal" />
                  <b>{user!.kyc === 'verified' ? 'KTP & SIM A terverifikasi' : user!.kyc === 'pending' ? 'Dokumen sedang diverifikasi' : 'KTP & SIM A belum diverifikasi'}</b>
                  {user!.kyc === 'verified' && <span className="text-muted">Siap untuk mode Lepas Kunci</span>}
                  <Link to="/akun?tab=kyc" className="link ml-auto text-xs">{user!.kyc === 'verified' ? 'Ubah Dokumen' : 'Verifikasi Sekarang'}</Link>
                </div>
              )}
              {errors.kyc && <p role="alert" className="text-xs font-semibold text-danger">{errors.kyc}</p>}
              <Field label="Nama Lengkap sesuai KTP" error={errors.name}><input className={cls('name')} value={form.name} onChange={set('name')} autoComplete="name" /></Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nomor WhatsApp" error={errors.phone}><input className={cls('phone')} value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" /></Field>
                <Field label="Email" error={errors.email}><input type="email" className={cls('email')} value={form.email} onChange={set('email')} autoComplete="email" /></Field>
              </div>
              <Field label="Catatan Tambahan (Opsional)"><input className="input" value={form.note} onChange={set('note')} placeholder="Contoh: butuh kursi bayi atau tiba pukul 09.30 WIB" /></Field>
            </section>

            <section className="card space-y-4 p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold">2. Jadwal & titik pengambilan</h2>
                  <p className="text-xs text-muted">Ambil langsung di cabang retail atau minta pengantaran.</p>
                </div>
                <Segmented label="Cara pengambilan" value={delivery ? 'antar' : 'cabang'} onChange={(v) => setDelivery(v === 'antar')} options={[{ value: 'cabang', label: 'Ambil di Cabang' }, { value: 'antar', label: 'Antar ke Lokasi' }]} />
              </div>
              <Field label={delivery ? 'Cabang Pengantar' : 'Cabang Retail Terdekat'} error={errors.branch}>
                <select className={cls('branch')} value={search.branchId} onChange={(e) => setSearch({ branchId: e.target.value })}>
                  {branches.map((b) => <option key={b.id} value={b.id} disabled={!vehicle.branchIds.includes(b.id)}>{b.name} — {b.address} ({km(b.distanceKm)})</option>)}
                </select>
              </Field>
              {delivery ? (
                <Field label="Alamat Pengantaran" error={errors.address} hint={q.deliveryFee ? `Estimasi biaya antar ${rupiah(q.deliveryFee)}. Cakupan mengikuti area cabang.` : 'Gratis antar-jemput untuk sewa 7 hari atau lebih.'}>
                  <textarea rows={3} className={cls('address')} value={form.address} onChange={set('address')} placeholder="Nama jalan, nomor, patokan — rumah, kantor, atau bandara" />
                </Field>
              ) : (
                <p className="text-xs text-muted">Pilih <b>Antar ke Lokasi</b> di atas jika ingin unit diantarkan ke rumah, kantor, atau bandara (estimasi biaya antar {rupiah(DELIVERY_FEE)}).</p>
              )}
              <div className="flex justify-between">
                <span className="text-xs font-bold">Jadwal Sewa ({q.days} Hari)</span>
                <button type="button" className="link text-xs" onClick={() => setEditSchedule(!editSchedule)}>{editSchedule ? 'Selesai' : 'Ubah Jadwal'}</button>
              </div>
              {editSchedule ? (
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Tanggal Ambil"><input type="date" className="input" min={isoDate(0)} value={search.startDate}
                    onChange={(e) => setSearch({ startDate: e.target.value, ...(e.target.value >= search.endDate && e.target.value ? { endDate: addDays(e.target.value, 1) } : {}) })} /></Field>
                  <Field label="Tanggal Kembali"><input type="date" className="input" min={search.startDate} value={search.endDate} onChange={(e) => setSearch({ endDate: e.target.value })} /></Field>
                  <Field label="Jam Ambil & Kembali"><input type="time" className="input" value={time} onChange={(e) => setTime(e.target.value)} /></Field>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Tanggal & Jam Ambil"><input readOnly className="input" value={`${tanggal(search.startDate)} • ${time.replace(':', '.')} WIB`} /></Field>
                  <Field label="Tanggal & Jam Kembali"><input readOnly className="input" value={`${tanggal(search.endDate)} • ${time.replace(':', '.')} WIB`} /></Field>
                </div>
              )}
              {errors.schedule && <p role="alert" className="text-xs font-semibold text-danger">{errors.schedule}</p>}
            </section>

            <section className="card p-6">
              <h2 className="text-xl font-semibold">3. Metode pembayaran</h2>
              <p className="text-xs text-muted">Pilih metode pembayaran yang paling nyaman. Konfirmasi otomatis tanpa unggah bukti transfer.</p>
              <div className="mt-4 space-y-2">
                {methods.map(({ id, title, text, Icon }) => (
                  <div key={id} className={`rounded-2xl border p-4 ${method === id ? 'border-navy bg-bg' : 'border-line'}`}>
                    <label className="flex items-center gap-4">
                      <input type="radio" name="method" className="size-4 accent-navy" checked={method === id} onChange={() => setMethod(id)} />
                      <span className="flex-1"><span className="block text-sm font-bold">{title}</span><span className="block text-xs text-muted">{text}</span></span>
                      <Icon className="size-5 text-teal" />
                    </label>
                    {id === 'va' && method === 'va' && (
                      <div role="group" aria-label="Pilih bank" className="mt-4 flex flex-wrap gap-2 sm:pl-8">
                        {banks.map((b) => (
                          <button key={b.id} type="button" aria-pressed={bank === b.id} onClick={() => setBank(b.id)}
                            className={`flex items-center gap-1.5 rounded-full border px-4 py-1 text-xs font-bold ${bank === b.id ? 'border-navy text-navy' : 'border-line text-muted'}`}>
                            <span className={`size-2 rounded-full ${bank === b.id ? 'bg-navy' : 'bg-field'}`} /> {b.id} Virtual Account
                          </button>
                        ))}
                      </div>
                    )}
                    {id === 'kartu' && method === 'kartu' && (
                      <p className="mt-3 text-xs text-muted sm:pl-8">Data kartu akan diisi di halaman aman milik payment gateway, tidak disimpan oleh NusaDrive.</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <CheckoutSummary vehicle={vehicle} mode={search.mode} quote={q} promo={promo} onPromo={setPromo}
            agreed={agreed} onAgree={setAgreed} agreeError={errors.agreed}
            payLabel={method === 'cod' ? `Konfirmasi Pesanan ${rupiah(q.total)}` : `Bayar ${rupiah(q.total)}`} />
        </form>
      </main>
      <Footer />
    </>
  )
}
