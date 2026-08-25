<template>
  <section id="nosotros" class="section about-section">
    <div class="container">
      <div class="about-grid">
        <!-- Left Visual / Corporate Photography & Card -->
        <div class="about-visuals">
          <!-- Corporate Photography Box -->
          <div class="corporate-photo-container">
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80" 
              alt="Consultoría contable y contratación de personal" 
              class="corporate-team-img"
            />
            <div class="photo-overlay-badge">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fbbf24" stroke-width="2.3">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>Consultoría y Contratación al Día</span>
            </div>
          </div>

          <div class="about-main-card">
            <div class="badge-row">
              <span class="glass-badge badge-coffee">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <span>Firma Certificada y de Confianza</span>
              </span>
            </div>

            <h3 class="about-card-title">
              Impulsamos la estabilidad fiscal y el talento de tu empresa
            </h3>
            <p class="about-card-text">
              Combinamos la rigurosidad técnica de la <strong>consultoría contable y fiscal</strong> con soluciones ágiles para la <strong>atracción, selección y contratación formal de colaboradores</strong>.
            </p>

            <!-- Stats Grid -->
            <div class="about-stats-grid">
              <div class="stat-box">
                <span class="stat-number text-gradient-coffee">+10</span>
                <span class="stat-label">Años de Trayectoria</span>
              </div>
              <div class="stat-box">
                <span class="stat-number text-gradient-gold">100%</span>
                <span class="stat-label">Opinión SAT Positiva</span>
              </div>
              <div class="stat-box">
                <span class="stat-number text-gradient-coffee">+450</span>
                <span class="stat-label">Empresas Asesoradas</span>
              </div>
              <div class="stat-box">
                <span class="stat-number text-gradient-gold">+1,200</span>
                <span class="stat-label">Nóminas & Contratos</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Content & Value Pillars -->
        <div class="about-content">
          <div class="section-tag">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
            <span>Por qué elegirnos</span>
          </div>

          <h2 class="section-title">
            Tu tranquilidad fiscal y <span class="text-gradient">laboral en manos expertas</span>
          </h2>

          <p class="about-lead">
            Olvídate del estrés con el SAT y los riesgos legales al incorporar personal. Te brindamos acompañamiento 1 a 1 para blindar tu contabilidad y asegurar contrataciones sólidas.
          </p>

          <div class="pillars-list">
            <div class="pillar-item">
              <div class="pillar-icon bg-yellow">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#78350f" stroke-width="2.2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <div class="pillar-info">
                <h4>Consultoría Fiscal y Cero Multas SAT</h4>
                <p>Monitoreamos tu estatus tributario, presentamos declaraciones a tiempo y aseguramos tu Opinión 32-D positiva.</p>
              </div>
            </div>

            <div class="pillar-item">
              <div class="pillar-icon bg-coffee">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#92400e" stroke-width="2.2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                </svg>
              </div>
              <div class="pillar-info">
                <h4>Atracción de Talento y Contratación Legal</h4>
                <p>Evaluamos candidatos idóneos y formalizamos contratos laborales bajo la Ley Federal del Trabajo para proteger a tu empresa.</p>
              </div>
            </div>

            <div class="pillar-item">
              <div class="pillar-icon bg-black">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fbbf24" stroke-width="2.2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </div>
              <div class="pillar-info">
                <h4>Maquila de Nóminas y Trámites IMSS</h4>
                <p>Timbrado puntual de recibos CFDI 4.0, altas/bajas en IDSE y emisión de pagos SIPARE sin contratiempos.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  position: relative;
  background: #ffffff;
  padding: 80px 0;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 52px;
  align-items: center;
}

.about-visuals {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.corporate-photo-container {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.06);
}

.corporate-team-img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  display: block;
}

.photo-overlay-badge {
  position: absolute;
  bottom: 14px;
  right: 14px;
  background: rgba(9, 9, 11, 0.88);
  color: #ffffff;
  padding: 8px 14px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.about-main-card {
  padding: 36px;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 24px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.05);
}

.badge-row {
  margin-bottom: 20px;
}

.about-card-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: #09090b;
  margin-bottom: 16px;
  line-height: 1.25;
}

.about-card-text {
  font-size: 0.94rem;
  color: #52525b;
  line-height: 1.65;
  margin-bottom: 28px;
}

.about-stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}

.stat-box {
  background: #fbfbfb;
  padding: 16px;
  border-radius: 14px;
  border: 1px solid rgba(0, 0, 0, 0.04);
}

.stat-number {
  font-family: var(--font-heading);
  font-size: 1.8rem;
  font-weight: 900;
  display: block;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 0.78rem;
  color: #71717a;
  font-weight: 600;
}

.about-lead {
  font-size: 1.05rem;
  color: #52525b;
  line-height: 1.6;
  margin-bottom: 28px;
}

.pillars-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pillar-item {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 18px 20px;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.02);
}

.pillar-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pillar-icon.bg-yellow {
  background: #fef3c7;
}

.pillar-icon.bg-coffee {
  background: #ffedd5;
}

.pillar-icon.bg-black {
  background: #18181b;
}

.pillar-info h4 {
  font-size: 1.02rem;
  font-weight: 800;
  color: #09090b;
  margin-bottom: 4px;
}

.pillar-info p {
  font-size: 0.86rem;
  color: #71717a;
  line-height: 1.45;
  margin: 0;
}

@media (max-width: 992px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}
</style>
