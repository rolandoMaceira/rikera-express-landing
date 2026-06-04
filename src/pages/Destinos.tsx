import { useState, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  Search, X, ChevronDown, ChevronRight, ArrowRight,
  Plane, Package, Truck, Home, PackageSearch, AlertCircle,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { usePricing } from '../hooks/usePricing'
import type { Provincia, MunicipioHabana } from '../types/pricing'

const EASE = [0.25, 0.46, 0.45, 0.94] as const

const DELIVERY_STEPS = [
  { Icon: Plane,   bg: '#0EA5E9', title: 'Vuelo Madrid → Cuba',      desc: 'Vuelos directos e indirectos. Gestionamos toda la logística aérea.'         },
  { Icon: Package, bg: '#0EA5E9', title: 'Almacén en Cuba',          desc: 'Recepción y verificación en nuestro almacén asociado en La Habana.'         },
  { Icon: Truck,   bg: '#0EA5E9', title: 'Distribución provincial',  desc: 'Red de distribución local en las 15 provincias.'                            },
  { Icon: Home,    bg: '#EE293B', title: 'Entrega en tu puerta',     desc: 'Tu familia recibe el paquete con foto de confirmación.'                     },
]

const FAQS = [
  {
    q: '¿Cuánto tarda un paquete en llegar a La Habana?',
    a: 'Los envíos a La Habana tienen un tiempo estimado de 8-14 días desde la recogida en España. Es nuestra ruta más frecuente y optimizada.',
  },
  {
    q: '¿Entregan en todas las provincias de Cuba?',
    a: 'Sí, tenemos cobertura en las 15 provincias cubanas. Los tiempos varían según la ubicación: Occidente 8-16 días, Centro 10-20 días, Oriente 14-22 días.',
  },
  {
    q: '¿Se pueden enviar medicamentos a cualquier provincia?',
    a: 'Sí, aceptamos medicamentos para todas las provincias cumpliendo la normativa cubana. Se requiere prescripción médica y documentación del destinatario.',
  },
  {
    q: '¿Qué pasa si no encuentran al destinatario?',
    a: 'Intentamos la entrega hasta 2 veces. Si no es posible, el paquete queda en un punto seguro y se notifica al destinatario por teléfono.',
  },
  {
    q: '¿Cómo sé que mi paquete llegó?',
    a: 'Enviamos una foto de la entrega por WhatsApp al remitente en el momento en que tu familia recibe el paquete.',
  },
]

type FilterRegion = 'Todas' | 'Occidente' | 'Centro' | 'Oriente'
const REGIONS: FilterRegion[] = ['Todas', 'Occidente', 'Centro', 'Oriente']

// ── FadeIn ────────────────────────────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.12 })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Destinos() {
  const [searchQuery,  setSearchQuery]  = useState('')
  const [activeRegion, setActiveRegion] = useState<FilterRegion>('Todas')
  const [activeFAQ,    setActiveFAQ]    = useState<number | null>(null)

  const { provincias, municipiosHabana, loading, error, calcularPrecio } = usePricing()

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    return provincias
      .filter(p => activeRegion === 'Todas' || p.region === activeRegion)
      .filter(p => !q || p.provincia.toLowerCase().includes(q))
  }, [provincias, searchQuery, activeRegion])

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#020B18' }}>
      <Navbar />
      <HeroSection />

      <div style={{ backgroundColor: '#F0F4F8' }}>
        <SearchFilterSection
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeRegion={activeRegion}
          setActiveRegion={setActiveRegion}
        />
        <ProvinceCardsGrid
          filtered={filtered}
          municipiosHabana={municipiosHabana}
          searchQuery={searchQuery}
          activeRegion={activeRegion}
          loading={loading}
          error={error}
          calcularPrecio={calcularPrecio}
        />
      </div>

      <HowDeliveryWorksSection />

      <div style={{ backgroundColor: '#F0F4F8' }}>
        <FAQSection activeFAQ={activeFAQ} setActiveFAQ={setActiveFAQ} />
      </div>

      <CTASection />
      <Footer />
    </div>
  )
}

// ── Section 1 — Hero ──────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      aria-labelledby="destinos-hero-heading"
      style={{
        background:    'linear-gradient(108deg, #020B18 0%, #041830 45%, #061C3D 100%)',
        paddingTop:    102,
        paddingBottom: 64,
      }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 80%, rgba(14,165,233,0.1) 0%, transparent 65%)' }}
        />
        <div
          className="absolute -top-40 -right-60 w-[700px] h-[700px] rounded-full opacity-[0.08]"
          style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)' }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" aria-hidden>
          <defs>
            <pattern id="dest-page-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dest-page-dots)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 text-center">

        <motion.nav
          aria-label="Navegación de ruta"
          className="flex items-center justify-center gap-1 text-[0.72rem] text-slate-500 mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <Link to="/" className="hover:text-[#0EA5E9] transition-colors duration-150">Inicio</Link>
          <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
          <span className="text-slate-400">Destinos</span>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
        >
          <span
            className="inline-block text-[0.68rem] font-bold tracking-[0.18em]
                       uppercase px-3 py-1.5 rounded-full mb-5"
            style={{
              color:           '#0EA5E9',
              backgroundColor: 'rgba(14,165,233,0.1)',
              border:          '1px solid rgba(14,165,233,0.2)',
            }}
          >
            COBERTURA TOTAL
          </span>
        </motion.div>

        <motion.h1
          id="destinos-hero-heading"
          className="font-bold leading-[1.06] tracking-tight"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.13, ease: EASE }}
        >
          <span className="block text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            Entregamos en
          </span>
          <span className="block" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', color: '#0EA5E9' }}>
            las 15 provincias de Cuba
          </span>
        </motion.h1>

        <motion.p
          className="text-[1rem] leading-relaxed mt-4 mx-auto"
          style={{ color: '#94A3B8', maxWidth: 520 }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
        >
          Desde España directo a la puerta de tu familia.
          Selecciona tu provincia y consulta tiempos y precios.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mt-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
        >
          {[
            '🇨🇺 15 provincias',
            '✈ 8 – 22 días',
            '📦 Desde €1.30/kg',
          ].map(pill => (
            <span
              key={pill}
              className="inline-flex items-center text-[0.875rem] font-medium
                         text-white rounded-full px-5 py-2.5"
              style={{
                backgroundColor: 'rgba(255,255,255,0.05)',
                border:          '1px solid rgba(255,255,255,0.12)',
              }}
            >
              {pill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── Section 2 — Search & Filter ───────────────────────────────────────────────

interface SearchProps {
  searchQuery:     string
  setSearchQuery:  (v: string) => void
  activeRegion:    FilterRegion
  setActiveRegion: (r: FilterRegion) => void
}

function SearchFilterSection({ searchQuery, setSearchQuery, activeRegion, setActiveRegion }: SearchProps) {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">

      <div className="max-w-xl mx-auto">
        <div
          className="bg-white flex items-center gap-3 rounded-2xl px-4 py-3"
          style={{ border: '1px solid #D6E2EC', boxShadow: '0 2px 8px rgba(0,49,79,0.06)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: '#94A3B8' }} strokeWidth={2} aria-hidden />
          <input
            type="search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Buscar provincia..."
            aria-label="Buscar provincia de destino"
            className="flex-1 bg-transparent text-[0.9375rem] outline-none"
            style={{ color: '#00314F' }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              aria-label="Limpiar búsqueda"
              className="p-1 rounded-full hover:bg-slate-100 transition-colors duration-150 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" style={{ color: '#94A3B8' }} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      <div
        className="flex gap-2 mt-4 justify-center overflow-x-auto pb-1"
        role="group"
        aria-label="Filtrar por región"
        style={{ scrollbarWidth: 'none' }}
      >
        {REGIONS.map(region => {
          const isActive = activeRegion === region
          return (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className="whitespace-nowrap rounded-full px-4 py-1.5 text-[0.875rem]
                         font-medium transition-all duration-200 cursor-pointer shrink-0"
              style={
                isActive
                  ? { backgroundColor: '#0EA5E9', color: '#FFFFFF', border: '1px solid #0EA5E9' }
                  : { backgroundColor: '#FFFFFF', color: '#64748B', border: '1px solid #D6E2EC' }
              }
              aria-pressed={isActive}
            >
              {region}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ── Section 3 — Province Cards Grid ──────────────────────────────────────────

interface GridProps {
  filtered:        Provincia[]
  municipiosHabana: MunicipioHabana[]
  searchQuery:     string
  activeRegion:    FilterRegion
  loading:         boolean
  error:           string | null
  calcularPrecio:  (provinciaId: string, peso: number, municipioId?: string) => import('../types/pricing').PrecioResult | null
}

function ProvinceCardsGrid({
  filtered, municipiosHabana, searchQuery, activeRegion, loading, error, calcularPrecio,
}: GridProps) {
  const filterKey = `${searchQuery}__${activeRegion}`

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">
        <div className="flex flex-col items-center py-20 text-center">
          <AlertCircle className="w-12 h-12 mb-4" style={{ color: '#EE293B' }} strokeWidth={1.5} />
          <p className="font-semibold text-[1rem] mb-2" style={{ color: '#00314F' }}>
            Precios no disponibles
          </p>
          <p className="text-[0.875rem] mb-5" style={{ color: '#64748B' }}>
            Contáctanos por WhatsApp para cotizar.
          </p>
          <a
            href="https://wa.me/34600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-[0.9rem]"
            style={{ backgroundColor: '#16A34A' }}
          >
            Contactar por WhatsApp
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">

      {loading ? (
        /* Loading skeleton */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 animate-pulse"
              style={{ border: '1px solid #E8F1F8', minHeight: 200 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-slate-100" />
                <div className="h-4 rounded-full bg-slate-100 flex-1" />
              </div>
              <div className="h-3 rounded-full bg-slate-100 w-1/2 mb-4" />
              <div className="border-t border-slate-100 pt-4 space-y-2">
                <div className="h-3 rounded-full bg-slate-100 w-full" />
                <div className="h-3 rounded-full bg-slate-100 w-3/4" />
                <div className="h-3 rounded-full bg-slate-100 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <p className="text-[0.84rem] mb-6" style={{ color: '#94A3B8' }}>
            Mostrando{' '}
            <span className="font-semibold" style={{ color: '#00314F' }}>{filtered.length}</span>
            {' '}destino{filtered.length !== 1 ? 's' : ''}
          </p>

          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                className="flex flex-col items-center py-20"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <PackageSearch
                  className="w-16 h-16 mb-4"
                  style={{ color: '#CBD5E1' }}
                  strokeWidth={1.2}
                  aria-hidden
                />
                <p className="font-semibold text-[1rem]" style={{ color: '#94A3B8' }}>
                  No encontramos esa provincia
                </p>
                <p className="text-[0.875rem] mt-1" style={{ color: '#64748B' }}>
                  Prueba con otro término
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={filterKey}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                {filtered.map((provincia, i) => (
                  <motion.div
                    key={provincia.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.4), ease: EASE }}
                  >
                    <ProvinceCard
                      provincia={provincia}
                      municipiosHabana={municipiosHabana}
                      calcularPrecio={calcularPrecio}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pricing notice */}
          <div
            className="bg-amber-50 border border-amber-200 rounded-2xl p-5 max-w-4xl mx-auto mt-8 flex items-start gap-4"
          >
            <AlertCircle className="text-amber-500 w-6 h-6 flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden />
            <div>
              <p className="text-amber-800 font-semibold text-sm">Nota sobre precios de transportación</p>
              <p className="text-amber-700 text-sm mt-1">
                Los paquetes menores a 4kg tienen un precio fijo de €5 de transportación. A todos los
                envíos se suma €5 de entrega a domicilio (última milla). Los precios en La Habana varían
                según el municipio.
              </p>
              <p className="text-amber-600 text-xs mt-2 italic">
                Producto al desabastecimiento de combustible en Cuba, los precios han sido reajustados
                para mantener el servicio al menor costo posible.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// ── Province Card ─────────────────────────────────────────────────────────────

interface ProvinceCardProps {
  provincia:        Provincia
  municipiosHabana: MunicipioHabana[]
  calcularPrecio:   (provinciaId: string, peso: number, municipioId?: string) => import('../types/pricing').PrecioResult | null
}

function ProvinceCard({ provincia, municipiosHabana, calcularPrecio }: ProvinceCardProps) {
  const [expanded, setExpanded] = useState(false)

  const regionColor: Record<string, string> = {
    Occidente: '#0EA5E9',
    Centro:    '#7C3AED',
    Oriente:   '#EA580C',
  }

  const isHabana = provincia.provincia === 'La Habana'
  const munByZona = useMemo(() => {
    if (!isHabana) return {}
    return municipiosHabana.reduce<Record<string, MunicipioHabana[]>>((acc, m) => {
      if (!acc[m.zona]) acc[m.zona] = []
      acc[m.zona].push(m)
      return acc
    }, {})
  }, [isHabana, municipiosHabana])

  const samplePrice = calcularPrecio(provincia.id, 5)
  const precioDesde = samplePrice ? `€${samplePrice.total.toFixed(2)}` : '—'

  return (
    <motion.div
      className="bg-white rounded-2xl p-6 flex flex-col h-full cursor-pointer"
      style={{ border: '1px solid #E8F1F8', boxShadow: '0 2px 8px rgba(0,49,79,0.05)' }}
      whileHover={{
        y:           -3,
        borderColor: 'rgba(14,165,233,0.4)',
        boxShadow:   '0 10px 28px rgba(0,49,79,0.1)',
      }}
      transition={{ duration: 0.2 }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl leading-none" role="img" aria-label="Bandera cubana">🇨🇺</span>
          <span
            className="font-bold text-[1.0625rem] leading-tight"
            style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {provincia.provincia}
          </span>
        </div>
        {isHabana && (
          <span
            className="text-[0.65rem] font-semibold px-2 py-0.5 rounded-full shrink-0 ml-1"
            style={{ backgroundColor: '#0EA5E9', color: '#FFFFFF' }}
          >
            Más popular
          </span>
        )}
      </div>

      {/* Region tag */}
      <p className="text-[0.72rem] font-semibold mt-1" style={{ color: regionColor[provincia.region] ?? '#64748B' }}>
        {provincia.region}
      </p>

      {/* Divider */}
      <div className="my-4" style={{ borderTop: '1px solid #E8F1F8' }} aria-hidden />

      {/* Info rows */}
      <div className="flex flex-col gap-2 flex-1">
        <div className="flex justify-between items-center">
          <span className="text-[0.75rem]" style={{ color: '#94A3B8' }}>Tiempo estimado</span>
          <span className="text-[0.75rem] font-semibold" style={{ color: '#00314F' }}>{provincia.tiempo_estimado}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[0.75rem]" style={{ color: '#94A3B8' }}>Precio por kg</span>
          <span className="text-[0.75rem] font-semibold" style={{ color: '#0EA5E9' }}>€{provincia.precio_por_kg}/kg</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[0.75rem]" style={{ color: '#94A3B8' }}>Medicamentos</span>
          <span className="text-[0.75rem] font-semibold" style={{ color: '#16A34A' }}>✓ Aceptados</span>
        </div>
      </div>

      {/* Bottom */}
      <div
        className="flex items-center justify-between mt-4 pt-3"
        style={{ borderTop: '1px solid #E8F1F8' }}
      >
        <div>
          <span className="text-[0.72rem]" style={{ color: '#94A3B8' }}>Desde (5kg) </span>
          <span className="text-[0.8rem] font-bold" style={{ color: '#00314F' }}>{precioDesde}</span>
        </div>
        <motion.a
          href="/#cotizar"
          className="inline-flex items-center gap-1 text-[0.75rem] font-semibold
                     text-white rounded-full px-4 py-1.5"
          style={{ backgroundColor: '#0EA5E9' }}
          whileHover={{ backgroundColor: '#0284C7' }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.15 }}
          onClick={e => e.stopPropagation()}
        >
          Enviar
          <ArrowRight className="w-3 h-3" strokeWidth={2.5} aria-hidden />
        </motion.a>
      </div>

      {/* La Habana — expandable municipios */}
      {isHabana && (
        <div className="mt-3">
          <button
            onClick={() => setExpanded(v => !v)}
            className="w-full flex items-center justify-between text-[0.78rem] font-medium
                       px-3 py-2 rounded-xl transition-colors duration-150 cursor-pointer"
            style={{
              backgroundColor: expanded ? 'rgba(14,165,233,0.08)' : '#F0F4F8',
              color: '#0EA5E9',
              border: '1px solid rgba(14,165,233,0.2)',
            }}
          >
            Ver precios por municipio
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.22, ease: EASE }}
              aria-hidden
            >
              <ChevronDown className="w-4 h-4" strokeWidth={2} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
                style={{ overflow: 'hidden' }}
              >
                <div
                  className="rounded-xl p-4 mt-3"
                  style={{ backgroundColor: '#F0F4F8' }}
                >
                  {Object.entries(munByZona).map(([zona, muns]) => (
                    <div key={zona} className="mb-3 last:mb-0">
                      <p
                        className="text-[0.66rem] font-bold uppercase tracking-widest mb-1.5"
                        style={{ color: '#94A3B8' }}
                      >
                        {zona}
                      </p>
                      <div className="space-y-1">
                        {muns.map(m => (
                          <div
                            key={m.id}
                            className="flex items-center justify-between"
                          >
                            <span className="text-[0.78rem]" style={{ color: '#334155' }}>
                              {m.municipio}
                            </span>
                            <span className="text-[0.75rem] font-semibold" style={{ color: '#00314F' }}>
                              {m.precio_max && m.precio_max !== m.precio_min
                                ? `€${m.precio_min} – €${m.precio_max}`
                                : `€${m.precio_min}`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  )
}

// ── Section 4 — How delivery works (dark) ─────────────────────────────────────

function HowDeliveryWorksSection() {
  return (
    <section
      className="py-20 overflow-hidden"
      aria-labelledby="delivery-heading"
      style={{ backgroundColor: '#020B18' }}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <FadeIn className="text-center mb-10">
          <h2
            id="delivery-heading"
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="text-white">¿Cómo llega </span>
            <span style={{ color: '#0EA5E9' }}>tu paquete?</span>
          </h2>
          <p className="text-[0.9375rem] mt-4 leading-relaxed" style={{ color: '#94A3B8' }}>
            Proceso puerta a puerta desde cualquier ciudad de España.
          </p>
        </FadeIn>

        {/* Desktop — 4 cols + dashed connector */}
        <div className="hidden md:block max-w-4xl mx-auto">
          <div className="relative grid grid-cols-4 gap-6">
            <div
              className="absolute border-t-2 border-dashed"
              style={{
                borderColor: '#1E3A5F',
                top:         28,
                left:        'calc(12.5% + 28px)',
                right:       'calc(12.5% + 28px)',
              }}
              aria-hidden
            />
            {DELIVERY_STEPS.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.1} className="flex flex-col items-center text-center">
                <div
                  className="relative z-10 w-14 h-14 rounded-full flex items-center
                             justify-center shrink-0"
                  style={{ backgroundColor: step.bg, boxShadow: `0 4px 20px ${step.bg}50` }}
                  aria-hidden
                >
                  <step.Icon className="w-6 h-6 text-white" strokeWidth={1.8} />
                </div>
                <p
                  className="text-[0.9rem] font-semibold mt-4 text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {step.title}
                </p>
                <p className="text-[0.78rem] mt-2 leading-relaxed" style={{ color: '#64748B', maxWidth: 150 }}>
                  {step.desc}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Mobile — vertical timeline */}
        <ol className="md:hidden" aria-label="Pasos del proceso de entrega">
          {DELIVERY_STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              className="flex gap-5"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
            >
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: step.bg, boxShadow: `0 4px 14px ${step.bg}45` }}
                  aria-hidden
                >
                  <step.Icon className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
                {i < DELIVERY_STEPS.length - 1 && (
                  <div
                    className="flex-1 w-px mt-2 mb-1"
                    style={{ backgroundColor: '#1E3A5F', minHeight: 32 }}
                    aria-hidden
                  />
                )}
              </div>
              <div className={i < DELIVERY_STEPS.length - 1 ? 'pb-8 pt-2' : 'pt-2'}>
                <p
                  className="text-[0.9375rem] font-semibold text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {step.title}
                </p>
                <p className="text-[0.84rem] mt-1 leading-relaxed" style={{ color: '#64748B' }}>
                  {step.desc}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// ── Section 5 — FAQ ───────────────────────────────────────────────────────────

interface FAQProps {
  activeFAQ:    number | null
  setActiveFAQ: (i: number | null) => void
}

function FAQSection({ activeFAQ, setActiveFAQ }: FAQProps) {
  return (
    <section
      className="relative py-20 overflow-hidden"
      aria-labelledby="faq-heading"
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="dest-faq-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dest-faq-dots)" />
        </svg>
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #D6E2EC, transparent)' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-16"
          style={{ background: 'linear-gradient(to bottom, transparent, #020B18)' }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn className="text-center mb-10">
          <h2
            id="faq-heading"
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span style={{ color: '#00314F' }}>Preguntas frecuentes </span>
            <span style={{ color: '#0EA5E9' }}>sobre destinos</span>
          </h2>
        </FadeIn>

        <div className="max-w-3xl mx-auto" role="list">
          {FAQS.map((faq, i) => {
            const isOpen = activeFAQ === i
            return (
              <FadeIn key={faq.q} delay={i * 0.07} className="mb-3">
                <div
                  className="bg-white rounded-2xl overflow-hidden"
                  style={{ border: '1px solid #E8F1F8' }}
                  role="listitem"
                >
                  <button
                    className="flex items-center justify-between w-full p-6 text-left
                               transition-colors duration-150 cursor-pointer"
                    style={{ backgroundColor: isOpen ? '#F8FAFC' : 'transparent' }}
                    onClick={() => setActiveFAQ(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-body-${i}`}
                    id={`faq-trigger-${i}`}
                  >
                    <span
                      className="font-medium text-[0.9rem] pr-4 leading-snug"
                      style={{ color: '#00314F' }}
                    >
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="shrink-0"
                      aria-hidden
                    >
                      <ChevronDown className="w-5 h-5" style={{ color: '#0EA5E9' }} strokeWidth={2} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-body-${i}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p
                          className="text-[0.875rem] leading-relaxed px-6 pb-6"
                          style={{ color: '#475569' }}
                        >
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ── Section 6 — CTA (dark) ────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="py-16" aria-labelledby="dest-cta-heading" style={{ backgroundColor: '#020B18' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <FadeIn>
          <h2
            id="dest-cta-heading"
            className="font-bold text-white"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.25rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            ¿Listo para enviar?
          </h2>
          <p className="text-[0.9375rem] mt-3 leading-relaxed" style={{ color: '#94A3B8' }}>
            Cotiza en minutos sin registro previo.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
            <motion.a
              href="/#cotizar"
              className="inline-flex items-center justify-center gap-2 rounded-full
                         px-8 py-3.5 font-semibold text-white text-[0.9375rem]
                         cursor-pointer w-full sm:w-auto"
              style={{ backgroundColor: '#EE293B', minHeight: 52 }}
              whileHover={{ scale: 1.04, backgroundColor: '#CC1F2D' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            >
              Cotizar envío
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
            </motion.a>

            <motion.a
              href="/servicios/envio-paquetes"
              className="inline-flex items-center justify-center gap-2 rounded-full
                         px-6 py-3 font-semibold text-[0.9375rem] border
                         transition-colors duration-200 cursor-pointer w-full sm:w-auto"
              style={{
                borderColor: 'rgba(14,165,233,0.5)',
                color:       '#0EA5E9',
                minHeight:   52,
              }}
              whileHover={{ backgroundColor: 'rgba(14,165,233,0.08)', borderColor: '#0EA5E9' }}
              whileTap={{ scale: 0.97 }}
            >
              Ver todos los servicios
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
