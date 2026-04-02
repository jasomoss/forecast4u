import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ZipSearch } from '../components/ZipSearch'

// Mock useNavigate
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return { ...actual, useNavigate: () => mockNavigate }
})

function renderWithRouter(ui) {
  return render(<MemoryRouter>{ui}</MemoryRouter>)
}

describe('ZipSearch', () => {
  it('renders the search input', () => {
    renderWithRouter(<ZipSearch />)
    expect(screen.getByPlaceholderText(/enter zip code/i)).toBeInTheDocument()
  })

  it('renders the Get Forecast button', () => {
    renderWithRouter(<ZipSearch />)
    expect(screen.getByRole('button', { name: /get forecast/i })).toBeInTheDocument()
  })

  it('pre-fills the input with currentZip prop', () => {
    renderWithRouter(<ZipSearch currentZip="90210" />)
    expect(screen.getByDisplayValue('90210')).toBeInTheDocument()
  })

  it('navigates to /weather/:zip on valid submit', () => {
    renderWithRouter(<ZipSearch />)
    const input = screen.getByPlaceholderText(/enter zip code/i)
    fireEvent.change(input, { target: { value: '10001' } })
    const btn = screen.getByRole('button', { name: /get forecast/i })
    fireEvent.click(btn)
    expect(mockNavigate).toHaveBeenCalledWith('/weather/10001')
  })

  it('does not navigate for invalid ZIP (letters)', () => {
    mockNavigate.mockClear()
    renderWithRouter(<ZipSearch />)
    const input = screen.getByPlaceholderText(/enter zip code/i)
    fireEvent.change(input, { target: { value: 'abcde' } })
    fireEvent.click(screen.getByRole('button', { name: /get forecast/i }))
    expect(mockNavigate).not.toHaveBeenCalled()
  })

  it('does not navigate for short ZIP', () => {
    mockNavigate.mockClear()
    renderWithRouter(<ZipSearch />)
    const input = screen.getByPlaceholderText(/enter zip code/i)
    fireEvent.change(input, { target: { value: '123' } })
    fireEvent.click(screen.getByRole('button', { name: /get forecast/i }))
    expect(mockNavigate).not.toHaveBeenCalled()
  })
})
