<template>
  <section id="cotizador" class="section quote-section">
    <div class="container">
      <div class="text-center">
        <div class="section-tag">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
          <span>Calculadora en Tiempo Real</span>
        </div>
        <h2 class="section-title">
          Cotiza tu Plan de Consultoría Contable y <span class="text-gradient">Contratación</span>
        </h2>
        <p class="section-subtitle">
          Selecciona tu esquema fiscal, número de facturas y colaboradores a contratar o gestionar para obtener una propuesta transparente al instante.
        </p>
      </div>

      <div class="quote-calculator-grid">
        <!-- Controls Column -->
        <div class="glass-panel quote-controls-panel">
          <div class="panel-section">
            <label class="control-label">
              <span class="label-number">1</span>
              <span>Régimen Fiscal / Esquema de Consultoría</span>
            </label>
            <div class="regime-selector-grid">
              <button
                type="button"
                class="regime-card"
                :class="{ 'active': quoteStore.clientType === 'moral' }"
                @click="quoteStore.setClientType('moral')"
              >
                <div class="regime-header">
                  <span class="regime-name">Persona Moral</span>
                  <span class="regime-badge">PyME / Empresa</span>
                </div>
                <p class="regime-desc">Sociedades mercantiles (S.A., S.A.S., S. de R.L.) con consultoría integral</p>
              </button>

              <button
                type="button"
                class="regime-card"
                :class="{ 'active': quoteStore.clientType === 'resico' }"
                @click="quoteStore.setClientType('resico')"
              >
                <div class="regime-header">
                  <span class="regime-name">RESICO</span>
                  <span class="regime-badge badge-resico">1% al 2.5%</span>
                </div>
                <p class="regime-desc">Régimen Simplificado de Confianza (Personas Físicas)</p>
              </button>

              <button
                type="button"
                class="regime-card"
                :class="{ 'active': quoteStore.clientType === 'fisica' }"
                @click="quoteStore.setClientType('fisica')"
              >
                <div class="regime-header">
                  <span class="regime-name">Actividad Empresarial</span>
                  <span class="regime-badge">Honorarios / Comercial</span>
                </div>
                <p class="regime-desc">Profesionales independientes y negocios establecidos</p>
              </button>

              <button
                type="button"
                class="regime-card"
                :class="{ 'active': quoteStore.clientType === 'emprendedor' }"
                @click="quoteStore.setClientType('emprendedor')"
              >
                <div class="regime-header">
                  <span class="regime-name">Emprendedor</span>
                  <span class="regime-badge badge-new">Nuevo Negocio</span>
                </div>
                <p class="regime-desc">Apertura, alta en el SAT y asesoría inicial en contrataciones</p>
              </button>
            </div>
          </div>

          <!-- Volume Sliders -->
          <div class="panel-section">
            <label class="control-label">
              <span class="label-number">2</span>
              <span>Volumen de Operaciones y Colaboradores</span>
            </label>

            <!-- Invoice Slider -->
            <div class="slider-group">
              <div class="slider-header">
                <span class="slider-title">Facturas mensuales estimadas:</span>
                <span class="slider-val text-gradient-coffee">{{ quoteStore.invoiceCount }} CFDI</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="150" 
                step="5" 
                v-model.number="quoteStore.invoiceCount" 
                class="glass-range"
              />
              <div class="slider-ticks">
                <span>5 CFDI</span>
                <span>75 CFDI</span>
                <span>150+ CFDI</span>
              </div>
            </div>

            <!-- Employee Slider -->
            <div class="slider-group">
              <div class="slider-header">
                <span class="slider-title">Colaboradores a Gestionar / Contratar:</span>
                <span class="slider-val text-gradient-gold">{{ quoteStore.employeeCount }} Colaboradores</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="40" 
                step="1" 
                v-model.number="quoteStore.employeeCount" 
                class="glass-range"
              />
              <div class="slider-ticks">
                <span>0 (Solo tú)</span>
                <span>20 colaboradores</span>
                <span>40+ colaboradores</span>
              </div>
            </div>
          </div>

          <!-- Modules / Services Selection -->
          <div class="panel-section">
            <label class="control-label">
              <span class="label-number">3</span>
              <span>Servicios Especializados Requeridos</span>
            </label>
            <div class="services-toggle-list">
              <div 
                v-for="addon in quoteStore.additionalServices" 
                :key="addon.id"
                class="addon-item"
                :class="{ 'selected': addon.selected }"
                @click="quoteStore.toggleService(addon.id)"
              >
                <div class="addon-checkbox">
                  <svg v-if="addon.selected" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <div class="addon-info">
                  <div class="addon-name-row">
                    <span class="addon-title">{{ addon.name }}</span>
                    <span class="addon-base-tag">+${{ addon.basePrice.toLocaleString() }}/mes</span>
                  </div>
                  <p class="addon-desc">{{ addon.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Result / Summary Column (Dark Black Card) -->
        <div class="quote-summary-panel">
          <div class="summary-dark-card">
            <span class="summary-tag">Presupuesto Mensual Estimado</span>
            <div class="price-display">
              <span class="currency">$</span>
              <span class="amount">{{ quoteStore.calculatedTotal.toLocaleString('es-MX') }}</span>
              <span class="period">MXN / mes*</span>
            </div>
            <p class="price-note">*Precio orientativo mensual. Más IVA en caso de requerir comprobante fiscal.</p>
          </div>

          <div class="summary-details">
            <h4 class="details-heading">Desglose de tu Plan de Consultoría & Personal:</h4>
            <div class="details-list">
              <div class="detail-row">
                <span>Régimen / Esquema:</span>
                <strong>{{ quoteStore.clientTypeLabel }}</strong>
              </div>
              <div class="detail-row">
                <span>Volumen CFDI:</span>
                <strong>{{ quoteStore.invoiceCount }} facturas/mes</strong>
              </div>
              <div class="detail-row">
                <span>Colaboradores / Nómina:</span>
                <strong>{{ quoteStore.employeeCount }} colaboradores</strong>
              </div>
            </div>

            <div class="included-benefits">
              <h5 class="benefits-title">Garantías y cobertura incluidas:</h5>
              <div class="benefit-item">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#78350f" stroke-width="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Consultoría 1 a 1 directa por WhatsApp</span>
              </div>
              <div class="benefit-item">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#78350f" stroke-width="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Monitoreo 32-D SAT en tiempo real</span>
              </div>
              <div class="benefit-item">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#78350f" stroke-width="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span>Blindaje en contratos laborales y nóminas</span>
              </div>
            </div>
          </div>

          <div class="summary-actions">
            <a 
              :href="quoteStore.whatsappQuoteMessage" 
              target="_blank" 
              class="glass-btn btn-black w-100 send-quote-btn"
              @click="triggerConfetti"
            >
              <span>Solicitar Propuesta por WhatsApp</span>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>

            <p class="response-time">
              Atención y diagnóstico personalizado en menos de 15 min.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useQuoteStore } from '~/stores/quoteStore'
import confetti from 'canvas-confetti'

const quoteStore = useQuoteStore()

const triggerConfetti = () => {
  try {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 }
    })
  } catch (e) {
    // fallback
  }
}
</script>

<style scoped>
.quote-section {
  position: relative;
  background: #ffffff;
  padding: 80px 0;
}

.text-center {
  text-align: center;
}

.quote-calculator-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.85fr;
  gap: 32px;
  align-items: start;
}

.quote-controls-panel {
  padding: 36px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  background: #ffffff;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
}

.panel-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.control-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-heading);
  font-size: 1.1rem;
  font-weight: 800;
  color: #09090b;
}

.label-number {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #09090b;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 800;
}

/* Regime Selector */
.regime-selector-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.regime-card {
  background: #fbfbfb;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 16px;
  padding: 16px;
  text-align: left;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.regime-card:hover {
  background: #fef3c7;
  border-color: #fde68a;
}

.regime-card.active {
  background: #fef3c7;
  border-color: #f59e0b;
  box-shadow: 0 4px 14px rgba(245, 158, 11, 0.15);
}

.regime-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.regime-name {
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 0.95rem;
  color: #09090b;
}

.regime-badge {
  font-size: 0.68rem;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background: #e4e4e7;
  color: #52525b;
  font-weight: 700;
}

.badge-resico {
  background: #ffedd5;
  color: #78350f;
}

.badge-new {
  background: #fef3c7;
  color: #92400e;
}

.regime-desc {
  font-size: 0.78rem;
  color: #71717a;
  line-height: 1.4;
}

/* Sliders */
.slider-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: #fbfbfb;
  border: 1px solid rgba(0, 0, 0, 0.06);
  padding: 16px;
  border-radius: 16px;
}

.slider-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.slider-title {
  font-size: 0.9rem;
  color: #52525b;
  font-weight: 600;
}

.slider-val {
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 1.05rem;
}

.slider-ticks {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: #a1a1aa;
}

/* Addons */
.services-toggle-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.addon-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 14px 18px;
  background: #fbfbfb;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 16px;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.addon-item:hover {
  background: #fef3c7;
  border-color: #fde68a;
}

.addon-item.selected {
  background: #fef3c7;
  border-color: #f59e0b;
}

.addon-checkbox {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 1px solid rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
  flex-shrink: 0;
  background: #ffffff;
}

.addon-item.selected .addon-checkbox {
  background: #09090b;
  border-color: #09090b;
  color: #fbbf24;
}

.addon-info {
  flex-grow: 1;
}

.addon-name-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.addon-title {
  font-size: 0.92rem;
  font-weight: 800;
  color: #09090b;
}

.addon-base-tag {
  font-size: 0.78rem;
  color: #78350f;
  font-weight: 700;
}

.addon-desc {
  font-size: 0.8rem;
  color: #71717a;
  line-height: 1.4;
}

/* Summary Panel */
.quote-summary-panel {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 24px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.06);
  padding: 24px;
  position: sticky;
  top: 90px;
}

.summary-dark-card {
  background: #18181b;
  color: #ffffff;
  border-radius: 20px;
  padding: 28px;
  text-align: center;
  margin-bottom: 24px;
}

.summary-tag {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #a1a1aa;
  display: block;
  margin-bottom: 8px;
}

.price-display {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 4px;
  margin-bottom: 8px;
}

.currency {
  font-size: 1.8rem;
  font-weight: 800;
  color: #fbbf24;
}

.amount {
  font-size: 2.8rem;
  font-weight: 900;
  font-family: var(--font-heading);
  color: #fbbf24;
  letter-spacing: -0.02em;
}

.period {
  font-size: 0.9rem;
  color: #a1a1aa;
}

.price-note {
  font-size: 0.74rem;
  color: #71717a;
}

.details-heading {
  font-size: 0.95rem;
  color: #09090b;
  margin-bottom: 12px;
  font-weight: 800;
}

.details-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: #52525b;
  padding-bottom: 6px;
  border-bottom: 1px dashed rgba(0, 0, 0, 0.08);
}

.detail-row strong {
  color: #09090b;
}

.included-benefits {
  margin-bottom: 24px;
}

.benefits-title {
  font-size: 0.85rem;
  color: #71717a;
  margin-bottom: 10px;
  font-weight: 700;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: #27272a;
  margin-bottom: 6px;
  font-weight: 600;
}

.send-quote-btn {
  padding: 14px;
  font-size: 1rem;
}

.response-time {
  text-align: center;
  font-size: 0.78rem;
  color: #71717a;
  margin-top: 12px;
}

.w-100 {
  width: 100%;
}

@media (max-width: 992px) {
  .quote-calculator-grid {
    grid-template-columns: 1fr;
  }
  .quote-summary-panel {
    position: static;
  }
  .regime-selector-grid {
    grid-template-columns: 1fr;
  }
}
</style>
