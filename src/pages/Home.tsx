import CourseCard from '../components/CourseCard'
import EventCard from "../components/EventCard";
import TestimonialCard from '../components/TestimonialCard'


// ÍCONES
import {
  BsWallet2,
  BsMegaphone,
  BsPeople,
  BsGraphUp
} from 'react-icons/bs'

export default function Home() {
  return (
    <>
      {/* HERO / BANNER */}
<section className="hero-section">
  <div className="container">
    <div className="row align-items-center hero-wrapper">

      {/* IMAGEM */}
      <div className="col-lg-7 pe-lg-4">
  <div className="hero-image hero-image-left">
    <img
      src="/img/imagem banner.png"
      alt="Artesanato maranhense"
    />
  </div>
</div>


      {/* TEXTO */}
      <div className="col-lg-4 hero-content">
        <h1 className="hero-title">
          Natureza, Arte, Vida,<br />
          <span className="highlight">Emancipação feminina</span>
        </h1>

        <p className="hero-text">
          Promovemos o protagonismo de mulheres através da geração de renda,
          fortalecendo a autonomia e a igualdade de gênero.
        </p>

        <button className="btn btn-purple hero-btn">
          Saiba mais
        </button>
      </div>

    </div>
  </div>
</section>


      {/* TRILHAS / CURSOS */}
      <section className="section-light">
        <div className="container text-center">
          <h2 className="section-title">
            Transforme sua Paixão em Negócio
          </h2>

          <div className="row mt-5 g-4 justify-content-center">
            <CourseCard
  title="Gestão Financeira"
  hours="20h"
  icon={<BsWallet2 />}
  level="Básico"
/>

<CourseCard
  title="Marketing Digital"
  hours="24h"
  icon={<BsMegaphone />}
  level="Intermediário"
/>

<CourseCard
  title="Liderança Comunitária"
  hours="16h"
  icon={<BsPeople />}
  level="Básico"
/>

<CourseCard
  title="Estratégias Comerciais"
  hours="20h"
  icon={<BsGraphUp />}
  level="Avançado"
/>

          </div>
        </div>
      </section>

      {/* EVENTOS */}
<section className="event-section">
  <div className="container">
    <h2 className="section-title mb-4">
      Eventos & Oficinas
    </h2>

    <div className="event-scroll">     
      
<EventCard
  title="Oficina de Artesanato Sustentável"
  date="12 de Abril"
  type="oficina"
/>

<EventCard
  title="Encontro de Mulheres Empreendedoras"
  date="25 de Abril"
  type="evento"
/>
<EventCard
  title="Marketing para Artesãs"
  date="10 de Maio"
  type="evento"
/>
<EventCard
  title="Precificação Justa"
  date="22 de Maio"
  type="oficina"
/>
    </div>
  </div>
</section>
      
      {/* HISTÓRIAS */}
<section className="stories-section">
  <div className="container">
    <h2 className="section-title text-center mb-5">
      Histórias que Inspiram
    </h2>

    <div className="row g-4 justify-content-center">
      <div className="col-md-6 col-lg-4">
        <TestimonialCard
          name="Edelmice Pereira"
          image="/img/edelmice.jpg"
          text="O artesanato transformou minha vida e me trouxe autonomia financeira."
        />
      </div>

      <div className="col-md-6 col-lg-4">
        <TestimonialCard
          name="Sabrina Alves"
          image="/img/sabrina.jpg"
          text="Hoje consigo viver do que faço com minhas próprias mãos."
        />
      </div>
    </div>
  </div>
</section>
    </>
  )
}
