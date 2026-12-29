import { MdOutlineLocationOn } from 'react-icons/md'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { useApp } from '../context/AppContext'

export const Logo = ({ className = 'h-7 sm:h-10', src = logo }) => <img src={src} alt="NusaDrive Rental Mobil" className={className} />

export const initials = (name: string) => name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()

export default function Navbar() {
  const { user } = useApp()
  const [first, last] = user?.name.split(' ') ?? []
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <div className="container-nd flex h-[72px] items-center justify-between gap-3">
        <Link to="/"><Logo /></Link>
        <nav className="hidden gap-8 text-sm font-bold text-muted md:flex">
          <Link to="/#armada" className="hover:text-ink">Armada</Link>
          <Link to="/#paket" className="hover:text-ink">Paket Sewa</Link>
          <Link to="/#cabang" className="hover:text-ink">Cabang Terdekat</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/#cabang" className="btn-outline hidden text-xs lg:inline-flex">
            <MdOutlineLocationOn className="size-4 text-teal" /> Lihat Cabang
          </Link>
          <Link to="/#armada" className="btn-primary text-xs">Sewa Sekarang</Link>
          {user ? (
            <Link to="/akun" aria-label="Akun Saya" className="flex items-center gap-1.5 rounded-full border border-line bg-soft p-1 pr-2.5 text-xs font-bold">
              <span className="grid size-7 place-items-center rounded-full bg-navy text-white">{initials(user.name)}</span>
              <span className="hidden sm:inline">{first} {last ? `${last[0]}.` : ''}</span>
            </Link>
          ) : (
            <Link to="/login" className="btn-outline text-xs">Masuk</Link>
          )}
        </div>
      </div>
      <nav className="container-nd flex justify-between border-t border-line py-2 text-xs font-bold text-muted md:hidden">
        <Link to="/#armada">Armada</Link>
        <Link to="/#paket">Paket Sewa</Link>
        <Link to="/#cabang">Cabang Terdekat</Link>
      </nav>
    </header>
  )
}
