import { defineStore } from 'pinia'

export interface AdditionalService {
  id: string
  name: string
  description: string
  basePrice: number
  selected: boolean
}

export const useQuoteStore = defineStore('quote', {
  state: () => ({
    // Client profile
    clientType: 'moral' as 'moral' | 'fisica' | 'resico' | 'emprendedor',
    
    // Sliders
    invoiceCount: 25,
    employeeCount: 3,
    
    // Base prices by regime
    basePrices: {
      moral: 3500,
      fisica: 2200,
      resico: 1800,
      emprendedor: 1500
    },

    // Additional Services focused on Accounting Consulting and Recruitment / Hiring
    additionalServices: [
      {
        id: 'sat_declarations',
        name: 'Consultoría Contable & Declaraciones SAT',
        description: 'Pólizas contables mensuales, cálculo de impuestos ISR/IVA y monitoreo de opinión 32-D.',
        basePrice: 1200,
        selected: true
      },
      {
        id: 'hiring_recruitment',
        name: 'Atracción & Contratación de Personal',
        description: 'Búsqueda de candidatos, entrevistas por competencias y contratos bajo la Ley Federal del Trabajo.',
        basePrice: 1800,
        selected: true
      },
      {
        id: 'payroll_imss',
        name: 'Maquila de Nóminas & Trámites IMSS / IDSE',
        description: 'Timbrado de recibos de nómina CFDI 4.0, altas/bajas IMSS y líneas de captura SIPARE.',
        basePrice: 1000,
        selected: true
      },
      {
        id: 'fiscal_shield',
        name: 'Blindaje Fiscal & Diagnóstico Preventivo',
        description: 'Estrategias de deducción en estricto apego a la ley y atención a requerimientos tributarios.',
        basePrice: 1500,
        selected: false
      }
    ] as AdditionalService[],

    // Contact info
    clientName: '',
    clientPhone: '',
    clientEmail: '',
    clientNotes: ''
  }),

  getters: {
    baseMonthlyRate(state): number {
      return state.basePrices[state.clientType] || 2500
    },

    invoiceCost(state): number {
      if (state.invoiceCount <= 10) return 0
      if (state.invoiceCount <= 50) return (state.invoiceCount - 10) * 20
      return 40 * 20 + (state.invoiceCount - 50) * 15
    },

    employeeCost(state): number {
      if (state.employeeCount === 0) return 0
      return state.employeeCount * 180
    },

    addonsTotal(state): number {
      return state.additionalServices
        .filter(s => s.selected)
        .reduce((sum, s) => sum + s.basePrice, 0)
    },

    calculatedTotal(): number {
      const base = this.baseMonthlyRate
      const invoices = this.invoiceCost
      const employees = this.employeeCost
      const addons = this.addonsTotal
      
      const total = base + invoices + employees + addons
      return Math.max(5000, Math.round(total / 50) * 50)
    },

    clientTypeLabel(state): string {
      const map: Record<string, string> = {
        moral: 'Persona Moral (Empresa / PyME)',
        fisica: 'Persona Física (Act. Empresarial)',
        resico: 'Régimen RESICO',
        emprendedor: 'Emprendedor / Nuevo Negocio'
      }
      return map[state.clientType] || state.clientType
    },

    whatsappQuoteMessage(): string {
      const selectedAddons = this.additionalServices
        .filter(s => s.selected)
        .map(s => `• ${s.name}`)
        .join('\n')

      const message = `Hola, me gustaría solicitar una propuesta formal de Consultoría Contable y Contratación:\n\n` +
        `• Esquema: ${this.clientTypeLabel}\n` +
        `• Volumen CFDI aprox: ${this.invoiceCount} facturas/mes\n` +
        `• Colaboradores a gestionar/contratar: ${this.employeeCount}\n` +
        `• Servicios requeridos:\n${selectedAddons}\n\n` +
        `• Presupuesto estimado: $${this.calculatedTotal.toLocaleString('es-MX')} MXN/mes\n\n` +
        `Quedo en espera de su diagnóstico y propuesta.`

      return `https://wa.me/527715671179?text=${encodeURIComponent(message)}`
    }
  },

  actions: {
    setClientType(type: 'moral' | 'fisica' | 'resico' | 'emprendedor') {
      this.clientType = type
    },
    toggleService(serviceId: string) {
      const s = this.additionalServices.find(item => item.id === serviceId)
      if (s) {
        s.selected = !s.selected
      }
    }
  }
})
