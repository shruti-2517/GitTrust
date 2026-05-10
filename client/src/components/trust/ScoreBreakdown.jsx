export default function ScoreBreakdown({ breakdown }) {
  const rules = Object.entries(breakdown).map(([key, value]) => {
    // format key: 'didVerified' -> 'Did Verified'
    const name = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())
    return { name, value }
  })

  return (
    <div className="border border-gray-100 rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <tbody className="divide-y divide-gray-100">
          {rules.map(rule => (
            <tr key={rule.name} className="bg-white hover:bg-gray-50/50">
              <td className="py-2 px-4 text-gray-700">{rule.name}</td>
              <td className="py-2 px-4 text-right font-mono font-medium">
                <span className={
                  rule.value > 0 ? 'text-green-600' :
                  rule.value < 0 ? 'text-red-600' :
                  'text-gray-400'
                }>
                  {rule.value > 0 ? '+' : ''}{rule.value}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
