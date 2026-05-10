import { Link } from 'react-router-dom'
import TrustBadge from '../trust/TrustBadge.jsx'
import DIDVerifiedTag from '../did/DIDVerifiedTag.jsx'
import { Clock } from 'lucide-react'

export default function PREventCard({ event }) {
  return (
    <Link to={`/pr/${event.id}`} className="block hover:bg-gray-50 transition-colors p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <span className="font-medium text-gray-900">{event.repo}</span>
            <span>•</span>
            <div className="flex items-center gap-1 text-xs">
              <Clock className="w-3 h-3" />
              {new Date(event.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
          <h3 className="font-semibold text-gray-900 truncate mb-2">
            {event.pr_title}
          </h3>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-sm">
              <img 
                src={`https://github.com/${event.username}.png?size=24`} 
                alt={event.username}
                className="w-5 h-5 rounded-full"
              />
              <span className="font-medium">{event.username}</span>
            </div>
            <DIDVerifiedTag verified={Boolean(event.did_verified)} did={event.did_string} />
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <TrustBadge label={event.trust_label} />
          <div className="text-xs font-mono text-gray-400">
            {event.commit_sha.slice(0, 7)}
          </div>
        </div>
      </div>
    </Link>
  )
}
