import { useState } from 'react'
import IntakeForm from '../components/IntakeForm'
import ResultCard from '../components/ResultCard'
import Queue from '../components/Queue'
import StatsBar from '../components/StatsBar'

export default function Dashboard({ showForm = false }) {
  const [tab, setTab] = useState(showForm ? 'new' : 'queue')
  const [lastResult, setLastResult] = useState(null)

  const tabCls = (name) =>
    `px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
      tab === name ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
    }`

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <button className={tabCls('queue')} onClick={() => setTab('queue')}>Queue</button>
        <button className={tabCls('new')} onClick={() => setTab('new')}>New Request</button>
      </div>

      {tab === 'queue' && (
        <>
          <StatsBar />
          <Queue />
        </>
      )}

      {tab === 'new' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <IntakeForm onResult={(r) => { setLastResult(r); }} />
          {lastResult && <ResultCard result={lastResult} />}
        </div>
      )}
    </div>
  )
}
