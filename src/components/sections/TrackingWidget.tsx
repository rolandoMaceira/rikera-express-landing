import { useState } from 'react'
import { motion, AnimatePresence, useAnimation } from 'framer-motion'
import {
  Search, Loader2, Package, MapPin, Box,
  CheckCircle2, Circle, MessageCircle, AlertCircle, ArrowRight,
} from 'lucide-react'

// ── Constants ────────────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const

type TrackingState = 'empty' | 'loading' | 'result' | 'not-found'
type StepStatus    = 'done' | 'active' | 'pending'

interface TimelineStepData {
  status:   StepStatus
  title:    string
  location: string
  time:     string
}

const TRUST_PILLS = [
  { emoji: '🔒', label: 'Sin registro necesario'       },
  { emoji: '⚡', label: 'Resultado instantáneo'        },
  { emoji: '📦', label: 'Actualización en tiempo real' },
]

const TIMELINE_STEPS: TimelineStepData[] = [
  {
    status:   'done',
    title:    'Paquete recogido',
    location: 'Madrid, España',
    time:     '14 Apr 2026 · 10:32',
  },
  {
    status:   'done',
    title:    'En almacén de tránsito',
    location: 'Madrid Hub',
    time:     '14 Apr 2026 · 18:45',
  },
  {
    status:   'active',
    title:    'En vuelo hacia Cuba',
    location: 'Vuelo IB6830 Madrid → La Habana',
    time:     '16 Apr 2026 · En progreso',
  },
  {
    status:   'pending',
    title:    'Entrega en destino',
    location: 'La Habana, Cuba',
    time:     'Estimado: 18-20 Apr 2026',
  },
]

// ── EmptyState ────────────────────────────────────────────────
function EmptyState() {
  return (
    <motion.div
      className="flex flex-wrap items-center justify-center gap-3 mt-6"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      {TRUST_PILLS.map((pill, i) => (
        <motion.span
          key={pill.label}
          className="inline-flex items-center gap-2 text-xs rounded-full px-4 py-2"
          style={{
            backgroundColor: '#FFFFFF',
            border:          '1px solid #D6E2EC',
            color:           '#64748B',
          }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 + i * 0.08, ease: EASE }}
        >
          <span aria-hidden>{pill.emoji}</span>
          {pill.label}
        </motion.span>
      ))}
    </motion.div>
  )
}

// ── LoadingSkeleton ───────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <motion.div
      className="max-w-2xl mx-auto mt-6 rounded-2xl p-5 sm:p-6 animate-pulse"
      style={{ backgroundColor: '#FFFFFF', border: '1px solid #D6E2EC', boxShadow: '0 4px 20px rgba(0,49,79,0.07)' }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      {/* Top row */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-2">
          <div className="h-3 w-32 rounded" style={{ backgroundColor: '#E8F1F8' }} />
          <div className="h-5 w-52 rounded" style={{ backgroundColor: '#E8F1F8' }} />
          <div className="h-3 w-28 rounded" style={{ backgroundColor: '#E8F1F8' }} />
        </div>
        <div className="h-8 w-24 rounded-full" style={{ backgroundColor: '#E8F1F8' }} />
      </div>

      {/* Info row */}
      <div
        className="grid grid-cols-3 gap-4 mt-5 pt-5"
        style={{ borderTop: '1px solid #E8F1F8' }}
      >
        {[0, 1, 2].map(i => (
          <div key={i} className="flex flex-col gap-2">
            <div className="h-3 w-12 rounded" style={{ backgroundColor: '#E8F1F8' }} />
            <div className="h-4 w-20 rounded" style={{ backgroundColor: '#E8F1F8' }} />
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="mt-5 pt-5 flex flex-col gap-5" style={{ borderTop: '1px solid #E8F1F8' }}>
        {[80, 72, 68, 60].map((w, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="w-7 h-7 rounded-full shrink-0" style={{ backgroundColor: '#E8F1F8' }} />
            <div className="flex flex-col gap-1.5 flex-1">
              <div className="h-4 rounded" style={{ backgroundColor: '#E8F1F8', width: `${w}%` }} />
              <div className="h-3 rounded" style={{ backgroundColor: '#E8F1F8', width: `${w - 20}%` }} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ── TimelineStep ──────────────────────────────────────────────
function TimelineStep({ step, index }: { step: TimelineStepData; index: number }) {
  const isDone    = step.status === 'done'
  const isActive  = step.status === 'active'
  const isPending = step.status === 'pending'

  return (
    <motion.div
      className="flex gap-3 sm:gap-4 items-start"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: 0.3 + index * 0.1, ease: EASE }}
    >
      {/* Dot */}
      <div className="shrink-0 mt-0.5">
        {isDone && (
          <div
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: 'rgba(34,197,94,0.15)',
              border:          '1px solid #22c55e',
            }}
          >
            <CheckCircle2
              className="w-3 h-3 sm:w-3.5 sm:h-3.5"
              style={{ color: '#4ade80' }}
              strokeWidth={2.5}
            />
          </div>
        )}

        {isActive && (
          <div className="relative w-6 h-6 sm:w-7 sm:h-7">
            {/* Ping ring */}
            <span
              className="absolute inset-0 rounded-full animate-ping"
              style={{ backgroundColor: 'rgba(14,165,233,0.2)' }}
            />
            <div
              className="relative w-6 h-6 sm:w-7 sm:h-7 rounded-full
                         flex items-center justify-center"
              style={{
                backgroundColor: 'rgba(14,165,233,0.15)',
                border:          '2px solid #0EA5E9',
              }}
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#0EA5E9' }} />
            </div>
          </div>
        )}

        {isPending && (
          <div
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: '#F0F4F8',
              border:          '1px solid #D6E2EC',
            }}
          >
            <Circle className="w-3 h-3" style={{ color: '#94A3B8' }} strokeWidth={1.5} />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="pb-1 min-w-0">
        <p
          className="text-sm leading-snug"
          style={{
            color:      isPending ? '#94A3B8' : '#00314F',
            fontWeight: isActive ? 600 : 400,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          {step.title}
        </p>
        <p
          className="text-xs mt-0.5"
          style={{
            color: isActive ? '#0EA5E9' : isPending ? '#94A3B8' : '#64748B',
          }}
        >
          {step.location}
        </p>
        <p
          className="text-xs mt-0.5"
          style={{ color: isPending ? '#94A3B8' : '#64748B' }}
        >
          {step.time}
        </p>
      </div>
    </motion.div>
  )
}

// ── ResultCard ────────────────────────────────────────────────
function ResultCard({ trackingNumber }: { trackingNumber: string }) {
  const display = trackingNumber.trim() || 'TP-MAD-20260416-0042'

  return (
    <motion.div
      className="max-w-2xl mx-auto mt-6 rounded-2xl p-5 sm:p-6"
      style={{
        backgroundColor: '#FFFFFF',
        border:          '1px solid #D6E2EC',
        boxShadow:       '0 8px 32px rgba(0,49,79,0.08)',
      }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      {/* ── Top row ── */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
        <div>
          <p className="text-xs" style={{ color: '#64748B' }}>Número de seguimiento</p>
          <p
            className="text-base sm:text-lg font-bold font-mono mt-0.5 break-all"
            style={{ color: '#00314F' }}
          >
            {display}
          </p>
          <p className="text-xs mt-1" style={{ color: '#64748B' }}>Registrado el 16 Apr 2026</p>
        </div>

        {/* Status badge */}
        <div
          className="inline-flex items-center gap-2 self-start shrink-0 rounded-full px-3 sm:px-4 py-1.5"
          style={{
            backgroundColor: 'rgba(14,165,233,0.1)',
            border:          '1px solid rgba(14,165,233,0.3)',
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse shrink-0"
            style={{ backgroundColor: '#0EA5E9' }}
          />
          <span
            className="text-xs sm:text-sm font-semibold whitespace-nowrap"
            style={{ color: '#0EA5E9' }}
          >
            ✈ En vuelo
          </span>
        </div>
      </div>

      {/* ── Package info ── */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5 pt-5"
        style={{ borderTop: '1px solid #E8F1F8' }}
      >
        <div className="flex items-start gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: '#E8F1F8' }}
          >
            <Package className="w-4 h-4" style={{ color: '#0EA5E9' }} strokeWidth={2} />
          </div>
          <div>
            <p className="text-xs" style={{ color: '#64748B' }}>Origen</p>
            <p className="text-sm font-medium mt-0.5" style={{ color: '#00314F' }}>Madrid, España</p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: '#E8F1F8' }}
          >
            <MapPin className="w-4 h-4" style={{ color: '#0EA5E9' }} strokeWidth={2} />
          </div>
          <div>
            <p className="text-xs" style={{ color: '#64748B' }}>Destino</p>
            <p className="text-sm font-medium mt-0.5" style={{ color: '#00314F' }}>La Habana, Cuba</p>
          </div>
        </div>

        {/* Weight — hidden on mobile */}
        <div className="hidden sm:flex items-start gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: '#E8F1F8' }}
          >
            <Box className="w-4 h-4" style={{ color: '#0EA5E9' }} strokeWidth={2} />
          </div>
          <div>
            <p className="text-xs" style={{ color: '#64748B' }}>Peso</p>
            <p className="text-sm font-medium mt-0.5" style={{ color: '#00314F' }}>4.5 kg</p>
          </div>
        </div>
      </div>

      {/* ── Timeline ── */}
      <div className="mt-5 pt-5" style={{ borderTop: '1px solid #E8F1F8' }}>
        <p
          className="text-sm font-semibold mb-4"
          style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Historial de estados
        </p>

        <div>
          {TIMELINE_STEPS.map((step, i) => (
            <div key={step.title}>
              <TimelineStep step={step} index={i} />
              {i < TIMELINE_STEPS.length - 1 && (
                <div
                  className="ml-3 sm:ml-3.5 w-0.5 h-3 sm:h-4 my-0.5"
                  style={{
                    backgroundColor:
                      step.status === 'done' ? 'rgba(34,197,94,0.2)' : '#E8F1F8',
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Footer ── */}
      {/* TODO: replace mock data with real Supabase query by tracking number */}
      <div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mt-5 pt-4"
        style={{ borderTop: '1px solid #E8F1F8' }}
      >
        <p className="text-sm" style={{ color: '#64748B' }}>
          ¿Tienes alguna duda sobre tu envío?
        </p>
        <a
          href="https://wa.me/34900000000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium
                     hover:opacity-80 transition-opacity duration-200 shrink-0"
          style={{ color: '#0EA5E9' }}
        >
          <MessageCircle className="w-4 h-4" strokeWidth={2} />
          Contactar por WhatsApp
          <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
        </a>
      </div>
    </motion.div>
  )
}

// ── NotFoundCard ──────────────────────────────────────────────
function NotFoundCard() {
  return (
    <motion.div
      className="max-w-2xl mx-auto mt-6 rounded-2xl p-5"
      style={{
        backgroundColor: 'rgba(238,41,59,0.05)',
        border:          '1px solid rgba(238,41,59,0.2)',
      }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <div className="flex items-start gap-4">
        <AlertCircle
          className="w-5 h-5 shrink-0 mt-0.5"
          style={{ color: '#EE293B' }}
          strokeWidth={2}
        />
        <div>
          <p className="text-sm font-semibold" style={{ color: '#00314F' }}>
            No encontramos ese número
          </p>
          <p className="text-sm mt-1" style={{ color: '#64748B' }}>
            Verifica que el formato sea correcto: TP-XXX-YYYYMMDD-0000
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-1.5 text-sm mt-2
                       hover:opacity-80 transition-opacity duration-200"
            style={{ color: '#EE293B' }}
          >
            Contactar soporte
            <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

// ── Main component ────────────────────────────────────────────
export default function TrackingWidget() {
  const [query, setQuery] = useState('')
  const [state, setState] = useState<TrackingState>('empty')
  const inputControls     = useAnimation()

  const handleSearch = async () => {
    if (!query.trim()) {
      void inputControls.start({
        x: [0, -10, 10, -10, 10, -5, 5, 0],
        transition: { duration: 0.45 },
      })
      return
    }
    try {
      setState('loading')
      // TODO: replace setTimeout mock with Supabase query
      await new Promise<void>(resolve => setTimeout(resolve, 1500))
      setState('result')
    } catch {
      setState('not-found')
    }
  }

  return (
    <section
      id="tracking"
      className="relative w-full py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      {/* ── Atmospheric background ──────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     w-[700px] h-[500px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(14,165,233,0.07) 0%, transparent 65%)',
          }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.18]">
          <defs>
            <pattern
              id="track-dots" x="0" y="0" width="32" height="32"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#track-dots)" />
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

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8">

        {/* ── Section header ──────────────────────────────────── */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span
            className="inline-block text-[0.68rem] font-semibold tracking-widest uppercase mb-4"
            style={{ color: '#0EA5E9' }}
          >
            SEGUIMIENTO EN TIEMPO REAL
          </span>
          <h2
            className="font-bold leading-[1.1]"
            style={{
              fontSize:   'clamp(1.8rem, 3.5vw, 2.625rem)',
              color:      '#00314F',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Rastrea tu paquete{' '}
            <span style={{ color: '#0EA5E9' }}>en segundos</span>
          </h2>
          <p
            className="text-sm mt-3 mx-auto leading-relaxed"
            style={{ color: '#334155', maxWidth: 420 }}
          >
            Introduce el número de seguimiento que recibiste al registrar tu envío.
          </p>
        </motion.div>

        {/* ── Search box ──────────────────────────────────────── */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
        >
          <motion.div
            animate={inputControls}
            className="flex flex-col sm:flex-row items-stretch gap-2 rounded-2xl p-2"
            style={{
              backgroundColor: '#FFFFFF',
              border:          '1px solid #D6E2EC',
              boxShadow:       '0 8px 32px rgba(0,49,79,0.08)',
            }}
          >
            {/* Search icon — desktop */}
            <div className="hidden sm:flex items-center pl-2 shrink-0">
              <Search className="w-5 h-5" style={{ color: '#94A3B8' }} strokeWidth={2} />
            </div>

            {/* Input */}
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') void handleSearch() }}
              placeholder="Ej: TP-MAD-20260416-0042"
              className="flex-1 bg-transparent text-base outline-none
                         px-3 sm:px-2 py-3 font-mono placeholder:text-[#94A3B8]"
              style={{ color: '#00314F' }}
            />

            {/* Button */}
            <motion.button
              type="button"
              onClick={() => void handleSearch()}
              disabled={state === 'loading'}
              className="inline-flex items-center justify-center gap-2
                         font-semibold text-white rounded-xl px-5 sm:px-6 py-3
                         w-full sm:w-auto shrink-0 disabled:opacity-70
                         transition-colors duration-200"
              style={{ backgroundColor: '#EE293B' }}
              whileHover={state !== 'loading' ? { backgroundColor: '#CC1F2D' } : {}}
              whileTap={state !== 'loading'   ? { scale: 0.97 }               : {}}
            >
              {state === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Buscando…</span>
                </>
              ) : (
                <>
                  <span>Rastrear</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Hint */}
          <p className="text-center text-xs mt-2" style={{ color: '#64748B' }}>
            El número de seguimiento tiene el formato TP-XXX-YYYYMMDD-0000
          </p>
        </motion.div>

        {/* ── Stateful content ────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {state === 'empty'     && <EmptyState    key="empty"     />}
          {state === 'loading'   && <LoadingSkeleton key="loading" />}
          {state === 'result'    && <ResultCard    key="result"    trackingNumber={query} />}
          {state === 'not-found' && <NotFoundCard  key="not-found" />}
        </AnimatePresence>
      </div>
    </section>
  )
}
