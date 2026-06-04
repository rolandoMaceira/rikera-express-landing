import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, ArrowRight, Check, ChevronDown } from 'lucide-react'
import AuthModal from '../shared/AuthModal'
import { usePricing } from '../../hooks/usePricing'
import type { PrecioResult } from '../../types/pricing'
import { useAuth } from '../../hooks/useAuth'

// ── Animation helpers ────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const

const fadeUp = (delay: number) => ({
  initial:    { opacity: 0, y: 24 },
  animate:    { opacity: 1, y: 0  },
  transition: { delay, duration: 0.65, ease: EASE },
})

const TRUST_BADGES = [
  'Sin costos ocultos',
  'Seguimiento incluido',
  'Recogida en tu ciudad',
  'Respuesta rápida',
]

const REGION_ORDER = ['Occidente', 'Centro', 'Oriente']

// ── Component ────────────────────────────────────────────────
export default function Hero() {
  const [authOpen, setAuthOpen] = useState(false)
  const { user } = useAuth()

  return (
    <>
      {/* ═══════════════════════════════════════════════════════
          Hero section — min-height 85 vh, dark electric gradient
      ═══════════════════════════════════════════════════════ */}
      <section
        id="hero"
        className="relative w-full overflow-hidden"
        style={{
          minHeight: '85vh',
          paddingTop: 102,
          paddingBottom: 112,
          background:
            'linear-gradient(108deg, #020B18 0%, #041830 45%, #061C3D 100%)',
        }}
      >
        {/* ── Atmospheric layers ─────────────────────────────── */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
          <div
            className="absolute bottom-0 left-0 w-full h-full"
            style={{
              background:
                'radial-gradient(ellipse at 20% 50%, rgba(14,165,233,0.15) 0%, transparent 60%)',
            }}
          />
          <div
            className="absolute -top-40 -right-40 w-[680px] h-[680px] rounded-full opacity-[0.12]"
            style={{
              background:
                'radial-gradient(circle, #0EA5E9 0%, transparent 68%)',
            }}
          />
          <svg className="absolute inset-0 w-full h-full opacity-[0.055]">
            <defs>
              <pattern
                id="hero-dots"
                x="0" y="0"
                width="28" height="28"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-dots)" />
          </svg>
        </div>

        {/* ── Two-column grid ─────────────────────────────────── */}
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

            {/* ── LEFT: text content ─────────────────────────── */}
            <div className="flex flex-col">

              {/* Eyebrow pill */}
              <motion.div {...fadeUp(0.1)} className="mb-5">
                <span
                  className="inline-flex items-center text-[0.78rem] font-semibold
                             tracking-wide uppercase px-3 py-1.5 rounded-full"
                  style={{
                    color: '#0EA5E9',
                    backgroundColor: 'rgba(14,165,233,0.12)',
                    border: '1px solid rgba(14,165,233,0.25)',
                  }}
                >
                  España → Cuba · Puerta a puerta
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                {...fadeUp(0.2)}
                className="font-bold text-white leading-[1.07] tracking-tight mb-6"
                style={{
                  fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                Envíos a Cuba<br />
                con precio fijo<br />
                <span style={{ color: '#38BDF8' }}>y seguro incluido</span>
              </motion.h1>

              {/* Subtext */}
              <motion.p
                {...fadeUp(0.3)}
                className="leading-relaxed mb-8"
                style={{ fontSize: '1rem', maxWidth: 460, color: '#CBD5E1' }}
              >
                Cotiza en minutos, recogemos tu paquete y tu familia
                lo recibe en casa sin pagar nada extra.
              </motion.p>

              {/* CTA buttons */}
              <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-3 mb-7">
                <motion.button
                  type="button"
                  onClick={() => user ? document.getElementById('cotizar')?.scrollIntoView({ behavior: 'smooth' }) : setAuthOpen(true)}
                  className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold
                             text-white px-6 py-3.5 rounded-full cursor-pointer"
                  style={{ backgroundColor: '#EE293B' }}
                  whileHover={{ scale: 1.04, backgroundColor: '#CC1F2D' }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                >
                  <Phone className="w-[15px] h-[15px]" strokeWidth={2.2} />
                  Cotizar envío
                </motion.button>

                <motion.a
                  href="#como-funciona"
                  className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold
                             px-6 py-3.5 rounded-full border transition-colors duration-200"
                  style={{ borderColor: 'rgba(14,165,233,0.45)', color: '#0EA5E9' }}
                  whileHover={{
                    borderColor: 'rgba(14,165,233,0.75)',
                    backgroundColor: 'rgba(14,165,233,0.08)',
                  }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                >
                  Ver cómo funciona
                  <ArrowRight className="w-4 h-4 opacity-70" />
                </motion.a>
              </motion.div>

              {/* Social proof */}
              <motion.p
                {...fadeUp(0.5)}
                className="text-[0.78rem] font-medium"
                style={{ color: '#475569' }}
              >
                +5 000 envíos realizados · En España desde 2018
              </motion.p>
            </div>

            {/* ── RIGHT: hero image ──────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
              className="relative hidden lg:block"
            >
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  height: 480,
                  boxShadow:
                    '0 40px 90px rgba(0,0,0,0.6), 0 0 0 1px rgba(14,165,233,0.1)',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=900"
                  alt="Avión de carga en vuelo — envíos internacionales"
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.86) saturate(1.1)' }}
                  loading="eager"
                />
                <div
                  className="absolute inset-y-0 left-0 w-32 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to right, #041830 0%, transparent 100%)',
                  }}
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(2,11,24,0.5), transparent)',
                  }}
                />
              </div>

              {/* Floating badge — "Seguro incluido" */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.5, ease: EASE }}
                className="absolute -bottom-6 -left-8 rounded-2xl px-5 py-4
                           flex items-center gap-3"
                style={{
                  backgroundColor: '#0A1628',
                  border: '1px solid rgba(14,165,233,0.2)',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: '#EE293B' }}
                >
                  <Check className="w-5 h-5 text-white" strokeWidth={2.6} />
                </div>
                <div className="leading-none">
                  <p
                    className="text-[0.8125rem] font-bold text-white mb-1"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Seguro incluido
                  </p>
                  <p className="text-[0.7rem] text-slate-400">Sin costo adicional</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          Floating calculator card — overlaps section bottom
      ═══════════════════════════════════════════════════════ */}
      <div className="relative z-10 -mt-16 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.65, ease: EASE }}
          className="max-w-4xl mx-auto rounded-2xl overflow-hidden"
          style={{
            backgroundColor: '#0A1628',
            border: '1px solid rgba(14,165,233,0.2)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 4px 16px rgba(14,165,233,0.06)',
          }}
        >
          <HeroCalculatorCard />

          {/* ── Trust badges ────────────────────────────────── */}
          <div
            className="px-5 sm:px-6 py-3.5 border-t flex flex-wrap gap-x-5 gap-y-2"
            style={{
              borderColor: 'rgba(14,165,233,0.15)',
              backgroundColor: 'rgba(4,16,32,0.6)',
            }}
          >
            {TRUST_BADGES.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 text-[0.78rem]
                           font-medium text-slate-400"
              >
                <span
                  className="flex items-center justify-center w-4 h-4
                             rounded-full shrink-0"
                  style={{ backgroundColor: 'rgba(14,165,233,0.15)' }}
                >
                  <Check
                    className="w-[9px] h-[9px]"
                    style={{ color: '#0EA5E9' }}
                    strokeWidth={3.5}
                  />
                </span>
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        initial="register"
      />
    </>
  )
}

// ── Hero Calculator Card ─────────────────────────────────────

function HeroCalculatorCard() {
  // Prices loaded from Supabase provincias_precios
  const { provincias, municipiosHabana, loading } = usePricing()
  const [provinciaId, setProvinciaId] = useState('')
  const [municipioId, setMunicipioId] = useState('')
  const [peso,        setPeso]        = useState('')
  const [resultado,   setResultado]   = useState<PrecioResult | null>(null)
  const [pesoError,   setPesoError]   = useState(false)
  const { calcularPrecio } = usePricing()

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
    <div className="p-5 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">

        {/* Origen */}
        <div>
          <label className="block text-[0.68rem] font-semibold text-slate-500
                            uppercase tracking-widest mb-1.5">
            Origen
          </label>
          <div className="relative">
            <select
              className="w-full appearance-none rounded-xl
                         px-3.5 py-3 text-[0.875rem] font-medium
                         focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20
                         focus:border-[#0EA5E9] transition-colors cursor-pointer"
              style={{
                backgroundColor: '#041020',
                border: '1px solid #1E3A5F',
                color: '#F1F5F9',
              }}
              defaultValue="madrid"
            >
              <option value="madrid">Madrid</option>
              <option value="barcelona">Barcelona</option>
              <option value="valencia">Valencia</option>
              <option value="sevilla">Sevilla</option>
              <option value="bilbao">Bilbao</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2
                                    w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Destino */}
        <div>
          <label className="block text-[0.68rem] font-semibold text-slate-500
                            uppercase tracking-widest mb-1.5">
            Destino
          </label>
          <div className="relative">
            <select
              className="w-full appearance-none rounded-xl
                         px-3.5 py-3 text-[0.875rem] font-medium
                         focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20
                         transition-colors cursor-pointer"
              style={{
                backgroundColor: '#041020',
                border: '1px solid #1E3A5F',
                color: provinciaId ? '#F1F5F9' : '#64748B',
              }}
              value={provinciaId}
              onChange={e => {
                setProvinciaId(e.target.value)
                setMunicipioId('')
                setResultado(null)
              }}
              disabled={loading}
            >
              <option value="">Selecciona provincia</option>
              {regionGroups.map(g => (
                <optgroup key={g.region} label={g.region}>
                  {g.provincias.map(p => (
                    <option key={p.id} value={p.id}>{p.provincia}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2
                                    w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Municipio (La Habana only) or Peso */}
        {isHabana ? (
          <div>
            <label className="block text-[0.68rem] font-semibold text-slate-500
                              uppercase tracking-widest mb-1.5">
              Municipio
            </label>
            <div className="relative">
              <select
                className="w-full appearance-none rounded-xl
                           px-3.5 py-3 text-[0.875rem] font-medium
                           focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20
                           transition-colors cursor-pointer"
                style={{
                  backgroundColor: '#041020',
                  border: '1px solid #1E3A5F',
                  color: municipioId ? '#F1F5F9' : '#64748B',
                }}
                value={municipioId}
                onChange={e => { setMunicipioId(e.target.value); setResultado(null) }}
              >
                <option value="">Todos los municipios</option>
                {municipiosHabana.map(m => (
                  <option key={m.id} value={m.id}>{m.municipio}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2
                                      w-3.5 h-3.5 text-slate-500 pointer-events-none" />
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-[0.68rem] font-semibold text-slate-500
                              uppercase tracking-widest mb-1.5">
              Peso (kg)
            </label>
            <input
              type="number"
              min="0.5"
              step="0.5"
              value={peso}
              onChange={e => { setPeso(e.target.value); setPesoError(false); setResultado(null) }}
              className="w-full rounded-xl px-3.5 py-3 text-[0.875rem] font-medium
                         focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20
                         transition-colors"
              style={{
                backgroundColor: '#041020',
                border: pesoError ? '1px solid #EE293B' : '1px solid #1E3A5F',
                color: '#F1F5F9',
              }}
              placeholder="5"
            />
            {pesoError && (
              <p className="text-[0.65rem] mt-1" style={{ color: '#EE293B' }}>
                Ingresa un peso válido
              </p>
            )}
          </div>
        )}

        {/* Peso (when La Habana selected) */}
        {isHabana && (
          <div>
            <label className="block text-[0.68rem] font-semibold text-slate-500
                              uppercase tracking-widest mb-1.5">
              Peso (kg)
            </label>
            <input
              type="number"
              min="0.5"
              step="0.5"
              value={peso}
              onChange={e => { setPeso(e.target.value); setPesoError(false); setResultado(null) }}
              className="w-full rounded-xl px-3.5 py-3 text-[0.875rem] font-medium
                         focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20
                         transition-colors"
              style={{
                backgroundColor: '#041020',
                border: pesoError ? '1px solid #EE293B' : '1px solid #1E3A5F',
                color: '#F1F5F9',
              }}
              placeholder="5"
            />
            {pesoError && (
              <p className="text-[0.65rem] mt-1" style={{ color: '#EE293B' }}>
                Ingresa un peso válido
              </p>
            )}
          </div>
        )}

        {/* CTA button */}
        <div className={isHabana ? '' : 'sm:col-span-2 lg:col-span-1'}>
          <motion.button
            type="button"
            onClick={handleCalcular}
            disabled={loading}
            className="w-full flex items-center justify-center gap-1.5
                       text-[0.9375rem] font-bold text-white py-3 rounded-xl
                       disabled:opacity-60 cursor-pointer transition-opacity duration-150"
            style={{ backgroundColor: '#EE293B' }}
            whileHover={!loading ? { scale: 1.03, backgroundColor: '#CC1F2D' } : {}}
            whileTap={!loading ? { scale: 0.97 } : {}}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          >
            Calcular precio
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </motion.button>
        </div>
      </div>

      {/* Result display */}
      {resultado && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="mt-4 pt-4"
          style={{ borderTop: '1px solid rgba(14,165,233,0.15)' }}
        >
          <p className="text-[0.62rem] font-semibold uppercase tracking-widest mb-1"
            style={{ color: '#475569' }}>
            TOTAL ESTIMADO
          </p>
          <p
            className="font-black leading-none"
            style={{
              fontSize:   '1.875rem',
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
            <p className="text-[0.7rem] mt-1" style={{ color: '#0EA5E9' }}>
              Precio fijo por paquete pequeño
            </p>
          )}
        </motion.div>
      )}
    </div>
  )
}
