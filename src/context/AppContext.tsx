// State frontend-only (disimpan di browser). Ganti fungsi di sini dengan panggilan API.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Mode, Order } from '../data/types'
import { demoOrders, demoUser, type User } from '../data/user'
import { signOutSocial } from '../lib/auth'
import { isoDate } from '../lib/format'

export interface Search {
  mode: Mode
  branchId: string
  startDate: string
  endDate: string
}

interface AppState {
  user: User | null
  orders: Order[]
  search: Search
  login: (user: User, orders?: Order[]) => void
  loginDemo: (email?: string) => void
  loginSocial: (profile: { name: string; email: string }) => void
  logout: () => void
  updateUser: (patch: Partial<User>) => void
  setSearch: (patch: Partial<Search>) => void
  addOrder: (order: Order) => void
  updateOrder: (id: string, patch: Partial<Order>) => void
}

const Ctx = createContext<AppState | null>(null)

function usePersisted<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* penyimpanan tidak tersedia */
    }
  }, [key, value])
  return [value, setValue] as const
}

const defaultSearch = (): Search => ({ mode: 'lepas-kunci', branchId: 'kemang', startDate: isoDate(1), endDate: isoDate(3) })

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = usePersisted<User | null>('nd-user', null)
  const [orders, setOrders] = usePersisted<Order[]>('nd-orders', [])
  // data akun sosial disimpan per email agar KYC & pesanan tidak hilang saat login ulang
  const [accounts, setAccounts] = usePersisted<Record<string, { user: User; orders: Order[] }>>('nd-accounts', {})
  const [search, setSearchState] = usePersisted<Search>('nd-search', defaultSearch())

  // Tanggal tersimpan yang sudah lewat diganti dengan default
  const validSearch = search.startDate < isoDate(0) ? { ...search, ...defaultSearch(), mode: search.mode, branchId: search.branchId } : search

  const value: AppState = {
    user,
    orders,
    search: validSearch,
    login: (u, o = []) => {
      setUser(u)
      setOrders(o)
    },
    loginDemo: (email) => {
      // Jangan timpa pesanan yang sudah dibuat akun demo di sesi sebelumnya
      setUser({ ...demoUser, email: email || demoUser.email })
      setOrders((prev) => (prev.length ? prev : demoOrders))
    },
    loginSocial: ({ name, email }) => {
      const saved = accounts[email]
      setUser(saved?.user ?? { name, email, phone: '', emergency: { name: '', relation: 'Pasangan', phone: '' }, kyc: 'unverified' })
      setOrders(saved?.orders ?? [])
    },
    logout: () => {
      if (user) setAccounts((a) => ({ ...a, [user.email]: { user, orders } }))
      setUser(null)
      void signOutSocial()
    },
    updateUser: (patch) => setUser((u) => (u ? { ...u, ...patch } : u)),
    setSearch: (patch) => setSearchState({ ...validSearch, ...patch }),
    addOrder: (order) => setOrders((o) => [order, ...o]),
    updateOrder: (id, patch) => setOrders((o) => o.map((x) => (x.id === id ? { ...x, ...patch } : x))),
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp harus dipakai di dalam AppProvider')
  return ctx
}
