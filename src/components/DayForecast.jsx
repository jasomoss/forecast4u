import { Accordion, AccordionItem } from '@carbon/react'
import { ForecastCard } from './ForecastCard'
import './DayForecast.scss'

export function DayForecast({ dayData, defaultOpen = false }) {
  const { day, slots } = dayData
  const temps = slots.map(s => s.temperature)
  const high = Math.max(...temps)
  const low = Math.min(...temps)

  return (
    <Accordion className="day-forecast">
      <AccordionItem
        title={
          <div className="day-forecast__header">
            <span className="day-forecast__day">{day}</span>
            <span className="day-forecast__range">
              <span className="day-forecast__high">↑{high}°</span>
              <span className="day-forecast__low">↓{low}°</span>
            </span>
          </div>
        }
        open={defaultOpen}
      >
        <div className="day-forecast__slots">
          {slots.map((slot) => (
            <ForecastCard key={slot.time} slot={slot} />
          ))}
        </div>
      </AccordionItem>
    </Accordion>
  )
}
