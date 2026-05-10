import { useQuery } from '@tanstack/react-query'
import { getContributors } from '../api/client.js'

export default function Contributors() {
  const { data: contributors } = useQuery({
    queryKey: ['contributors'],
    queryFn: getContributors,
    refetchInterval: 5000
  })

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-600">
            <th className="p-4 font-medium">Contributor</th>
            <th className="p-4 font-medium text-right">Total PRs</th>
            <th className="p-4 font-medium text-right">Avg Score</th>
            <th className="p-4 font-medium">Valid VP / DID</th>
            <th className="p-4 font-medium">Last Seen</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {contributors?.map(c => (
            <tr key={c.username} className="hover:bg-gray-50/50">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <img 
                    src={`https://github.com/${c.username}.png?size=32`} 
                    alt={c.username} 
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="font-medium">{c.username}</span>
                </div>
              </td>
              <td className="p-4 text-right">{c.total_prs}</td>
              <td className="p-4 text-right">{Math.round(c.avg_score)}</td>
              <td className="p-4">
                {c.did_verified ? (
                  <span className="inline-flex items-center gap-1 text-green-700 bg-green-50 px-2 py-1 rounded text-xs font-medium border border-green-200">
                    ✓ Valid VP
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-gray-500 bg-gray-100 px-2 py-1 rounded text-xs">
                    Unverified
                  </span>
                )}
              </td>
              <td className="p-4 text-sm text-gray-500">
                {new Date(c.last_seen).toLocaleString()}
              </td>
            </tr>
          ))}
          {!contributors?.length && (
            <tr>
              <td colSpan="5" className="p-8 text-center text-gray-500">
                No contributors seen yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
