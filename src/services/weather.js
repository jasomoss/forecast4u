/**
 * Geocoding: Zippopotam.us (free, no API key, no CORS issues)
 * Forecast: Open-Meteo (free, no API key, no CORS issues)
 */

const FORECAST_BASE = 'https://api.open-meteo.com/v1/forecast'

export async function getCoordinatesFromZip(zip) {
  const res = await fetch(`https://api.zippopotam.us/us/${zip}`)

  if (res.status === 404) {
    throw new Error(`No location found for ZIP code ${zip}. Please check and try again.`)
  }
  if (!res.ok) {
    throw new Error('Geocoding request failed. Please try again.')
  }

  const data = await res.json()
  const place = data.places?.[0]

  if (!place) {
    throw new Error(`No location found for ZIP code ${zip}.`)
  }

  return {
    latitude: parseFloat(place.latitude),
    longitude: parseFloat(place.longitude),
    city: place['place name'],
    state: place['state abbreviation'],
  }
}

export async function getForecast(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    hourly: [
      'temperature_2m',
      'apparent_temperature',
      'precipitation_probability',
      'weathercode',
      'windspeed_10m',
      'relativehumidity_2m',
    ].join(','),
    temperature_unit: 'fahrenheit',
    windspeed_unit: 'mph',
    precipitation_unit: 'inch',
    timezone: 'auto',
    forecast_days: 6,
    timeformat: 'unixtime',
  })

  const res = await fetch(`${FORECAST_BASE}?${params}`)
  if (!res.ok) throw new Error('Forecast request failed. Please try again.')

  const data = await res.json()
  return parseForecast(data)
}

export function parseForecast(data) {
  const {
    time,
    temperature_2m,
    apparent_temperature,
    precipitation_probability,
    weathercode,
    windspeed_10m,
    relativehumidity_2m,
  } = data.hourly

  const now = Math.floor(Date.now() / 1000)
  const fiveDaysFromNow = now + 5 * 24 * 60 * 60

  const entries = time
    .map((t, i) => ({
      time: t,
      temperature: Math.round(temperature_2m[i]),
      feelsLike: Math.round(apparent_temperature[i]),
      precipProbability: precipitation_probability[i],
      weatherCode: weathercode[i],
      windSpeed: Math.round(windspeed_10m[i]),
      humidity: relativehumidity_2m[i],
    }))
    .filter((_, i) => {
      const t = time[i]
      return t >= now && t <= fiveDaysFromNow && i % 3 === 0
    })

  const days = {}
  entries.forEach(entry => {
    const date = new Date(entry.time * 1000)
    const dayKey = date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    })
    if (!days[dayKey]) days[dayKey] = []
    days[dayKey].push(entry)
  })

  return Object.entries(days)
    .slice(0, 5)
    .map(([day, slots]) => ({ day, slots }))
}

export function getWeatherDescription(code) {
  const descriptions = {
    0:  'Clear Sky',
    1:  'Mostly Clear',   2: 'Partly Cloudy',  3: 'Overcast',
    45: 'Foggy',         48: 'Icy Fog',
    51: 'Light Drizzle', 53: 'Drizzle',        55: 'Heavy Drizzle',
    61: 'Light Rain',    63: 'Rain',            65: 'Heavy Rain',
    71: 'Light Snow',    73: 'Snow',            75: 'Heavy Snow',
    77: 'Snow Grains',
    80: 'Light Showers', 81: 'Showers',         82: 'Heavy Showers',
    85: 'Snow Showers',  86: 'Heavy Snow Showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with Hail', 99: 'Severe Thunderstorm',
  }
  return descriptions[code] ?? 'Unknown'
}

export function getWeatherIcon(code) {
  if (code === 0)  return '☀️'
  if (code <= 3)   return '⛅'
  if (code <= 48)  return '🌫️'
  if (code <= 67)  return '🌧️'
  if (code <= 77)  return '❄️'
  if (code <= 82)  return '🌦️'
  if (code <= 86)  return '🌨️'
  return '⛈️'
}

export async function getWeatherForZip(zip) {
  const { latitude, longitude, city, state } = await getCoordinatesFromZip(zip)
  const forecast = await getForecast(latitude, longitude)
  return { city: `${city}, ${state}`, zip, forecast }
}
