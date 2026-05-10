import { useLocation } from 'react-router-dom'
import { Activity } from 'lucide-react'

const titles = {
  '/': 'Dashboard',
  '/contributors': 'Contributors Directory'
}

export default function Header() {
  const location = useLocation()
  const title = titles[location.pathname] || 'PR Details'

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
      <div className="flex items-center gap-2 text-sm text-green-600 font-medium bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
        <Activity className="w-4 h-4 animate-pulse" />
        Listening
      </div>
    </header>
  )
}
