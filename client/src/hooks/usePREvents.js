import { useQuery } from '@tanstack/react-query'
import { getEvents } from '../api/client.js'

export function usePREvents() {
  return useQuery({
    queryKey: ['events'],
    queryFn: getEvents,
    refetchInterval: 5000
  })
}
