interface CourseCardProps {
  title: string
  hours: string
  icon: React.ReactNode
  level: 'Básico' | 'Intermediário' | 'Avançado'
}

export default function CourseCard({
  title,
  hours,
  icon,
  level
}: CourseCardProps) {
  return (
    <div className="col-md-6 col-lg-3">
      <div className="course-card">

        {/* BADGE */}
        <span className={`course-badge ${level.toLowerCase()}`}>
          {level}
        </span>

        {/* ÍCONE */}
        <div className="course-icon">
          {icon}
        </div>

        {/* TÍTULO */}
        <h5 className="course-title">
          {title}
        </h5>

        {/* HORAS */}
        <span className="course-hours">
          {hours}
        </span>

        {/* BOTÃO */}
        <button className="btn btn-outline-purple course-btn">
          Ver trilha
        </button>

      </div>
    </div>
  )
}
