import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    login()
    navigate('/aluno')
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-title">Login do Curso</h1>

        <form onSubmit={handleLogin} className="auth-form">
          <label>Email</label>
          <input className="auth-input" type="email" />

          <label>Senha</label>
          <input className="auth-input" type="password" />

          <div className="auth-remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Lembrar de mim</label>
          </div>

          <button className="auth-btn" type="submit">
            Entrar
          </button>

          <p className="auth-link">
            <Link to="/forgot-password">Esqueceu a senha?</Link>
          </p>

          <p className="auth-link">
            Não tem uma conta? <Link to="/register">Registrar-se</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
