import { Tag } from '@carbon/react'

export default {
  title: 'Carbon/Tag',
  component: Tag,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['blue', 'gray', 'green', 'red', 'teal', 'purple', 'cyan', 'warm-gray'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
  },
}

export const Precipitation = {
  args: { type: 'blue', children: '💧 10%', size: 'sm' },
}

export const Wind = {
  args: { type: 'gray', children: '💨 8 mph', size: 'sm' },
}

export const FeelsLike = {
  args: { type: 'green', children: '🌡️ Feels 70°', size: 'sm' },
}

export const AllTypes = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      {['blue', 'gray', 'green', 'red', 'teal', 'purple', 'cyan'].map((type) => (
        <Tag key={type} type={type}>{type}</Tag>
      ))}
    </div>
  ),
}
