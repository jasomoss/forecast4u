import { Button } from '@carbon/react'
import { Add, TrashCan, Download } from '@carbon/icons-react'

export default {
  title: 'Carbon/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    kind: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'danger', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl'],
    },
    disabled: { control: 'boolean' },
  },
}

export const Primary = {
  args: { kind: 'primary', children: 'Get Forecast', size: 'lg' },
}

export const Secondary = {
  args: { kind: 'secondary', children: 'View Details', size: 'lg' },
}

export const Danger = {
  args: { kind: 'danger', children: 'Clear Data', size: 'md' },
}

export const Ghost = {
  args: { kind: 'ghost', children: 'Learn More', size: 'md' },
}

export const WithIcon = {
  args: {
    kind: 'primary',
    children: 'Add Location',
    renderIcon: Add,
    size: 'lg',
  },
}

export const IconOnly = {
  args: {
    kind: 'ghost',
    renderIcon: TrashCan,
    iconDescription: 'Delete',
    hasIconOnly: true,
    size: 'md',
  },
}
