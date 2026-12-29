import { MdErrorOutline, MdHourglassTop, MdVerifiedUser } from 'react-icons/md'
import type { KycStatus } from '../data/types'

const map = {
  verified: { label: 'Terverifikasi KYC', className: 'bg-cyan text-teal', Icon: MdVerifiedUser },
  pending: { label: 'Menunggu verifikasi', className: 'bg-warn-soft text-warn', Icon: MdHourglassTop },
  unverified: { label: 'Belum verifikasi', className: 'bg-soft text-danger', Icon: MdErrorOutline },
}

export default function KYCStatusBadge({ status }: { status: KycStatus }) {
  const { label, className, Icon } = map[status]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${className}`}>
      <Icon className="size-4" /> {label}
    </span>
  )
}
