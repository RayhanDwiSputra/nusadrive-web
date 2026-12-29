import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { Field } from '../components/ui'
import { isEmail } from '../lib/format'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!isEmail(email)) return setError('Masukkan email yang valid.')
    setError('')
    setSent(true)
  }

  return (
    <AuthLayout title="Lupa password" subtitle="Masukkan email akun Anda untuk menerima tautan atur ulang.">
      {sent ? (
        <p role="status" className="mt-6 rounded-xl bg-soft p-4 text-center text-sm">Jika <b>{email}</b> terdaftar, tautan atur ulang akan dikirim. (Simulasi: belum ada email yang dikirim.)</p>
      ) : (
        <form onSubmit={submit} noValidate className="mt-6 space-y-4">
          <Field label="Email" error={error}><input type="email" autoComplete="email" className="input" placeholder="nama@email.com" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <button type="submit" className="btn-primary w-full py-3">Kirim Tautan</button>
        </form>
      )}
      <p className="mt-5 text-center"><Link to="/login" className="link text-xs">Kembali ke halaman Masuk</Link></p>
    </AuthLayout>
  )
}
