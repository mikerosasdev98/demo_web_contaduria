<template>
  <section id="servicios" class="section services-section">
    <div class="container">
      <div class="text-center">
        <div class="section-tag">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
          <span>Portafolio de Soluciones</span>
        </div>
        <h2 class="section-title">
          Servicios de Consultoría Contable y <span class="text-gradient">Contratación de Personal</span>
        </h2>
        <p class="section-subtitle">
          Soluciones corporativas para asegurar tu cumplimiento ante el SAT y construir un equipo de colaboradores de alto desempeño.
        </p>
      </div>

      <!-- Friendly Filter Tabs -->
      <div class="filter-tabs" role="tablist">
        <button 
          type="button"
          class="filter-tab"
          :class="{ 'active': activeCategory === 'all' }"
          @click="activeCategory = 'all'"
        >
          <span>Todos los Servicios</span>
        </button>
        <button 
          type="button"
          class="filter-tab"
          :class="{ 'active': activeCategory === 'contable' }"
          @click="activeCategory = 'contable'"
        >
          <span>Consultoría Contable & SAT</span>
        </button>
        <button 
          type="button"
          class="filter-tab"
          :class="{ 'active': activeCategory === 'contratacion' }"
          @click="activeCategory = 'contratacion'"
        >
          <span>Contratación & Reclutamiento</span>
        </button>
        <button 
          type="button"
          class="filter-tab"
          :class="{ 'active': activeCategory === 'nomina' }"
          @click="activeCategory = 'nomina'"
        >
          <span>Nóminas & IMSS</span>
        </button>
        <button 
          type="button"
          class="filter-tab"
          :class="{ 'active': activeCategory === 'fiscal' }"
          @click="activeCategory = 'fiscal'"
        >
          <span>Blindaje Fiscal</span>
        </button>
      </div>

      <!-- Friendly Services Grid with Large Clear Photography -->
      <div class="friendly-services-grid">
        <div 
          v-for="service in filteredServices" 
          :key="service.id"
          class="friendly-service-card"
        >
          <!-- Prominent Clear Image Container -->
          <div class="friendly-img-container">
            <img 
              :src="service.image" 
              :alt="service.title" 
              class="friendly-card-img" 
              loading="lazy"
            />
            <div class="friendly-badge-overlay">
              <span>{{ service.categoryName }}</span>
            </div>
          </div>

          <!-- Card Content Body -->
          <div class="friendly-card-body">
            <h3 class="friendly-service-title">{{ service.title }}</h3>
            <p class="friendly-service-desc">{{ service.description }}</p>

            <div class="friendly-features-box">
              <span class="features-label">Lo que incluye:</span>
              <ul class="friendly-features-list">
                <li v-for="(feat, idx) in service.features" :key="idx">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#78350f" stroke-width="2.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>

            <!-- Footer Action -->
            <div class="friendly-card-footer">
              <a 
                :href="'https://wa.me/527715671179?text=' + encodeURIComponent('Hola, me gustaría solicitar información y cotización del servicio de: ' + service.title)" 
                target="_blank"
                class="glass-btn btn-black w-100 friendly-service-btn"
              >
                <span>Consultar por WhatsApp</span>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const activeCategory = ref('all')

const services = [
  {
    id: 's1',
    category: 'contable',
    categoryName: 'Consultoría Contable & SAT',
    title: 'Consultoría Contable y Declaraciones SAT',
    description: 'Gestión mensual completa de tus números, conciliación de cuentas y presentación puntual de declaraciones ante el SAT para evitar multas.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    features: [
      'Declaraciones mensuales y anuales (ISR, IVA, DIOT)',
      'Contabilidad electrónica conforme anexo 24 SAT',
      'Emisión de balances y estados financieros mensuales',
      'Monitoreo continuo de sellos y firma electrónica'
    ]
  },
  {
    id: 's2',
    category: 'contratacion',
    categoryName: 'Contratación & Reclutamiento',
    title: 'Atracción, Selección y Contratación de Personal',
    description: 'Proceso integral de búsqueda, filtrado de candidatos, entrevistas por competencias y elaboración de contratos conforme a la LFT.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    features: [
      'Perfilación del puesto y difusión en bolsas especializadas',
      'Entrevistas y validación de referencias laborales',
      'Elaboración de contratos individuales de trabajo',
      'Blindaje legal laboral y acompañamiento en onboarding'
    ]
  },
  {
    id: 's3',
    category: 'nomina',
    categoryName: 'Nóminas & IMSS',
    title: 'Maquila y Timbrado de Nóminas CFDI 4.0',
    description: 'Cálculo exacto de salarios, retenciones, cuotas IMSS y timbrado de recibos digitales con validez oficial.',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
    features: [
      'Timbrado de recibos de nómina CFDI 4.0',
      'Movimientos en IDSE (Altas, bajas y modificaciones)',
      'Generación de líneas de captura SIPARE / SUA',
      'Cálculo de finiquitos, liquidaciones y aguinaldos'
    ]
  },
  {
    id: 's4',
    category: 'fiscal',
    categoryName: 'Blindaje Fiscal',
    title: 'Consultoría y Blindaje Fiscal Preventivo',
    description: 'Diagnóstico profundo para eliminar riesgos tributarios, atender aclaraciones del SAT y optimizar tus deducciones.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    features: [
      'Opinión de cumplimiento positiva (32-D SAT)',
      'Atención a auditorías y requerimientos fiscales',
      'Estrategia de deducción en estricto apego a la ley',
      'Asesoría en régimen fiscal ideal'
    ]
  },
  {
    id: 's5',
    category: 'contable',
    categoryName: 'RESICO & Personas Físicas',
    title: 'Asesoría y Consultoría para RESICO',
    description: 'Especialistas en personas físicas para que aproveches las tasas mínimas de RESICO del 1% al 2.5% sin contingencias.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    features: [
      'Cálculo de tasas reducidas RESICO',
      'Emisión correcta de facturas electrónicas',
      'Regularización de ejercicios anteriores',
      'Atención rápida y asesoría por WhatsApp'
    ]
  },
  {
    id: 's6',
    category: 'contratacion',
    categoryName: 'Consultoría Empresarial',
    title: 'Diagnóstico Integral y Asesoría Corporativa',
    description: 'Revisión preventiva de procesos administrativos, laborales y contables para maximizar la rentabilidad de tu negocio.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80',
    features: [
      'Revisión preventiva de expedientes laborales',
      'Control de flujo de efectivo y egresos',
      'Planificación de crecimiento empresarial',
      'Consultoría personalizada 1 a 1'
    ]
  }
]

const filteredServices = computed(() => {
  if (activeCategory.value === 'all') return services
  return services.filter(s => s.category === activeCategory.value)
})
</script>

<style scoped>
.services-section {
  position: relative;
  background: #ffffff;
  padding-top: 60px;
}

.text-center {
  text-align: center;
}

.filter-tabs {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 52px;
}

.filter-tab {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  color: #52525b;
  padding: 10px 22px;
  border-radius: var(--radius-full);
  font-family: var(--font-heading);
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
  transition: all var(--transition-normal);
}

.filter-tab:hover {
  background: #fef3c7;
  color: #78350f;
  border-color: #fde68a;
}

.filter-tab.active {
  background: #09090b;
  border-color: #09090b;
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
}

/* Friendly Grid */
.friendly-services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
}

.friendly-service-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.friendly-service-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.09);
  border-color: rgba(245, 158, 11, 0.3);
}

/* High-res Image Container */
.friendly-img-container {
  position: relative;
  height: 220px;
  overflow: hidden;
  background: #f4f4f5;
}

.friendly-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.5s ease;
}

.friendly-service-card:hover .friendly-card-img {
  transform: scale(1.06);
}

.friendly-badge-overlay {
  position: absolute;
  top: 16px;
  left: 16px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  padding: 6px 14px;
  border-radius: var(--radius-full);
  font-size: 0.78rem;
  font-weight: 800;
  color: #78350f;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  border: 1px solid #fde68a;
}

/* Body */
.friendly-card-body {
  padding: 28px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.friendly-service-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #09090b;
  margin-bottom: 12px;
  line-height: 1.3;
}

.friendly-service-desc {
  color: #52525b;
  font-size: 0.92rem;
  line-height: 1.6;
  margin-bottom: 20px;
}

.friendly-features-box {
  background: #fcfbf9;
  border: 1px solid rgba(0, 0, 0, 0.05);
  padding: 16px;
  border-radius: 16px;
  margin-bottom: 24px;
  flex-grow: 1;
}

.features-label {
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #78350f;
  display: block;
  margin-bottom: 10px;
}

.friendly-features-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.friendly-features-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.86rem;
  color: #27272a;
  line-height: 1.4;
}

.friendly-features-list li svg {
  flex-shrink: 0;
  margin-top: 2px;
}

.friendly-card-footer {
  margin-top: auto;
}

.friendly-service-btn {
  padding: 14px;
  font-size: 0.95rem;
  font-weight: 800;
}

.w-100 {
  width: 100%;
}
</style>
