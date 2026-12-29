import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import logoFull from '../assets/logo-full.png'
import { Logo } from './Navbar'
import { BackButton } from './ui'

export default function AuthLayout({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col p-4 sm:p-6">
      <div><BackButton to="/" /></div>
      <main className="grid flex-1 place-items-center py-8">
        <div className="card w-full max-w-md p-8">
          <Link to="/" className="mx-auto block w-fit"><Logo src={logoFull} className="h-28" /></Link>
          <h1 className="mt-4 text-center text-3xl font-bold">{title}</h1>
          <p className="mt-1 text-center text-xs text-muted">{subtitle}</p>
          {children}
        </div>
      </main>
      <p className="text-center text-xs text-muted">© 2026 NusaDrive Rental Mobil • Jabodetabek & Bandung</p>
    </div>
  )
}
