import { useState } from 'react'

interface EventItem {
  id: number
  title: string
  description: string
  day: number
  month: number
  year: number
}

export default function Eventos() {
  const today = new Date()

  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [currentYear, setCurrentYear] = useState(today.getFullYear())

  const events: EventItem[] = [
  // 2025
  {
    id: 1,
    title: 'Estratégias de Vendas',
    description:
      'Aprenda como aumentar suas vendas com estratégias práticas.',
    day: 25,
    month: 10, // Novembro
    year: 2025
  },
  {
    id: 2,
    title: 'Marketing Digital',
    description:
      'Comunicação estratégica para fortalecer seu negócio.',
    day: 3,
    month: 11, // Dezembro
    year: 2025
  },

  // 2026
  {
    id: 3,
    title: 'Planejamento Financeiro para Artesãs',
    description:
      'Organização financeira para crescimento sustentável.',
    day: 15,
    month: 0, // Janeiro
    year: 2026
  },
  {
    id: 4,
    title: 'Branding e Identidade Visual',
    description:
      'Construa uma marca forte para o seu negócio artesanal.',
    day: 20,
    month: 1, // Fevereiro
    year: 2026
  },
  {
    id: 5,
    title: 'Precificação Justa',
    description:
      'Aprenda a precificar seu produto valorizando seu trabalho.',
    day: 21,
    month: 2, // Março
    year: 2026
  },
  {
    id: 6,
    title: 'Empreendedorismo Feminino',
    description:
      'Troca de experiências e fortalecimento de redes.',
    day: 10,
    month: 2, // MArço
    year: 2026
  },
  {
    id: 7,
    title: 'Evento Adote um Filhote',
    description:
      'Feira de Adoção.',
    day: 10,
    month: 1, // Fevereiro
    year: 2026
  },
  {
    id: 8,
    title: 'Mini Curso Artes Regionais',
    description:
      'Mini Curso.',
    day: 18,
    month: 3, // Abril
    year: 2026
  }
]

  /* EVENTOS VISÍVEIS PELO MÊS */
  const visibleEvents = events.filter(
    (event) =>
      event.year === currentYear &&
      event.month === currentMonth
  )

  /* VERIFICA SE É PRÓXIMO EVENTO */
  const isUpcoming = (event: EventItem) => {
    const eventDate = new Date(
      event.year,
      event.month,
      event.day
    )
    return eventDate >= today
  }

  /* CALENDÁRIO */
  const daysInMonth = new Date(
    currentYear,
    currentMonth + 1,
    0
  ).getDate()

  const firstDayOfMonth = new Date(
    currentYear,
    currentMonth,
    1
  ).getDay()

  const monthNames = [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro'
  ]

  const changeMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (currentMonth === 0) {
        setCurrentMonth(11)
        setCurrentYear((y) => y - 1)
      } else {
        setCurrentMonth((m) => m - 1)
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0)
        setCurrentYear((y) => y + 1)
      } else {
        setCurrentMonth((m) => m + 1)
      }
    }
  }

  return (
    <div className="container py-5 event-page">
      {/* HEADER */}
      <div className="text-center mb-5">
        <h1 className="text-purple fw-bold">
          Agenda e Eventos
        </h1>
        <p className="text-muted">
          Uma rede, arte e vivências para o empreendedorismo feminino.
        </p>
      </div>

      <div className="event-layout">
        {/* LISTA DE EVENTOS */}
        <div className="event-list">
          <h4 className="mb-4 fw-semibold">
            Próximos Eventos
          </h4>

          {visibleEvents.length === 0 && (
            <p className="text-muted">
              Nenhum evento neste mês.
            </p>
          )}

          {visibleEvents.map((event) => (
            <div
              key={event.id}
              className={`event-item ${
                isUpcoming(event) ? 'highlight' : ''
              }`}
            >
              <div className="event-date">
                <strong>{event.day}</strong>
                <span>
                  {monthNames[event.month].slice(0, 3).toUpperCase()}
                </span>
              </div>

              <div className="event-content">
                <h5>{event.title}</h5>
                <p>{event.description}</p>
              </div>

              <button className="btn btn-outline-purple">
                Inscrever-se
              </button>
            </div>
          ))}
        </div>

        {/* CALENDÁRIO */}
        <aside className="event-calendar">
          <div className="calendar-header">
            <button onClick={() => changeMonth('prev')}>
              ‹
            </button>

            <strong>
              {monthNames[currentMonth]} {currentYear}
            </strong>

            <button onClick={() => changeMonth('next')}>
              ›
            </button>
          </div>

          <div className="calendar-grid">
            {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(
              (day) => (
                <span key={day} className="calendar-week">
                  {day}
                </span>
              )
            )}

            {Array.from({ length: firstDayOfMonth }).map(
              (_, i) => (
                <span key={`empty-${i}`} />
              )
            )}

            {Array.from({ length: daysInMonth }).map(
              (_, i) => {
                const day = i + 1
                const hasEvent = events.some(
                  (event) =>
                    event.day === day &&
                    event.month === currentMonth &&
                    event.year === currentYear
                )

                return (
                  <span
                    key={day}
                    className={hasEvent ? 'active' : ''}
                  >
                    {day}
                  </span>
                )
              }
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
