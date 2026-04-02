import { Tile, Tag } from '@carbon/react'
import { getWeatherDescription, getWeatherIcon } from '../services/weather'
import './ForecastCard.scss'

export function ForecastCard({ slot }) {
  const { time, temperature, feelsLike, precipProbability, weatherCode, windSpeed, humidity } = slot
  const date = new Date(time * 1000)
  const hour = date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })
  const icon = getWeatherIcon(weatherCode)
  const description = getWeatherDescription(weatherCode)

  return (
    <Tile className="forecast-card">
      <div className="forecast-card__time">{hour}</div>
      <div className="forecast-card__icon" role="img" aria-label={description}>
        {icon}
      </div>
      <div className="forecast-card__temp">{temperature}°F</div>
      <div className="forecast-card__desc">{description}</div>
      <div className="forecast-card__details">
        <Tag type="blue" size="sm">💧 {precipProbability}%</Tag>
        <Tag type="gray" size="sm">💨 {windSpeed} mph</Tag>
        <Tag type="green" size="sm">🌡️ Feels {feelsLike}°</Tag>
      </div>
      <div className="forecast-card__humidity">Humidity: {humidity}%</div>
    </Tile>
  )
}
