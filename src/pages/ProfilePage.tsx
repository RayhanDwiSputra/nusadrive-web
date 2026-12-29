import { MdOutlineBadge, MdDirectionsCar, MdEventAvailable, MdLogout, MdOutlineLocationOn, MdOutlinePerson, MdOutlineShield, MdTaskAlt, MdVerified } from 'react-icons/md'
import { useSearchParams } from 'react-router-dom'
import Footer from '../components/Footer'
import KYCStatusBadge from '../components/KYCStatusBadge'
import Navbar, { initials } from '../components/Navbar'
import IdentityCard from '../components/profile/IdentityCard'
import KycCard from '../components/profile/KycCard'
import OrdersCard, { isActive } from '../components/profile/OrdersCard'
import PreferencesCard from '../components/profile/PreferencesCard'
import SecurityCard from '../components/profile/SecurityCard'
import { useApp } from '../context/AppContext'

const tabs = [
  { id: 'profil', label: 'Profil & Kontak', Icon: MdOutlinePerson },
  { id: 'kyc', label: 'Verifikasi KYC', Icon: MdOutlineBadge },
  { id: 'pesanan', label: 'Pesanan Saya', Icon: MdDirectionsCar },
  { id: 'alamat', label: 'Alamat & Preferensi', Icon: MdOutlineLocationOn },
  { id: 'keamanan', label: 'Keamanan', Icon: MdOutlineShield },
]

export default function ProfilePage() {
  const { user, orders, logout } = useApp()
  const [params, setParams] = useSearchParams()
  const tab = tabs.some((t) => t.id === params.get('tab')) ? params.get('tab')! : 'profil'
  const go = (id: string) => setParams({ tab: id })

  const stats = [
    { label: 'Sewa Aktif', value: orders.filter(isActive).length, Icon: MdEventAvailable },
    { label: 'Total Sewa Selesai', value: orders.filter((o) => o.status === 'selesai').length, Icon: MdTaskAlt },
    { label: 'Status SIM A', value: user!.kyc === 'verified' ? 'Aktif' : user!.kyc === 'pending' ? 'Diperiksa' : 'Belum ada', Icon: MdVerified },
  ]

  return (
    <>
      <Navbar />
      <main className="container-nd pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
          <div>
            <h1 className="text-4xl font-bold">Akun Saya</h1>
            <p className="text-sm text-muted">Kelola identitas, status verifikasi KYC, reservasi armada, dan keamanan akun NusaDrive Anda.</p>
          </div>
          <button type="button" className="btn-outline text-xs" onClick={logout}><MdLogout className="size-4" /> Keluar</button>
        </div>

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="card p-6 lg:sticky lg:top-24">
            <div className="border-b border-line pb-6 text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-navy-soft font-display text-2xl font-bold">{initials(user!.name)}</span>
              <p className="mt-3 font-display text-xl font-semibold">{user!.name}</p>
              <p className="text-xs break-all text-muted">{user!.email}</p>
              <div className="mt-3"><KYCStatusBadge status={user!.kyc} /></div>
            </div>
            <nav className="mt-4 flex gap-1 overflow-x-auto lg:block lg:space-y-1">
              {tabs.map(({ id, label, Icon }) => (
                <button key={id} type="button" onClick={() => go(id)} aria-current={tab === id ? 'page' : undefined}
                  className={`flex w-full items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap ${tab === id ? 'bg-navy text-white' : 'text-muted hover:bg-soft'}`}>
                  <Icon className="size-4" /> {label}
                </button>
              ))}
            </nav>
          </aside>

          <div className="space-y-6">
            {tab === 'profil' && (
              <>
                <div className="grid gap-4 sm:grid-cols-3">
                  {stats.map(({ label, value, Icon }) => (
                    <div key={label} className="card flex items-center justify-between p-6">
                      <div><p className="text-xs text-muted">{label}</p><p className="font-display text-2xl font-bold">{value}</p></div>
                      <span className="grid size-10 place-items-center rounded-xl bg-navy-soft text-navy"><Icon className="size-5" /></span>
                    </div>
                  ))}
                </div>
                <IdentityCard />
                <KycCard onManage={() => go('kyc')} />
                <OrdersCard onHistory={() => go('pesanan')} />
                <SecurityCard />
              </>
            )}
            {tab === 'kyc' && <KycCard full />}
            {tab === 'pesanan' && <OrdersCard full />}
            {tab === 'alamat' && <PreferencesCard />}
            {tab === 'keamanan' && <SecurityCard />}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
