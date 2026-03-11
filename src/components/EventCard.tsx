import { BsCalendarEvent } from 'react-icons/bs'

interface EventCardProps {
  title: string
  date: string
  type: 'oficina' | 'evento'
}

export default function EventCard({ title, date, type }: EventCardProps) {
  return (
    <div className="event-card">
      <span className={`event-badge ${type}`}>
        {type === 'oficina' ? 'OFICINA' : 'EVENTO'}
      </span>

      <div className="event-row">
        <div className="event-icon">
          <BsCalendarEvent />
        </div>

        <div className="event-text">
          <h5>{title}</h5>
          <p>{date}</p>
        </div>
      </div>

      <button className="btn btn-outline-purple">
        Inscreva-se
      </button>
    </div>
  )
}
