import { useState } from 'react'
import { MdAirlineSeatReclineNormal, MdArrowBack, MdCheckCircleOutline, MdChair, MdGroups, MdLocalGasStation, MdLuggage, MdMap, MdSettings, MdStarBorder } from 'react-icons/md'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import { Logo } from '../components/Navbar'
import { Field, Segmented } from '../components/ui'
import { useApp } from '../context/AppContext'
import { branches } from '../data/branches'
import { getVehicle } from '../data/vehicles'
import { addDays, isoDate, km, rupiah } from '../lib/format'
import { quote } from '../lib/pricing'

function Seat({ label, tone = 'bg-surface', folded = false }: { label: string; tone?: string; folded?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-1 rounded-xl border border-line py-2 text-xs font-semibold ${folded ? 'border-dashed bg-soft text-muted opacity-60' : tone}`}>
      <MdChair className="size-4" /> {folded ? 'Terlipat' : label}
    </div>
  )
}

export default function VehicleDetailPage() {
  const { id } = useParams()
  const vehicle = getVehicle(id)
  const navigate = useNavigate()
  const { search, setSearch } = useApp()
  const [folded, setFolded] = useState(false)
  if (!vehicle) return <Navigate to="/" replace />

  const q = quote(vehicle, { ...search, delivery: false })
  const sevenSeater = vehicle.seats === 7
  const available = vehicle.branchIds.includes(search.branchId)
  const validDates = search.endDate > search.startDate && search.startDate >= isoDate(0)
  const specs = [
    { Icon: MdGroups, label: 'Kapasitas', value: `${vehicle.seats} Kursi` },
    { Icon: MdSettings, label: 'Transmisi', value: vehicle.transmission },
    { Icon: MdLocalGasStation, label: 'Bahan Bakar', value: vehicle.fuel },
    { Icon: MdLuggage, label: 'Bagasi', value: `${folded ? 6 : vehicle.luggage} Koper` },
  ]

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="container-nd flex h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-5">
            <Link to="/#armada" className="flex items-center gap-2 text-xs font-bold text-muted"><MdArrowBack className="size-4" /> Kembali ke Armada</Link>
            <span className="h-5 w-px bg-line" />
            <Link to="/"><Logo className="h-8" /></Link>
          </div>
          <Link to="/#cabang" className="btn-outline hidden py-1 text-xs sm:inline-flex"><MdMap className="size-4 text-teal" /> Lihat Peta Cabang</Link>
        </div>
      </header>

      <main className="container-nd pt-8">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-soft">
          <img src={vehicle.heroImage} alt={vehicle.fullName} className="aspect-[3/2] max-h-[560px] w-full object-cover object-[center_60%] sm:aspect-[2/1]" />
          {available && <span className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-cyan px-4 py-1 text-xs font-bold text-teal"><MdCheckCircleOutline className="size-4" /> Tersedia Hari Ini</span>}
        </div>

        <p className="mt-10 flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="text-teal">{vehicle.segment} • Tahun {vehicle.year}</span>
          <span className="text-muted">•</span>
          <MdStarBorder className="size-4 text-warn" /> {vehicle.rating.toLocaleString('id-ID')} <span className="font-normal text-muted">({vehicle.reviews} penyewa)</span>
        </p>
        <h1 className="mt-2 text-4xl font-bold">{vehicle.fullName}</h1>
        <div className="mt-3 space-y-2 text-sm text-muted">{vehicle.description.map((p) => <p key={p}>{p}</p>)}</div>

        <h2 className="mt-8 text-xl font-semibold">Spesifikasi utama</h2>
        <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {specs.map(({ Icon, label, value }) => (
            <div key={label} className="rounded-2xl border border-line bg-surface p-4">
              <Icon className="size-5 text-navy" />
              <p className="mt-1 text-xs text-muted">{label}</p>
              <p className="font-display font-semibold">{value}</p>
            </div>
          ))}
        </div>

        <section className="card mt-8 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">Denah kursi & kabin</h2>
              <p className="text-xs text-muted">{sevenSeater ? 'Konfigurasi 2 • 2 • 3 dengan captain seat di baris tengah.' : 'Konfigurasi 2 • 3.'}</p>
            </div>
            {sevenSeater && (
              <button type="button" aria-pressed={folded} onClick={() => setFolded(!folded)} className="btn-outline rounded-full bg-soft py-1 text-xs">
                <MdAirlineSeatReclineNormal className="size-4" /> {folded ? 'Tegakkan Baris 3' : 'Simulasi Lipat Baris 3'}
              </button>
            )}
          </div>
          <div className="mt-4 grid gap-6 md:grid-cols-[3fr_2fr] md:items-center">
            <div className="rounded-2xl border border-line bg-soft p-4">
              <div className="flex justify-between border-b border-line pb-1 text-xs text-muted"><span>Depan (Kokpit)</span><span>{folded ? 4 : vehicle.seats} Penumpang</span></div>
              <div className="mt-2 grid grid-cols-3 items-center gap-2">
                <Seat label="Depan Kiri" /><span className="text-center text-xs text-muted">Konsol</span><Seat label="Pengemudi" tone="bg-navy-soft" />
                {sevenSeater ? (
                  <>
                    <Seat label="Captain Kiri" tone="bg-cyan" /><span className="text-center text-xs text-muted">Lorong</span><Seat label="Captain Kanan" tone="bg-cyan" />
                    <Seat label="Baris 3" folded={folded} /><Seat label="Tengah" folded={folded} /><Seat label="Baris 3" folded={folded} />
                  </>
                ) : (
                  <><Seat label="Belakang Kiri" /><Seat label="Tengah" /><Seat label="Belakang Kanan" /></>
                )}
              </div>
              <div className="mt-2 flex justify-between rounded-lg border border-dashed border-field px-4 py-1 text-xs">
                <span className="text-muted">Area Bagasi</span><span className="font-mono text-navy">{folded ? 6 : vehicle.luggage} Koper Besar</span>
              </div>
            </div>
            <dl className="divide-y divide-line text-xs">
              {(sevenSeater ? [
                ['Baris 1 (2 Kursi)', 'Kursi pengemudi ergonomis & penumpang depan dengan ruang kaki lega.'],
                ['Baris 2 (2 Captain Seat)', 'Sandaran tangan individual & lorong tengah untuk akses mudah ke belakang.'],
                ['Baris 3 (3 Kursi Lipat)', 'Dapat dilipat rata 50:50 untuk menambah kapasitas bagasi hingga 6 koper.'],
              ] : [
                ['Baris 1 (2 Kursi)', 'Kursi pengemudi & penumpang depan.'],
                ['Baris 2 (3 Kursi)', 'Kursi belakang untuk tiga penumpang.'],
              ]).map(([t, d]) => <div key={t} className="py-2"><dt className="font-bold">{t}</dt><dd className="text-muted">{d}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="card mt-8 p-6">
          <h2 className="text-xl font-semibold">Fasilitas & kelengkapan</h2>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {vehicle.features.map((f) => <li key={f} className="flex items-center gap-2"><MdCheckCircleOutline className="size-4 text-success" /> {f}</li>)}
          </ul>
        </section>

        <section className="card mt-8 p-6">
          <h2 className="text-xl font-semibold">Ketentuan sewa</h2>
          <dl className="mt-3 divide-y divide-line text-sm">
            {[
              [search.mode === 'sopir' ? 'Dokumen wajib (Dengan Sopir)' : 'Dokumen wajib (Lepas Kunci)', search.mode === 'sopir' ? 'e-KTP penyewa' : 'e-KTP & SIM A aktif', ''],
              ['Kebijakan bahan bakar', 'Kembali sesuai level awal', ''],
              ['Pembatalan gratis', 'Hingga 24 jam sebelum ambil', 'text-success'],
            ].map(([k, v, c]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-muted">{k}</dt><dd className={`text-right text-xs font-bold ${c}`}>{v}</dd></div>)}
          </dl>
        </section>

        <section className="card mt-8 grid gap-8 p-6 sm:p-8 lg:grid-cols-[3fr_2fr]">
          <div>
            <h2 className="text-xl font-semibold">Atur jadwal & layanan sewa</h2>
            <p className="border-b border-line pb-4 text-xs text-muted">Sesuaikan opsi layanan dan cabang pengambilan sebelum lanjut ke pembayaran.</p>
            <div className="mt-6 space-y-5">
              <div>
                <span className="label">Layanan</span>
                <Segmented label="Layanan" value={search.mode} onChange={(mode) => setSearch({ mode })} options={[{ value: 'lepas-kunci', label: 'Lepas Kunci' }, { value: 'sopir', label: 'Dengan Sopir' }]} />
              </div>
              <Field label="Cabang Pengambilan" error={available ? undefined : 'Unit ini tidak tersedia di cabang terpilih. Pilih cabang lain.'}>
                <select className="input" value={search.branchId} onChange={(e) => setSearch({ branchId: e.target.value })}>
                  {branches.map((b) => <option key={b.id} value={b.id} disabled={!vehicle.branchIds.includes(b.id)}>{b.name} ({km(b.distanceKm)})</option>)}
                </select>
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Tanggal Ambil">
                  <input type="date" className="input" min={isoDate(0)} value={search.startDate}
                    onChange={(e) => setSearch({ startDate: e.target.value, ...(e.target.value >= search.endDate && e.target.value ? { endDate: addDays(e.target.value, 1) } : {}) })} />
                </Field>
                <Field label="Tanggal Kembali" error={validDates ? undefined : 'Periksa tanggal sewa.'}>
                  <input type="date" className="input" min={search.startDate} value={search.endDate} onChange={(e) => setSearch({ endDate: e.target.value })} />
                </Field>
              </div>
            </div>
          </div>
          <div className="lg:border-l lg:border-line lg:pl-8">
            <div className="flex items-baseline justify-between gap-2 border-b border-line pb-4">
              <p><span className="font-display text-3xl font-bold text-navy">{rupiah(q.rate)}</span> <span className="text-sm text-muted">/ hari</span></p>
              <span className="text-xs font-bold text-teal">Termasuk asuransi</span>
            </div>
            <dl className="space-y-2 border-b border-line py-4 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Sewa unit ({q.days} hari)</dt><dd>{rupiah(q.subtotal)}</dd></div>
              {q.packageDiscount > 0 && <div className="flex justify-between text-success"><dt>Diskon paket</dt><dd>− {rupiah(q.packageDiscount)}</dd></div>}
              <div className="flex justify-between"><dt className="text-muted">Biaya layanan</dt><dd>{rupiah(q.serviceFee)}</dd></div>
            </dl>
            <div className="flex items-center justify-between py-4">
              <span className="font-bold">Total estimasi</span>
              <span className="font-display text-3xl font-bold text-navy">{rupiah(q.total)}</span>
            </div>
            <button type="button" className="btn-primary w-full py-4" disabled={!available || !validDates} onClick={() => navigate(`/checkout?unit=${vehicle.id}`)}>Lanjut Pemesanan</button>
            <Link to="/#cabang" className="btn-outline mt-2 w-full text-xs">Cek Lokasi Cabang di Peta</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
