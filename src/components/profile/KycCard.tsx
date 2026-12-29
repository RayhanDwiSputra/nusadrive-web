import { useState, type FormEvent } from 'react'
import { useApp } from '../../context/AppContext'
import { demoKyc } from '../../data/user'
import KYCStatusBadge from '../KYCStatusBadge'
import { Field } from '../ui'

const docs = ['Foto e-KTP', 'Foto SIM A', 'Swafoto dengan KTP']

export default function KycCard({ full = false, onManage }: { full?: boolean; onManage?: () => void }) {
  const { user, updateUser } = useApp()
  const [files, setFiles] = useState<Record<string, File>>({})
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(false)
  const status = user!.kyc

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (docs.some((d) => !files[d])) return setError('Lengkapi ketiga dokumen.')
    if (Object.values(files).some((f) => !f.type.startsWith('image/') || f.size > 5 * 1024 * 1024)) return setError('Gunakan gambar JPG/PNG maksimal 5 MB.')
    setError('')
    setEditing(false)
    updateUser({ kyc: 'pending' }) // DUMMY: file tidak diunggah ke mana pun
  }

  const items = [
    ['NIK / e-KTP', demoKyc.nik, 'Sesuai & Terverifikasi'],
    ['Nomor SIM A', demoKyc.sim, `Berlaku s/d ${demoKyc.simValid}`],
    ['Swafoto & KTP', 'Cocok (Biometrik)', 'Lolos Pemeriksaan'],
  ]

  return (
    <section className="card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Status verifikasi KYC (Lepas Kunci)</h2>
          <p className="text-xs text-muted">Kelengkapan dokumen untuk akses pemesanan lepas kunci tanpa survei ulang.</p>
        </div>
        {!full ? <button type="button" className="btn-outline text-xs" onClick={onManage}>Kelola Dokumen KYC</button> : <KYCStatusBadge status={status} />}
      </div>

      {status === 'verified' && !editing && (
        <>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {items.map(([k, v, s]) => (
              <div key={k} className="rounded-2xl bg-soft p-4">
                <p className="text-xs text-muted">{k}</p>
                <p className={`mt-1 text-sm ${/\d/.test(v) ? 'font-mono' : 'font-display font-semibold'}`}>{v}</p>
                <p className="text-xs font-semibold text-success">{s}</p>
              </div>
            ))}
          </div>
          {full && <button type="button" className="btn-outline mt-4 text-xs" onClick={() => setEditing(true)}>Perbarui Dokumen</button>}
        </>
      )}

      {status === 'pending' && (
        <div className="mt-4 rounded-2xl bg-warn-soft p-4 text-sm">
          Dokumen Anda sedang diperiksa.
          {full && <button type="button" className="link ml-2" onClick={() => updateUser({ kyc: 'verified' })}>Setujui (simulasi)</button>}
        </div>
      )}

      {!full && status === 'unverified' && <div className="mt-4"><KYCStatusBadge status={status} /></div>}

      {full && (status === 'unverified' || editing) && (
        <form onSubmit={submit} className="mt-4 space-y-3">
          {docs.map((d) => (
            <Field key={d} label={d}>
              <input type="file" accept="image/*" className="input" onChange={(e) => {
                const f = e.target.files?.[0]
                setFiles((prev) => {
                  const next = { ...prev }
                  if (f) next[d] = f
                  else delete next[d]
                  return next
                })
              }} />
            </Field>
          ))}
          {error && <p role="alert" className="text-xs font-semibold text-danger">{error}</p>}
          <div className="flex gap-2">
            <button type="submit" className="btn-primary text-xs">Kirim Verifikasi</button>
            {editing && <button type="button" className="btn-outline text-xs" onClick={() => setEditing(false)}>Batal</button>}
          </div>
        </form>
      )}
    </section>
  )
}
