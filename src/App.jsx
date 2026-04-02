import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { builder } from '@builder.io/react'
import { Home } from './pages/Home'
import { WeatherPage } from './pages/WeatherPage'

// Register all components with Builder.io design system index
import './builder/registerComponents'

// Initialize Builder.io with your public API key
builder.init('240ec9b2fb90440199f18f79259442db')

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/weather/:zip" element={<WeatherPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}
