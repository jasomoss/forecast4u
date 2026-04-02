import { Accordion, AccordionItem } from '@carbon/react'

export default {
  title: 'Carbon/Accordion',
  component: Accordion,
  tags: ['autodocs'],
}

export const DayForecastExample = {
  render: () => (
    <Accordion>
      <AccordionItem title={
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', paddingRight: '1rem' }}>
          <span style={{ fontWeight: 600 }}>Tuesday, Apr 1</span>
          <span>
            <span style={{ color: '#da1e28', fontWeight: 600, marginRight: '1rem' }}>↑74°</span>
            <span style={{ color: '#0f62fe', fontWeight: 600 }}>↓58°</span>
          </span>
        </div>
      } open>
        <p style={{ color: '#525252' }}>3-hour forecast slots would appear here...</p>
      </AccordionItem>
      <AccordionItem title={
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', paddingRight: '1rem' }}>
          <span style={{ fontWeight: 600 }}>Wednesday, Apr 2</span>
          <span>
            <span style={{ color: '#da1e28', fontWeight: 600, marginRight: '1rem' }}>↑68°</span>
            <span style={{ color: '#0f62fe', fontWeight: 600 }}>↓52°</span>
          </span>
        </div>
      }>
        <p style={{ color: '#525252' }}>3-hour forecast slots would appear here...</p>
      </AccordionItem>
    </Accordion>
  ),
}
