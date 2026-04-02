import { BuilderComponent, useIsPreviewing } from '@builder.io/react'
import { ZipSearch } from '../components/ZipSearch'
import './Home.scss'

export function Home({ builderContent }) {
  const isPreviewing = useIsPreviewing()

  return (
    <div className="home-page">
      {builderContent || isPreviewing ? (
        <BuilderComponent model="page" content={builderContent} />
      ) : null}
      <div className="home-page__hero">
        <div className="home-page__brand">
          <span className="home-page__logo">⛅</span>
          <h1 className="home-page__title">Forecast4U</h1>
          <p className="home-page__subtitle">
            5-day weather forecasts powered by real data — enter any US ZIP code to get started.
          </p>
        </div>
        <ZipSearch />
        <div className="home-page__examples">
          <span className="home-page__try">Try: </span>
          {['10001', '90210', '60601', '77001', '98101'].map((z) => (
            <a key={z} href={`/weather/${z}`} className="home-page__example-link">
              {z}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
