import { useState } from 'react'
import { Search, Button } from '@carbon/react'
import { useNavigate } from 'react-router-dom'
import './ZipSearch.scss'

export function ZipSearch({ currentZip = '' }) {
  const [zip, setZip] = useState(currentZip)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = zip.trim()
    if (/^\d{5}$/.test(trimmed)) {
      navigate(`/weather/${trimmed}`)
    }
  }

  return (
    <form className="zip-search" onSubmit={handleSubmit} role="search">
      <Search
        id="zip-search-input"
        labelText="Enter ZIP code"
        placeholder="Enter ZIP code (e.g. 90210)"
        value={zip}
        onChange={(e) => setZip(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
        size="lg"
        className="zip-search__input"
      />
      <Button type="submit" size="lg" className="zip-search__btn">
        Get Forecast
      </Button>
    </form>
  )
}
