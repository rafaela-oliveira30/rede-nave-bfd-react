export default function Register() {
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-title">Criar uma Conta</h1>

        <label className="auth-label">Nome completo</label>
        <input className="auth-input" />

        <label className="auth-label">E-mail</label>
        <input className="auth-input" type="email" />

        <label className="auth-label">Telefone</label>
        <input className="auth-input" />

        <label className="auth-label">Senha</label>
        <input className="auth-input" type="password" />

        <button className="auth-btn">Criar uma conta</button>

        <a href="/login" className="auth-link">
          Já possui uma conta? Iniciar sessão
        </a>
      </div>
    </div>
  )
}
