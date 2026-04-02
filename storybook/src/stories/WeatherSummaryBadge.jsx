import { Tag } from '@carbon/react'
import PropTypes from 'prop-types'
import './WeatherSummaryBadge.scss'

/**
 * WeatherSummaryBadge
 *
 * A custom Forecast4U component built on top of IBM Carbon.
 * Displays a compact weather summary — icon, temperature, condition label,
 * and optional metadata tags — designed for use in dashboards, list views,
 * or anywhere a compact weather summary is needed.
 *
 * Feature branch: feature/weather-summary-badge
 */
export function WeatherSummaryBadge({
  city,
  zip,
  temperature,
  feelsLike,
  weatherIcon,
  condition,
  precipProbability,
  windSpeed,
  size = 'md',
  onClick,
}) {
  const isLarge = size === 'lg'

  return (
    <div
      className={`weather-summary-badge weather-summary-badge--${size} ${onClick ? 'weather-summary-badge--clickable' : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick(e) : undefined}
      aria-label={`Weather in ${city}: ${temperature}°F, ${condition}`}
    >
      <div className="weather-summary-badge__icon" aria-hidden="true">
        {weatherIcon}
      </div>

      <div className="weather-summary-badge__body">
        <div className="weather-summary-badge__location">
          <span className="weather-summary-badge__city">{city}</span>
          {zip && (
            <span className="weather-summary-badge__zip">{zip}</span>
          )}
        </div>

        <div className="weather-summary-badge__temp-row">
          <span className="weather-summary-badge__temp">{temperature}°F</span>
          {feelsLike !== undefined && (
            <span className="weather-summary-badge__feels">Feels {feelsLike}°</span>
          )}
        </div>

        <div className="weather-summary-badge__condition">{condition}</div>

        {isLarge && (
          <div className="weather-summary-badge__tags">
            {precipProbability !== undefined && (
              <Tag type="blue" size="sm">💧 {precipProbability}%</Tag>
            )}
            {windSpeed !== undefined && (
              <Tag type="gray" size="sm">💨 {windSpeed} mph</Tag>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

WeatherSummaryBadge.propTypes = {
  city: PropTypes.string.isRequired,
  zip: PropTypes.string,
  temperature: PropTypes.number.isRequired,
  feelsLike: PropTypes.number,
  weatherIcon: PropTypes.string.isRequired,
  condition: PropTypes.string.isRequired,
  precipProbability: PropTypes.number,
  windSpeed: PropTypes.number,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  onClick: PropTypes.func,
}
