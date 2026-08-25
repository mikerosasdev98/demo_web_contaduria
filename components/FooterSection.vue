<template>
  <footer class="footer-wrapper">
    <div class="container">
      <div class="footer-top-grid">
        <!-- Col 1: Brand Info Placeholder -->
        <div class="footer-col brand-col">
          <div class="footer-logo">
            <div class="logo-icon-glass">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3">
                <rect x="2" y="4" width="20" height="16" rx="4"></rect>
                <path d="M7 15h0M7 9h0M12 9h5M12 15h5"></path>
              </svg>
            </div>
            <div class="brand-info">
              <span class="brand-title">TU LOGO Y NOMBRE AQUÍ</span>
            </div>
          </div>
          <p class="footer-about-text">
            Firma especializada en consultoría contable, cumplimiento fiscal ante el SAT, cálculo de nóminas y atracción de talento profesional para empresas en México.
          </p>
          <div class="footer-badges-row">
            <span class="footer-badge">SAT & IMSS 100% al Día</span>
            <span class="footer-badge">Atención Directa 1 a 1</span>
          </div>
        </div>

        <!-- Col 2: Navigation Links -->
        <div class="footer-col">
          <h4 class="footer-heading">Navegación</h4>
          <ul class="footer-links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#servicios">Servicios Contables</a></li>
            <li><a href="#cotizador">Precios & Cotizador</a></li>
            <li><a href="#nosotros">Acerca de Nosotros</a></li>
            <li><a href="#faq">Preguntas Frecuentes</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>

        <!-- Col 3: Services Summary -->
        <div class="footer-col">
          <h4 class="footer-heading">Especialidades</h4>
          <ul class="footer-links">
            <li><span>Declaraciones SAT Mensuales & Anuales</span></li>
            <li><span>Reclutamiento & Contratación Laboral</span></li>
            <li><span>Maquila y Timbrado de Nóminas CFDI 4.0</span></li>
            <li><span>Régimen RESICO y Personas Morales</span></li>
            <li><span>Blindaje Fiscal y Auditorías Preventivas</span></li>
          </ul>
        </div>

        <!-- Col 4: Direct Contact -->
        <div class="footer-col contact-col">
          <h4 class="footer-heading">Atención al Cliente</h4>
          <div class="footer-contact-items">
            <a href="https://wa.me/527715671179" target="_blank" class="footer-contact-link">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z"/>
              </svg>
              <span>WhatsApp: +52 771 567 1179</span>
            </a>
            <div class="footer-contact-text">
              <span>Luce Gutiérrez - Asesoría Directa</span>
            </div>
            <div class="footer-contact-text">
              <span>Horario: Lunes a Viernes 9:00 a 19:00 hrs</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <p class="copyright">
          &copy; {{ new Date().getFullYear() }} <strong>Gutiérrez & Asociados</strong>. Todos los derechos reservados.
        </p>
        <div class="footer-legal-links">
          <a href="#contacto">Aviso de Privacidad</a>
          <span>•</span>
          <a href="#contacto">Términos de Servicio</a>
          <span>•</span>
          <a href="#cotizador">Cotización en Línea</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-wrapper {
  background: #09090b;
  color: #a1a1aa;
  padding: 72px 0 30px 0;
  position: relative;
  z-index: 1;
}

.footer-top-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.8fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 50px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.logo-icon-glass {
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  background: #18181b;
  color: #fbbf24;
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-info {
  display: flex;
  flex-direction: column;
}

.brand-title {
  font-family: var(--font-heading);
  font-weight: 900;
  font-size: 1.05rem;
  color: #ffffff;
}

.brand-tag {
  font-size: 0.68rem;
  font-weight: 700;
  color: #fbbf24;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.footer-about-text {
  font-size: 0.88rem;
  color: #a1a1aa;
  line-height: 1.6;
  margin-bottom: 18px;
}

.footer-badges-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.footer-badge {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 10px;
  background: #18181b;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-full);
  color: #f4f4f5;
}

.footer-heading {
  font-size: 1rem;
  font-weight: 800;
  margin-bottom: 18px;
  color: #ffffff;
}

.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-links a, .footer-links span {
  color: #a1a1aa;
  text-decoration: none;
  font-size: 0.88rem;
  transition: all 0.2s ease;
}

.footer-links a:hover {
  color: #fbbf24;
  transform: translateX(3px);
  display: inline-block;
}

.footer-contact-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-contact-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #fbbf24;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.9rem;
}

.footer-contact-text {
  font-size: 0.82rem;
  color: #71717a;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  flex-wrap: wrap;
  gap: 16px;
}

.copyright {
  font-size: 0.82rem;
  color: #71717a;
}

.copyright strong {
  color: #ffffff;
}

.footer-legal-links {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.82rem;
}

.footer-legal-links a {
  color: #71717a;
  text-decoration: none;
}

.footer-legal-links a:hover {
  color: #ffffff;
}

@media (max-width: 992px) {
  .footer-top-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 600px) {
  .footer-top-grid {
    grid-template-columns: 1fr;
  }
  .footer-bottom {
    flex-direction: column;
    text-align: center;
    justify-content: center;
  }
}
</style>
