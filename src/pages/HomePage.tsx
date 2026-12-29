import { useState, type FormEvent } from 'react'
import { MdAirlineSeatReclineNormal, MdDateRange, MdDirectionsCar, MdOutlineLocationOn, MdOutlineSchedule, MdOutlineVerifiedUser, MdToday, MdVpnKey, MdApartment } from 'react-icons/md'
import hero from '../assets/hero.jpg'
import BranchSection from '../components/BranchSection'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import { Field, Segmented } from '../components/ui'
import VehicleCard from '../components/VehicleCard'
import { useApp } from '../context/AppContext'
import { branches, getBranch } from '../data/branches'
import { rentalPackages } from '../data/packages'
import type { Category } from '../data/types'
import { categories, vehicles } from '../data/vehicles'
import { addDays, isoDate } from '../lib/format'

const packageIcons = [MdToday, MdDateRange, MdApartment]

export default function HomePage() {
  const { search, setSearch } = useApp()
  const [category, setCategory] = useState<'Semua' | Category>('Semua')
  const [branchFilter, setBranchFilter] = useState('')
  const [error, setError] = useState('')

  const shown = vehicles.filter((v) => (category === 'Semua' || v.category === category) && (!branchFilter || v.branchIds.includes(branchFilter)))
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!search.startDate || !search.endDate) return setError('Isi tanggal ambil dan kembali.')
    if (search.startDate < isoDate(0)) return setError('Tanggal ambil tidak boleh sudah lewat.')
    if (search.endDate <= search.startDate) return setError('Tanggal kembali harus setelah tanggal ambil.')
    setError('')
    setBranchFilter(search.branchId)
    scrollTo('armada')
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="container-nd grid items-center gap-8 pt-8 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl sm:leading-[1.12]">Sewa mobil nyaman untuk setiap perjalanan Anda</h1>
            <p className="mt-4 max-w-lg text-muted">Pilih armada terawat lepas kunci atau dengan sopir berpengalaman. Harga transparan sejak awal, tanpa biaya tersembunyi, dan siap diambil di cabang terdekat.</p>
            <ul className="mt-7 flex flex-wrap gap-6 text-sm text-muted">
              <li className="flex items-center gap-2"><MdOutlineVerifiedUser className="size-5 text-teal" /> Asuransi perjalanan</li>
              <li className="flex items-center gap-2"><MdOutlineSchedule className="size-5 text-teal" /> Bantuan darurat 24/7</li>
              <li className="flex items-center gap-2"><MdDirectionsCar className="size-5 text-teal" /> Unit bersih & siap pakai</li>
            </ul>
          </div>
          <img src={hero} alt="SUV perak terparkir di depan rumah" className="aspect-[8/5] w-full rounded-3xl border border-line object-cover" />
        </section>

        <section id="cari" className="container-nd mt-6">
          <form onSubmit={submit} className="card p-6" noValidate>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Segmented label="Mode sewa" value={search.mode} onChange={(mode) => setSearch({ mode })} options={[
                { value: 'lepas-kunci', label: <><MdVpnKey className="size-4" /> Lepas Kunci</> },
                { value: 'sopir', label: <><MdAirlineSeatReclineNormal className="size-4" /> Dengan Sopir</> },
              ]} />
              <p className="text-xs text-muted">{search.mode === 'sopir' ? 'Sopir berpengalaman mendampingi perjalanan Anda, tanpa perlu SIM.' : 'Berkendara mandiri dengan verifikasi KTP & SIM A yang ringkas.'}</p>
            </div>
            <div className="mt-6 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1.5fr_1fr]">
              <Field label="Lokasi Pengambilan">
                <select className="input" value={search.branchId} onChange={(e) => setSearch({ branchId: e.target.value })}>
                  {branches.map((b) => <option key={b.id} value={b.id}>{b.area} ({b.short})</option>)}
                </select>
              </Field>
              <Field label="Tanggal Ambil">
                <input type="date" className="input" min={isoDate(0)} value={search.startDate}
                  onChange={(e) => setSearch({ startDate: e.target.value, ...(e.target.value >= search.endDate && e.target.value ? { endDate: addDays(e.target.value, 1) } : {}) })} />
              </Field>
              <Field label="Tanggal Kembali">
                <input type="date" className="input" min={search.startDate} value={search.endDate} onChange={(e) => setSearch({ endDate: e.target.value })} />
              </Field>
              <button type="submit" className="btn-primary">Cari Armada</button>
            </div>
            {error && <p role="alert" className="mt-3 text-xs font-semibold text-danger">{error}</p>}
          </form>
        </section>

        <section id="armada" className="container-nd mt-14">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Pilihan armada & tarif transparan</h2>
              <p className="mt-1 max-w-sm text-sm text-muted">Semua unit melalui pemeriksaan rutin sebelum serah terima. Pilih kategori sesuai kebutuhan perjalanan Anda.</p>
            </div>
            <Segmented label="Kategori armada" value={category} onChange={setCategory} options={categories.map((c) => ({ value: c, label: c }))} />
          </div>
          {branchFilter && (
            <p className="mt-4 text-xs text-muted">
              Menampilkan unit di <b>{getBranch(branchFilter)?.name}</b>. <button type="button" className="link text-xs" onClick={() => setBranchFilter('')}>Tampilkan semua cabang</button>
            </p>
          )}
          {shown.length ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{shown.map((v) => <VehicleCard key={v.id} vehicle={v} mode={search.mode} />)}</div>
          ) : (
            <div className="card mt-6 p-10 text-center">
              <p className="font-display text-lg font-semibold">Belum ada unit {category} di cabang ini</p>
              <p className="mt-1 text-sm text-muted">Coba kategori lain atau lihat unit di semua cabang.</p>
              <button type="button" className="btn-outline mt-4" onClick={() => { setCategory('Semua'); setBranchFilter('') }}>Reset filter</button>
            </div>
          )}
        </section>

        <section id="paket" className="container-nd mt-14">
          <div className="rounded-3xl bg-soft p-6 sm:p-8">
            <h2 className="text-3xl font-bold sm:text-4xl">Paket sewa sesuai durasi Anda</h2>
            <p className="mt-1 max-w-2xl text-sm text-muted">Butuh kendaraan hanya untuk akhir pekan atau operasional kantor sebulan penuh? Pilih paket dengan tarif paling hemat.</p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {rentalPackages.map((p, i) => {
                const Icon = packageIcons[i]
                return (
                  <article key={p.id} className="flex flex-col rounded-2xl border border-line bg-surface p-6">
                    <Icon className="size-7 text-navy" />
                    <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{p.text}</p>
                    <div className="mt-4 flex justify-between gap-2 border-t border-line pt-4 text-xs font-bold">
                      <span>{p.note}</span>
                      <button type="button" className="text-teal hover:underline" onClick={() => {
                        if (p.id === 'bulanan') return scrollTo('cabang')
                        setSearch({ endDate: addDays(search.startDate, p.days) })
                        scrollTo(p.id === 'harian' ? 'armada' : 'cari')
                      }}>{p.action}</button>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <BranchSection />
        <p className="container-nd mt-3 flex items-center gap-1 text-xs text-muted"><MdOutlineLocationOn /> Lokasi dan jarak awal adalah data contoh. Tekan “Lokasi Saya” untuk menghitung dari posisi Anda.</p>
      </main>
      <Footer />
    </>
  )
}
