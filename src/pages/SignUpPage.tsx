import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { Field } from '../components/ui'
import { useApp } from '../context/AppContext'
import { isEmail, isPhone } from '../lib/format'

const fields = [
  { key: 'name', label: 'Nama Lengkap', type: 'text', auto: 'name' },
  { key: 'email', label: 'Email', type: 'email', auto: 'email' },
  { key: 'phone', label: 'Nomor WhatsApp', type: 'tel', auto: 'tel' },
  { key: 'password', label: 'Password', type: 'password', auto: 'new-password' },
  { key: 'confirm', label: 'Ulangi Password', type: 'password', auto: 'new-password' },
] as const

export default function SignUpPage() {
  const { login } = useApp()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/akun?tab=kyc'
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors] = useState<Partial<typeof form>>({})

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const err: Partial<typeof form> = {}
    if (form.name.trim().length < 3) err.name = 'Isi nama sesuai KTP.'
    if (!isEmail(form.email)) err.email = 'Masukkan email yang valid.'
    if (!isPhone(form.phone)) err.phone = 'Nomor WhatsApp tidak valid.'
    if (form.password.length < 8) err.password = 'Password minimal 8 karakter.'
    if (form.confirm !== form.password) err.confirm = 'Password tidak sama.'
    setErrors(err)
    if (Object.keys(err).length) return
    // DUMMY: password tidak disimpan
    login({ name: form.name.trim(), email: form.email, phone: form.phone, emergency: { name: '', relation: 'Pasangan', phone: '' }, kyc: 'unverified' })
    navigate(from, { replace: true })
  }

  return (
    <AuthLayout title="Buat akun NusaDrive" subtitle="Daftar sekali untuk memesan armada dan memantau riwayat sewa.">
      <form onSubmit={submit} noValidate className="mt-6 space-y-3">
        {fields.map((f) => (
          <Field key={f.key} label={f.label} error={errors[f.key]}>
            <input type={f.type} autoComplete={f.auto} className={`input ${errors[f.key] ? 'input-error' : ''}`} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
          </Field>
        ))}
        <button type="submit" className="btn-primary w-full py-3">Daftar</button>
      </form>
      <p className="mt-5 text-center text-xs text-muted">Sudah punya akun? <Link to="/login" className="link text-xs">Masuk</Link></p>
    </AuthLayout>
  )
}
