import { WeatherSummaryBadge } from './WeatherSummaryBadge'

export default {
  title: 'Forecast4U/WeatherSummaryBadge',
  component: WeatherSummaryBadge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**WeatherSummaryBadge** is a custom Forecast4U component built on top of IBM Carbon.

It displays a compact, accessible weather summary — city, temperature, condition, and optional metadata.
Designed for dashboards, list views, or any context where a full forecast card is too heavy.

- Built on \`@carbon/react\` Tag and design tokens
- Three sizes: \`sm\`, \`md\`, \`lg\`
- Optional click handler for interactive use cases
- Fully accessible with aria-label and keyboard support
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    temperature: { control: { type: 'range', min: -20, max: 120, step: 1 } },
    feelsLike: { control: { type: 'range', min: -20, max: 120, step: 1 } },
    precipProbability: { control: { type: 'range', min: 0, max: 100, step: 5 } },
    windSpeed: { control: { type: 'range', min: 0, max: 60, step: 1 } },
    onClick: { action: 'clicked' },
  },
}

const baseArgs = {
  city: 'New York',
  zip: '10001',
  temperature: 68,
  feelsLike: 65,
  weatherIcon: '⛅',
  condition: 'Partly Cloudy',
  precipProbability: 20,
  windSpeed: 12,
}

export const Default = {
  args: { ...baseArgs, size: 'md' },
}

export const Small = {
  args: { ...baseArgs, size: 'sm' },
}

export const Large = {
  args: { ...baseArgs, size: 'lg' },
}

export const ClearSky = {
  args: {
    ...baseArgs,
    weatherIcon: '☀️',
    condition: 'Clear Sky',
    temperature: 84,
    feelsLike: 88,
    precipProbability: 0,
    windSpeed: 4,
    size: 'lg',
  },
}

export const Stormy = {
  args: {
    ...baseArgs,
    city: 'Chicago',
    zip: '60601',
    weatherIcon: '⛈️',
    condition: 'Thunderstorm',
    temperature: 58,
    feelsLike: 54,
    precipProbability: 90,
    windSpeed: 28,
    size: 'lg',
  },
}

export const Snowy = {
  args: {
    ...baseArgs,
    city: 'Denver',
    zip: '80201',
    weatherIcon: '❄️',
    condition: 'Heavy Snow',
    temperature: 28,
    feelsLike: 18,
    precipProbability: 85,
    windSpeed: 22,
    size: 'lg',
  },
}

export const Clickable = {
  args: {
    ...baseArgs,
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'When an `onClick` handler is provided, the badge becomes interactive with hover styles, cursor pointer, and full keyboard support.',
      },
    },
  },
}

export const MultipleLocations = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '320px' }}>
      {[
        { city: 'New York', zip: '10001', temperature: 68, feelsLike: 65, weatherIcon: '⛅', condition: 'Partly Cloudy', precipProbability: 20, windSpeed: 12 },
        { city: 'Los Angeles', zip: '90210', temperature: 78, feelsLike: 76, weatherIcon: '☀️', condition: 'Clear Sky', precipProbability: 0, windSpeed: 6 },
        { city: 'Chicago', zip: '60601', temperature: 52, feelsLike: 47, weatherIcon: '🌧️', condition: 'Rain', precipProbability: 75, windSpeed: 20 },
        { city: 'Miami', zip: '33101', temperature: 88, feelsLike: 95, weatherIcon: '⛈️', condition: 'Thunderstorm', precipProbability: 85, windSpeed: 18 },
      ].map(props => (
        <WeatherSummaryBadge key={props.zip} {...props} size="md" />
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Multiple badges stacked vertically — great for a saved locations dashboard or comparison view.',
      },
    },
  },
}
