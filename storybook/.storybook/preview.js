import '@carbon/react/scss/globals/scss/styles.scss'
import './preview.scss'

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'white',
      values: [
        { name: 'white', value: '#ffffff' },
        { name: 'light', value: '#f4f4f4' },
        { name: 'dark', value: '#161616' },
      ],
    },
  },
}

export default preview
