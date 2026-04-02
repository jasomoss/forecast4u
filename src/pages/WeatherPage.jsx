import { useParams, useNavigate } from 'react-router-dom'
import {
  InlineLoading,
  InlineNotification,
  Breadcrumb,
  BreadcrumbItem,
  Tag,
} from '@carbon/react'
import { useWeather } from '../hooks/useWeather'
import { DayForecast } from '../components/DayForecast'
import { ZipSearch } from '../components/ZipSearch'
import './WeatherPage.scss'

export function WeatherPage() {
  const { zip } = useParams()
  const navigate = useNavigate()
  const { data, loading, error } = useWeather(zip)

  return (
    <div className="weather-page">
      <header className="weather-page__header">
        <div className="weather-page__header-inner">
          <a href="/" className="weather-page__brand" onClick={(e) => { e.preventDefault(); navigate('/') }}>
            <span>⛅</span>
            <span>Forecast4U</span>
          </a>
          <div className="weather-page__search-wrap">
            <ZipSearch currentZip={zip} />
          </div>
        </div>
      </header>

      <main className="weather-page__main">
        {loading && (
          <div className="weather-page__loading">
            <InlineLoading
              description="Fetching your forecast..."
              status="active"
            />
          </div>
        )}

        {error && !loading && (
          <InlineNotification
            kind="error"
            title="Error"
            subtitle={error}
            hideCloseButton={false}
            className="weather-page__error"
          />
        )}

        {data && !loading && (
          <div className="weather-page__content">
            <div className="weather-page__location">
              <Breadcrumb>
                <BreadcrumbItem href="/">Home</BreadcrumbItem>
                <BreadcrumbItem isCurrentPage>
                  {data.city} ({zip})
                </BreadcrumbItem>
              </Breadcrumb>
              <h1 className="weather-page__city">{data.city}</h1>
              <div className="weather-page__meta">
                <Tag type="blue">ZIP {zip}</Tag>
                <Tag type="gray">5-Day Forecast</Tag>
                <Tag type="green">3-Hour Intervals</Tag>
              </div>
            </div>

            <div className="weather-page__forecast">
              {data.forecast.map((dayData, index) => (
                <DayForecast
                  key={dayData.day}
                  dayData={dayData}
                  defaultOpen={index === 0}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
