import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  ArrowRight, MessageCircle, ChevronRight, Check, X,
  TrendingDown, FileText, Plug, UserCheck, CheckCircle2,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'

const EASE = [0.25, 0.46, 0.45, 0.94] as const
const MotionLink = motion(Link)

// ── FadeIn ────────────────────────────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = '',
  fromRight = false,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  fromRight?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.12 })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, x: fromRight ? 32 : 0, y: fromRight ? 0 : 24 }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────

const BENEFITS = [
  {
    Icon:       TrendingDown,
    iconColor:  '#0EA5E9',
    iconBg:     '#E8F1F8',
    title:      'Tarifa por volumen',
    desc:       'Precio por kg reducido según tu volumen mensual. Cuanto más envías, menos pagas por kilogramo.',
    badge:      'Desde €6/kg',
    badgeBg:    'rgba(14,165,233,0.1)',
    badgeColor: '#0EA5E9',
  },
  {
    Icon:       FileText,
    iconColor:  '#7C3AED',
    iconBg:     '#F5F3FF',
    title:      'Facturación mensual',
    desc:       'Factura automática al cierre de cada mes con desglose completo de envíos, pesos, precios y estados de pago.',
    badge:      'Automática',
    badgeBg:    '#F5F3FF',
    badgeColor: '#7C3AED',
  },
  {
    Icon:       Plug,
    iconColor:  '#16A34A',
    iconBg:     '#F0FDF4',
    title:      'API de integración',
    desc:       'Conecta tus sistemas directamente con To Paquete. API Key por empresa, webhooks de estado y documentación completa.',
    badge:      'REST API',
    badgeBg:    '#F0FDF4',
    badgeColor: '#16A34A',
  },
  {
    Icon:       UserCheck,
    iconColor:  '#EA580C',
    iconBg:     '#FFF7ED',
    title:      'Account manager',
    desc:       'Gestor dedicado para tu cuenta. Contacto directo, resolución prioritaria y reporting personalizado.',
    badge:      'Dedicado',
    badgeBg:    '#FFF7ED',
    badgeColor: '#EA580C',
  },
]

const STEPS = [
  {
    num:   '01',
    bg:    '#0EA5E9',
    title: 'Solicita tu propuesta',
    desc:  'Cuéntanos tu volumen y necesidades. Preparamos una oferta personalizada.',
  },
  {
    num:   '02',
    bg:    '#0EA5E9',
    title: 'Firma el acuerdo',
    desc:  'Contrato B2B con tus tarifas, condiciones y SLA definidos.',
  },
  {
    num:   '03',
    bg:    '#0EA5E9',
    title: 'Integra tu sistema',
    desc:  'API Key y documentación para conectar tus plataformas.',
  },
  {
    num:   '04',
    bg:    '#EE293B',
    title: 'Empieza a enviar',
    desc:  'Gestión centralizada, factura mensual automática.',
  },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Empresas() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#020B18' }}>
      <Navbar />
      <HeroSection />
      <BenefitsSection />
      <PricingSection />
      <HowItWorksSection />
      <ContactFormSection />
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
      aria-labelledby="empresas-hero-heading"
      style={{
        background:    'linear-gradient(108deg, #020B18 0%, #041830 45%, #061C3D 100%)',
        paddingTop:    102,
        paddingBottom: 80,
        minHeight:     480,
      }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div
          className="absolute bottom-0 left-0 w-full h-full"
          style={{ background: 'radial-gradient(ellipse at 20% 60%, rgba(14,165,233,0.12) 0%, transparent 60%)' }}
        />
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.09]"
          style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)' }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" aria-hidden>
          <defs>
            <pattern id="emp-hero-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#emp-hero-dots)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT */}
          <div>
            {/* Breadcrumb */}
            <motion.nav
              aria-label="Navegación de ruta"
              className="hidden sm:flex items-center gap-1 text-[0.72rem] text-slate-500 mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Link to="/" className="hover:text-[#0EA5E9] transition-colors duration-150">Inicio</Link>
              <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
              <span>Servicios</span>
              <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
              <span className="text-slate-400">Empresas B2B</span>
            </motion.nav>

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
            >
              <span
                className="inline-block text-[0.68rem] font-bold tracking-[0.18em]
                           uppercase px-3 py-1.5 rounded-full mb-4"
                style={{
                  color:           '#0EA5E9',
                  backgroundColor: 'rgba(14,165,233,0.1)',
                  border:          '1px solid rgba(14,165,233,0.2)',
                }}
              >
                SOLUCIONES B2B
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              id="empresas-hero-heading"
              className="font-bold leading-[1.06] tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
            >
              <span
                className="block text-white"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)' }}
              >
                Envíos masivos a Cuba
              </span>
              <span
                className="block"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', color: '#0EA5E9' }}
              >
                para tu empresa
              </span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              className="text-[1rem] leading-relaxed mt-4"
              style={{ color: '#94A3B8', maxWidth: 440 }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
            >
              Tarifas especiales por volumen, facturación mensual automática y acceso API
              para integrar To Paquete directamente en tus sistemas.
            </motion.p>

            {/* Highlight pills */}
            <motion.div
              className="flex flex-wrap gap-2 mt-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
            >
              {[
                '📦 Tarifa por volumen',
                '🧾 Facturación mensual',
                '🔌 API de integración',
                '👤 Account manager',
              ].map(pill => (
                <span
                  key={pill}
                  className="inline-flex items-center text-[0.78rem] font-medium
                             rounded-full px-3 py-1.5"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    border:          '1px solid rgba(255,255,255,0.1)',
                    color:           '#CBD5E1',
                  }}
                >
                  {pill}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 mt-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: EASE }}
            >
              <MotionLink
                to="/contacto"
                className="inline-flex items-center justify-center gap-2
                           text-[0.9375rem] font-semibold text-white
                           rounded-full px-6 py-3 w-full sm:w-auto cursor-pointer"
                style={{ backgroundColor: '#EE293B', minHeight: 48 }}
                whileHover={{ scale: 1.03, backgroundColor: '#CC1F2D' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              >
                Solicitar propuesta B2B
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
              </MotionLink>
              <motion.a
                href="#tarifas"
                className="inline-flex items-center justify-center gap-2
                           text-[0.9375rem] font-semibold rounded-full px-6 py-3
                           border transition-colors duration-200 w-full sm:w-auto cursor-pointer"
                style={{ borderColor: 'rgba(14,165,233,0.5)', color: '#0EA5E9', minHeight: 48 }}
                whileHover={{ backgroundColor: 'rgba(14,165,233,0.08)', borderColor: '#0EA5E9' }}
                whileTap={{ scale: 0.97 }}
              >
                Ver tarifas
              </motion.a>
            </motion.div>
          </div>

          {/* RIGHT — image */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{ boxShadow: '0 32px 80px rgba(14,165,233,0.15), 0 0 0 1px rgba(14,165,233,0.1)' }}
            >
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700"
                alt="Equipo empresarial gestionando envíos B2B a Cuba con ToPaquete"
                className="w-full object-cover"
                style={{ height: 'clamp(240px, 32vw, 320px)' }}
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ── Section 2 — B2B Benefits (light) ─────────────────────────────────────────

function BenefitsSection() {
  return (
    <section
      className="relative py-20 overflow-hidden"
      aria-labelledby="benefits-heading"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="emp-ben-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#emp-ben-dots)" />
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
        <FadeIn className="text-center mb-12">
          <span
            className="text-[0.68rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}
          >
            VENTAJAS B2B
          </span>
          <h2
            id="benefits-heading"
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span style={{ color: '#00314F' }}>Todo lo que necesita </span>
            <span style={{ color: '#0EA5E9' }}>tu empresa</span>
          </h2>
          <p
            className="text-[0.9375rem] mt-4 leading-relaxed mx-auto"
            style={{ color: '#475569', maxWidth: 560 }}
          >
            Diseñado para empresas que envían volúmenes grandes y necesitan procesos
            automatizados, control total y facturación clara.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {BENEFITS.map((b, i) => (
            <FadeIn key={b.title} delay={i * 0.1}>
              <motion.div
                className="bg-white rounded-2xl p-7 h-full flex flex-col"
                style={{ border: '1px solid #E8F1F8', boxShadow: '0 2px 8px rgba(0,49,79,0.06)' }}
                whileHover={{ y: -3, borderColor: 'rgba(14,165,233,0.3)', boxShadow: '0 12px 32px rgba(0,49,79,0.1)' }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: b.iconBg }}
                  aria-hidden
                >
                  <b.Icon className="w-6 h-6" style={{ color: b.iconColor }} strokeWidth={1.8} />
                </div>
                <h3
                  className="font-semibold text-[1.05rem] mt-4"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {b.title}
                </h3>
                <p className="text-[0.875rem] leading-relaxed mt-2 flex-1" style={{ color: '#64748B' }}>
                  {b.desc}
                </p>
                <span
                  className="inline-block self-start text-[0.72rem] font-semibold
                             rounded-full px-3 py-1 mt-4"
                  style={{ backgroundColor: b.badgeBg, color: b.badgeColor }}
                >
                  {b.badge}
                </span>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Section 3 — Pricing tiers (dark) ─────────────────────────────────────────

function PricingSection() {
  return (
    <section
      id="tarifas"
      className="py-24 overflow-hidden"
      aria-labelledby="pricing-b2b-heading"
      style={{ backgroundColor: '#020B18' }}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <FadeIn className="text-center mb-12">
          <span
            className="text-[0.68rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}
          >
            PLANES B2B
          </span>
          <h2
            id="pricing-b2b-heading"
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="text-white">Tarifas según </span>
            <span style={{ color: '#0EA5E9' }}>tu volumen</span>
          </h2>
          <p className="text-[0.9375rem] mt-4 leading-relaxed" style={{ color: '#94A3B8' }}>
            Sin permanencia. Cambia de plan cuando tu volumen crezca.
          </p>
        </FadeIn>

        {/* Business first on mobile via order; center on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Business — order-first on mobile */}
          <BusinessCard className="order-first md:order-2" />
          <StarterCard className="md:order-1" />
          <EnterpriseCard className="md:order-3" />
        </div>
      </div>
    </section>
  )
}

function StarterCard({ className = '' }: { className?: string }) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const features: { text: string; included: boolean }[] = [
    { text: 'Factura mensual',        included: true  },
    { text: 'Portal empresa básico',  included: true  },
    { text: 'Seguimiento de envíos',  included: true  },
    { text: 'Soporte por email',      included: true  },
    { text: 'API de integración',     included: false },
    { text: 'Account manager',        included: false },
  ]
  return (
    <motion.div
      ref={ref}
      className={`rounded-2xl p-8 flex flex-col ${className}`}
      style={{ backgroundColor: '#0A1628', border: '1px solid #1E3A5F' }}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
    >
      <p className="font-bold text-xl text-slate-300" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        Starter
      </p>
      <p className="text-[0.84rem] mt-1" style={{ color: '#64748B' }}>Hasta 500 kg/mes</p>

      <div className="my-5" style={{ borderTop: '1px solid #1E3A5F' }} aria-hidden />

      <div className="flex items-end gap-1 leading-none">
        <span
          className="font-black text-white"
          style={{ fontSize: '3rem', fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1 }}
        >
          €7.50
        </span>
        <span className="text-xl font-bold mb-1" style={{ color: '#64748B' }}>/kg</span>
      </div>
      <p className="text-[0.72rem] mt-1" style={{ color: '#475569' }}>IVA incluido</p>

      <ul className="flex flex-col gap-3 mt-6 flex-1" aria-label="Características plan Starter">
        {features.map(f => (
          <li key={f.text} className="flex items-center gap-2">
            {f.included ? (
              <Check className="w-4 h-4 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={2.5} aria-hidden />
            ) : (
              <X className="w-4 h-4 shrink-0" style={{ color: '#334155' }} strokeWidth={2} aria-hidden />
            )}
            <span
              className="text-[0.875rem]"
              style={{ color: f.included ? '#CBD5E1' : '#475569' }}
            >
              {f.text}
            </span>
          </li>
        ))}
      </ul>

      <MotionLink
        to="/contacto"
        className="inline-flex items-center justify-center w-full rounded-full
                   py-3 mt-8 font-semibold text-[0.9375rem] border
                   transition-colors duration-200 cursor-pointer"
        style={{ borderColor: '#0EA5E9', color: '#0EA5E9', minHeight: 48 }}
        whileHover={{ backgroundColor: 'rgba(14,165,233,0.1)' }}
        whileTap={{ scale: 0.97 }}
      >
        Empezar
      </MotionLink>
    </motion.div>
  )
}

function BusinessCard({ className = '' }: { className?: string }) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const features: { text: string; included: boolean }[] = [
    { text: 'Todo lo de Starter',           included: true  },
    { text: 'Factura con desglose completo', included: true  },
    { text: 'Portal empresa completo',       included: true  },
    { text: 'API básica incluida',           included: true  },
    { text: 'Account manager',              included: true  },
    { text: 'Webhooks avanzados',           included: false },
  ]
  return (
    <motion.div
      ref={ref}
      className={`relative rounded-2xl p-8 flex flex-col
                  md:scale-105 md:shadow-[0_0_40px_rgba(14,165,233,0.15)] ${className}`}
      style={{
        background: 'linear-gradient(to bottom, #0D2137, #0A1628)',
        border:     '2px solid #0EA5E9',
      }}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0, ease: EASE }}
      whileHover={{ boxShadow: '0 0 56px rgba(14,165,233,0.22)' }}
    >
      {/* Top badge */}
      <div
        className="absolute -top-4 left-1/2 -translate-x-1/2
                   rounded-full px-5 py-1.5 text-[0.7rem] font-bold
                   text-white whitespace-nowrap"
        style={{ backgroundColor: '#0EA5E9' }}
      >
        MÁS POPULAR
      </div>

      <p className="font-bold text-xl mt-1" style={{ color: '#0EA5E9', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        Business
      </p>
      <p className="text-[0.84rem] mt-1" style={{ color: '#94A3B8' }}>500 – 2.000 kg/mes</p>

      <div className="my-5" style={{ borderTop: '1px solid rgba(14,165,233,0.2)' }} aria-hidden />

      <div className="flex items-end gap-1 leading-none">
        <span
          className="font-black"
          style={{ fontSize: '3rem', color: '#0EA5E9', fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1 }}
        >
          €6.50
        </span>
        <span className="text-xl font-bold mb-1 text-white">/kg</span>
      </div>
      <p className="text-[0.72rem] mt-1" style={{ color: '#475569' }}>IVA incluido</p>

      <ul className="flex flex-col gap-3 mt-6 flex-1" aria-label="Características plan Business">
        {features.map(f => (
          <li key={f.text} className="flex items-center gap-2">
            {f.included ? (
              <Check className="w-4 h-4 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={2.5} aria-hidden />
            ) : (
              <X className="w-4 h-4 shrink-0" style={{ color: '#334155' }} strokeWidth={2} aria-hidden />
            )}
            <span
              className="text-[0.875rem]"
              style={{ color: f.included ? '#CBD5E1' : '#475569' }}
            >
              {f.text}
            </span>
          </li>
        ))}
      </ul>

      <motion.a
        href="#contacto-b2b"
        className="inline-flex items-center justify-center w-full rounded-full
                   py-3 mt-8 font-semibold text-[0.9375rem] text-white cursor-pointer"
        style={{ backgroundColor: '#0EA5E9', minHeight: 48 }}
        whileHover={{ backgroundColor: '#0284C7' }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
      >
        Contactar
      </motion.a>
    </motion.div>
  )
}

function EnterpriseCard({ className = '' }: { className?: string }) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const features = [
    'Todo lo de Business',
    'API completa + webhooks',
    'SLA garantizado',
    'Integración personalizada',
    'Reporting avanzado',
    'Facturación personalizada',
  ]
  return (
    <motion.div
      ref={ref}
      className={`rounded-2xl p-8 flex flex-col ${className}`}
      style={{ backgroundColor: '#0A1628', border: '1px solid #1E3A5F' }}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
    >
      <p className="font-bold text-xl text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        Enterprise
      </p>
      <p className="text-[0.84rem] mt-1" style={{ color: '#64748B' }}>+2.000 kg/mes</p>

      <div className="my-5" style={{ borderTop: '1px solid #1E3A5F' }} aria-hidden />

      <div className="leading-none mt-1">
        <span
          className="font-black text-white block"
          style={{ fontSize: '1.75rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Precio
        </span>
        <span
          className="font-black block"
          style={{ fontSize: '1.75rem', color: '#0EA5E9', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          personalizado
        </span>
      </div>
      <p className="text-[0.72rem] mt-1" style={{ color: '#475569' }}>Según volumen y condiciones</p>

      <ul className="flex flex-col gap-3 mt-6 flex-1" aria-label="Características plan Enterprise">
        {features.map(f => (
          <li key={f} className="flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={2.5} aria-hidden />
            <span className="text-[0.875rem] text-slate-300">{f}</span>
          </li>
        ))}
      </ul>

      <MotionLink
        to="/contacto"
        className="inline-flex items-center justify-center w-full rounded-full
                   py-3 mt-8 font-semibold text-[0.9375rem] text-white cursor-pointer"
        style={{ backgroundColor: '#EE293B', minHeight: 48 }}
        whileHover={{ backgroundColor: '#CC1F2D' }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
      >
        Solicitar propuesta
      </MotionLink>
    </motion.div>
  )
}

// ── Section 4 — How B2B works (light) ────────────────────────────────────────

function HowItWorksSection() {
  return (
    <section
      className="relative py-20 overflow-hidden"
      aria-labelledby="how-b2b-heading"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="emp-how-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#emp-how-dots)" />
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

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
        <FadeIn className="text-center mb-10">
          <h2
            id="how-b2b-heading"
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span style={{ color: '#00314F' }}>¿Cómo funciona </span>
            <span style={{ color: '#0EA5E9' }}>para empresas?</span>
          </h2>
        </FadeIn>

        {/* Desktop — 4 cols + dashed connector */}
        <div className="hidden md:block max-w-4xl mx-auto">
          <div className="relative grid grid-cols-4 gap-8">
            <div
              className="absolute border-t-2 border-dashed"
              style={{
                borderColor: '#D6E2EC',
                top:         28,
                left:        'calc(12.5% + 30px)',
                right:       'calc(12.5% + 30px)',
              }}
              aria-hidden
            />
            {STEPS.map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.15} className="flex flex-col items-center text-center">
                <div
                  className="relative z-10 w-14 h-14 rounded-full flex items-center
                             justify-center font-bold text-white text-xl shrink-0"
                  style={{
                    backgroundColor: step.bg,
                    fontFamily:      "'Plus Jakarta Sans', sans-serif",
                    boxShadow:       `0 4px 20px ${step.bg}50`,
                  }}
                  aria-hidden
                >
                  {step.num}
                </div>
                <p className="text-[0.9rem] font-semibold mt-4" style={{ color: '#00314F' }}>{step.title}</p>
                <p className="text-[0.78rem] mt-1.5 leading-relaxed" style={{ color: '#64748B', maxWidth: 140 }}>
                  {step.desc}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Tablet — 2×2 */}
        <div className="hidden sm:grid md:hidden grid-cols-2 gap-x-10 gap-y-10 max-w-2xl mx-auto">
          {STEPS.map((step, i) => (
            <FadeIn key={step.num} delay={i * 0.15} className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center
                           font-bold text-white text-[0.9rem] shrink-0"
                style={{
                  backgroundColor: step.bg,
                  fontFamily:      "'Plus Jakarta Sans', sans-serif",
                  boxShadow:       `0 4px 14px ${step.bg}45`,
                }}
                aria-hidden
              >
                {step.num}
              </div>
              <div>
                <p className="text-[0.9rem] font-semibold" style={{ color: '#00314F' }}>{step.title}</p>
                <p className="text-[0.8rem] mt-1 leading-relaxed" style={{ color: '#64748B' }}>{step.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Mobile — vertical */}
        <ol className="sm:hidden" aria-label="Pasos del proceso B2B">
          {STEPS.map((step, i) => (
            <motion.li
              key={step.num}
              className="flex gap-5"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: EASE }}
            >
              <div className="flex flex-col items-center">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center
                             font-bold text-white text-[0.85rem] shrink-0"
                  style={{
                    backgroundColor: step.bg,
                    fontFamily:      "'Plus Jakarta Sans', sans-serif",
                    boxShadow:       `0 4px 12px ${step.bg}40`,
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
              <div className={i < STEPS.length - 1 ? 'pb-8 pt-2' : 'pt-2'}>
                <p className="text-[0.9375rem] font-semibold" style={{ color: '#00314F' }}>{step.title}</p>
                <p className="text-[0.84rem] mt-1 leading-relaxed" style={{ color: '#64748B' }}>{step.desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// ── Section 5 — Contact form (light) ─────────────────────────────────────────

const INPUT_CLS = `w-full rounded-xl px-4 py-3 text-[0.9rem] outline-none
  transition-all duration-150 border`
const INPUT_STYLE = {
  backgroundColor: '#F8FAFC',
  border:          '1px solid #E2E8F0',
  color:           '#0F172A',
}
const INPUT_FOCUS = `focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20`

function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false)
  const [agreed, setAgreed]       = useState(false)
  const [form, setForm] = useState({
    empresa:  '',
    contacto: '',
    email:    '',
    telefono: '',
    volumen:  '',
    mensaje:  '',
  })

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // TODO: connect to Supabase leads table with type='b2b'
    setSubmitted(true)
  }

  return (
    <section
      id="contacto-b2b"
      className="relative py-20 overflow-hidden"
      aria-labelledby="contact-b2b-heading"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="emp-form-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#emp-form-dots)" />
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
          <span
            className="text-[0.68rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}
          >
            CONTACTO B2B
          </span>
          <h2
            id="contact-b2b-heading"
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span style={{ color: '#00314F' }}>Solicita una propuesta </span>
            <span style={{ color: '#0EA5E9' }}>personalizada</span>
          </h2>
          <p
            className="text-[0.9375rem] mt-4 leading-relaxed mx-auto"
            style={{ color: '#475569', maxWidth: 480 }}
          >
            Cuéntanos tu caso y te preparamos una oferta adaptada a tu empresa
            en menos de 24h.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="max-w-2xl mx-auto">
          <div
            className="bg-white rounded-2xl p-8 sm:p-10"
            style={{ border: '1px solid #E8F1F8', boxShadow: '0 8px 32px rgba(0,49,79,0.08)' }}
          >
            {submitted ? (
              /* ── Success state ── */
              <div className="flex flex-col items-center text-center py-6">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1,   opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                >
                  <CheckCircle2
                    className="w-14 h-14 mb-5"
                    style={{ color: '#16A34A' }}
                    strokeWidth={1.5}
                  />
                </motion.div>
                <h3
                  className="font-bold text-xl"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  ¡Solicitud recibida!
                </h3>
                <p className="text-[0.9375rem] mt-2 leading-relaxed" style={{ color: '#475569' }}>
                  Te contactaremos en menos de 24h con una propuesta personalizada.
                </p>
              </div>
            ) : (
              /* ── Form ── */
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="empresa" className="block text-[0.8rem] font-medium mb-1.5" style={{ color: '#334155' }}>
                      Nombre de la empresa
                    </label>
                    <input
                      id="empresa"
                      name="empresa"
                      type="text"
                      required
                      value={form.empresa}
                      onChange={handleChange}
                      className={`${INPUT_CLS} ${INPUT_FOCUS}`}
                      style={INPUT_STYLE}
                      placeholder="Mi Empresa S.L."
                    />
                  </div>
                  <div>
                    <label htmlFor="contacto" className="block text-[0.8rem] font-medium mb-1.5" style={{ color: '#334155' }}>
                      Nombre del contacto
                    </label>
                    <input
                      id="contacto"
                      name="contacto"
                      type="text"
                      required
                      value={form.contacto}
                      onChange={handleChange}
                      className={`${INPUT_CLS} ${INPUT_FOCUS}`}
                      style={INPUT_STYLE}
                      placeholder="Juan García"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[0.8rem] font-medium mb-1.5" style={{ color: '#334155' }}>
                      Email corporativo
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className={`${INPUT_CLS} ${INPUT_FOCUS}`}
                      style={INPUT_STYLE}
                      placeholder="juan@miempresa.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefono" className="block text-[0.8rem] font-medium mb-1.5" style={{ color: '#334155' }}>
                      Teléfono
                    </label>
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      value={form.telefono}
                      onChange={handleChange}
                      className={`${INPUT_CLS} ${INPUT_FOCUS}`}
                      style={INPUT_STYLE}
                      placeholder="+34 600 000 000"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="volumen" className="block text-[0.8rem] font-medium mb-1.5" style={{ color: '#334155' }}>
                    Volumen estimado kg/mes
                  </label>
                  <select
                    id="volumen"
                    name="volumen"
                    required
                    value={form.volumen}
                    onChange={handleChange}
                    className={`${INPUT_CLS} ${INPUT_FOCUS} cursor-pointer`}
                    style={INPUT_STYLE}
                  >
                    <option value="" disabled>Selecciona un rango…</option>
                    <option value="<500">Menos de 500 kg</option>
                    <option value="500-1000">500 – 1.000 kg</option>
                    <option value="1000-2000">1.000 – 2.000 kg</option>
                    <option value=">2000">Más de 2.000 kg</option>
                  </select>
                </div>

                <div className="mt-5">
                  <label htmlFor="mensaje" className="block text-[0.8rem] font-medium mb-1.5" style={{ color: '#334155' }}>
                    Cuéntanos más sobre tu negocio
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={4}
                    value={form.mensaje}
                    onChange={handleChange}
                    className={`${INPUT_CLS} ${INPUT_FOCUS} resize-none`}
                    style={INPUT_STYLE}
                    placeholder="Tipo de productos, destinos habituales, necesidades especiales..."
                  />
                </div>

                <label className="flex items-start gap-3 mt-5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={e => setAgreed(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#0EA5E9] cursor-pointer shrink-0"
                    required
                    aria-required="true"
                  />
                  <span className="text-[0.84rem] leading-relaxed" style={{ color: '#64748B' }}>
                    Acepto la{' '}
                    <a href="#privacidad" className="text-[#0EA5E9] hover:underline">
                      política de privacidad
                    </a>
                  </span>
                </label>

                <motion.button
                  type="submit"
                  disabled={!agreed}
                  className="inline-flex items-center justify-center gap-2 w-full
                             rounded-xl py-4 mt-6 font-semibold text-[0.9375rem]
                             text-white transition-opacity duration-150 cursor-pointer"
                  style={{
                    backgroundColor: '#EE293B',
                    minHeight:       52,
                    opacity:         agreed ? 1 : 0.45,
                  }}
                  whileHover={agreed ? { backgroundColor: '#CC1F2D' } : {}}
                  whileTap={agreed ? { scale: 0.98 } : {}}
                  transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                >
                  Enviar solicitud B2B
                  <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
                </motion.button>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ── Section 6 — Mini CTA (dark) ───────────────────────────────────────────────

function MiniCTASection() {
  return (
    <section className="py-16" aria-labelledby="b2b-cta-heading" style={{ backgroundColor: '#020B18' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <FadeIn>
          <h2
            id="b2b-cta-heading"
            className="font-bold text-white"
            style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            ¿Prefieres hablar directamente?
          </h2>
          <p className="text-[0.9375rem] mt-3 leading-relaxed" style={{ color: '#94A3B8' }}>
            Nuestro equipo B2B está disponible para resolver todas tus dudas.
          </p>

          <motion.a
            href="https://wa.me/34600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 mt-6
                       font-semibold text-white text-[0.9375rem] cursor-pointer"
            style={{ backgroundColor: '#25D366', minHeight: 52 }}
            whileHover={{ scale: 1.04, backgroundColor: '#1DAA54' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            aria-label="Hablar con el equipo B2B por WhatsApp"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2.5} aria-hidden />
            Hablar con el equipo B2B
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
          </motion.a>

          <p className="text-[0.84rem] mt-3" style={{ color: '#475569' }}>
            O llámanos al{' '}
            <a
              href="tel:+34600000000"
              className="hover:text-slate-300 transition-colors duration-150"
              style={{ color: '#64748B' }}
            >
              +34 600 000 000
            </a>
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
