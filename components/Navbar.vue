<template>
  <header class="navbar-wrapper" :class="{ 'scrolled': isScrolled }">
    <div class="navbar-full-container">
      <!-- Brand Logo Placeholder -->
      <a href="#" class="brand-logo">
        <div class="logo-icon-glass">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3">
            <rect x="2" y="4" width="20" height="16" rx="4"></rect>
            <path d="M7 15h0M7 9h0M12 9h5M12 15h5"></path>
          </svg>
        </div>
        <div class="brand-info">
          <span class="brand-title">TU LOGO Y NOMBRE AQUÍ</span>
        </div>
      </a>

      <!-- Desktop Navigation Links -->
      <nav class="nav-links" aria-label="Navegación principal">
        <a href="#inicio" class="nav-link active-link">
          <span>Inicio</span>
        </a>

        <a href="#servicios" class="nav-link">
          <span>Servicios</span>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </a>

        <a href="#servicios" class="nav-link">
          <span>Empresas & RRHH</span>
          <span class="badge-mini-new">NUEVO</span>
        </a>

        <a href="#cotizador" class="nav-link">
          <span>Precios & Cotizador</span>
        </a>

        <a href="#nosotros" class="nav-link">
          <span>Nosotros</span>
        </a>

        <a href="#contacto" class="nav-link">
          <span>Contacto</span>
        </a>
      </nav>

      <!-- Actions -->
      <div class="nav-actions">
        <a 
          href="https://wa.me/527715671179?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20asesor%C3%ADa." 
          target="_blank" 
          rel="noopener noreferrer"
          class="nav-login-link d-none-mobile"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z"/>
          </svg>
          <span>WhatsApp Asesor</span>
        </a>

        <a 
          href="#cotizador" 
          class="nav-btn-pill"
        >
          <span>Contáctanos</span>
        </a>

        <!-- Mobile Menu Button -->
        <button class="mobile-toggle" @click="mobileMenuOpen = !mobileMenuOpen" aria-label="Abrir Menú">
          <svg v-if="!mobileMenuOpen" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <svg v-else viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Drawer Menu -->
    <transition name="drawer">
      <div v-if="mobileMenuOpen" class="mobile-drawer glass-panel">
        <nav class="mobile-nav-links">
          <a href="#inicio" class="mobile-nav-item" @click="mobileMenuOpen = false">Inicio</a>
          <a href="#servicios" class="mobile-nav-item" @click="mobileMenuOpen = false">Servicios Contables</a>
          <a href="#servicios" class="mobile-nav-item" @click="mobileMenuOpen = false">Empresas & Contratación</a>
          <a href="#cotizador" class="mobile-nav-item" @click="mobileMenuOpen = false">Precios y Cotizador</a>
          <a href="#nosotros" class="mobile-nav-item" @click="mobileMenuOpen = false">Nosotros & FAQ</a>
          <a href="#contacto" class="mobile-nav-item" @click="mobileMenuOpen = false">Contacto</a>
        </nav>
        <div class="mobile-drawer-footer">
          <a 
            href="https://wa.me/527715671179" 
            target="_blank" 
            class="glass-btn btn-black w-100"
          >
            <span>Hablar con [Tu Nombre] (771 567 1179)</span>
          </a>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const mobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navbar-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 100;
  padding: 20px 0;
  transition: all 0.3s ease;
  background: transparent;
}

.navbar-wrapper.scrolled {
  padding: 12px 0;
  background: rgba(9, 9, 11, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.25);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.navbar-full-container {
  width: 100%;
  padding: 0 clamp(20px, 4vw, 56px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: #ffffff;
  flex-shrink: 0;
}

.logo-icon-glass {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  color: #fbbf24;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.15);
  flex-shrink: 0;
}

.brand-info {
  display: flex;
  flex-direction: column;
}

.brand-title {
  font-family: var(--font-heading);
  font-weight: 900;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
  color: #ffffff;
  white-space: nowrap;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: clamp(16px, 2vw, 32px);
  white-space: nowrap;
}

.nav-link {
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: all var(--transition-fast);
  padding: 6px 0;
}

.nav-link:hover {
  color: #fbbf24;
}

.nav-link.active-link {
  color: #ffffff;
  font-weight: 800;
}

.badge-mini-new {
  font-size: 0.62rem;
  background: #fef3c7;
  color: #78350f;
  padding: 2px 7px;
  border-radius: var(--radius-full);
  font-weight: 800;
  margin-left: 2px;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.nav-login-link {
  color: #ffffff;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.nav-login-link:hover {
  color: #fbbf24;
}

.nav-btn-pill {
  padding: 10px 24px;
  font-size: 0.9rem;
  font-weight: 800;
  border-radius: var(--radius-full);
  background: #ffffff;
  color: #09090b;
  text-decoration: none;
  white-space: nowrap;
  transition: all var(--transition-fast);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
}

.nav-btn-pill:hover {
  background: #fbbf24;
  color: #09090b;
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(251, 191, 36, 0.3);
}

.mobile-toggle {
  display: none;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  align-items: center;
  justify-content: center;
}

/* Mobile Drawer */
.mobile-drawer {
  position: absolute;
  top: 100%;
  left: 16px;
  right: 16px;
  margin-top: 10px;
  padding: 20px;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: var(--radius-lg);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mobile-nav-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mobile-nav-item {
  color: #09090b;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 600;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  background: #fcfbf9;
}

.w-100 {
  width: 100%;
}

@media (max-width: 1150px) {
  .nav-links, .d-none-mobile, .nav-btn-pill {
    display: none;
  }
  .mobile-toggle {
    display: flex;
  }
}
</style>
