import { useCallback, useEffect, useState } from 'react'
import { fetchAvailableTimes } from '../services/reservations'

export function useAvailableTimes(selectedDate: string) {
  const [times, setTimes] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadTimes = useCallback(
    async (date: string) => {
      if (!date) {
        setTimes([])
        return
      }

      setIsLoading(true)
      setError(null)
      try {
        const nextTimes = await fetchAvailableTimes(date)
        setTimes(nextTimes)
      } catch (err) {
        setError('Unable to load available slots. Please try again.')
      } finally {
        setIsLoading(false)
      }
    },
    [setTimes]
  )

  useEffect(() => {
    void loadTimes(selectedDate)
  }, [selectedDate, loadTimes])

  const refresh = () => loadTimes(selectedDate)

  return { times, isLoading, error, refresh }
}

