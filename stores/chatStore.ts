import { defineStore } from 'pinia'

export interface ChatMessage {
  id: string
  sender: 'bot' | 'user'
  text: string
  timestamp: string
  options?: { label: string; action: string; payload?: any }[]
}

export const useChatStore = defineStore('chat', {
  state: () => ({
    isOpen: false,
    unreadCount: 1,
    messages: [
      {
        id: 'msg-1',
        sender: 'bot' as const,
        text: 'Hola. Bienvenido a tu portal de **Consultoría Contable, Fiscal y Contratación de Personal**.\n\n¿En qué área requiere apoyo tu empresa el día de hoy?',
        timestamp: 'Ahora',
        options: [
          { label: 'Consultoría Contable & SAT', action: 'service_accounting' },
          { label: 'Contratación & Reclutamiento', action: 'service_hiring' },
          { label: 'Maquila de Nóminas & IMSS', action: 'service_payroll' },
          { label: 'Cotizar Plan Integral', action: 'service_quote' },
          { label: 'Hablar con un Asesor por WhatsApp', action: 'service_whatsapp' }
        ]
      }
    ] as ChatMessage[],
    isTyping: false
  }),

  actions: {
    toggleChat() {
      this.isOpen = !this.isOpen
      if (this.isOpen) {
        this.unreadCount = 0
      }
    },

    openChat() {
      this.isOpen = true
      this.unreadCount = 0
    },

    closeChat() {
      this.isOpen = false
    },

    async handleOptionClick(option: { label: string; action: string; payload?: any }) {
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      
      this.messages.push({
        id: `user-${Date.now()}`,
        sender: 'user',
        text: option.label,
        timestamp: timeStr
      })

      this.isTyping = true
      await new Promise(resolve => setTimeout(resolve, 600))
      this.isTyping = false

      if (option.action === 'service_accounting') {
        this.messages.push({
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: 'Nuestra **Consultoría Contable y Fiscal** incluye:\n\n- Presentación de declaraciones mensuales y anuales ante el SAT\n- Contabilidad electrónica y estados financieros\n- Opinión de cumplimiento 32-D positiva continua\n- Regularización de ejercicios fiscales y asesoría RESICO / Personas Morales\n\n¿Deseas calcular tu cotización en línea o recibir asesoría directa?',
          timestamp: timeStr,
          options: [
            { label: 'Calcular costo en el cotizador', action: 'go_quote' },
            { label: 'Contactar por WhatsApp', action: 'service_whatsapp' }
          ]
        })
      } else if (option.action === 'service_hiring') {
        this.messages.push({
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: 'En **Contratación y Reclutamiento de Personal** te apoyamos con:\n\n- Levantamiento de perfil de puesto y publicación en bolsas especializadas\n- Filtrado y entrevistas por competencias de candidatos idóneos\n- Elaboración de contratos individuales bajo la Ley Federal del Trabajo\n- Blindaje legal laboral para proteger tu empresa\n\n¿Te gustaría iniciar un proceso de selección?',
          timestamp: timeStr,
          options: [
            { label: 'Solicitar candidatos por WhatsApp', action: 'service_whatsapp' },
            { label: 'Ver paquetes de nómina & contratación', action: 'go_quote' }
          ]
        })
      } else if (option.action === 'service_payroll') {
        this.messages.push({
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: 'En **Nóminas & IMSS** gestionamos:\n\n- Timbrado de recibos de nómina CFDI 4.0\n- Movimientos en IDSE (altas, bajas, salarios)\n- Emisión de líneas de captura SIPARE y cálculo de finiquitos\n\n¿Cuántos colaboradores tienes actualmente?',
          timestamp: timeStr,
          options: [
            { label: 'De 1 a 10 colaboradores', action: 'service_whatsapp' },
            { label: 'Más de 10 colaboradores', action: 'service_whatsapp' },
            { label: 'Ver cotizador en tiempo real', action: 'go_quote' }
          ]
        })
      } else if (option.action === 'service_quote' || option.action === 'go_quote') {
        this.messages.push({
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: 'Excelente. Puedes utilizar la calculadora interactiva ubicada en la sección de cotizador para simular tu paquete contable y de personal al instante.',
          timestamp: timeStr,
          options: [
            { label: 'Contactar Asesor por WhatsApp', action: 'service_whatsapp' }
          ]
        })
        const el = document.getElementById('cotizador')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      } else if (option.action === 'service_whatsapp') {
        const text = encodeURIComponent('Hola, me gustaría recibir asesoría personalizada sobre consultoría contable y contratación de personal.')
        window.open(`https://wa.me/527715671179?text=${text}`, '_blank')
      }
    },

    async sendUserCustomMessage(text: string) {
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      
      this.messages.push({
        id: `user-${Date.now()}`,
        sender: 'user',
        text: text,
        timestamp: timeStr
      })

      this.isTyping = true
      await new Promise(resolve => setTimeout(resolve, 800))
      this.isTyping = false

      this.messages.push({
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `Gracias por escribirnos sobre: "${text}".\n\nUn consultor contable y de recursos humanos te atenderá directamente para revisar tus requerimientos fiscales o de personal.`,
        timestamp: timeStr,
        options: [
          { label: 'Continuar por WhatsApp', action: 'service_whatsapp' },
          { label: 'Ver Servicios de Consultoría', action: 'service_accounting' },
          { label: 'Ver Servicios de Contratación', action: 'service_hiring' }
        ]
      })
    }
  }
})
