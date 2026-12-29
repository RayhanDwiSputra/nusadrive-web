import { useState, type FormEvent } from 'react'
import { useApp } from '../../context/AppContext'
import { branches } from '../../data/branches'
import { Field } from '../ui'

export default function PreferencesCard() {
  const { search, setSearch } = useApp()
  const [addresses, setAddresses] = useState<string[]>([])
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')

  const add = (e: FormEvent) => {
    e.preventDefault()
    if (address.trim().length < 10) return setError('Alamat terlalu pendek.')
    setError('')
    setAddresses([...addresses, address.trim()])
    setAddress('')
  }

  return (
    <section className="card space-y-5 p-6">
      <div>
        <h2 className="text-xl font-semibold">Alamat & preferensi</h2>
        <p className="text-xs text-muted">Alamat tersimpan sementara selama tab ini terbuka (belum tersambung backend).</p>
      </div>
      <Field label="Cabang Favorit">
        <select className="input" value={search.branchId} onChange={(e) => setSearch({ branchId: e.target.value })}>
          {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
      </Field>
      <Field label="Layanan Utama">
        <select className="input" value={search.mode} onChange={(e) => setSearch({ mode: e.target.value as typeof search.mode })}>
          <option value="lepas-kunci">Lepas Kunci</option>
          <option value="sopir">Dengan Sopir</option>
        </select>
      </Field>
      <form onSubmit={add} noValidate>
        <Field label="Tambah Alamat Pengantaran" error={error}><input className="input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Rumah, kantor, atau bandara" /></Field>
        <button type="submit" className="btn-outline mt-2 text-xs">Simpan Alamat</button>
      </form>
      {addresses.length ? (
        <ul className="divide-y divide-line text-sm">
          {addresses.map((a, i) => (
            <li key={i} className="flex justify-between gap-3 py-2"><span>{a}</span>
              <button type="button" className="link text-xs" onClick={() => setAddresses(addresses.filter((_, j) => j !== i))}>Hapus</button></li>
          ))}
        </ul>
      ) : <p className="rounded-2xl border border-dashed border-field p-6 text-center text-sm text-muted">Belum ada alamat tersimpan.</p>}
    </section>
  )
}
