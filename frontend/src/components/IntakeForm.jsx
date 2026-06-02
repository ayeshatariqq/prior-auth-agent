import { useState } from 'react'
import { Loader2, Zap } from 'lucide-react'
import { useRunAgent } from '../hooks/useAgent'

const DEMO = {
  patient_name: 'Sara Malik',
  insurance: 'Aetna',
  medication: 'Ozempic (semaglutide) 0.5mg',
  diagnosis: 'E11.9, E66.01',
  notes:
    'Patient is a 47yo F with T2DM x8 years, BMI 34. A1c 8.9% on last draw (3/2026). Currently on metformin 1000mg BID and glipizide 5mg daily x14 months. Endocrinologist recommends GLP-1 agonist to improve glycemic control and reduce CV risk. No prior GLP-1 therapy. Renal function WNL. Insurance requires step therapy documentation.',
}

export default function IntakeForm({ onResult }) {
  const [form, setForm] = useState({
    patient_name: '', insurance: '', medication: '', diagnosis: '', notes: '',
  })
  const { mutate, isPending, error } = useRunAgent()

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = () => {
    if (!form.patient_name || !form.insurance || !form.medication || !form.diagnosis) {
      alert('Please fill in all required fields.')
      return
    }
    mutate(form, { onSuccess: (data) => onResult && onResult(data) })
  }

  const inputCls =
    'w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-400 focus:outline-none focus:ring-0 transition-colors'
  const labelCls = 'block text-xs font-medium text-gray-500 mb-1'

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-gray-900">New PA Request</h2>
        <button
          onClick={() => setForm(DEMO)}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 border border-gray-200 rounded-lg px-3 py-1.5 transition-colors"
        >
          <Zap size={12} /> Load demo
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className={labelCls}>Patient Name *</label>
          <input className={inputCls} placeholder="e.g. Sara Malik" value={form.patient_name} onChange={set('patient_name')} />
        </div>
        <div>
          <label className={labelCls}>Insurance Plan *</label>
          <select className={inputCls} value={form.insurance} onChange={set('insurance')}>
            <option value="">Select payer...</option>
            <option>Blue Cross Blue Shield</option>
            <option>Aetna</option>
            <option>UnitedHealthcare</option>
            <option>Cigna</option>
            <option>Medicaid</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>Medication / Procedure *</label>
          <input className={inputCls} placeholder="e.g. Ozempic 1mg, MRI lumbar spine" value={form.medication} onChange={set('medication')} />
        </div>
        <div>
          <label className={labelCls}>Diagnosis (ICD-10) *</label>
          <input className={inputCls} placeholder="e.g. E11.9, M54.5" value={form.diagnosis} onChange={set('diagnosis')} />
        </div>
        <div className="col-span-2">
          <label className={labelCls}>Clinical Notes</label>
          <textarea
            className={`${inputCls} resize-none`}
            rows={4}
            placeholder="Paste physician notes, prior treatment history, lab results..."
            value={form.notes}
            onChange={set('notes')}
          />
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-500 mb-4">
          {error.response?.data?.detail || 'Something went wrong. Is the backend running?'}
        </p>
      )}

      <button
        onClick={submit}
        disabled={isPending}
        className="flex items-center gap-2 bg-gray-900 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isPending ? <><Loader2 size={15} className="animate-spin" /> Running agent...</> : 'Run Agent'}
      </button>
    </div>
  )
}
