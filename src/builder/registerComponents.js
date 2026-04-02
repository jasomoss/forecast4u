import { Builder } from '@builder.io/react'
import { ForecastCard } from '../components/ForecastCard'
import { DayForecast } from '../components/DayForecast'
import { ZipSearch } from '../components/ZipSearch'

/**
 * Builder.io Component Index
 * Registers all Forecast4U components so the Builder.io visual editor
 * and AI agent can use them when generating and editing content.
 */

Builder.registerComponent(ZipSearch, {
  name: 'ZipSearch',
  description: 'ZIP code search bar that navigates to the weather forecast page',
  inputs: [
    {
      name: 'currentZip',
      type: 'string',
      defaultValue: '',
      helperText: 'Pre-fill the ZIP code input',
    },
  ],
})

Builder.registerComponent(ForecastCard, {
  name: 'ForecastCard',
  description: 'Displays a single 3-hour weather forecast slot using IBM Carbon',
  inputs: [
    {
      name: 'slot',
      type: 'object',
      defaultValue: {
        time: Math.floor(Date.now() / 1000),
        temperature: 72,
        feelsLike: 70,
        precipProbability: 10,
        weatherCode: 1,
        windSpeed: 8,
        humidity: 55,
      },
      helperText: 'Forecast slot data object',
    },
  ],
})

Builder.registerComponent(DayForecast, {
  name: 'DayForecast',
  description: 'Accordion panel showing all 3-hour slots for a single day',
  inputs: [
    {
      name: 'dayData',
      type: 'object',
      defaultValue: {
        day: 'Today',
        slots: [],
      },
      helperText: 'Day forecast data with slots array',
    },
    {
      name: 'defaultOpen',
      type: 'boolean',
      defaultValue: true,
      helperText: 'Whether the accordion is open by default',
    },
  ],
})
