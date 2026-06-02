import { CheckCircle, AlertTriangle, XCircle, CheckSquare, Square, MinusSquare, ArrowRight } from 'lucide-react'

const DECISION_CONFIG = {
  APPROVE: {
    label: 'Auto-approve',
    icon: CheckCircle,
    badge: 'bg-green-100 text-green-800',
    border: 'border-green-200',
    dot: 'bg-green-500',
  },
  ESCALATE: {
    label: 'Escalate to physician',
    icon: AlertTriangle,
    badge: 'bg-amber-100 text-amber-800',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
  },
  DENY: {
    label: 'Likely denied',
    icon: XCircle,
    badge: 'bg-red-100 text-red-800',
    border: 'border-red-200',
    dot: 'bg-red-500',
  },
}

function CriterionRow({ criterion }) {
  const icons = {
    met: <CheckSquare size={15} className="text-green-600 mt-0.5 flex-shrink-0" />,
    unmet: <XCircle size={15} className="text-red-500 mt-0.5 flex-shrink-0" />,
    indeterminate: <MinusSquare size={15} className="text-amber-500 mt-0.5 flex-shrink-0" />,
  }
  return (
    <div className="flex items-start gap-2 py-1.5">
      {icons[criterion.status] || icons.indeterminate}
      <div className="text-sm text-gray-700">
        <span className="font-medium text-gray-900">{criterion.label}</span>
        {' — '}
        {criterion.note}
      </div>
    </div>
  )
}

export default function ResultCard({ result }) {
  const cfg = DECISION_CONFIG[result.decision] || DECISION_CONFIG.ESCALATE
  const Icon = cfg.icon

  return (
    <div className={`bg-white rounded-xl border ${cfg.border} p-6`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-base font-semibold text-gray-900">{result.patient_name}</p>
          <p className="text-sm text-gray-500">{result.medication} · {result.insurance}</p>
        </div>
        <span className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full ${cfg.badge}`}>
          <Icon size={13} />
          {cfg.label}
        </span>
      </div>

      {/* Summary */}
      <p className="text-sm text-gray-700 mb-4">{result.summary}</p>

      {/* Criteria */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Criteria check</p>
        <div className="divide-y divide-gray-50">
          {(result.criteria || []).map((c, i) => (
            <CriterionRow key={i} criterion={c} />
          ))}
        </div>
      </div>

      {/* Rationale */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Clinical rationale</p>
        <p className="text-sm text-gray-700 leading-relaxed">{result.rationale}</p>
      </div>

      {/* Escalation note */}
      {result.decision === 'ESCALATE' && result.escalation_note && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
          <p className="text-xs font-semibold text-amber-700 mb-1">Physician action needed</p>
          <p className="text-sm text-amber-800">{result.escalation_note}</p>
        </div>
      )}

      {/* Next step */}
      <div className="flex items-start gap-2 pt-4 border-t border-gray-100">
        <ArrowRight size={15} className="text-gray-400 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-gray-700">{result.next_step}</p>
      </div>
    </div>
  )
}
