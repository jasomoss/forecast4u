import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useWeather } from '../hooks/useWeather'

vi.mock('../services/weather', () => ({
  getWeatherForZip: vi.fn(),
}))

import { getWeatherForZip } from '../services/weather'

describe('useWeather', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns loading state initially for valid ZIP', () => {
    getWeatherForZip.mockReturnValue(new Promise(() => {}))
    const { result } = renderHook(() => useWeather('90210'))
    expect(result.current.loading).toBe(true)
    expect(result.current.data).toBeNull()
    expect(result.current.error).toBeNull()
  })

  it('returns data on successful fetch', async () => {
    const mockData = {
      city: 'Beverly Hills',
      zip: '90210',
      forecast: [],
    }
    getWeatherForZip.mockResolvedValue(mockData)

    const { result } = renderHook(() => useWeather('90210'))
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.data).toEqual(mockData)
    expect(result.current.error).toBeNull()
  })

  it('returns error on failed fetch', async () => {
    getWeatherForZip.mockRejectedValue(new Error('Network error'))

    const { result } = renderHook(() => useWeather('90210'))
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.error).toBe('Network error')
    expect(result.current.data).toBeNull()
  })

  it('returns error for invalid ZIP format', async () => {
    const { result } = renderHook(() => useWeather('abc'))
    await waitFor(() => expect(result.current.error).toBeTruthy())
    expect(getWeatherForZip).not.toHaveBeenCalled()
  })

  it('does nothing when zip is empty', () => {
    const { result } = renderHook(() => useWeather(''))
    expect(result.current.loading).toBe(false)
    expect(result.current.data).toBeNull()
    expect(getWeatherForZip).not.toHaveBeenCalled()
  })
})
