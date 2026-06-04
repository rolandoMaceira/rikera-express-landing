import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Check, CheckCircle2, Truck, ShieldCheck, Camera,
  ArrowRight, MessageCircle, ChevronRight,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'

const EASE = [0.25, 0.46, 0.45, 0.94] as const
const MotionLink = motion(Link)

// ── Data ─────────────────────────────────────────────────────────────────────

const STEPS = [
  { num: '01', title: 'Cotiza online',       desc: 'Precio cerrado en minutos'     },
  { num: '02', title: 'Recogida gratis',     desc: 'Venimos a tu puerta'           },
  { num: '03', title: 'Gestionamos aduanas', desc: 'Toda la documentación'         },
  { num: '04', title: 'Entrega en Cuba',     desc: 'Puerta a puerta en 10–18 días' },
]

const INCLUDED = [
  'Recogida gratuita en tu ciudad',
  'Seguro básico incluido',
  'Gestión completa de aduanas',
  'Entrega puerta a puerta en Cuba',
]

const TRUST_CARDS = [
  {
    Icon:       Truck,
    iconColor:  '#0EA5E9',
    iconBg:     '#E8F1F8',
    title:      'Recogida gratuita',
    desc:       'Recogemos en tu domicilio en Madrid y principales ciudades. Sin coste adicional.',
    badge:      'Gratis siempre',
    badgeBg:    'rgba(14,165,233,0.1)',
    badgeColor: '#0EA5E9',
  },
  {
    Icon:       ShieldCheck,
    iconColor:  '#16A34A',
    iconBg:     '#F0FDF4',
    title:      'Seguro incluido',
    desc:       'Seguro básico en cada envío sin coste extra. Ampliable según el valor del contenido.',
    badge:      'Sin coste extra',
    badgeBg:    '#F0FDF4',
    badgeColor: '#16A34A',
  },
  {
    Icon:       Camera,
    iconColor:  '#7C3AED',
    iconBg:     '#F5F3FF',
    title:      'Foto de entrega',
    desc:       'Tu familia recibe su paquete y tú recibes la confirmación visual al instante por WhatsApp.',
    badge:      '100% confirmado',
    badgeBg:    '#F5F3FF',
    badgeColor: '#7C3AED',
  },
]

// ── Reusable scroll-triggered fade-in ────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function EnvioPaquetes() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#020B18' }}>
      <Navbar />
      <HeroSection />
      <HowItWorksSection />
      <PricingSection />
      <TrustSection />
      <MiniCTASection />
      <Footer />
    </div>
  )
}

// ── Section 1 — Hero (dark) ───────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      aria-labelledby="hero-heading"
      style={{
        background:     'linear-gradient(108deg, #020B18 0%, #041830 45%, #061C3D 100%)',
        paddingTop:     102,
        paddingBottom:  80,
      }}
    >
      {/* Atmospheric background */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div
          className="absolute bottom-0 left-0 w-full h-full"
          style={{ background: 'radial-gradient(ellipse at 20% 60%, rgba(14,165,233,0.12) 0%, transparent 60%)' }}
        />
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.10]"
          style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)' }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" aria-hidden>
          <defs>
            <pattern id="ep-hero-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ep-hero-dots)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT — text */}
          <div>
            {/* Breadcrumb */}
            <motion.nav
              aria-label="Navegación de ruta"
              className="hidden sm:flex items-center gap-1 text-[0.72rem] text-slate-500 mb-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Link
                to="/"
                className="hover:text-[#0EA5E9] transition-colors duration-150 cursor-pointer"
              >
                Inicio
              </Link>
              <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
              <span>Servicios</span>
              <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
              <span className="text-slate-400">Envío de paquetes</span>
            </motion.nav>

            {/* Eyebrow pill */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            >
              <span
                className="inline-flex items-center text-[0.7rem] font-bold
                           tracking-[0.18em] uppercase px-3 py-1.5 rounded-full"
                style={{
                  color:           '#0EA5E9',
                  backgroundColor: 'rgba(14,165,233,0.1)',
                  border:          '1px solid rgba(14,165,233,0.2)',
                }}
              >
                Envío de paquetes
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              id="hero-heading"
              className="font-bold leading-[1.06] tracking-tight mb-5"
              style={{
                fontSize:   'clamp(2rem, 4.5vw, 3rem)',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
            >
              <span className="text-white">Tu paquete en Cuba</span>
              <br />
              <span style={{ color: '#0EA5E9' }}>en 10–18 días</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              className="text-[1rem] leading-relaxed mb-7"
              style={{ color: '#94A3B8', maxWidth: 440 }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
            >
              Recogida en tu ciudad, gestión de aduanas incluida
              y entrega puerta a puerta en las 15 provincias.
            </motion.p>

            {/* Trust pills */}
            <motion.div
              className="flex flex-wrap gap-2 mb-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
            >
              {[
                'Recogida gratis',
                'Seguro incluido',
                'Aduanas gestionadas',
                'Entrega puerta a puerta',
              ].map(pill => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 text-[0.78rem]
                             font-medium rounded-full px-3 py-1.5"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    border:          '1px solid rgba(255,255,255,0.1)',
                    color:           '#CBD5E1',
                  }}
                >
                  <Check
                    className="w-3 h-3 shrink-0"
                    style={{ color: '#0EA5E9' }}
                    strokeWidth={3}
                    aria-hidden
                  />
                  {pill}
                </span>
              ))}
            </motion.div>

            {/* CTAs — min 44px height for touch targets */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: EASE }}
            >
              <MotionLink
                to="/contacto"
                className="inline-flex items-center justify-center gap-2
                           text-[0.9375rem] font-semibold text-white
                           rounded-full px-6 py-3 cursor-pointer"
                style={{ backgroundColor: '#EE293B', minHeight: 48 }}
                whileHover={{ scale: 1.03, backgroundColor: '#CC1F2D' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              >
                Cotizar ahora
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
              </MotionLink>

              <motion.a
                href="#destinos"
                className="inline-flex items-center justify-center gap-2
                           text-[0.9375rem] font-semibold rounded-full px-6 py-3
                           border transition-colors duration-200 cursor-pointer"
                style={{
                  borderColor: 'rgba(14,165,233,0.5)',
                  color:       '#0EA5E9',
                  minHeight:   48,
                }}
                whileHover={{
                  backgroundColor: 'rgba(14,165,233,0.08)',
                  borderColor:     '#0EA5E9',
                }}
                whileTap={{ scale: 0.97 }}
              >
                Ver destinos
              </motion.a>
            </motion.div>
          </div>

          {/* RIGHT — image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                boxShadow: '0 32px 80px rgba(14,165,233,0.15), 0 0 0 1px rgba(14,165,233,0.1)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=700"
                alt="Paquete listo para enviar — servicio de envíos ToPaquete España a Cuba"
                className="w-full object-cover"
                style={{ height: 'clamp(240px, 32vw, 320px)' }}
                loading="eager"
              />
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-5 -left-4 rounded-2xl px-5 py-3.5
                         flex items-center gap-3"
              style={{
                backgroundColor: '#0A1628',
                border:          '1px solid rgba(14,165,233,0.2)',
                boxShadow:       '0 16px 40px rgba(0,0,0,0.45)',
              }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.5, ease: EASE }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: '#EE293B' }}
              >
                <Check className="w-5 h-5 text-white" strokeWidth={2.5} aria-hidden />
              </div>
              <div className="leading-none">
                <p
                  className="text-white text-[0.8125rem] font-bold"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  +5 000 envíos realizados
                </p>
                <p className="text-slate-500 text-[0.68rem] mt-1">Desde 2018 · España → Cuba</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ── Section 2 — How it works (light) ─────────────────────────────────────────

function HowItWorksSection() {
  return (
    <section
      className="relative py-20 overflow-hidden"
      aria-labelledby="hiw-heading"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="hiw-ep-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hiw-ep-dots)" />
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

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <span
            className="text-[0.7rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}
          >
            PROCESO
          </span>
          <h2
            id="hiw-heading"
            className="font-bold leading-tight"
            style={{
              fontSize:   'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <span style={{ color: '#00314F' }}>¿Cómo enviamos </span>
            <span style={{ color: '#0EA5E9' }}>tu paquete?</span>
          </h2>
        </FadeIn>

        {/* Desktop — horizontal + dashed connector */}
        <div className="hidden md:block">
          <div className="relative grid grid-cols-4 gap-8">
            {/* Dashed connecting line between circles */}
            <div
              className="absolute border-t-2 border-dashed"
              style={{
                borderColor: '#D6E2EC',
                top:         24,
                left:        'calc(12.5% + 28px)',
                right:       'calc(12.5% + 28px)',
              }}
              aria-hidden
            />
            {STEPS.map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.1} className="flex flex-col items-center">
                <div
                  className="relative z-10 w-12 h-12 rounded-full flex items-center
                             justify-center font-bold text-white text-[1rem] shrink-0"
                  style={{
                    backgroundColor: '#0EA5E9',
                    fontFamily:      "'Plus Jakarta Sans', sans-serif",
                    boxShadow:       '0 4px 16px rgba(14,165,233,0.35)',
                  }}
                  aria-hidden
                >
                  {step.num}
                </div>
                <p
                  className="text-[0.9rem] font-semibold mt-4 text-center"
                  style={{ color: '#00314F' }}
                >
                  {step.title}
                </p>
                <p
                  className="text-[0.78rem] text-center mt-1.5 max-w-[140px] leading-relaxed"
                  style={{ color: '#64748B' }}
                >
                  {step.desc}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Tablet 768–1023 — 2×2 grid */}
        <div className="hidden sm:grid md:hidden grid-cols-2 gap-x-10 gap-y-10">
          {STEPS.map((step, i) => (
            <FadeIn key={step.num} delay={i * 0.1} className="flex items-start gap-4">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center
                           font-bold text-white text-[0.9rem] shrink-0"
                style={{
                  backgroundColor: '#0EA5E9',
                  fontFamily:      "'Plus Jakarta Sans', sans-serif",
                  boxShadow:       '0 4px 14px rgba(14,165,233,0.3)',
                }}
                aria-hidden
              >
                {step.num}
              </div>
              <div>
                <p className="text-[0.9rem] font-semibold" style={{ color: '#00314F' }}>
                  {step.title}
                </p>
                <p className="text-[0.8rem] mt-1 leading-relaxed" style={{ color: '#64748B' }}>
                  {step.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Mobile — vertical timeline */}
        <ol className="sm:hidden" aria-label="Pasos del proceso de envío">
          {STEPS.map((step, i) => (
            <motion.li
              key={step.num}
              className="flex gap-5"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
            >
              {/* Left column: circle + connector line */}
              <div className="flex flex-col items-center">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center
                             font-bold text-white text-[0.85rem] shrink-0"
                  style={{
                    backgroundColor: '#0EA5E9',
                    fontFamily:      "'Plus Jakarta Sans', sans-serif",
                    boxShadow:       '0 4px 12px rgba(14,165,233,0.3)',
                  }}
                  aria-hidden
                >
                  {step.num}
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className="flex-1 w-px mt-2 mb-1"
                    style={{ backgroundColor: '#D6E2EC', minHeight: 32 }}
                    aria-hidden
                  />
                )}
              </div>

              {/* Right: text */}
              <div className={i < STEPS.length - 1 ? 'pb-8 pt-2' : 'pt-2'}>
                <p className="text-[0.9375rem] font-semibold" style={{ color: '#00314F' }}>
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

// ── Section 3 — Pricing (dark) ────────────────────────────────────────────────

function PricingSection() {
  const ref   = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <section
      className="py-20"
      aria-labelledby="pricing-heading"
      style={{ backgroundColor: '#020B18' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <FadeIn className="text-center mb-10">
          <h2
            id="pricing-heading"
            className="font-bold leading-tight mb-4"
            style={{
              fontSize:   'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <span className="text-white">Precios claros </span>
            <span style={{ color: '#0EA5E9' }}>desde el inicio</span>
          </h2>
          <p
            className="text-[0.9375rem] leading-relaxed max-w-md mx-auto"
            style={{ color: '#94A3B8' }}
          >
            Lo que cotizas es exactamente lo que pagas.
            Sin sorpresas al llegar a Cuba.
          </p>
        </FadeIn>

        {/* Card */}
        <motion.div
          ref={ref}
          className="max-w-2xl mx-auto rounded-2xl p-8 sm:p-10 text-center"
          style={{
            backgroundColor: '#0A1628',
            border:          '1px solid rgba(14,165,233,0.2)',
            boxShadow:       '0 24px 64px rgba(0,0,0,0.45)',
          }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="text-slate-400 text-sm mb-1">Desde</p>

          {/* Price display */}
          <div className="flex items-end justify-center gap-1 leading-none mb-2">
            <span
              className="font-black"
              style={{
                fontSize:   '5rem',
                color:      '#0EA5E9',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                lineHeight: 1,
              }}
            >
              €8
            </span>
            <span className="text-white text-3xl font-bold mb-2">/kg</span>
          </div>
          <p className="text-slate-400 text-sm">Precio final cerrado · IVA incluido</p>

          <div className="my-8" style={{ borderTop: '1px solid #1E3A5F' }} aria-hidden />

          {/* Included items */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left" aria-label="Qué incluye">
            {INCLUDED.map(item => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle2
                  className="w-5 h-5 shrink-0"
                  style={{ color: '#0EA5E9' }}
                  aria-hidden
                />
                <span className="text-slate-300 text-[0.875rem]">{item}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <MotionLink
            to="/contacto"
            className="inline-flex items-center gap-2 mt-8 rounded-full px-8 py-3.5
                       font-semibold text-white text-[0.9375rem] cursor-pointer"
            style={{ backgroundColor: '#EE293B', minHeight: 48 }}
            whileHover={{ scale: 1.03, backgroundColor: '#CC1F2D' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          >
            Cotizar mi envío ahora
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
          </MotionLink>

          <p className="text-slate-500 text-xs mt-4">
            ¿Envíos frecuentes? Consulta nuestras tarifas para agentes y empresas.{' '}
            <a
              href="/#agentes"
              className="text-[#0EA5E9] hover:underline cursor-pointer transition-colors duration-150"
            >
              Ver programa de agentes →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}

// ── Section 4 — Trust features (light) ───────────────────────────────────────

function TrustSection() {
  return (
    <section
      className="relative py-20 overflow-hidden"
      aria-labelledby="trust-heading"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="trust-ep-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#trust-ep-dots)" />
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

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <FadeIn className="text-center mb-14">
          <span
            className="text-[0.7rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}
          >
            POR QUÉ ELEGIRNOS
          </span>
          <h2
            id="trust-heading"
            className="font-bold leading-tight"
            style={{
              fontSize:   'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <span style={{ color: '#00314F' }}>Por qué elegir ToPaquete </span>
            <span style={{ color: '#0EA5E9' }}>para tus envíos</span>
          </h2>
        </FadeIn>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRUST_CARDS.map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.1}>
              <motion.article
                className="bg-white rounded-2xl p-7 h-full"
                style={{
                  border:     '1px solid #E8F1F8',
                  boxShadow:  '0 2px 8px rgba(0,49,79,0.06)',
                  transition: 'border-color 200ms, box-shadow 200ms',
                }}
                whileHover={{
                  y:           -4,
                  borderColor: 'rgba(14,165,233,0.3)',
                  boxShadow:   '0 12px 32px rgba(0,49,79,0.1)',
                }}
                transition={{ duration: 0.2 }}
              >
                {/* Icon box */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: card.iconBg }}
                  aria-hidden
                >
                  <card.Icon
                    className="w-6 h-6"
                    style={{ color: card.iconColor }}
                    strokeWidth={1.8}
                  />
                </div>

                <h3
                  className="font-semibold text-[1.05rem] mb-2"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-[0.875rem] leading-relaxed mb-5"
                  style={{ color: '#475569' }}
                >
                  {card.desc}
                </p>

                <span
                  className="inline-block text-[0.75rem] font-semibold rounded-full px-3 py-1"
                  style={{ backgroundColor: card.badgeBg, color: card.badgeColor }}
                >
                  {card.badge}
                </span>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Section 5 — Mini CTA (dark) ───────────────────────────────────────────────

function MiniCTASection() {
  return (
    <section
      className="py-16"
      aria-labelledby="cta-heading"
      style={{ backgroundColor: '#020B18' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <FadeIn>
          <h2
            id="cta-heading"
            className="font-bold text-white mb-3"
            style={{
              fontSize:   'clamp(1.8rem, 4vw, 2.4rem)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            ¿Listo para enviar?
          </h2>
          <p className="text-slate-400 text-[0.9375rem] mb-7 leading-relaxed">
            Cotiza en minutos, sin registro previo.
          </p>

          <MotionLink
            to="/contacto"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5
                       font-semibold text-white text-[0.9375rem] cursor-pointer"
            style={{ backgroundColor: '#EE293B', minHeight: 48 }}
            whileHover={{ scale: 1.04, backgroundColor: '#CC1F2D' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          >
            Cotizar ahora
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
          </MotionLink>

          <p className="flex items-center justify-center gap-1.5 text-slate-500 text-sm mt-5">
            O habla con nosotros por{' '}
            <a
              href="https://wa.me/34900000000"
              className="inline-flex items-center gap-1 font-medium
                         hover:underline cursor-pointer transition-colors duration-150"
              style={{ color: '#25D366' }}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
            >
              <MessageCircle className="w-4 h-4" aria-hidden />
              WhatsApp
            </a>
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
