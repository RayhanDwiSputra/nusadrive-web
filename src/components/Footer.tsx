import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line bg-surface">
      <div className="container-nd flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display font-bold">NusaDrive Rental Mobil</p>
          <p className="text-xs text-muted">Layanan sewa kendaraan lepas kunci & dengan sopir di Jabodetabek dan Bandung.</p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs text-muted">
          <Link to="/#armada">Armada</Link>
          <Link to="/#paket">Paket Sewa</Link>
          <Link to="/#cabang">Cabang Terdekat</Link>
          <span>© 2026 NusaDrive</span>
        </div>
      </div>
    </footer>
  )
}
