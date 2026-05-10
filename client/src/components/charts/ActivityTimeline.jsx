import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function ActivityTimeline({ events }) {
  if (!events?.length) return <div className="text-gray-500 text-sm py-8 text-center">No activity data</div>

  // Group events by day for last 14 days
  const dataMap = {}
  const now = new Date()
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().split('T')[0]
    dataMap[dateStr] = 0
  }

  events.forEach(e => {
    const dateStr = new Date(e.created_at).toISOString().split('T')[0]
    if (dataMap[dateStr] !== undefined) {
      dataMap[dateStr]++
    }
  })

  const chartData = Object.entries(dataMap).map(([date, count]) => ({
    date: date.slice(5), // e.g. "05-04"
    count
  }))

  return (
    <div className="w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis allowDecimals={false} fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip cursor={{ fill: '#f3f4f6' }} />
          <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
