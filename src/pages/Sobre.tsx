export default function Sobre() {
  return (
    <div className="container py-5 about-page">

      {/* ===== HERO ===== */}
      <section className="about-hero py-5">
  <div className="row align-items-center gy-4">

    {/* TEXTO */}
    <div className="col-lg-6">

      <span className="badge bg-light text-purple mb-3">
        Empoderamento Feminino
      </span>

      <h1 className="text-purple fw-bold mb-3">
        Transformando vidas através do protagonismo feminino
      </h1>

      <p className="lead">
        A Rede NAVE – Natureza, Arte, Vida e Emancipação Feminina é uma
        organização sem fins lucrativos fundada em 2007, dedicada ao
        fortalecimento de mulheres por meio do empreendedorismo,
        cultura e geração de renda.
      </p>

      <p className="text-muted">
        Atuamos em comunidades promovendo autonomia econômica,
        inclusão social e oportunidades para mulheres em situação
        de vulnerabilidade.
      </p>

      <div className="mt-4">
        <button className="btn btn-purple me-3">
          Conheça nossa história
        </button>
        </div>
    </div>

    {/* IMAGEM */}
    <div className="col-lg-6 text-center">

      <img
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
        alt="Mulheres trabalhando em projeto social"
        className="img-fluid shadow-lg"
        style={{
          maxWidth: "480px",
          borderRadius: "20px"
        }}
      />

    </div>

  </div>
</section>

      {/* ===== MISSÃO | VISÃO | VALORES ===== */}
      <section className="about-values">
        <h2 className="section-title text-center mb-5">
          Nossa Missão, Visão & Valores
        </h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="value-card h-100">
              <h5>Missão</h5>
              <p>
                Contribuir para o protagonismo feminino por meio do
                empreendedorismo e da geração de renda.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="value-card h-100">
              <h5>Visão</h5>
              <p>
                Garantir que todas as mulheres tenham acesso à renda,
                autonomia financeira e liberdade econômica.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="value-card h-100">
              <h5>Valores</h5>
              <p>
                Ética, cidadania, transparência, respeito à diversidade,
                empoderamento feminino e inclusão social.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== IMPACTO ===== */}
      <section className="about-impact">
        <h2 className="section-title text-center mb-5">
          Nosso Impacto
        </h2>

        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="impact-card">
              <strong>18+</strong>
              <span>Anos de atuação</span>
            </div>
          </div>

          <div className="col-md-4">
            <div className="impact-card">
              <strong>5.000+</strong>
              <span>Mulheres impactadas</span>
            </div>
          </div>

          <div className="col-md-4">
            <div className="impact-card">
              <strong>120+</strong>
              <span>Projetos realizados</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="about-cta text-center">
        <h3 className="fw-bold mb-3">
          Junte-se à Rede Nave
        </h3>

        <p className="mb-4">
          Faça parte de uma rede que transforma vidas por meio do
          empreendedorismo feminino e da economia criativa.
        </p>

        <button className="btn btn-purple btn-lg">
          Apoie nossa causa
        </button>
      </section>

    </div>
  )
}
