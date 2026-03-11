import CourseCard from '../components/CourseCard'

import {
  BsWallet2,
  BsMegaphone,
  BsPeople,
  BsChatDots,
  BsStar,
  BsClipboardCheck
} from 'react-icons/bs'

export default function Trilhas() {
  return (
    <div className="container py-5">
      <h1 className="mb-4 text-purple">Trilhas de Aprendizado</h1>
      <p className="mb-5">
        Capacitações voltadas para o fortalecimento de mulheres empreendedoras.
      </p>

      <div className="row g-4">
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
          title="Empreendedorismo Social"
          hours="18h"
          icon={<BsPeople />}
          level="Básico"
        />

        <CourseCard
          title="Comunicação e Vendas"
          hours="16h"
          icon={<BsChatDots />}
          level="Intermediário"
        />

        <CourseCard
          title="Liderança Feminina"
          hours="20h"
          icon={<BsStar />}
          level="Avançado"
        />

        <CourseCard
          title="Planejamento de Negócios"
          hours="22h"
          icon={<BsClipboardCheck />}
          level="Avançado"
        />
      </div>
    </div>
  )
}
