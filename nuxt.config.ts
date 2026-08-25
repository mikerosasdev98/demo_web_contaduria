// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  ssr: false, // SPA Mode

  srcDir: '.',

  modules: [
    '@pinia/nuxt'
  ],

  css: [
    '~/assets/css/glassmorphism.css'
  ],

  app: {
    head: {
      title: 'Gutiérrez & Asociados | Consultoría Contable, Fiscal y Atracción de Talento',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1' },
        { name: 'description', content: 'Despacho líder en consultoría contable, auditoría fiscal, gestión de nómina y atracción de talento profesional para empresas y personas físicas.' },
        { name: 'theme-color', content: '#080c16' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ]
    }
  }
})
