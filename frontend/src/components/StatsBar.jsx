import { useRequests } from '../hooks/useAgent'

export default function StatsBar() {
  const { data: requests } = useRequests()
  if (!requests?.length) return null

  const total    = requests.length
  const approved = requests.filter((r) => r.decision === 'APPROVE').length
  const escalated = requests.filter((r) => r.decision === 'ESCALATE').length
  const denied   = requests.filter((r) => r.decision === 'DENY').length

  const stats = [
    { label: 'Total',     value: total,     color: 'text-gray-900' },
    { label: 'Approved',  value: approved,  color: 'text-green-700' },
    { label: 'Escalated', value: escalated, color: 'text-amber-700' },
    { label: 'Denied',    value: denied,    color: 'text-red-600' },
  ]

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {stats.map((s) => (
        <div key={s.label} className="bg-white rounded-xl border border-gray-200 px-5 py-4">
          <p className={`text-2xl font-semibold ${s.color}`}>{s.value}</p>
          <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
        </div>
      ))}
    </div>
  )
}
