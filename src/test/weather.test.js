import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  parseForecast,
  getWeatherDescription,
  getWeatherIcon,
  getCoordinatesFromZip,
  getForecast,
} from '../services/weather'

beforeEach(() => {
  global.fetch = vi.fn()
})

describe('getWeatherDescription', () => {
  it('returns correct description for clear sky (code 0)', () => {
    expect(getWeatherDescription(0)).toBe('Clear Sky')
  })
  it('returns correct description for rain (code 63)', () => {
    expect(getWeatherDescription(63)).toBe('Rain')
  })
  it('returns correct description for thunderstorm (code 95)', () => {
    expect(getWeatherDescription(95)).toBe('Thunderstorm')
  })
  it('returns Unknown for unrecognized code', () => {
    expect(getWeatherDescription(999)).toBe('Unknown')
  })
})

describe('getWeatherIcon', () => {
  it('returns sun for clear sky (code 0)', () => {
    expect(getWeatherIcon(0)).toBe('☀️')
  })
  it('returns clouds for partly cloudy (code 2)', () => {
    expect(getWeatherIcon(2)).toBe('⛅')
  })
  it('returns rain for rain codes (code 63)', () => {
    expect(getWeatherIcon(63)).toBe('🌧️')
  })
  it('returns snow for snow codes (code 73)', () => {
    expect(getWeatherIcon(73)).toBe('❄️')
  })
  it('returns thunderstorm for severe weather (code 95)', () => {
    expect(getWeatherIcon(95)).toBe('⛈️')
  })
})

describe('parseForecast', () => {
  it('returns up to 5 days of forecast data', () => {
    const now = Math.floor(Date.now() / 1000)
    const times = []
    for (let d = 0; d < 6; d++) {
      for (let h = 0; h < 24; h++) {
        times.push(now + d * 86400 + h * 3600)
      }
    }
    const mockData = {
      hourly: {
        time: times,
        temperature_2m: times.map(() => 70),
        apparent_temperature: times.map(() => 68),
        precipitation_probability: times.map(() => 10),
        weathercode: times.map(() => 0),
        windspeed_10m: times.map(() => 5),
        relativehumidity_2m: times.map(() => 50),
      },
    }
    const result = parseForecast(mockData)
    expect(result.length).toBeGreaterThan(0)
    expect(result.length).toBeLessThanOrEqual(5)
  })

  it('each day has slots with required fields', () => {
    const now = Math.floor(Date.now() / 1000)
    const times = []
    for (let h = 0; h < 24; h++) {
      times.push(now + h * 3600)
    }
    const mockData = {
      hourly: {
        time: times,
        temperature_2m: times.map(() => 72),
        apparent_temperature: times.map(() => 70),
        precipitation_probability: times.map(() => 20),
        weathercode: times.map(() => 1),
        windspeed_10m: times.map(() => 8),
        relativehumidity_2m: times.map(() => 55),
      },
    }
    const result = parseForecast(mockData)
    if (result.length > 0) {
      const firstDay = result[0]
      expect(firstDay).toHaveProperty('day')
      expect(firstDay).toHaveProperty('slots')
      expect(Array.isArray(firstDay.slots)).toBe(true)
      if (firstDay.slots.length > 0) {
        const slot = firstDay.slots[0]
        expect(slot).toHaveProperty('temperature')
        expect(slot).toHaveProperty('feelsLike')
        expect(slot).toHaveProperty('precipProbability')
        expect(slot).toHaveProperty('weatherCode')
        expect(slot).toHaveProperty('windSpeed')
        expect(slot).toHaveProperty('humidity')
      }
    }
  })
})

describe('getCoordinatesFromZip', () => {
  it('returns coordinates and city for a valid ZIP', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({
        places: [
          {
            latitude: '34.09',
            longitude: '-118.4',
            'place name': 'Beverly Hills',
            'state abbreviation': 'CA',
          },
        ],
      }),
    })
    const result = await getCoordinatesFromZip('90210')
    expect(result.latitude).toBe(34.09)
    expect(result.longitude).toBe(-118.4)
    expect(result.city).toBe('Beverly Hills')
    expect(result.state).toBe('CA')
  })

  it('throws an error for an invalid ZIP (404 response)', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, status: 404 })
    await expect(getCoordinatesFromZip('00000')).rejects.toThrow()
  })

  it('throws when the API request fails (non-404 error)', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, status: 500 })
    await expect(getCoordinatesFromZip('90210')).rejects.toThrow('Geocoding request failed')
  })
})

describe('getForecast', () => {
  it('returns parsed forecast data for valid coordinates', async () => {
    const now = Math.floor(Date.now() / 1000)
    const times = Array.from({ length: 48 }, (_, i) => now + i * 3600)
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        hourly: {
          time: times,
          temperature_2m: times.map(() => 68),
          apparent_temperature: times.map(() => 66),
          precipitation_probability: times.map(() => 5),
          weathercode: times.map(() => 0),
          windspeed_10m: times.map(() => 10),
          relativehumidity_2m: times.map(() => 60),
        },
      }),
    })
    const result = await getForecast(34.09, -118.4)
    expect(Array.isArray(result)).toBe(true)
  })

  it('throws when forecast API fails', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false })
    await expect(getForecast(34.09, -118.4)).rejects.toThrow('Forecast request failed')
  })
})
