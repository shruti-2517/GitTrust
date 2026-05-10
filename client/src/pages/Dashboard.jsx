import { usePREvents } from '../hooks/usePREvents.js'
import { useQuery } from '@tanstack/react-query'
import { getStats } from '../api/client.js'
import TrustDistribution from '../components/charts/TrustDistribution.jsx'
import ActivityTimeline from '../components/charts/ActivityTimeline.jsx'
import PREventList from '../components/pr/PREventList.jsx'

export default function Dashboard() {
  const { data: stats } = useQuery({ queryKey: ['stats'], queryFn: getStats, refetchInterval: 5000 })
  const { data: events } = usePREvents()

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500">Total PRs</div>
          <div className="text-2xl font-bold">{stats?.total || 0}</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500">High Trust</div>
          <div className="text-2xl font-bold text-green-600">{stats?.highTrust || 0}</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500">Verified VPs</div>
          <div className="text-2xl font-bold text-blue-600">{stats?.verifiedCount || 0}</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500">Low Trust Flagged</div>
          <div className="text-2xl font-bold text-red-600">{stats?.lowTrust || 0}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Events */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4">Recent Webhooks</h2>
          <div className="bg-white rounded-lg shadow-sm border border-gray-100">
            <PREventList events={events || []} />
          </div>
        </div>

        {/* Right Column: Charts */}
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4 text-center">Trust Distribution</h2>
            <div className="flex justify-center">
              <TrustDistribution />
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4 text-center">Activity Timeline</h2>
            <div className="flex justify-center">
              <ActivityTimeline events={events || []} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
