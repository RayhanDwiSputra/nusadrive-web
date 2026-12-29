import { useEffect, useMemo, useState } from 'react'
import { MdMyLocation, MdNearMe } from 'react-icons/md'
import { branches, branchTabs, defaultUserPosition } from '../data/branches'
import { useApp } from '../context/AppContext'
import { distanceBetween, km } from '../lib/format'
import SatelliteMap from './SatelliteMap'
import { Segmented } from './ui'

export default function BranchSection() {
  const { search, setSearch } = useApp()
  const [tab, setTab] = useState<(typeof branchTabs)[number]>('Terdekat')
  const [activeId, setActiveId] = useState(search.branchId)
  const [position, setPosition] = useState(defaultUserPosition)
  const [located, setLocated] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => setActiveId(search.branchId), [search.branchId])

  const list = useMemo(
    () =>
      branches
        .map((b) => (located ? { ...b, distanceKm: distanceBetween(position, [b.lat, b.lng]) } : b))
        .filter((b) => tab === 'Terdekat' || b.area === tab)
        .sort((a, b) => a.distanceKm - b.distanceKm),
    [tab, position, located],
  )
  const active = list.find((b) => b.id === activeId) ?? list[0]

  const changeTab = (t: typeof tab) => {
    setTab(t)
    const first = branches.filter((b) => t === 'Terdekat' || b.area === t)[0]
    if (first) setActiveId(first.id)
  }

  const locate = () => {
    if (!navigator.geolocation) return setNotice('Browser tidak mendukung lokasi.')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPosition([coords.latitude, coords.longitude])
        setLocated(true)
        setNotice('Jarak dihitung garis lurus dari lokasi Anda.')
      },
      () => setNotice('Izin lokasi ditolak. Menampilkan lokasi contoh: Jakarta Selatan.'),
    )
  }

  return (
    <section id="cabang" className="container-nd mt-14">
      <p className="flex items-center gap-2 text-xs font-bold text-teal">
        <MdMyLocation className="size-4" /> Lokasi sekitar Anda: {located ? 'terdeteksi' : 'Jakarta Selatan'}
      </p>
      <div className="mt-1 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Retail rental mobil di daerah terdekat</h2>
          <p className="mt-1 max-w-xl text-sm text-muted">Ambil langsung di gerai retail resmi NusaDrive atau pesan pengantaran ke titik lokasi Anda dari cabang terdekat.</p>
        </div>
        <Segmented label="Area cabang" value={tab} onChange={changeTab} options={branchTabs.map((t) => ({ value: t, label: t }))} />
      </div>
      {notice && <p role="status" className="mt-3 text-xs font-semibold text-warn">{notice}</p>}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <ul className="order-2 space-y-2 lg:order-1">
          {list.map((b) => (
            <li key={b.id}>
              <button type="button" onClick={() => setActiveId(b.id)} aria-pressed={b.id === active.id}
                className={`w-full rounded-2xl border bg-surface p-4 text-left transition ${b.id === active.id ? 'border-navy ring-1 ring-navy' : 'border-line hover:border-field'}`}>
                <span className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 font-display font-semibold"><span className="size-2 rounded-full bg-success" />{b.name}</span>
                  <span className="font-mono text-xs text-teal">{km(b.distanceKm)}</span>
                </span>
                <span className="mt-1 block text-xs text-muted">{b.address} • {b.hours} • {b.units} unit siap</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="order-1 lg:order-2">
          <SatelliteMap branches={list} activeId={active.id} onSelect={setActiveId} userPosition={position} onLocate={locate} fitKey={tab}>
            <div className="rounded-2xl border border-line bg-surface p-4 shadow-xl">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-teal">{active.hours} • {active.units} unit siap</span>
                <span className="font-mono">{km(active.distanceKm)}</span>
              </div>
              <h3 className="mt-1 text-xl font-semibold">{active.name}</h3>
              <p className="text-xs text-muted">{active.address}</p>
              <div className="mt-3 flex gap-2">
                <button type="button" className="btn-primary flex-1 text-xs" onClick={() => {
                  setSearch({ branchId: active.id })
                  document.getElementById('cari')?.scrollIntoView()
                }}>Pilih Titik Ambil</button>
                <a className="btn-outline text-xs" target="_blank" rel="noreferrer"
                  href={`https://www.google.com/maps/dir/?api=1&destination=${active.lat},${active.lng}`}>
                  <MdNearMe className="size-4 text-teal" /> Buka Rute
                </a>
              </div>
            </div>
          </SatelliteMap>
        </div>
      </div>
    </section>
  )
}
