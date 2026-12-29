import { useState, type FormEvent } from 'react'
import { MdLockOutline } from 'react-icons/md'
import { useApp } from '../../context/AppContext'
import { isEmail, isPhone } from '../../lib/format'
import { Field } from '../ui'

export default function IdentityCard() {
  const { user, updateUser } = useApp()
  const [form, setForm] = useState({ email: user!.email, phone: user!.phone, ...{ eName: user!.emergency.name, eRel: user!.emergency.relation, ePhone: user!.emergency.phone } })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saved, setSaved] = useState(false)
  const locked = user!.kyc === 'verified'
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => { setForm({ ...form, [k]: e.target.value }); setSaved(false) }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (!isEmail(form.email)) err.email = 'Format email tidak valid.'
    if (!isPhone(form.phone)) err.phone = 'Nomor tidak valid.'
    if (form.ePhone && !isPhone(form.ePhone)) err.ePhone = 'Nomor tidak valid.'
    setErrors(err)
    if (Object.keys(err).length) return
    updateUser({ email: form.email, phone: form.phone, emergency: { name: form.eName, relation: form.eRel, phone: form.ePhone } })
    setSaved(true)
  }

  return (
    <form onSubmit={submit} noValidate className="card space-y-4 p-6">
      <div>
        <h2 className="text-xl font-semibold">Identitas & kontak</h2>
        <p className="text-xs text-muted">Data ini digunakan sebagai identitas penyewa resmi pada kontrak serah terima unit.</p>
      </div>
      <Field label={<span className="flex justify-between">Nama Lengkap sesuai KTP {locked && <span className="flex items-center gap-1 font-normal text-muted"><MdLockOutline /> Terkunci KYC</span>}</span>}
        hint={locked ? 'Nama terkunci mengikuti data e-KTP. Perubahan nama memerlukan verifikasi ulang dokumen KYC.' : undefined}>
        <input className="input" readOnly value={user!.name} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={<span className="flex justify-between">Email {locked && form.email === user!.email && <span className="rounded-full bg-cyan px-2 font-bold text-teal">Terverifikasi</span>}</span>} error={errors.email}><input type="email" className="input" value={form.email} onChange={set('email')} /></Field>
        <Field label="Nomor WhatsApp" error={errors.phone}><input className="input" value={form.phone} onChange={set('phone')} /></Field>
      </div>
      <div className="border-t border-line pt-4">
        <h3 className="font-semibold">Kontak darurat</h3>
        <p className="text-xs text-muted">Dihubungi hanya apabila terjadi kondisi darurat selama masa penyewaan.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Nama Kontak"><input className="input" value={form.eName} onChange={set('eName')} /></Field>
        <Field label="Hubungan">
          <select className="input" value={form.eRel} onChange={set('eRel')}>
            {['Pasangan', 'Orang Tua', 'Saudara', 'Teman', 'Rekan Kerja'].map((r) => <option key={r}>{r}</option>)}
          </select>
        </Field>
        <Field label="Nomor HP" error={errors.ePhone}><input className="input" value={form.ePhone} onChange={set('ePhone')} /></Field>
      </div>
      <div className="flex items-center justify-end gap-3">
        {saved && <span role="status" className="text-xs font-bold text-success">Perubahan disimpan.</span>}
        <button type="submit" className="btn-primary text-xs">Simpan Perubahan</button>
      </div>
    </form>
  )
}
