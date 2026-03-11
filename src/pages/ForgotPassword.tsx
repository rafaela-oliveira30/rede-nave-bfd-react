export default function ForgotPassword() {
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-title">Redefinir senha</h1>

        <label className="auth-label">Email</label>
        <input className="auth-input" type="email" />

        <button className="auth-btn">Enviar</button>

        <a href="/register" className="auth-link">
          Não tem uma conta? Registrar-se
        </a>
      </div>
    </div>
  )
}
