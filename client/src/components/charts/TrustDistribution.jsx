import { PieChart, Pie, Cell, Legend, Tooltip } from 'recharts'
import { useQuery } from '@tanstack/react-query'
import { getStats } from '../../api/client.js'

const COLORS = ['#22c55e', '#eab308', '#ef4444']

export default function TrustDistribution() {
  const { data } = useQuery({ queryKey: ['stats'], queryFn: getStats, refetchInterval: 5000 })
  if (!data) return null
  const chartData = [
    { name: 'High Trust', value: data.highTrust },
    { name: 'Medium Trust', value: data.mediumTrust },
    { name: 'Low Trust', value: data.lowTrust }
  ]
  return (
    <PieChart width={300} height={220}>
      <Pie data={chartData} dataKey="value" cx="50%" cy="50%" outerRadius={80}>
        {chartData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  )
}
