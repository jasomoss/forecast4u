import { useState, useEffect } from 'react'
import { getWeatherForZip } from '../services/weather'

export function useWeather(zip) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!zip) return

    const isValidZip = /^\d{5}$/.test(zip)
    if (!isValidZip) {
      setError('Please enter a valid 5-digit ZIP code.')
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)
    setData(null)

    getWeatherForZip(zip)
      .then(result => {
        if (!cancelled) {
          setData(result)
          setLoading(false)
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message || 'Failed to load forecast.')
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  }, [zip])

  return { data, loading, error }
}
