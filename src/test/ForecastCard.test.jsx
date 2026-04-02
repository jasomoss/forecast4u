import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ForecastCard } from '../components/ForecastCard'

const mockSlot = {
  time: 1700000000,
  temperature: 72,
  feelsLike: 69,
  precipProbability: 15,
  weatherCode: 1,
  windSpeed: 8,
  humidity: 55,
}

describe('ForecastCard', () => {
  it('renders temperature', () => {
    render(<ForecastCard slot={mockSlot} />)
    expect(screen.getByText('72°F')).toBeInTheDocument()
  })

  it('renders weather description', () => {
    render(<ForecastCard slot={mockSlot} />)
    expect(screen.getByText('Mostly Clear')).toBeInTheDocument()
  })

  it('renders precipitation probability', () => {
    render(<ForecastCard slot={mockSlot} />)
    expect(screen.getByText(/15%/)).toBeInTheDocument()
  })

  it('renders wind speed', () => {
    render(<ForecastCard slot={mockSlot} />)
    expect(screen.getByText(/8 mph/)).toBeInTheDocument()
  })

  it('renders feels like temperature', () => {
    render(<ForecastCard slot={mockSlot} />)
    expect(screen.getByText(/Feels 69°/)).toBeInTheDocument()
  })

  it('renders humidity', () => {
    render(<ForecastCard slot={mockSlot} />)
    expect(screen.getByText(/Humidity: 55%/)).toBeInTheDocument()
  })

  it('renders weather icon with accessible aria-label', () => {
    render(<ForecastCard slot={mockSlot} />)
    expect(screen.getByRole('img', { name: /mostly clear/i })).toBeInTheDocument()
  })
})
