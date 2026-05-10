import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, Shield } from 'lucide-react'

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
      isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
    }`

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-100 flex items-center gap-2">
        <Shield className="w-8 h-8 text-blue-600" />
        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          GitTrust
        </span>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/" className={linkClass}>
          <LayoutDashboard className="w-5 h-5" />
          Dashboard
        </NavLink>
        <NavLink to="/contributors" className={linkClass}>
          <Users className="w-5 h-5" />
          Contributors
        </NavLink>
      </nav>
    </div>
  )
}
