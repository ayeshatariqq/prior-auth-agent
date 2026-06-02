import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { useRequest, useUpdateStatus } from '../hooks/useAgent'
import ResultCard from '../components/ResultCard'

export default function RequestDetail() {
  const { id } = useParams()
  const { data, isLoading, error } = useRequest(id)
  const { mutate: setStatus, isPending } = useUpdateStatus()

  if (isLoading) return (
    <div className="flex items-center gap-2 text-gray-400 text-sm">
      <Loader2 size={15} className="animate-spin" /> Loading...
    </div>
  )
  if (error || !data) return <p className="text-sm text-red-500">Request not found.</p>

  return (
    <div>
      <Link to="/" className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 mb-6 transition-colors">
        <ArrowLeft size={14} /> Back to queue
      </Link>

      <ResultCard result={data} />

      <div className="mt-4 flex items-center gap-3">
        <p className="text-sm text-gray-500">Mark as:</p>
        {['pending', 'processed', 'reviewed'].map((s) => (
          <button
            key={s}
            disabled={data.status === s || isPending}
            onClick={() => setStatus({ id: data.id, status: s })}
            className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              data.status === s
                ? 'bg-gray-900 text-white border-gray-900'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
