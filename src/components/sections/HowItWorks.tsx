import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check, ShoppingCart, Truck, MapPin,
  ArrowRight, ChevronDown, Package,
} from 'lucide-react'
import AuthModal from '../shared/AuthModal'
import { usePricing } from '../../hooks/usePricing'
import type { PrecioResult } from '../../types/pricing'
import { useAuth } from '../../hooks/useAuth'

// ── Constants ────────────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const

const TABS = [
  { id: 'cotiza',     label: '1  Cotiza online' },
  { id: 'recogemos',  label: '2  Recogemos'     },
  { id: 'entregamos', label: '3  Entregamos'    },
] as const

type TabId = typeof TABS[number]['id']

const STEP_DATA = {
  cotiza: {
    badge:      'Paso 01',
    h3line1:    'Cotiza tu envío',
    h3line2:    'en minutos',
    body:       'Usa nuestra calculadora online, selecciona el destino, el peso y dinos qué tipo de paquete es. Recibes el precio final al instante — sin sorpresas ni costos ocultos.',
    checks: [
      'Precio cerrado desde el primer momento',
      'Seguro básico incluido automáticamente',
      'Aduanas y documentación gestionadas por nosotros',
    ],
    featureText: 'Pago 100% online — tarjeta, transferencia o Bizum',
  },
  recogemos: {
    badge:      'Paso 02',
    h3line1:    'Recogemos en',
    h3line2:    'tu puerta',
    body:       'Coordinamos la recogida en tu domicilio o puedes traer el paquete a nuestro punto en Madrid. Nosotros nos encargamos del resto.',
    checks: [
      'Recogida gratuita en Madrid y alrededores',
      'Horarios flexibles de lunes a sábado',
      'Embalaje reforzado disponible',
    ],
    featureText: 'Seguimiento en tiempo real desde la recogida',
  },
  entregamos: {
    badge:      'Paso 03',
    h3line1:    'Tu familia lo recibe',
    h3line2:    'en casa',
    body:       'Una vez en Cuba, nuestros socios locales se encargan de la entrega puerta a puerta en las 15 provincias. Sin que tu familia tenga que moverse.',
    checks: [
      'Entrega en las 15 provincias de Cuba',
      'Notificación al destinatario al llegar',
      'Sin costos adicionales en destino',
    ],
    featureText: 'Cobertura total: La Habana, Santiago, Holguín y más',
  },
} satisfies Record<TabId, {
  badge: string; h3line1: string; h3line2: string
  body: string; checks: string[]; featureText: string
}>

const FEATURE_ICONS: Record<TabId, typeof ShoppingCart> = {
  cotiza:     ShoppingCart,
  recogemos:  Truck,
  entregamos: MapPin,
}

const TRACKING_STEPS = [
  { label: 'Recogido',   time: '14 Abr · 10:22', status: 'done'    },
  { label: 'En almacén', time: '14 Abr · 15:45', status: 'done'    },
  { label: 'En vuelo',   time: '15 Abr · 08:30', status: 'active'  },
  { label: 'Entregado',  time: '—',              status: 'pending' },
] as const

const PROVINCES = [
  { name: 'La Habana',        highlight: true  },
  { name: 'Santiago de Cuba', highlight: false },
  { name: 'Holguín',          highlight: false },
  { name: 'Camagüey',         highlight: false },
  { name: 'Matanzas',         highlight: false },
  { name: 'Villa Clara',      highlight: false },
  { name: 'Granma',           highlight: false },
  { name: 'Sancti Spíritus',  highlight: false },
  { name: 'Cienfuegos',       highlight: false },
  { name: 'Las Tunas',        highlight: false },
  { name: 'Pinar del Río',    highlight: false },
  { name: 'Artemisa',         highlight: false },
  { name: 'Mayabeque',        highlight: false },
  { name: 'Ciego de Ávila',   highlight: false },
  { name: 'Guantánamo',       highlight: false },
]

// ── Shared styles ────────────────────────────────────────────
const CARD_STYLE: React.CSSProperties = {
  backgroundColor: '#FFFFFF',
  border:          '1px solid #E8F1F8',
  boxShadow:       '0 4px 24px rgba(0,49,79,0.08)',
}

const INPUT_STYLE: React.CSSProperties = {
  backgroundColor: '#F0F4F8',
  border:          '1px solid #D6E2EC',
  color:           '#00314F',
}

const LABEL_STYLE: React.CSSProperties = {
  color: '#64748B',
}

// ── Main component ───────────────────────────────────────────
export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState<TabId>('cotiza')
  const [authOpen,  setAuthOpen]  = useState(false)
  const { user } = useAuth()

  const step       = STEP_DATA[activeTab]
  const FeatureIcon = FEATURE_ICONS[activeTab]

  return (
    <section
      id="how-it-works"
      className="relative w-full py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      {/* ── Atmospheric background ──────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px]"
          style={{
            background:
              'radial-gradient(ellipse at top right, rgba(14,165,233,0.07) 0%, transparent 65%)',
          }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.18]">
          <defs>
            <pattern id="hiw-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hiw-dots)" />
        </svg>
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #D6E2EC, transparent)' }}
        />
        {/* Section-to-dark transition bridge */}
        <div
          className="absolute inset-x-0 bottom-0 h-20"
          style={{ background: 'linear-gradient(to bottom, transparent, #020B18)' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">

        {/* ── Section header ──────────────────────────────────── */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <span
            className="inline-block text-[0.7rem] font-semibold tracking-widest uppercase mb-4"
            style={{ color: '#0EA5E9' }}
          >
            PROCESO DE ENVÍO
          </span>
          <h2
            className="font-bold leading-tight mb-5"
            style={{
              fontSize: 'clamp(1.9rem, 4vw, 3rem)',
              color: '#00314F',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            ¿Cómo <span style={{ color: '#0EA5E9' }}>funciona</span>?
          </h2>
          <p
            className="mx-auto text-[0.9375rem] leading-relaxed"
            style={{ color: '#334155', maxWidth: 520 }}
          >
            Tres pasos simples para que tu paquete llegue desde España hasta
            la puerta de tu familia en Cuba.
          </p>
        </motion.div>

        {/* ── Tab navigation ──────────────────────────────────── */}
        <motion.div
          className="flex justify-center mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
        >
          {/* Scrollable pill container */}
          <div
            className="flex gap-1.5 p-1.5 rounded-full overflow-x-auto
                       scrollbar-none max-w-full"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #D6E2EC',
              boxShadow: '0 2px 8px rgba(0,49,79,0.06)',
            }}
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative px-5 py-2 rounded-full text-[0.875rem] font-medium
                           whitespace-nowrap transition-colors duration-200 focus:outline-none"
                style={{ color: activeTab === tab.id ? '#FFFFFF' : '#64748B', cursor: 'pointer' }}
              >
                {/* Sliding active pill */}
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="tab-active-bg"
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: '#0EA5E9' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Tab content ─────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0  }}
            exit={{   opacity: 0, x: -24 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            {/* ── LEFT: text content ──────────────────────────── */}
            <div className="flex flex-col gap-6">

              {/* Step badge */}
              <span
                className="self-start text-[0.7rem] font-semibold tracking-widest
                           uppercase px-3 py-1.5 rounded-full"
                style={{
                  backgroundColor: '#E8F1F8',
                  color: '#0EA5E9',
                  border: '1px solid rgba(14,165,233,0.2)',
                }}
              >
                {step.badge}
              </span>

              {/* H3 */}
              <h3
                className="font-bold leading-[1.1]"
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
                  color: '#00314F',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                {step.h3line1}<br />
                <span style={{ color: '#0EA5E9' }}>{step.h3line2}</span>
              </h3>

              {/* Body */}
              <p
                className="text-[0.9375rem] leading-relaxed"
                style={{ color: '#334155', maxWidth: 460 }}
              >
                {step.body}
              </p>

              {/* Checkmarks */}
              <ul className="flex flex-col gap-3.5">
                {step.checks.map((check) => (
                  <li key={check} className="flex items-start gap-3">
                    <span
                      className="flex-shrink-0 flex items-center justify-center
                                 w-5 h-5 rounded-full mt-0.5"
                      style={{ backgroundColor: '#E8F1F8' }}
                    >
                      <Check
                        className="w-3 h-3"
                        style={{ color: '#0EA5E9' }}
                        strokeWidth={3}
                      />
                    </span>
                    <span className="text-[0.9rem]" style={{ color: '#334155' }}>
                      {check}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Feature highlight box */}
              <div
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl"
                style={{
                  backgroundColor: '#E8F1F8',
                  border: '1px solid rgba(14,165,233,0.2)',
                }}
              >
                <FeatureIcon
                  className="w-[18px] h-[18px] shrink-0"
                  style={{ color: '#0EA5E9' }}
                  strokeWidth={2}
                />
                <span
                  className="text-[0.875rem] font-medium"
                  style={{ color: '#334155' }}
                >
                  {step.featureText}
                </span>
              </div>
            </div>

            {/* ── RIGHT: mock card ────────────────────────────── */}
            <div>
              {activeTab === 'cotiza'     && <CalculatorCard onOpenAuth={() => setAuthOpen(true)} isLoggedIn={!!user} />}
              {activeTab === 'recogemos'  && <TrackingCard    />}
              {activeTab === 'entregamos' && <DestinationsCard />}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Bottom CTAs ─────────────────────────────────────── */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <motion.button
            type="button"
            onClick={() => user
              ? document.getElementById('cotizar')?.scrollIntoView({ behavior: 'smooth' })
              : setAuthOpen(true)
            }
            className="inline-flex items-center justify-center gap-2
                       text-[0.9375rem] font-semibold text-white
                       px-7 py-3.5 rounded-full w-full sm:w-auto cursor-pointer"
            style={{ backgroundColor: '#EE293B' }}
            whileHover={{ scale: 1.04, backgroundColor: '#CC1F2D' }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          >
            Quiero cotizar mi envío ahora
            <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
          </motion.button>

          <motion.a
            href="#destinos"
            className="inline-flex items-center justify-center gap-2
                       text-[0.9375rem] font-semibold
                       px-7 py-3.5 rounded-full border
                       w-full sm:w-auto transition-colors duration-200"
            style={{ borderColor: '#0EA5E9', color: '#0EA5E9' }}
            whileHover={{ backgroundColor: 'rgba(14,165,233,0.08)' }}
            whileTap={{ scale: 0.97 }}
          >
            Ver todos los destinos
          </motion.a>
        </motion.div>
      </div>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        initial="register"
      />
    </section>
  )
}

// ── Calculator Card ───────────────────────────────────────────
interface CalculatorCardProps {
  isLoggedIn: boolean
  onOpenAuth: () => void
}

const REGION_ORDER = ['Occidente', 'Centro', 'Oriente']

function CalculatorCard({ onOpenAuth: _onOpenAuth }: CalculatorCardProps) {
  // Prices loaded from Supabase provincias_precios
  const { provincias, municipiosHabana, loading, calcularPrecio } = usePricing()
  const [provinciaId, setProvinciaId] = useState('')
  const [municipioId, setMunicipioId] = useState('')
  const [peso,        setPeso]        = useState('')
  const [resultado,   setResultado]   = useState<PrecioResult | null>(null)
  const [pesoError,   setPesoError]   = useState(false)

  const selectedProvincia = provincias.find(p => p.id === provinciaId)
  const isHabana = selectedProvincia?.provincia === 'La Habana'

  const regionGroups = REGION_ORDER.map(r => ({
    region:     r,
    provincias: provincias.filter(p => p.region === r),
  })).filter(g => g.provincias.length > 0)

  const handleCalcular = () => {
    const kg = parseFloat(peso)
    if (!provinciaId || !kg || kg <= 0) {
      setPesoError(!kg || kg <= 0)
      return
    }
    setPesoError(false)
    const result = calcularPrecio(provinciaId, kg, isHabana ? municipioId || undefined : undefined)
    setResultado(result)
  }

  return (
    <div className="rounded-2xl p-6 space-y-4" style={CARD_STYLE}>

      {/* Row 1: Origen | Destino | Peso */}
      <div className="grid grid-cols-3 gap-3">

        <div>
          <p className="text-[0.64rem] font-semibold uppercase tracking-widest mb-1.5"
            style={LABEL_STYLE}>Origen</p>
          <div
            className="px-3 py-2.5 rounded-xl text-[0.8rem] font-medium"
            style={{ ...INPUT_STYLE, color: '#94A3B8' }}
          >
            Madrid, ES
          </div>
        </div>

        <div>
          <p className="text-[0.64rem] font-semibold uppercase tracking-widest mb-1.5"
            style={LABEL_STYLE}>Destino</p>
          <div className="relative">
            <select
              className="w-full appearance-none px-3 py-2.5 rounded-xl
                         text-[0.8rem] font-medium focus:outline-none cursor-pointer"
              style={{ ...INPUT_STYLE, color: provinciaId ? '#00314F' : '#94A3B8' }}
              value={provinciaId}
              onChange={e => {
                setProvinciaId(e.target.value)
                setMunicipioId('')
                setResultado(null)
              }}
              disabled={loading}
            >
              <option value="">Provincia</option>
              {regionGroups.map(g => (
                <optgroup key={g.region} label={g.region}>
                  {g.provincias.map(p => (
                    <option key={p.id} value={p.id}>{p.provincia}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2
                                    w-3 h-3 pointer-events-none"
              style={{ color: '#94A3B8' }} />
          </div>
        </div>

        <div>
          <p className="text-[0.64rem] font-semibold uppercase tracking-widest mb-1.5"
            style={LABEL_STYLE}>Peso (kg)</p>
          <input
            type="number"
            min="0.5"
            step="0.5"
            value={peso}
            onChange={e => { setPeso(e.target.value); setPesoError(false); setResultado(null) }}
            className="w-full px-3 py-2.5 rounded-xl text-[0.8rem]
                       font-medium focus:outline-none"
            style={{
              ...INPUT_STYLE,
              border: pesoError ? '1px solid #EE293B' : INPUT_STYLE.border,
            }}
            placeholder="5"
          />
          {pesoError && (
            <p className="text-[0.6rem] mt-1" style={{ color: '#EE293B' }}>
              Ingresa un peso válido
            </p>
          )}
        </div>
      </div>

      {/* Municipio row (La Habana only) */}
      {isHabana && (
        <div>
          <p className="text-[0.64rem] font-semibold uppercase tracking-widest mb-1.5"
            style={LABEL_STYLE}>Municipio</p>
          <div className="relative">
            <select
              className="w-full appearance-none px-3 py-2.5 rounded-xl
                         text-[0.8rem] font-medium focus:outline-none cursor-pointer"
              style={{ ...INPUT_STYLE, color: municipioId ? '#00314F' : '#94A3B8' }}
              value={municipioId}
              onChange={e => { setMunicipioId(e.target.value); setResultado(null) }}
            >
              <option value="">Todos los municipios</option>
              {municipiosHabana.map(m => (
                <option key={m.id} value={m.id}>{m.municipio}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2
                                    w-3 h-3 pointer-events-none"
              style={{ color: '#94A3B8' }} />
          </div>
        </div>
      )}

      {/* CTA */}
      <div>
        <button
          type="button"
          onClick={handleCalcular}
          disabled={loading}
          className="w-full py-[11px] rounded-xl text-[0.8rem] font-bold text-white
                     flex items-center justify-center gap-1 cursor-pointer
                     disabled:opacity-60 transition-opacity duration-150"
          style={{ backgroundColor: '#EE293B' }}
        >
          Calcular precio
          <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
        </button>
      </div>

      {/* Divider */}
      <div style={{ borderTop: '1px solid #E8F1F8' }} />

      {/* Result */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-widest mb-1.5"
            style={{ color: '#64748B' }}>
            TOTAL ESTIMADO
          </p>
          {resultado ? (
            <>
              <p
                className="font-bold leading-none"
                style={{
                  fontSize:   '2.1rem',
                  color:      '#00314F',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                {resultado.esRangoPrecio
                  ? `€\u2009${resultado.total.toFixed(2)} – €\u2009${resultado.totalMax!.toFixed(2)}`
                  : `€\u2009${resultado.total.toFixed(2)}`}
              </p>
              <p className="text-slate-400 text-xs mt-1">{resultado.desglose}</p>
              {parseFloat(peso) < 4 && (
                <p className="text-[0.68rem] mt-1" style={{ color: '#0EA5E9' }}>
                  Precio fijo por paquete pequeño
                </p>
              )}
            </>
          ) : (
            <p
              className="font-bold leading-none"
              style={{
                fontSize:   '2.1rem',
                color:      '#CBD5E1',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              —
            </p>
          )}
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl shrink-0"
          style={{ backgroundColor: '#E8F1F8' }}
        >
          <Check className="w-3.5 h-3.5 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={2.5} />
          <span className="text-[0.72rem] font-medium" style={{ color: '#0EA5E9' }}>
            Sin costos ocultos
          </span>
        </div>
      </div>

      {/* Trust badges */}
      <div
        className="grid grid-cols-2 gap-2 pt-4"
        style={{ borderTop: '1px solid #E8F1F8' }}
      >
        {['Seguro incluido', 'Aduanas gestionadas', 'Recogida gratis', 'Respuesta rápida'].map((b) => (
          <div key={b} className="flex items-center gap-1.5">
            <Check className="w-3 h-3 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={3} />
            <span className="text-[0.71rem] font-medium" style={{ color: '#64748B' }}>{b}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Mock card: Tracking timeline ─────────────────────────────
function TrackingCard() {
  return (
    <div className="rounded-2xl p-6" style={CARD_STYLE}>

      {/* Package header */}
      <div
        className="flex items-center gap-3 mb-6 pb-5"
        style={{ borderBottom: '1px solid #E8F1F8' }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: '#E8F1F8' }}
        >
          <Package className="w-5 h-5" style={{ color: '#0EA5E9' }} strokeWidth={2} />
        </div>
        <div>
          <p className="text-[0.68rem] font-medium mb-0.5" style={{ color: '#64748B' }}>
            Número de envío
          </p>
          <p
            className="text-[0.875rem] font-bold font-mono tracking-wide"
            style={{ color: '#00314F' }}
          >
            TP-MAD-20260416-0042
          </p>
        </div>
        <span
          className="ml-auto text-[0.65rem] font-semibold px-2 py-1 rounded-full shrink-0"
          style={{ backgroundColor: 'rgba(14,165,233,0.1)', color: '#0EA5E9' }}
        >
          EN TRÁNSITO
        </span>
      </div>

      {/* Timeline */}
      <div className="flex flex-col">
        {TRACKING_STEPS.map((ts, i) => {
          const isLast   = i === TRACKING_STEPS.length - 1
          const isDone   = ts.status === 'done'
          const isActive = ts.status === 'active'

          return (
            <div key={ts.label} className="flex gap-4">
              {/* Dot + connector column */}
              <div className="flex flex-col items-center">
                <div className="relative flex items-center justify-center w-6 h-6 shrink-0">
                  {isDone && (
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: '#E8F1F8' }}
                    >
                      <Check className="w-3 h-3" style={{ color: '#0EA5E9' }} strokeWidth={3} />
                    </div>
                  )}

                  {isActive && (
                    <>
                      <motion.div
                        className="absolute w-5 h-5 rounded-full"
                        style={{ backgroundColor: 'rgba(14,165,233,0.35)' }}
                        animate={{ scale: [1, 1.9, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      />
                      <div
                        className="w-[14px] h-[14px] rounded-full relative"
                        style={{ backgroundColor: '#0EA5E9' }}
                      />
                    </>
                  )}

                  {ts.status === 'pending' && (
                    <div
                      className="w-[14px] h-[14px] rounded-full"
                      style={{ border: '2px solid #D6E2EC', backgroundColor: '#F0F4F8' }}
                    />
                  )}
                </div>

                {!isLast && (
                  <div
                    className="w-px flex-1 my-0.5"
                    style={{
                      minHeight: 24,
                      backgroundColor: isDone
                        ? 'rgba(14,165,233,0.3)'
                        : '#D6E2EC',
                    }}
                  />
                )}
              </div>

              {/* Label + timestamp */}
              <div
                className="flex-1 flex items-start justify-between pb-5"
              >
                <div>
                  <p
                    className="text-[0.875rem] font-semibold leading-none"
                    style={{
                      color: ts.status === 'pending' ? '#94A3B8' : '#00314F',
                    }}
                  >
                    {ts.label}
                    {isActive && (
                      <span
                        className="ml-2 text-[0.6rem] font-bold uppercase tracking-wider
                                   px-1.5 py-0.5 rounded"
                        style={{
                          backgroundColor: '#E8F1F8',
                          color: '#0EA5E9',
                        }}
                      >
                        AHORA
                      </span>
                    )}
                  </p>
                  {ts.time !== '—' && (
                    <p className="text-[0.71rem] mt-1" style={{ color: '#475569' }}>
                      {ts.time}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Mock card: Destinations ──────────────────────────────────
function DestinationsCard() {
  return (
    <div className="rounded-2xl p-6" style={CARD_STYLE}>

      {/* Header */}
      <div
        className="flex items-center gap-2.5 mb-5 pb-4"
        style={{ borderBottom: '1px solid #E8F1F8' }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: '#E8F1F8' }}
        >
          <MapPin className="w-4 h-4" style={{ color: '#0EA5E9' }} strokeWidth={2} />
        </div>
        <h4
          className="text-[0.9375rem] font-semibold"
          style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Destinos disponibles
        </h4>
        <span
          className="ml-auto text-[0.67rem] font-semibold px-2 py-1 rounded-full shrink-0"
          style={{ backgroundColor: 'rgba(14,165,233,0.1)', color: '#0EA5E9' }}
        >
          15 provincias
        </span>
      </div>

      {/* Province chips */}
      <div className="flex flex-wrap gap-2">
        {PROVINCES.map((p) => (
          <span
            key={p.name}
            className="text-[0.78rem] font-medium px-3 py-1.5 rounded-full"
            style={
              p.highlight
                ? { backgroundColor: '#0EA5E9', color: '#FFFFFF' }
                : {
                    backgroundColor: '#E8F1F8',
                    color: '#0EA5E9',
                    border: '1px solid rgba(14,165,233,0.14)',
                  }
            }
          >
            {p.name}
          </span>
        ))}
      </div>

      {/* Footer note */}
      <p
        className="text-[0.74rem] mt-5 pt-4 leading-relaxed"
        style={{
          borderTop: '1px solid #E8F1F8',
          color: '#64748B',
        }}
      >
        * Tiempo estimado de entrega: 7–14 días hábiles según provincia.
      </p>
    </div>
  )
}
