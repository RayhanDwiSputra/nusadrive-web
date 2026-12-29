import { Link } from 'react-router-dom'
import type { Mode, Vehicle } from '../data/types'
import { rupiah } from '../lib/format'
import { dailyRate } from '../lib/pricing'

export default function VehicleCard({ vehicle: v, mode }: { vehicle: Vehicle; mode: Mode }) {
  return (
    <article className="card flex flex-col p-6">
      <img src={v.image} alt={v.fullName} className="aspect-[8/5] w-full rounded-xl object-cover" />
      <div className="mt-4 flex justify-between text-xs">
        <span className="font-semibold text-teal">{v.segment}</span>
        <span className="text-muted">{v.year}</span>
      </div>
      <h3 className="mt-1 text-xl font-semibold">{v.name}</h3>
      <p className="text-xs text-muted">{v.seats} Penumpang • {v.transmission} • {v.highlight}</p>
      <div className="mt-4 flex items-end justify-between gap-2 border-t border-line pt-4">
        <p className="font-semibold">
          {rupiah(dailyRate(v, mode))}
          <span className="block text-xs font-normal text-muted">per hari{mode === 'sopir' && ' + sopir'}</span>
        </p>
        <Link to={`/armada/${v.id}`} className="btn-primary px-4 py-2 text-xs">Pilih Mobil</Link>
      </div>
    </article>
  )
}
