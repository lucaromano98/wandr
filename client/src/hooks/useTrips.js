import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useTrips() {
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchTrips() {
      if (!supabase) {
        setLoading(false)
        return
      }
      const { data, error: fetchError } = await supabase
        .from('trips')
        .select('*, categories(name, slug, icon)')
        .order('departure_date', { ascending: true })

      if (fetchError) setError(fetchError.message)
      else setTrips(data ?? [])
      setLoading(false)
    }
    fetchTrips()
  }, [])

  return { trips, loading, error }
}