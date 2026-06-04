import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, ArrowRight } from 'lucide-react'

// ── Constants ────────────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const
const MotionLink = motion(Link)

interface Province {
  name:      string
  cities:    string
  days:      string
  price:     string
  featured?: boolean
}

const PROVINCES: Province[] = [
  { name: 'La Habana',        cities: 'Habana Vieja · Vedado · +',      days: '8 – 14 días',  price: 'Desde €38 · 5kg', featured: true },
  { name: 'Santiago de Cuba', cities: 'Santiago · San Luis · +',         days: '10 – 18 días', price: 'Desde €42 · 5kg' },
  { name: 'Holguín',          cities: 'Holguín · Bayamo · +',            days: '10 – 18 días', price: 'Desde €42 · 5kg' },
  { name: 'Camagüey',         cities: 'Camagüey · Minas · +',            days: '12 – 20 días', price: 'Desde €44 · 5kg' },
  { name: 'Matanzas',         cities: 'Matanzas · Varadero · +',         days: '8 – 16 días',  price: 'Desde €40 · 5kg' },
  { name: 'Villa Clara',      cities: 'Santa Clara · Caibarién · +',     days: '10 – 18 días', price: 'Desde €42 · 5kg' },
  { name: 'Granma',           cities: 'Bayamo · Manzanillo · +',         days: '12 – 20 días', price: 'Desde €44 · 5kg' },
  { name: 'Sancti Spíritus',  cities: 'Trinidad · Sancti Spíritus · +',  days: '10 – 18 días', price: 'Desde €42 · 5kg' },
  { name: 'Cienfuegos',       cities: 'Cienfuegos · Palmira · +',        days: '10 – 16 días', price: 'Desde €40 · 5kg' },
  { name: 'Las Tunas',        cities: 'Las Tunas · Puerto Padre · +',    days: '12 – 20 días', price: 'Desde €44 · 5kg' },
  { name: 'Pinar del Río',    cities: 'Pinar del Río · Viñales · +',     days: '10 – 16 días', price: 'Desde €40 · 5kg' },
  { name: 'Artemisa',         cities: 'Artemisa · Güira · +',            days: '8 – 14 días',  price: 'Desde €38 · 5kg' },
  { name: 'Mayabeque',        cities: 'San José · Güines · +',           days: '8 – 14 días',  price: 'Desde €38 · 5kg' },
  { name: 'Ciego de Ávila',   cities: 'Ciego de Ávila · Morón · +',      days: '12 – 20 días', price: 'Desde €44 · 5kg' },
  { name: 'Guantánamo',       cities: 'Guantánamo · Baracoa · +',        days: '14 – 22 días', price: 'Desde €46 · 5kg' },
]

// ── Province Card ─────────────────────────────────────────────
function ProvinceCard({ province, index }: { province: Province; index: number }) {
  return (
    <motion.div
      className="relative rounded-2xl p-4 md:p-5 flex flex-col overflow-hidden"
      style={
        province.featured
          ? {
              backgroundColor: '#E8F1F8',
              border:          '1px solid rgba(14,165,233,0.4)',
            }
          : {
              backgroundColor: '#FFFFFF',
              border:          '1px solid #E8F1F8',
              boxShadow:       '0 2px 8px rgba(0,49,79,0.06)',
            }
      }
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.5), ease: EASE }}
      whileHover={{
        y:           -3,
        borderColor: province.featured ? 'rgba(14,165,233,0.65)' : 'rgba(14,165,233,0.4)',
        boxShadow:   '0 14px 36px rgba(14,165,233,0.1)',
        transition:  { type: 'spring', stiffness: 350, damping: 22 },
      }}
    >
      {/* Corner glow — featured only */}
      {province.featured && (
        <div
          className="absolute top-0 right-0 w-40 h-40 pointer-events-none rounded-tr-2xl"
          aria-hidden
          style={{
            background:
              'radial-gradient(ellipse at top right, rgba(14,165,233,0.14) 0%, transparent 65%)',
          }}
        />
      )}

      {/* ── Top: flag + name + badge ── */}
      <div className="relative flex items-center gap-2 flex-wrap">
        <span className="text-2xl leading-none" role="img" aria-label="Cuban flag">
          🇨🇺
        </span>
        <span
          className="font-bold text-[1.0625rem] leading-tight"
          style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {province.name}
        </span>
        {province.featured && (
          <span
            className="text-[0.65rem] font-semibold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: '#0EA5E9', color: '#FFFFFF' }}
          >
            Más popular
          </span>
        )}
      </div>

      {/* ── Cities ── */}
      <p className="relative text-xs mt-1.5 truncate" style={{ color: '#64748B' }}>
        {province.cities}
      </p>

      {/* ── Divider ── */}
      <div className="relative my-3" style={{ borderTop: '1px solid #D6E2EC' }} />

      {/* ── Info rows ── */}
      <div className="relative flex flex-col gap-2 flex-1">
        <div className="flex justify-between items-center">
          <span className="text-xs" style={{ color: '#475569' }}>Tiempo estimado</span>
          <span className="text-xs font-medium" style={{ color: '#334155' }}>
            {province.days}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs" style={{ color: '#475569' }}>Recogida</span>
          <span className="text-xs font-medium" style={{ color: '#0EA5E9' }}>
            Gratis en España
          </span>
        </div>
        {/* Hidden on mobile to reduce card height */}
        <div className="hidden md:flex justify-between items-center">
          <span className="text-xs" style={{ color: '#475569' }}>Medicamentos</span>
          <span className="text-xs font-medium" style={{ color: '#16A34A' }}>
            ✓ Aceptados
          </span>
        </div>
      </div>

      {/* ── Bottom: price + CTA ── */}
      <div
        className="relative flex items-center justify-between mt-4 pt-3"
        style={{ borderTop: '1px solid #D6E2EC' }}
      >
        <span className="text-xs" style={{ color: '#64748B' }}>{province.price}</span>
        <MotionLink
          to="/contacto"
          className="inline-flex items-center gap-1 text-xs font-semibold
                     text-white px-3.5 py-1.5 rounded-full"
          style={{ backgroundColor: '#0EA5E9' }}
          whileHover={{ backgroundColor: '#0284C7' }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.15 }}
        >
          Enviar
          <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
        </MotionLink>
      </div>
    </motion.div>
  )
}

// ── Main Component ────────────────────────────────────────────
export default function Destinations() {
  return (
    <section
      id="destinations"
      className="relative w-full py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      {/* ── Atmospheric background ──────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px]"
          style={{
            background:
              'radial-gradient(ellipse at top center, rgba(14,165,233,0.07) 0%, transparent 65%)',
          }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.18]">
          <defs>
            <pattern
              id="dest-dots"
              x="0" y="0" width="32" height="32"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dest-dots)" />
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

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">

        {/* ── Section header ──────────────────────────────────── */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {/* Left */}
          <div>
            <span
              className="inline-block text-[0.68rem] font-semibold tracking-widest
                         uppercase mb-4"
              style={{ color: '#0EA5E9' }}
            >
              COBERTURA DE ENVÍOS
            </span>
            <h2
              className="font-bold leading-[1.1]"
              style={{
                fontSize:   'clamp(1.8rem, 3.5vw, 2.625rem)',
                color:      '#00314F',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              Entregamos en{' '}
              <span style={{ color: '#0EA5E9' }}>toda Cuba</span>
            </h2>
            <p
              className="text-sm mt-3 leading-relaxed"
              style={{ color: '#334155', maxWidth: 420 }}
            >
              Desde España directo a la puerta de tu familia.
              Selecciona la provincia y ve los tiempos de entrega.
            </p>
          </div>

          {/* Right — CTA */}
          <motion.a
            href="#cotizar"
            className="self-start md:self-end inline-flex items-center gap-2
                       text-sm font-medium px-5 py-2.5 rounded-full border
                       transition-colors duration-200 shrink-0"
            style={{ borderColor: '#0EA5E9', color: '#0EA5E9' }}
            whileHover={{ backgroundColor: 'rgba(14,165,233,0.08)' }}
            whileTap={{ scale: 0.97 }}
          >
            Ver todos los destinos
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </motion.a>
        </motion.div>

        {/* ── Province grid ────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {PROVINCES.map((province, i) => (
            <ProvinceCard key={province.name} province={province} index={i} />
          ))}
        </div>

        {/* ── Bottom notification bar ─────────────────────────── */}
        <motion.div
          className="mt-8 rounded-2xl p-5 flex flex-col sm:flex-row
                     items-start sm:items-center gap-4"
          style={{
            backgroundColor: '#FFFFFF',
            border:          '1px solid #D6E2EC',
            boxShadow:       '0 2px 12px rgba(0,49,79,0.06)',
          }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
        >
          {/* Icon */}
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: '#E8F1F8' }}
          >
            <Clock className="w-5 h-5" style={{ color: '#0EA5E9' }} strokeWidth={2} />
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold" style={{ color: '#00314F' }}>
              ¿No ves tu provincia?
            </p>
            <p className="text-sm mt-0.5" style={{ color: '#334155' }}>
              Estamos expandiendo nuestra cobertura. Contáctanos y te avisamos cuando lleguemos.
            </p>
          </div>

          {/* CTA */}
          <motion.a
            href="#contacto"
            className="shrink-0 self-start sm:self-auto inline-flex items-center gap-2
                       text-sm font-semibold text-white px-5 py-2 rounded-full"
            style={{ backgroundColor: '#EE293B' }}
            whileHover={{ backgroundColor: '#CC1F2D' }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          >
            Notificarme
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
