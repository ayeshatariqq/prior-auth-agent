import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { Activity, List, BookOpen } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import RequestDetail from './pages/RequestDetail'
import CaseStudy from './pages/CaseStudy'

function Nav() {
  const link = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-gray-900 text-white'
        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
    }`

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity size={18} className="text-gray-900" />
          <span className="font-semibold text-gray-900 text-sm">Prior Auth Agent</span>
        </div>
        <div className="flex items-center gap-1">
          <NavLink to="/" end className={link}>
            <List size={15} /> Queue
          </NavLink>
          <NavLink to="/new" className={link}>
            <Activity size={15} /> New Request
          </NavLink>
          <NavLink to="/case-study" className={link}>
            <BookOpen size={15} /> Case Study
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Nav />
        <main className="max-w-5xl mx-auto px-6 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/new" element={<Dashboard showForm />} />
            <Route path="/request/:id" element={<RequestDetail />} />
            <Route path="/case-study" element={<CaseStudy />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
