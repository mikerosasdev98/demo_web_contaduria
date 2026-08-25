<template>
  <section id="faq" class="section faq-section">
    <div class="container">
      <!-- Testimonials Header -->
      <div class="text-center">
        <div class="rating-badge">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="#f59e0b" stroke="#f59e0b" stroke-width="1">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          <span>4.9/5 Calificación de Clientes</span>
        </div>
        <h2 class="section-title">
          Historias de Éxito y <span class="text-gradient">Opiniones</span>
        </h2>
        <p class="section-subtitle">
          Empresas y profesionistas que confían en nosotros para sus impuestos y contratación.
        </p>
      </div>

      <!-- Testimonials Cards Grid -->
      <div class="testimonials-grid">
        <div v-for="(item, idx) in testimonials" :key="idx" class="testimonial-card">
          <div class="stars-row">
            <svg v-for="s in 5" :key="s" viewBox="0 0 24 24" width="16" height="16" fill="#f59e0b" stroke="#f59e0b">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>
          <p class="testimonial-comment">"{{ item.comment }}"</p>
          <div class="testimonial-author">
            <img :src="item.avatar" :alt="item.name" class="author-avatar-img" />
            <div class="author-info">
              <div class="author-name">{{ item.name }}</div>
              <div class="author-role">{{ item.role }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- FAQ Accordion -->
      <div class="faq-container">
        <div class="text-center faq-header-area">
          <div class="section-tag">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            <span>Dudas Habituales</span>
          </div>
          <h3 class="faq-subheading">Preguntas Frecuentes</h3>
        </div>

        <div class="faq-accordion">
          <div 
            v-for="(faq, fIdx) in faqs" 
            :key="fIdx" 
            class="faq-item"
            :class="{ 'expanded': openFaq === fIdx }"
          >
            <button 
              type="button" 
              class="faq-question-btn"
              @click="toggleFaq(fIdx)"
              :aria-expanded="openFaq === fIdx"
            >
              <span class="faq-q-text">{{ faq.question }}</span>
              <span class="faq-icon-toggle">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12" v-if="openFaq !== fIdx"></line>
                </svg>
              </span>
            </button>
            <transition name="expand">
              <div v-if="openFaq === fIdx" class="faq-answer-area">
                <p>{{ faq.answer }}</p>
              </div>
            </transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const openFaq = ref<number | null>(0)

const toggleFaq = (idx: number) => {
  openFaq.value = openFaq.value === idx ? null : idx
}

const testimonials = [
  {
    name: 'Ing. Carlos Mendoza',
    role: 'Director en Logística Bajío',
    comment: 'Nos resolvieron una contingencia con el SAT en menos de una semana. Además, nos ayudaron a contratar 5 operadores clave de manera muy rápida.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Dra. Patricia Almonte',
    role: 'Directora Médica & RESICO',
    comment: 'Antes me estresaba cada mes con las facturas del SAT. Con su asesoría pago la tasa más baja de RESICO y tengo mi opinión de cumplimiento positiva siempre.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Lic. Roberto Valdés',
    role: 'Socio Fundador PyME Comercial',
    comment: 'La combinación de contabilidad con nómina y reclutamiento es perfecta. Nos timbran 18 nóminas quincenales sin fallas y todo por WhatsApp.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  }
]

const faqs = [
  {
    question: '¿Cómo funciona la transición si ya tengo otro contador?',
    answer: 'La transición es 100% sencilla y transparente. Descargamos tus expedientes previos del portal del SAT, validamos saldos y continuamos el ciclo contable sin fricciones ni trámites engorrosos.'
  },
  {
    question: '¿Qué incluye el servicio de atracción de talento y contratación?',
    answer: 'Levantamiento del perfil, publicación en bolsas clave, filtrado de candidatos, entrevistas por competencias y elaboración del contrato formal bajo la Ley Federal del Trabajo.'
  },
  {
    question: '¿Pueden ayudarme a regularizar ejercicios fiscales atrasados?',
    answer: 'Sí. Realizamos un diagnóstico inicial sin costo, identificamos declaraciones omitidas y presentamos complementarias para restablecer tu Opinión de Cumplimiento 32-D a estado positivo.'
  },
  {
    question: '¿Cómo nos comunicamos mes a mes?',
    answer: 'Tienes atención directa con Luce Gutiérrez y tu consultor asignado por WhatsApp, correo y llamadas, con reportes puntuales los primeros días de cada mes.'
  },
  {
    question: '¿Emiten factura por sus honorarios de consultoría?',
    answer: 'Totalmente. Emitimos comprobante fiscal digital CFDI 4.0 100% deducible de impuestos.'
  }
]
</script>

<style scoped>
.faq-section {
  position: relative;
}

.text-center {
  text-align: center;
}

.rating-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: #fef3c7;
  border: 1px solid #fde68a;
  border-radius: var(--radius-full);
  font-size: 0.84rem;
  font-weight: 700;
  color: #92400e;
  margin-bottom: 16px;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
  margin-bottom: 72px;
}

.testimonial-card {
  padding: 28px;
  background: #ffffff;
  border-radius: 20px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.03);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.stars-row {
  display: flex;
  gap: 4px;
  margin-bottom: 14px;
}

.testimonial-comment {
  font-size: 0.94rem;
  color: #3f3f46;
  line-height: 1.6;
  margin-bottom: 24px;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 14px;
}

.author-avatar-img {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #ffffff;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.author-name {
  font-weight: 800;
  font-size: 0.92rem;
  color: #09090b;
}

.author-role {
  font-size: 0.78rem;
  color: #71717a;
}

/* FAQ */
.faq-container {
  max-width: 860px;
  margin: 0 auto;
}

.faq-header-area {
  margin-bottom: 32px;
}

.faq-subheading {
  font-size: 1.8rem;
  margin-top: 8px;
  color: #09090b;
}

.faq-accordion {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.faq-item {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
  transition: all var(--transition-fast);
}

.faq-item.expanded {
  border-color: #f59e0b;
  box-shadow: 0 6px 20px rgba(245, 158, 11, 0.1);
}

.faq-question-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  background: transparent;
  border: none;
  color: #09090b;
  text-align: left;
  font-family: var(--font-heading);
  font-size: 1.02rem;
  font-weight: 800;
  cursor: pointer;
  gap: 16px;
}

.faq-icon-toggle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f4f4f5;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #09090b;
  flex-shrink: 0;
}

.faq-answer-area {
  padding: 0 24px 22px 24px;
  color: #52525b;
  font-size: 0.92rem;
  line-height: 1.65;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  padding-top: 16px;
}
</style>
