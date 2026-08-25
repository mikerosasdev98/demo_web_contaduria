<template>
  <section id="inicio" class="hero-gradient-wrapper">
    <!-- Background Image with Multi-Tone Gradient Overlay -->
    <div class="hero-bg-media">
      <img 
        src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1920&q=80" 
        alt="Consultoría Contable y Contratación Corporativa" 
        class="hero-bg-img"
      />
      <div class="hero-gradient-overlay"></div>
    </div>

    <div class="container hero-content-container">
      <div class="hero-main-layout">
        <!-- Left Content Column -->
        <div class="hero-text-col">
          <!-- Glass Tag -->
          <div class="hero-glass-tag">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#fbbf24" stroke-width="2.3">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span>CONSULTORÍA CONTABLE, FISCAL Y CONTRATACIÓN</span>
          </div>

          <!-- Main Title -->
          <h1 class="hero-headline">
            Consultoría Contable Integral y <span class="text-gold-accent">Contratación de Personal</span>
          </h1>

          <!-- Subtitle -->
          <p class="hero-lead">
            Brindamos certidumbre fiscal ante el SAT, cálculo puntual de nóminas y soluciones ágiles para la atracción, selección y contratación legal de tus colaboradores.
          </p>

          <!-- Dual Pill CTA Buttons (SIPCEC Style) -->
          <div class="hero-pill-actions">
            <a href="#servicios" class="pill-btn btn-pill-white">
              <span>Nuestros Servicios</span>
            </a>

            <a href="#cotizador" class="pill-btn btn-pill-dark">
              <span>Precios & Cotizador</span>
            </a>
          </div>

          <!-- Value Trust Checklist -->
          <div class="hero-checks-glass">
            <div class="glass-check-item">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fbbf24" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Consultoría SAT 1 a 1</span>
            </div>
            <div class="glass-check-item">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fbbf24" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Contratación Formal LFT</span>
            </div>
            <div class="glass-check-item">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fbbf24" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Nóminas & IMSS al Día</span>
            </div>
          </div>

          <!-- Corporate Trust Avatars -->
          <div class="corporate-trust-glass">
            <div class="avatar-group">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="Cliente corporativo" class="stack-avatar" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80" alt="Cliente corporativo" class="stack-avatar" />
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80" alt="Cliente corporativo" class="stack-avatar" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80" alt="Cliente corporativo" class="stack-avatar" />
            </div>
            <div class="trust-stack-text">
              <strong>+1,000 empresas y profesionales</strong>
              <span>respaldan su contabilidad y reclutamiento con nosotros</span>
            </div>
          </div>
        </div>

        <!-- Right Side: Floating Interactive Glass Card -->
        <div class="hero-visual-card-col">
          <div class="hero-floating-glass-card">
            <div class="glass-card-header">
              <div class="card-status-dot"></div>
              <span class="card-header-title">Panel Fiscal & Contratación</span>
              <span class="card-header-badge">En Tiempo Real</span>
            </div>

            <!-- Price Highlight Box -->
            <div class="hero-price-box">
              <span class="price-box-label">Planes Integrales Desde</span>
              <div class="price-box-val">
                <span class="curr">$</span>
                <span class="num">5,000</span>
                <span class="period">MXN/mes</span>
              </div>
              <p class="price-box-sub">Incluye consultoría fiscal 1 a 1, nómina timbrada, gestión IMSS y asesoría en contratación</p>
            </div>

            <!-- Mini Indicators -->
            <div class="hero-mini-indicators">
              <div class="mini-ind-row">
                <div class="ind-icon-box">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#78350f" stroke-width="2.2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <div class="ind-text">
                  <strong>Consultoría SAT & Opinión 32-D</strong>
                  <span>Declaraciones al día sin multas</span>
                </div>
                <span class="ind-pill pill-gold">Positiva</span>
              </div>

              <div class="mini-ind-row">
                <div class="ind-icon-box">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#78350f" stroke-width="2.2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                  </svg>
                </div>
                <div class="ind-text">
                  <strong>Contratación & Nómina IMSS</strong>
                  <span>Contratos formales y altas IDSE</span>
                </div>
                <span class="ind-pill pill-coffee">Activo</span>
              </div>
            </div>

            <a href="#cotizador" class="hero-card-btn">
              <span>Personalizar Mi Cotización</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Smooth Organic Wave Divider -->
    <div class="hero-bottom-wave">
      <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
        <path d="M0,32L60,42.7C120,53,240,75,360,80C480,85,600,75,720,64C840,53,960,43,1080,42.7C1200,43,1320,53,1380,58.7L1440,64L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z" fill="#ffffff"></path>
      </svg>
    </div>
  </section>
</template>

<style scoped>
.hero-gradient-wrapper {
  position: relative;
  min-height: 100vh;
  padding-top: 140px;
  padding-bottom: 120px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #09090b;
}

/* Background image & gradient overlay */
.hero-bg-media {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.hero-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: brightness(0.65);
}

.hero-gradient-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, 
    rgba(9, 9, 11, 0.94) 0%, 
    rgba(24, 24, 27, 0.86) 42%, 
    rgba(120, 53, 15, 0.82) 85%, 
    rgba(180, 83, 9, 0.88) 100%
  );
}

.hero-content-container {
  position: relative;
  z-index: 2;
  width: 100%;
}

.hero-main-layout {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 48px;
  align-items: center;
}

/* Left Column */
.hero-glass-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-full);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #fbbf24;
  margin-bottom: 22px;
}

.hero-headline {
  font-family: var(--font-heading);
  font-size: clamp(2.4rem, 4.2vw, 3.8rem);
  font-weight: 900;
  line-height: 1.12;
  letter-spacing: -0.03em;
  color: #ffffff;
  margin-bottom: 20px;
}

.text-gold-accent {
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 60%, #fef3c7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-lead {
  font-size: 1.1rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 32px;
  max-width: 580px;
}

/* Dual Pill Action Buttons (SIPCEC Style) */
.hero-pill-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 32px;
}

.pill-btn {
  padding: 14px 32px;
  border-radius: var(--radius-full);
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 800;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.btn-pill-white {
  background: #ffffff;
  color: #78350f;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}

.btn-pill-white:hover {
  background: #fbbf24;
  color: #09090b;
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(251, 191, 36, 0.35);
}

.btn-pill-dark {
  background: rgba(9, 9, 11, 0.7);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
}

.btn-pill-dark:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: #ffffff;
  transform: translateY(-2px);
}

/* Value checklist */
.hero-checks-glass {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 28px;
}

.glass-check-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.9);
}

/* Corporate trust stack */
.corporate-trust-glass {
  display: flex;
  align-items: center;
  gap: 14px;
}

.avatar-group {
  display: flex;
  align-items: center;
}

.stack-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #ffffff;
  margin-left: -10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.stack-avatar:first-child {
  margin-left: 0;
}

.trust-stack-text {
  display: flex;
  flex-direction: column;
}

.trust-stack-text strong {
  font-size: 0.88rem;
  color: #ffffff;
  font-weight: 800;
}

.trust-stack-text span {
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.75);
}

/* Right Card */
.hero-floating-glass-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 24px;
  padding: 32px;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.35);
}

.glass-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 22px;
}

.card-status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #f59e0b;
  box-shadow: 0 0 10px #f59e0b;
}

.card-header-title {
  font-weight: 800;
  font-size: 0.9rem;
  color: #09090b;
}

.card-header-badge {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 8px;
  background: #fef3c7;
  color: #78350f;
  border-radius: var(--radius-full);
}

.hero-price-box {
  background: #18181b;
  border-radius: 18px;
  padding: 24px;
  color: #ffffff;
  text-align: center;
  margin-bottom: 20px;
}

.price-box-label {
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #a1a1aa;
  display: block;
  margin-bottom: 6px;
}

.price-box-val {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 4px;
  margin-bottom: 6px;
}

.curr {
  font-size: 1.6rem;
  font-weight: 800;
  color: #fbbf24;
}

.num {
  font-family: var(--font-heading);
  font-size: 2.5rem;
  font-weight: 900;
  color: #fbbf24;
}

.period {
  font-size: 0.85rem;
  color: #a1a1aa;
}

.price-box-sub {
  font-size: 0.75rem;
  color: #a1a1aa;
  line-height: 1.4;
}

.hero-mini-indicators {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.mini-ind-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: #fbfbfb;
  border-radius: 14px;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.ind-icon-box {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #fef3c7;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ind-text {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.ind-text strong {
  font-size: 0.84rem;
  color: #09090b;
}

.ind-text span {
  font-size: 0.74rem;
  color: #71717a;
}

.ind-pill {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--radius-full);
}

.pill-gold {
  background: #fef3c7;
  color: #78350f;
}

.pill-coffee {
  background: #ffedd5;
  color: #92400e;
}

.hero-card-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 14px;
  background: #09090b;
  color: #ffffff;
  border-radius: 14px;
  text-decoration: none;
  font-weight: 800;
  font-size: 0.92rem;
  transition: all var(--transition-fast);
}

.hero-card-btn:hover {
  background: #18181b;
  color: #fbbf24;
}

/* Bottom Wave Divider */
.hero-bottom-wave {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  line-height: 0;
  z-index: 1;
}

.hero-bottom-wave svg {
  width: 100%;
  height: 70px;
  display: block;
}

@media (max-width: 992px) {
  .hero-main-layout {
    grid-template-columns: 1fr;
  }
  .hero-floating-glass-card {
    margin-top: 20px;
  }
}
</style>
