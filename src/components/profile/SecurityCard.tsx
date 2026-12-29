import { useState, type FormEvent } from 'react'
import { useApp } from '../../context/AppContext'
import { Field, Modal } from '../ui'

export default function SecurityCard() {
  const { user } = useApp()
  const [linked, setLinked] = useState({ Google: true, 'Apple ID': false })
  const [modal, setModal] = useState<'password' | 'bantuan' | 'syarat' | null>(null)
  const [pw, setPw] = useState({ old: '', next: '', confirm: '' })
  const [message, setMessage] = useState({ text: '', ok: false })

  const close = () => { setModal(null); setPw({ old: '', next: '', confirm: '' }); setMessage({ text: '', ok: false }) }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!pw.old) return setMessage({ text: 'Isi password lama.', ok: false })
    if (pw.next.length < 8) return setMessage({ text: 'Password baru minimal 8 karakter.', ok: false })
    if (pw.next !== pw.confirm) return setMessage({ text: 'Konfirmasi tidak sama.', ok: false })
    setMessage({ text: 'Password diperbarui (simulasi).', ok: true })
    setPw({ old: '', next: '', confirm: '' })
  }

  return (
    <section className="card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Keamanan & akun terhubung</h2>
          <p className="text-xs text-muted">Kelola metode masuk Single Sign-On dan kata sandi akun Anda.</p>
        </div>
        <button type="button" className="btn-outline text-xs" onClick={() => setModal('password')}>Ganti Password</button>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {(['Google', 'Apple ID'] as const).map((p) => (
          <div key={p} className="flex items-center justify-between gap-3 rounded-2xl bg-soft px-4 py-2 text-xs">
            <div><p className="font-bold">{p}</p><p className="text-muted">{linked[p] ? user!.email : 'Belum ditautkan'}</p></div>
            <button type="button" className={linked[p] ? 'rounded-full bg-cyan px-2 py-0.5 font-bold text-teal' : 'link text-xs'}
              title={linked[p] ? 'Klik untuk memutuskan' : undefined} onClick={() => setLinked({ ...linked, [p]: !linked[p] })}>
              {linked[p] ? 'Terhubung' : 'Tautkan'}
            </button>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-6 border-t border-line pt-4 text-xs text-muted">
        <button type="button" onClick={() => setModal('bantuan')}>Pusat Bantuan NusaDrive</button>
        <button type="button" onClick={() => setModal('syarat')}>Syarat & Ketentuan Sewa</button>
      </div>

      {modal === 'password' && (
        <Modal title="Ganti Password" onClose={close}>
          <form onSubmit={submit} noValidate className="space-y-3">
            {([['old', 'Password Lama'], ['next', 'Password Baru'], ['confirm', 'Ulangi Password Baru']] as const).map(([k, l]) => (
              <Field key={k} label={l}><input type="password" className="input" value={pw[k]} onChange={(e) => setPw({ ...pw, [k]: e.target.value })} /></Field>
            ))}
            {message.text && <p role={message.ok ? 'status' : 'alert'} className={`text-xs font-semibold ${message.ok ? 'text-success' : 'text-danger'}`}>{message.text}</p>}
            <button type="submit" className="btn-primary w-full">Simpan</button>
          </form>
        </Modal>
      )}
      {modal === 'bantuan' && <Modal title="Pusat Bantuan" onClose={close}><p className="text-sm text-muted">Bantuan darurat tersedia 24/7. Nomor dan kanal resmi belum ditentukan.</p></Modal>}
      {modal === 'syarat' && (
        <Modal title="Syarat & Ketentuan Sewa" onClose={close}>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
            <li>Lepas Kunci wajib e-KTP & SIM A aktif.</li>
            <li>Bahan bakar dikembalikan sesuai level awal.</li>
            <li>Pembatalan gratis hingga 24 jam sebelum ambil.</li>
          </ul>
        </Modal>
      )}
    </section>
  )
}
