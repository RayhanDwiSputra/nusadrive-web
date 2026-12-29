import L from 'leaflet'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { MdAdd, MdLayers, MdMyLocation, MdRemove } from 'react-icons/md'
import type { Branch } from '../data/types'
import { km } from '../lib/format'

const esri = 'https://server.arcgisonline.com/ArcGIS/rest/services'
const layers = {
  satelit: () =>
    L.layerGroup([
      L.tileLayer(`${esri}/World_Imagery/MapServer/tile/{z}/{y}/{x}`, { maxZoom: 19, attribution: 'Tiles © Esri, Maxar, Earthstar Geographics' }),
      L.tileLayer(`${esri}/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}`, { maxZoom: 19 }),
      L.tileLayer(`${esri}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`, { maxZoom: 19 }),
    ]),
  peta: () => L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap contributors' }),
}

interface Props {
  branches: Branch[]
  activeId: string
  onSelect: (id: string) => void
  userPosition: [number, number]
  onLocate: () => void
  /** berubah setiap kali tab area dipilih, untuk memuat semua marker area tersebut */
  fitKey: string
  children?: ReactNode
}

export default function SatelliteMap({ branches, activeId, onSelect, userPosition, onLocate, fitKey, children }: Props) {
  const el = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const markers = useRef<L.LayerGroup | null>(null)
  const [view, setView] = useState<'satelit' | 'peta'>('satelit')
  const selectRef = useRef(onSelect)
  selectRef.current = onSelect

  useEffect(() => {
    const m = L.map(el.current!, { zoomControl: false, scrollWheelZoom: false }).setView(userPosition, 13)
    const near = branches.filter((b) => b.distanceKm < 8).map((b) => [b.lat, b.lng] as [number, number])
    // ruang bawah disisakan untuk kartu info cabang
    if (near.length > 1) m.fitBounds(near, { paddingTopLeft: [60, 40], paddingBottomRight: [110, 200] })
    map.current = m
    markers.current = L.layerGroup().addTo(m)
    return () => {
      m.remove()
      map.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const layer = layers[view]().addTo(map.current!)
    return () => void layer.remove()
  }, [view])

  useEffect(() => {
    const group = markers.current!
    group.clearLayers()
    L.marker(userPosition, { icon: L.divIcon({ className: 'nd-pin-wrap', html: '<span class="nd-me"></span>' }), title: 'Lokasi Anda', interactive: false }).addTo(group)
    branches.forEach((b) => {
      const active = b.id === activeId
      L.marker([b.lat, b.lng], {
        icon: L.divIcon({ className: 'nd-pin-wrap', html: `<span class="nd-pin${active ? ' is-active' : ''}">📍 ${b.short}${active ? ` • ${km(b.distanceKm)}` : ''}</span>` }),
        title: b.name,
        zIndexOffset: active ? 1000 : 0,
      })
        .on('click', () => selectRef.current(b.id))
        .addTo(group)
    })
  }, [branches, activeId, userPosition])

  // Tab area: tampilkan seluruh cabang area tersebut
  const first = useRef(true)
  useEffect(() => {
    if (first.current) return void (first.current = false)
    const points = branches.map((b) => [b.lat, b.lng] as [number, number])
    if (points.length) map.current!.fitBounds(points, { padding: [70, 70], maxZoom: 15 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitKey])

  // Klik cabang: fokus marker, digeser ke atas agar tidak tertutup kartu info
  const prevActive = useRef(activeId)
  useEffect(() => {
    if (prevActive.current === activeId) return
    prevActive.current = activeId
    const b = branches.find((x) => x.id === activeId)
    const m = map.current!
    if (!b) return
    const zoom = 15
    const center = m.unproject(m.project([b.lat, b.lng], zoom).add([0, 80]), zoom)
    m.flyTo(center, zoom, { duration: 0.8 })
  }, [activeId, branches])

  const control = 'flex items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2 text-xs font-bold shadow-md hover:bg-soft'
  return (
    <div className="relative h-[520px] overflow-hidden rounded-3xl border border-line bg-soft">
      <div ref={el} className="nd-map size-full" role="application" aria-label="Peta cabang NusaDrive" />
      <div className="absolute top-4 right-4 flex flex-col items-end gap-1.5">
        <button type="button" className={control} onClick={() => setView(view === 'satelit' ? 'peta' : 'satelit')} aria-label={`Tampilan ${view}, ganti`}>
          <MdLayers className="size-4 text-teal" /> {view === 'satelit' ? 'Satelit' : 'Peta'} ⇄
        </button>
        <button type="button" className={control} aria-label="Perbesar" onClick={() => map.current?.zoomIn()}><MdAdd className="size-4" /></button>
        <button type="button" className={control} aria-label="Perkecil" onClick={() => map.current?.zoomOut()}><MdRemove className="size-4" /></button>
        <button type="button" className={control} onClick={() => { onLocate(); map.current?.flyTo(userPosition, 14) }}>
          <MdMyLocation className="size-4 text-teal" /> Lokasi Saya
        </button>
      </div>
      {children && <div className="absolute bottom-6 left-4 w-[min(calc(100%-2rem),384px)]">{children}</div>}
    </div>
  )
}
