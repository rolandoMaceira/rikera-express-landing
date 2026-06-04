import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Check, ArrowRight, MessageCircle, ChevronRight,
  UserPlus, HeartHandshake, Wallet,
  Link2, Users, BarChart3, CreditCard, Copy,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'

const EASE = [0.25, 0.46, 0.45, 0.94] as const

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
      initial={{ opacity: 0, x: fromRight ? 32 : 0, y: fromRight ? 0 : 28 }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────

const AGENT_CARDS = [
  {
    Icon: UserPlus,
    title: 'Capta clientes',
    desc: 'Presenta To Paquete a personas que quieran enviar paquetes a Cuba. Comparte tu código de referido único.',
  },
  {
    Icon: HeartHandshake,
    title: 'Acompáñalos',
    desc: 'Guía a tus clientes en el proceso de registro y primer envío. Ellos confían en ti, tú en nosotros.',
  },
  {
    Icon: Wallet,
    title: 'Cobra tu comisión',
    desc: 'Cada kg enviado por tus clientes genera comisión automática en tu balance. Liquidación mensual garantizada.',
  },
]

interface Tier {
  emoji:     string
  name:      string
  volume:    string
  pct:       string
  pctColor:  string
  badgeBg:   string
  badgeText: string
  border:    string
  features:  string[]
  extra?:    string
  elite?:    boolean
}

const TIERS: Tier[] = [
  {
    emoji:     '🥉',
    name:      'Bronze',
    volume:    '0 – 500 kg/mes',
    pct:       '5%',
    pctColor:  '#F59E0B',
    badgeBg:   'rgba(120,53,15,0.3)',
    badgeText: '#FCD34D',
    border:    'rgba(180,83,9,0.3)',
    features:  ['Panel de agente', 'Código de referido', 'Liquidación mensual', 'Soporte por WhatsApp'],
  },
  {
    emoji:     '🥈',
    name:      'Silver',
    volume:    '500 – 1.500 kg/mes',
    pct:       '7%',
    pctColor:  '#CBD5E1',
    badgeBg:   'rgba(100,116,139,0.2)',
    badgeText: '#CBD5E1',
    border:    'rgba(148,163,184,0.3)',
    features:  ['Panel de agente', 'Código de referido', 'Liquidación mensual', 'Soporte por WhatsApp', 'Materiales de marketing'],
  },
  {
    emoji:     '🥇',
    name:      'Gold',
    volume:    '1.500 – 3.000 kg/mes',
    pct:       '9%',
    pctColor:  '#FBBF24',
    badgeBg:   'rgba(120,53,15,0.25)',
    badgeText: '#FBBF24',
    border:    'rgba(234,179,8,0.3)',
    features:  ['Panel de agente', 'Código de referido', 'Liquidación mensual', 'Soporte por WhatsApp', 'Materiales de marketing', 'Clientes prioritarios', 'Soporte dedicado'],
  },
  {
    emoji:     '💎',
    name:      'Elite',
    volume:    '+3.000 kg/mes',
    pct:       '12%',
    pctColor:  '#0EA5E9',
    badgeBg:   'rgba(14,165,233,0.12)',
    badgeText: '#0EA5E9',
    border:    'rgba(14,165,233,0.5)',
    features:  ['Panel de agente', 'Código de referido', 'Liquidación semanal', 'Soporte por WhatsApp', 'Materiales de marketing', 'Clientes prioritarios', 'Account manager propio', 'API de integración'],
    extra:     'Liquidación semanal',
    elite:     true,
  },
]

const PANEL_FEATURES = [
  {
    Icon: Link2,
    text: 'Código de referido único — compártelo y cada cliente queda vinculado a ti automáticamente',
  },
  {
    Icon: Users,
    text: 'Directorio de tus clientes con historial de envíos y datos de contacto directo',
  },
  {
    Icon: BarChart3,
    text: 'Balance de comisiones en tiempo real con desglose por paquete',
  },
  {
    Icon: CreditCard,
    text: 'Solicitud de liquidación con un clic — historial de pagos recibidos',
  },
]

const STEPS = [
  {
    num:      '01',
    bg:       '#0EA5E9',
    title:    'Regístrate',
    desc:     'Rellena el formulario de solicitud. Te contactamos en menos de 24h.',
  },
  {
    num:      '02',
    bg:       '#0EA5E9',
    title:    'Recibe tu código',
    desc:     'Te asignamos tu código de referido único y acceso a tu panel de agente.',
  },
  {
    num:      '03',
    bg:       '#EE293B',
    title:    'Empieza a ganar',
    desc:     'Comparte tu código, capta clientes y ve crecer tu balance de comisiones cada mes.',
  },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Agentes() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#020B18' }}>
      <Navbar />
      <HeroSection />
      <WhatIsAgentSection />
      <CommissionTiersSection />
      <ReferralPanelSection />
      <HowToJoinSection />
      <Footer />
    </div>
  )
}

// ── Section 1 — Hero (dark) ───────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      aria-labelledby="agentes-hero-heading"
      style={{
        background:    'linear-gradient(108deg, #020B18 0%, #041830 45%, #061C3D 100%)',
        paddingTop:    102,
        paddingBottom: 80,
        minHeight:     480,
      }}
    >
      {/* Atmospheric bg */}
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
            <pattern id="ag-hero-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ag-hero-dots)" />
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
              <span className="text-slate-400">Agentes freelance</span>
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
                PROGRAMA DE AGENTES
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              id="agentes-hero-heading"
              className="font-bold leading-[1.06] tracking-tight mb-0"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
            >
              <span
                className="block"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', color: '#0EA5E9' }}
              >
                Gana comisión
              </span>
              <span
                className="block text-white"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)' }}
              >
                ayudando a familias
              </span>
              <span
                className="block text-white"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)' }}
              >
                a conectar con Cuba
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
              Conviértete en agente freelance de To Paquete. Capta clientes, acompáñalos
              en sus envíos y cobra comisión por cada kilogramo enviado.
              Sin inversión inicial.
            </motion.p>

            {/* Highlight pills */}
            <motion.div
              className="flex flex-wrap gap-2 mt-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
            >
              {['💰 Comisión por kg', '📱 Panel propio', '🔗 Código de referido'].map(pill => (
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
              <motion.a
                href="#unirse"
                className="inline-flex items-center justify-center gap-2
                           text-[0.9375rem] font-semibold text-white
                           rounded-full px-6 py-3 w-full sm:w-auto cursor-pointer"
                style={{ backgroundColor: '#EE293B', minHeight: 48 }}
                whileHover={{ scale: 1.03, backgroundColor: '#CC1F2D' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              >
                Quiero ser agente
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
              </motion.a>
              <motion.a
                href="#comisiones"
                className="inline-flex items-center justify-center gap-2
                           text-[0.9375rem] font-semibold rounded-full px-6 py-3
                           border transition-colors duration-200 w-full sm:w-auto cursor-pointer"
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
                Ver comisiones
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
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=700"
                alt="Agente freelance de ToPaquete ayudando a clientes a enviar paquetes a Cuba"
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

// ── Section 2 — What is an agent (light) ─────────────────────────────────────

function WhatIsAgentSection() {
  return (
    <section
      className="relative py-20 overflow-hidden"
      aria-labelledby="what-agent-heading"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="ag-what-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ag-what-dots)" />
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
            ROL DE AGENTE
          </span>
          <h2
            id="what-agent-heading"
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span style={{ color: '#00314F' }}>¿Qué es un </span>
            <span style={{ color: '#0EA5E9' }}>agente freelance?</span>
          </h2>
          <p
            className="text-[0.9375rem] mt-4 leading-relaxed mx-auto"
            style={{ color: '#475569', maxWidth: 560 }}
          >
            El agente freelance capta clientes y los acompaña en el proceso de envío.
            Tiene código de referido único y cobra comisión por cada kg enviado por sus clientes.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {AGENT_CARDS.map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.1}>
              <motion.div
                className="bg-white rounded-2xl p-7 h-full"
                style={{ border: '1px solid #E8F1F8', boxShadow: '0 2px 8px rgba(0,49,79,0.06)' }}
                whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0,49,79,0.1)', borderColor: 'rgba(14,165,233,0.3)' }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#E8F1F8' }}
                  aria-hidden
                >
                  <card.Icon className="w-5 h-5" style={{ color: '#0EA5E9' }} strokeWidth={2} />
                </div>
                <h3
                  className="font-semibold text-[1.0625rem] mt-4"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-[0.875rem] leading-relaxed mt-2" style={{ color: '#64748B' }}>
                  {card.desc}
                </p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Section 3 — Commission tiers (dark) ──────────────────────────────────────

function CommissionTiersSection() {
  return (
    <section
      id="comisiones"
      className="py-24 overflow-hidden"
      aria-labelledby="tiers-heading"
      style={{ backgroundColor: '#020B18' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn className="text-center mb-12">
          <span
            className="text-[0.68rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}
          >
            SISTEMA DE NIVELES
          </span>
          <h2
            id="tiers-heading"
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="text-white">Cuanto más vendes, </span>
            <span style={{ color: '#0EA5E9' }}>más ganas</span>
          </h2>
          <p
            className="text-[0.9375rem] mt-4 leading-relaxed mx-auto"
            style={{ color: '#94A3B8', maxWidth: 440 }}
          >
            Tu nivel sube automáticamente según el volumen mensual
            gestionado por tus clientes.
          </p>
        </FadeIn>

        {/* Elite first on mobile, reordered via CSS order */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {/* Elite — first on mobile via order-first, last on desktop via lg:order-last */}
          <TierCard tier={TIERS[3]} index={3} className="order-first lg:order-last" />
          <TierCard tier={TIERS[0]} index={0} className="lg:order-first" />
          <TierCard tier={TIERS[1]} index={1} />
          <TierCard tier={TIERS[2]} index={2} />
        </div>
      </div>
    </section>
  )
}

function TierCard({ tier, index, className = '' }: { tier: Tier; index: number; className?: string }) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      className={`relative rounded-2xl p-7 flex flex-col ${className}`}
      style={{
        background: tier.elite
          ? 'linear-gradient(to bottom, #0A1628, #0D2137)'
          : '#0A1628',
        border:    `1px solid ${tier.border}`,
        boxShadow: tier.elite
          ? '0 8px 40px rgba(14,165,233,0.12), 0 0 0 0 rgba(14,165,233,0)'
          : '0 4px 20px rgba(0,0,0,0.3)',
        transform: tier.elite ? 'scale(1)' : undefined,
      }}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: EASE }}
      whileHover={tier.elite ? {
        boxShadow: '0 8px 48px rgba(14,165,233,0.22), 0 0 0 1px rgba(14,165,233,0.3)',
      } : {}}
    >
      {/* Elite top badge */}
      {tier.elite && (
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2
                     rounded-full px-4 py-1 text-[0.7rem] font-bold text-white
                     whitespace-nowrap"
          style={{ backgroundColor: '#0EA5E9' }}
        >
          MÁS RENTABLE
        </div>
      )}

      {/* Emoji */}
      <span className="text-3xl leading-none" role="img" aria-label={tier.name}>
        {tier.emoji}
      </span>

      {/* Name badge */}
      <span
        className="inline-block self-start text-[0.72rem] font-semibold
                   rounded-full px-3 py-1 mt-2"
        style={{ backgroundColor: tier.badgeBg, color: tier.badgeText }}
      >
        {tier.name}
      </span>

      {/* Volume */}
      <p className="text-[0.8rem] mt-3" style={{ color: '#64748B' }}>{tier.volume}</p>

      {/* Divider */}
      <div className="my-4" style={{ borderTop: '1px solid #1E3A5F' }} aria-hidden />

      {/* Commission */}
      <div className="flex items-end gap-1 leading-none">
        <span
          className="font-black"
          style={{
            fontSize:   tier.elite ? '3rem' : '2.5rem',
            color:      tier.pctColor,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            lineHeight: 1,
          }}
        >
          {tier.pct}
        </span>
        <span className="text-lg font-bold mb-0.5" style={{ color: '#475569' }}>/kg</span>
      </div>
      <p className="text-[0.72rem] mt-1" style={{ color: '#475569' }}>por cada kg enviado</p>

      {/* Extra badge for Elite */}
      {tier.extra && (
        <span
          className="inline-block self-start text-[0.7rem] font-semibold
                     rounded-full px-2.5 py-1 mt-2"
          style={{ backgroundColor: 'rgba(14,165,233,0.1)', color: '#0EA5E9' }}
        >
          {tier.extra}
        </span>
      )}

      {/* Features */}
      <ul className="flex flex-col gap-2 mt-4" aria-label={`Características nivel ${tier.name}`}>
        {tier.features.map(f => (
          <li key={f} className="flex items-center gap-2">
            <Check
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: tier.pctColor }}
              strokeWidth={2.5}
              aria-hidden
            />
            <span className="text-[0.78rem]" style={{ color: '#94A3B8' }}>{f}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

// ── Section 4 — Referral code & panel (light) ─────────────────────────────────

function ReferralPanelSection() {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText('TP-CP-2024').catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      className="relative py-20 overflow-hidden"
      aria-labelledby="panel-heading"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="ag-panel-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ag-panel-dots)" />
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT — text */}
          <FadeIn>
            <span
              className="text-[0.68rem] font-bold tracking-[0.18em] uppercase block mb-4"
              style={{ color: '#0EA5E9' }}
            >
              HERRAMIENTAS
            </span>
            <h2
              id="panel-heading"
              className="font-bold leading-tight"
              style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <span style={{ color: '#00314F' }}>Todo lo que necesitas</span>
              <br />
              <span style={{ color: '#0EA5E9' }}>para gestionar tus clientes</span>
            </h2>
            <p className="text-[0.9375rem] mt-4 leading-relaxed" style={{ color: '#475569' }}>
              Como agente tendrás acceso a un panel propio donde puedes ver tus clientes
              activos, los paquetes en tránsito de cada uno, tu balance de comisiones
              y el estado de tus liquidaciones.
            </p>

            <ul className="flex flex-col gap-4 mt-6" aria-label="Características del panel">
              {PANEL_FEATURES.map(({ Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: '#E8F1F8' }}
                    aria-hidden
                  >
                    <Icon className="w-4 h-4" style={{ color: '#0EA5E9' }} strokeWidth={2} />
                  </div>
                  <span className="text-[0.875rem] leading-relaxed" style={{ color: '#334155' }}>
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* RIGHT — mock panel */}
          <FadeIn fromRight delay={0.15}>
            <div
              className="bg-white rounded-2xl p-6 overflow-hidden"
              style={{ border: '1px solid #E8F1F8', boxShadow: '0 8px 32px rgba(0,49,79,0.08)' }}
            >
              {/* Panel header */}
              <div className="flex items-center justify-between mb-4">
                <p
                  className="font-semibold text-[0.9375rem]"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Panel de Agente
                </p>
                <p className="text-[0.78rem]" style={{ color: '#64748B' }}>
                  Carlos Pérez · 🥇 Gold
                </p>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { val: '€ 1.240', label: 'Balance acumulado', color: '#00314F' },
                  { val: '18',      label: 'Clientes activos',  color: '#0EA5E9' },
                  { val: '94 kg',   label: 'Este mes',          color: '#16A34A' },
                ].map(stat => (
                  <div
                    key={stat.label}
                    className="rounded-xl p-3 text-center"
                    style={{ backgroundColor: '#F0F4F8' }}
                  >
                    <p className="font-bold text-[1.1rem] leading-none" style={{ color: stat.color }}>
                      {stat.val}
                    </p>
                    <p className="text-[0.68rem] mt-1" style={{ color: '#94A3B8' }}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Referral code */}
              <div
                className="flex items-center justify-between rounded-xl p-4 mt-4 gap-3"
                style={{ backgroundColor: '#E8F1F8' }}
              >
                <div>
                  <p className="text-[0.68rem]" style={{ color: '#64748B' }}>Tu código de referido</p>
                  <p
                    className="font-mono font-bold text-[1.1rem] leading-tight mt-0.5"
                    style={{ color: '#00314F' }}
                  >
                    TP-CP-2024
                  </p>
                </div>
                <motion.button
                  onClick={handleCopy}
                  className="p-2 rounded-lg transition-colors duration-150 cursor-pointer"
                  style={{ backgroundColor: copied ? 'rgba(22,163,74,0.1)' : 'rgba(14,165,233,0.1)' }}
                  whileTap={{ scale: 0.92 }}
                  aria-label="Copiar código de referido"
                >
                  {copied ? (
                    <Check className="w-4 h-4" style={{ color: '#16A34A' }} strokeWidth={2.5} />
                  ) : (
                    <Copy className="w-4 h-4" style={{ color: '#0EA5E9' }} strokeWidth={2} />
                  )}
                </motion.button>
              </div>

              {/* Recent clients — hidden on mobile */}
              <div className="hidden sm:block mt-4">
                <p
                  className="text-[0.875rem] font-semibold mb-2"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Mis clientes recientes
                </p>
                {[
                  { name: 'María G.',    shipments: '3 envíos', amount: '€ 124' },
                  { name: 'Roberto A.', shipments: '5 envíos', amount: '€ 207' },
                  { name: 'Luisa P.',   shipments: '1 envío',  amount: '€ 48'  },
                ].map((client, i, arr) => (
                  <div
                    key={client.name}
                    className="flex justify-between items-center py-2"
                    style={i < arr.length - 1 ? { borderBottom: '1px solid #E8F1F8' } : {}}
                  >
                    <span className="text-[0.8rem]" style={{ color: '#475569' }}>{client.name}</span>
                    <span className="text-[0.78rem]" style={{ color: '#94A3B8' }}>{client.shipments}</span>
                    <span className="text-[0.8rem] font-medium" style={{ color: '#16A34A' }}>{client.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ── Section 5 — How to join (dark) ────────────────────────────────────────────

function HowToJoinSection() {
  return (
    <section
      id="unirse"
      className="py-20"
      aria-labelledby="join-heading"
      style={{ backgroundColor: '#020B18' }}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <FadeIn className="text-center mb-10">
          <h2
            id="join-heading"
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="text-white">¿Cómo </span>
            <span style={{ color: '#0EA5E9' }}>empiezo?</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {STEPS.map((step, i) => (
            <FadeIn key={step.num} delay={i * 0.15} className="text-center">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center
                           font-bold text-white text-xl mx-auto"
                style={{
                  backgroundColor: step.bg,
                  fontFamily:      "'Plus Jakarta Sans', sans-serif",
                  boxShadow:       `0 4px 20px ${step.bg}40`,
                }}
                aria-hidden
              >
                {step.num}
              </div>
              <h3
                className="font-semibold text-white mt-4 text-[1.0625rem]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {step.title}
              </h3>
              <p className="text-[0.875rem] leading-relaxed mt-2" style={{ color: '#64748B' }}>
                {step.desc}
              </p>
            </FadeIn>
          ))}
        </div>

        {/* CTAs */}
        <FadeIn delay={0.45} className="text-center mt-12">
          <motion.a
            href="https://wa.me/34600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-10 py-4
                       font-semibold text-white text-[1rem] cursor-pointer w-full sm:w-auto
                       justify-center"
            style={{ backgroundColor: '#EE293B', minHeight: 56 }}
            whileHover={{ scale: 1.04, backgroundColor: '#CC1F2D' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          >
            Solicitar ser agente
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
          </motion.a>

          <a
            href="https://wa.me/34600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 mt-4 text-[0.9rem]
                       font-medium hover:underline transition-colors duration-150"
            style={{ color: '#25D366' }}
            aria-label="Contactar por WhatsApp para dudas sobre el programa de agentes"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2.5} aria-hidden />
            ¿Tienes dudas? Escríbenos por WhatsApp →
          </a>
        </FadeIn>
      </div>
    </section>
  )
}
