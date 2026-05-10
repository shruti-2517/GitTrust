const colors = {
  'High Trust': 'bg-green-100 text-green-800',
  'Medium Trust': 'bg-yellow-100 text-yellow-800',
  'Low Trust': 'bg-red-100 text-red-800'
}

export default function TrustBadge({ label }) {
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[label]}`}>
      {label}
    </span>
  )
}
