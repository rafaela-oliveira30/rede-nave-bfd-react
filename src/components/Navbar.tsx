import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        {/* LOGO */}
        <Link className="navbar-brand" to="/">
          <img
            src="/img/logo_nave 1.png"
            alt="Rede Nave"
            className="navbar-logo"
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-3">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Início
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/trilhas">
                Trilhas
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/eventos">
                Eventos
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/sobre">
                Sobre
              </Link>
            </li>

            {/* BOTÃO LOGIN */}
            <li className="nav-item">
              <Link to="/login" className="btn btn-purple">
                Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
