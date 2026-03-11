interface TestimonialCardProps {
  name: string
  image?: string
  text: string
}

export default function TestimonialCard({
  name,
  image,
  text
}: TestimonialCardProps) {

  const defaultAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=d8a7b1&color=ffffff&size=150`

  return (
    <div className="testimonial-card">
      <img
        src={image || defaultAvatar}
        alt={name}
        onError={(e) => {
          e.currentTarget.src = defaultAvatar
        }}
      />

      <p className="testimonial-text">“{text}”</p>

      <h6 className="testimonial-name">{name}</h6>
    </div>
  )
}