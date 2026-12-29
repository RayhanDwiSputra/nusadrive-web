import { useEffect, useRef, type ReactNode } from 'react'
import { MdArrowBack } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'

export function Segmented<T extends string>({ options, value, onChange, className = '', label }: {
  options: { value: T; label: ReactNode }[]
  value: T
  onChange: (v: T) => void
  className?: string
  label: string
}) {
  return (
    <div role="group" aria-label={label} className={`flex max-w-full gap-1 overflow-x-auto rounded-xl border border-line/60 bg-soft p-1 ${className}`}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}
          className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-bold transition ${value === o.value ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'}`}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Field({ label, error, children, hint }: { label: ReactNode; error?: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-muted">{hint}</span>}
      {error && <span role="alert" className="mt-1 block text-xs font-semibold text-danger">{error}</span>}
    </label>
  )
}

export function BackButton({ to }: { to?: string }) {
  const navigate = useNavigate()
  return (
    <button type="button" onClick={() => (to ? navigate(to) : window.history.length > 1 ? navigate(-1) : navigate('/'))}
      className="btn-outline rounded-full px-4 py-1 text-xs">
      <MdArrowBack className="size-4" /> Kembali
    </button>
  )
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal()
  }, [])
  return (
    <dialog ref={ref} onClose={onClose} aria-label={title} className="card m-auto w-[min(92vw,420px)] p-6 text-ink backdrop:bg-ink/50">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-lg font-bold">{title}</h3>
        <button type="button" className="link" onClick={onClose}>Tutup</button>
      </div>
      {children}
    </dialog>
  )
}
