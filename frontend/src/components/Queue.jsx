import { Link } from 'react-router-dom'
import { CheckCircle, AlertTriangle, XCircle, Clock } from 'lucide-react'
import { useRequests } from '../hooks/useAgent'

const ICONS = {
  APPROVE:  { icon: CheckCircle,   cls: 'text-green-600 bg-green-50' },
  ESCALATE: { icon: AlertTriangle, cls: 'text-amber-600 bg-amber-50' },
  DENY:     { icon: XCircle,       cls: 'text-red-500 bg-red-50' },
}

const BADGES = {
  APPROVE:  'bg-green-100 text-green-800',
  ESCALATE: 'bg-amber-100 text-amber-800',
  DENY:     'bg-red-100 text-red-800',
}

const LABELS = {
  APPROVE: 'Approved', ESCALATE: 'Escalate', DENY: 'Denied',
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  return `${Math.floor(m / 60)}h ago`
}

export default function Queue() {
  const { data: requests, isLoading, error } = useRequests()

  if (isLoading) return (
    <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
      <Clock size={16} className="mr-2 animate-spin" /> Loading queue...
    </div>
  )

  if (error) return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600">
      Could not load queue. Is the backend running?
    </div>
  )

  if (!requests?.length) return (
    <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-sm text-gray-400">
      No requests yet. Submit one to get started.
    </div>
  )

  return (
    <div className="space-y-2">
      {requests.map((r) => {
        const cfg = ICONS[r.decision] || { icon: Clock, cls: 'text-gray-400 bg-gray-100' }
        const Icon = cfg.icon
        return (
          <Link
            key={r.id}
            to={`/request/${r.id}`}
            className="flex items-center gap-4 bg-white rounded-xl border border-gray-200 px-5 py-4 hover:border-gray-300 hover:shadow-sm transition-all"
          >
            <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${cfg.cls}`}>
              <Icon size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{r.patient_name}</p>
              <p className="text-xs text-gray-400 truncate">{r.medication} · {r.insurance}</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              {r.decision && (
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${BADGES[r.decision]}`}>
                  {LABELS[r.decision]}
                </span>
              )}
              <span className="text-xs text-gray-400">{timeAgo(r.created_at)}</span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
