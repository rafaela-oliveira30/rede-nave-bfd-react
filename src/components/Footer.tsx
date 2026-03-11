import { Link } from "react-router-dom"
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container py-5">
        <div className="row gy-4">

          {/* LOGO / DESCRIÇÃO */}
          <div className="col-md-4">
            <h5 className="fw-bold text-white">REDE NAVE</h5>

            <p className="text-light mt-3">
              Promovemos o protagonismo de mulheres através da geração de renda,
              cultura, arte e sustentabilidade.
            </p>
          </div>

          {/* LINKS */}
          <div className="col-md-2">
            <h6 className="text-white">Navegue</h6>

            <ul className="list-unstyled mt-3">
              <li>
                <Link to="/" className="footer-link">Início</Link>
              </li>

              <li>
                <Link to="/trilhas" className="footer-link">Trilhas</Link>
              </li>

              <li>
                <Link to="/eventos" className="footer-link">Eventos</Link>
              </li>

              <li>
                <Link to="/sobre" className="footer-link">Sobre</Link>
              </li>
            </ul>
          </div>

          {/* CONTATO */}
          <div className="col-md-3">
            <h6 className="text-white">Contato</h6>

            <ul className="list-unstyled mt-3 text-light">
              <li>contato@redenave.org</li>
              <li>(21) 99999-9999</li>
              <li>Rio de Janeiro - RJ</li>
            </ul>
          </div>

          {/* REDES SOCIAIS */}
          <div className="col-md-3">
            <h6 className="text-white">Redes Sociais</h6>

            <div className="d-flex gap-3 mt-3">

              <a
                href="#"
                className="social-icon"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="social-icon"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>

              <a
                href="#"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

            </div>
          </div>

        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom text-center py-3">
        <small>
          © {new Date().getFullYear()} Rede Nave. Todos os direitos reservados.
        </small>
      </div>
    </footer>
  )
}