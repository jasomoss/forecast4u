import { Tile, ClickableTile } from '@carbon/react'

export default {
  title: 'Carbon/Tile',
  component: Tile,
  tags: ['autodocs'],
}

export const Default = {
  render: () => (
    <Tile style={{ maxWidth: '300px' }}>
      <h4 style={{ margin: '0 0 0.5rem' }}>Tuesday, Apr 1</h4>
      <p style={{ margin: 0, color: '#525252' }}>High 74° · Low 58°</p>
    </Tile>
  ),
}

export const Clickable = {
  render: () => (
    <ClickableTile href="#" style={{ maxWidth: '300px' }}>
      <h4 style={{ margin: '0 0 0.5rem' }}>View Full Forecast</h4>
      <p style={{ margin: 0, color: '#525252' }}>Click to see hourly details</p>
    </ClickableTile>
  ),
}
