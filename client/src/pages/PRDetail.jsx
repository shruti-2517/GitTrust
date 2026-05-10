import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getEvent } from '../api/client.js'
import TrustScoreBar from '../components/trust/TrustScoreBar.jsx'
import ScoreBreakdown from '../components/trust/ScoreBreakdown.jsx'
import DIDVerifiedTag from '../components/did/DIDVerifiedTag.jsx'

export default function PRDetail() {
  const { id } = useParams()
  const { data: event, isLoading } = useQuery({
    queryKey: ['event', id],
    queryFn: () => getEvent(id)
  })

  if (isLoading) return <div>Loading...</div>
  if (!event) return <div>Event not found</div>

  const breakdown = JSON.parse(event.score_breakdown)

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 space-y-4">
        <div>
          <h1 className="text-2xl font-bold">{event.pr_title}</h1>
          <div className="text-sm text-gray-500 mt-1">
            {event.repo} • PR #{event.pr_number}
          </div>
        </div>

        <div className="flex items-center gap-4 py-4 border-y border-gray-100">
          <img 
            src={`https://github.com/${event.username}.png?size=40`} 
            alt={event.username} 
            className="w-10 h-10 rounded-full"
          />
          <div>
            <div className="font-medium">{event.username}</div>
            <DIDVerifiedTag verified={Boolean(event.did_verified)} did={event.did_string} />
          </div>
        </div>

        <div>
          <div className="text-sm text-gray-500 mb-2">Trust Score</div>
          <TrustScoreBar score={event.trust_score} />
        </div>

        <div className="pt-4">
          <h3 className="font-semibold mb-3">Score Breakdown</h3>
          <ScoreBreakdown breakdown={breakdown} />
        </div>

        <div className="text-xs text-gray-400 font-mono mt-8 pt-4 border-t border-gray-100">
          Commit: {event.commit_sha}
        </div>
      </div>
    </div>
  )
}
