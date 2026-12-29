import { useState, type FormEvent } from 'react'
import { FaApple } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { MdOutlineVisibility, MdOutlineVisibilityOff } from 'react-icons/md'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { Field } from '../components/ui'
import { useApp } from '../context/AppContext'
import { authErrorMessage, firebaseReady, signInSocial, type Provider } from '../lib/auth'
import { isEmail } from '../lib/format'

export default function LoginPage() {
  const { loginDemo, loginSocial } = useApp()
  const [socialError, setSocialError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  // DUMMY: belum ada autentikasi nyata; email & password apa pun yang valid diterima
  const enter = (address?: string) => {
    loginDemo(address)
    navigate(from, { replace: true })
  }

  const social = async (kind: Provider) => {
    if (!firebaseReady) return enter()
    setSocialError('')
    setBusy(true)
    try {
      loginSocial(await signInSocial(kind))
      navigate(from, { replace: true })
    } catch (error) {
      setSocialError(authErrorMessage(error))
      setBusy(false)
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const err: typeof errors = {}
    if (!isEmail(email)) err.email = 'Masukkan email yang valid.'
    if (password.length < 6) err.password = 'Password minimal 6 karakter.'
    setErrors(err)
    if (!Object.keys(err).length) enter(email)
  }

  return (
    <AuthLayout title="Masuk ke NusaDrive" subtitle="Kelola reservasi armada, jadwal pengambilan, dan riwayat sewa Anda.">
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        <Field label="Email" error={errors.email}>
          <input type="email" autoComplete="email" className={`input ${errors.email ? 'input-error' : ''}`} placeholder="nama@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <div>
          <div className="flex justify-between">
            <label htmlFor="password" className="label">Password</label>
            <Link to="/lupa-password" className="link text-xs">Lupa password?</Link>
          </div>
          <div className="relative">
            <input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" className={`input pr-11 ${errors.password ? 'input-error' : ''}`} placeholder="Masukkan password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" className="absolute inset-y-0 right-3" aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'} onClick={() => setShow(!show)}>
              {show ? <MdOutlineVisibilityOff className="size-4" /> : <MdOutlineVisibility className="size-4" />}
            </button>
          </div>
          {errors.password && <p role="alert" className="mt-1 text-xs font-semibold text-danger">{errors.password}</p>}
        </div>
        <button type="submit" className="btn-primary w-full py-4">Masuk</button>
      </form>
      <div className="my-5 flex items-center gap-4 text-xs text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">atau masuk dengan</div>
      <button type="button" className="btn-outline w-full" disabled={busy} onClick={() => social('google')}><FcGoogle className="size-5" /> Masuk dengan Google</button>
      <button type="button" className="btn mt-2 w-full bg-ink text-white" disabled={busy} onClick={() => social('apple')}><FaApple /> Masuk dengan Apple</button>
      {socialError && <p role="alert" className="mt-2 text-center text-xs font-semibold text-danger">{socialError}</p>}
      {!firebaseReady && <p className="mt-2 text-center text-xs text-muted">Mode demo: Google & Apple belum dikonfigurasi (lihat README).</p>}
      <p className="mt-5 text-center text-xs text-muted">Belum punya akun? <Link to="/daftar" state={{ from }} className="link text-xs">Sign Up</Link></p>
    </AuthLayout>
  )
}
