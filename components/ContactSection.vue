<template>
  <section id="contacto" class="section contact-section">
    <div class="container">
      <div class="contact-grid">
        <!-- Contact Information Panel -->
        <div class="contact-info-panel">
          <div class="section-tag">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span>Canales Oficiales</span>
          </div>

          <h2 class="contact-panel-title">
            Inicia tu Asesoría <span class="text-gradient">con Luce Gutiérrez</span>
          </h2>
          <p class="contact-panel-desc">
            Cuéntanos sobre tu negocio o el personal que requieres contratar. Recibe un diagnóstico preliminar sin compromiso.
          </p>

          <!-- Contact items -->
          <div class="contact-cards-list">
            <a href="https://wa.me/527715671179" target="_blank" class="contact-link-card">
              <div class="contact-card-icon icon-whatsapp">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z"/>
                </svg>
              </div>
              <div class="contact-card-info">
                <span class="contact-card-label">WhatsApp Directo</span>
                <strong class="contact-card-val">+52 771 567 1179</strong>
              </div>
            </a>

            <div class="contact-link-card">
              <div class="contact-card-icon icon-mail">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#78350f" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div class="contact-card-info">
                <span class="contact-card-label">Correo Electrónico</span>
                <strong class="contact-card-val">contacto@gutierrezyasociados.mx</strong>
              </div>
            </div>

            <div class="contact-link-card">
              <div class="contact-card-icon icon-time">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#09090b" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div class="contact-card-info">
                <span class="contact-card-label">Horario de Atención</span>
                <strong class="contact-card-val">Lunes a Viernes: 9:00 AM - 7:00 PM</strong>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="contact-form-panel">
          <h3 class="form-title">Envíanos un Mensaje</h3>
          <p class="form-desc">Completa los datos para enlazar directamente con nuestro equipo.</p>

          <form @submit.prevent="handleSubmit" class="glass-form">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Nombre Completo *</label>
                <input 
                  type="text" 
                  v-model="form.name" 
                  required 
                  class="glass-input" 
                  placeholder="Ej. Roberto Sánchez"
                />
              </div>

              <div class="form-group">
                <label class="form-label">Teléfono / WhatsApp *</label>
                <input 
                  type="tel" 
                  v-model="form.phone" 
                  required 
                  class="glass-input" 
                  placeholder="Ej. 771 567 1179"
                />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Correo Electrónico *</label>
                <input 
                  type="email" 
                  v-model="form.email" 
                  required 
                  class="glass-input" 
                  placeholder="nombre@empresa.com"
                />
              </div>

              <div class="form-group">
                <label class="form-label">Servicio de Interés</label>
                <select v-model="form.service" class="glass-select">
                  <option value="Consultoría Contable & SAT">Consultoría Contable & Declaraciones SAT</option>
                  <option value="Atracción & Contratación de Personal">Atracción & Contratación de Personal</option>
                  <option value="Maquila de Nóminas & IMSS">Maquila de Nóminas & IMSS / IDSE</option>
                  <option value="Consultoría y Blindaje Fiscal">Consultoría y Blindaje Fiscal</option>
                  <option value="Asesoría Régimen RESICO">Asesoría Régimen RESICO</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Detalle de tu Solicitud</label>
              <textarea 
                v-model="form.message" 
                rows="4" 
                class="glass-textarea" 
                placeholder="Cuéntanos brevemente sobre tu negocio o cuántos empleados deseas gestionar..."
              ></textarea>
            </div>

            <button type="submit" class="glass-btn btn-black w-100 submit-btn" :disabled="isSubmitting">
              <span v-if="!isSubmitting">Enviar Consulta por WhatsApp</span>
              <span v-else>Preparando mensaje...</span>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const isSubmitting = ref(false)

const form = reactive({
  name: '',
  phone: '',
  email: '',
  service: 'contabilidad',
  message: ''
})

const handleSubmit = async () => {
  isSubmitting.value = true
  
  const text = `Hola Luce Gutiérrez, mi nombre es *${form.name}*.\n` +
    `Teléfono: ${form.phone}\n` +
    `Correo: ${form.email}\n` +
    `Servicio de interés: ${form.service}\n` +
    (form.message ? `Detalle: ${form.message}\n\n` : '\n') +
    `Me gustaría recibir una cotización y asesoría.`

  await new Promise(resolve => setTimeout(resolve, 500))
  isSubmitting.value = false

  window.open(`https://wa.me/527715671179?text=${encodeURIComponent(text)}`, '_blank')
}
</script>

<style scoped>
.contact-section {
  position: relative;
}

.contact-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 36px;
  align-items: stretch;
}

.contact-info-panel {
  padding: 40px;
  background: #ffffff;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
}

.contact-panel-title {
  font-size: 2.1rem;
  font-weight: 900;
  color: #09090b;
  margin-bottom: 14px;
  line-height: 1.2;
}

.contact-panel-desc {
  color: #52525b;
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 32px;
}

.contact-cards-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: auto;
}

.contact-link-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: #fbfbfb;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  text-decoration: none;
  color: inherit;
  transition: all var(--transition-fast);
}

.contact-link-card:hover {
  background: #fef3c7;
  border-color: #fde68a;
}

.contact-card-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-whatsapp {
  background: #fef3c7;
  color: #78350f;
}

.icon-mail {
  background: #ffedd5;
}

.icon-time {
  background: #f4f4f5;
}

.contact-card-label {
  font-size: 0.76rem;
  color: #71717a;
  display: block;
}

.contact-card-val {
  font-size: 0.92rem;
  font-weight: 800;
  color: #09090b;
}

/* Form Panel */
.contact-form-panel {
  padding: 40px;
  background: #ffffff;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
}

.form-title {
  font-size: 1.6rem;
  font-weight: 800;
  color: #09090b;
  margin-bottom: 6px;
}

.form-desc {
  font-size: 0.88rem;
  color: #71717a;
  margin-bottom: 28px;
}

.glass-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 0.84rem;
  font-weight: 700;
  color: #3f3f46;
}

.submit-btn {
  padding: 16px;
  font-size: 1.05rem;
  margin-top: 10px;
}

.w-100 {
  width: 100%;
}

@media (max-width: 992px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
