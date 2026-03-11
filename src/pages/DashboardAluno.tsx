import {
  Home,
  Calendar,
  ClipboardList,
  CheckSquare,
  HelpCircle,
  BookOpen,
  User,
  Award,
  Bell,
  Menu
} from "lucide-react"

import { useState } from "react"

export default function DashboardAluno() {
  const [open,setOpen] = useState(false)

  return (
  
  <div className={`aluno-layout ${open ? "open" : ""}`}>
  
  <button 
  className="menu-btn"
  onClick={()=>setOpen(!open)}
  >
  ☰
  </button>

      {/* SIDEBAR */}

      <aside className="sidebar">

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
        >
          <Menu size={22}/>
        </button>

        <div className="avatar"></div>

        <nav className="menu">

          <a href="#"><Home size={20}/> <span>Início</span></a>

          <a href="#"><BookOpen size={20}/> <span>Trilhas</span></a>

          <a href="#"><Calendar size={20}/> <span>Eventos</span></a>

          <a href="#"><ClipboardList size={20}/> <span>Atividades</span></a>

          <a href="#"><CheckSquare size={20}/> <span>Tarefas</span></a>

          <a href="#"><Award size={20}/> <span>Certificados</span></a>

          <a href="#"><User size={20}/> <span>Perfil</span></a>

        </nav>

        <HelpCircle className="help" />

      </aside>

      {/* CONTEÚDO */}

      <main className="content">

        <header className="topbar">

          <div>
            <h1>Olá, Rafaela 👋</h1>
            <p>Continue aprendendo hoje</p>
          </div>

          <Bell />

        </header>


        {/* ESTATÍSTICAS */}

        <section className="stats">

          <div className="stat-card">
            <h3>Trilhas</h3>
            <strong>6</strong>
          </div>

          <div className="stat-card">
            <h3>Horas estudadas</h3>
            <strong>42h</strong>
          </div>

          <div className="stat-card">
            <h3>Certificados</h3>
            <strong>3</strong>
          </div>

          <div className="stat-card">
            <h3>Tarefas</h3>
            <strong>8</strong>
          </div>

        </section>


        {/* TRILHAS */}

        <section className="trilhas">

          <h2>Minhas Trilhas</h2>

          <div className="trilhas-grid">

            <div className="trilha-card">

              <div>
                <h3>Gestão Financeira</h3>
                <span>20h • João Batista</span>

                <div className="progress">
                  <div className="bar" style={{width:"60%"}}></div>
                </div>
              </div>

            </div>

            <div className="trilha-card">

              <div>
                <h3>Empreendedorismo</h3>
                <span>15h • Carla Souza</span>

                <div className="progress">
                  <div className="bar" style={{width:"30%"}}></div>
                </div>
              </div>

            </div>

            <div className="trilha-card">

              <div>
                <h3>Marketing Digital</h3>
                <span>18h • Rafael Costa</span>

                <div className="progress">
                  <div className="bar" style={{width:"80%"}}></div>
                </div>
              </div>

            </div>

          </div>

        </section>


        {/* EVENTOS */}

        <section className="eventos">

          <h2>Próximos Eventos</h2>

          <div className="evento-card">

            <Calendar size={20}/>

            <div>
              <strong>Oficina de Artesanato</strong>
              <p>12 Maio • 14h</p>
            </div>

          </div>

        </section>

      </main>

    </div>
  )
}