import PREventCard from './PREventCard.jsx'

export default function PREventList({ events }) {
  if (!events?.length) {
    return (
      <div className="p-8 text-center text-gray-500">
        Waiting for webhooks...
      </div>
    )
  }

  return (
    <div className="divide-y divide-gray-100">
      {events.map(event => (
        <PREventCard key={event.id} event={event} />
      ))}
    </div>
  )
}
