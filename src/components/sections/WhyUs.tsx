import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  DollarSign, MapPin, MessageCircle, Camera,
  Pill, ArrowRight,
} from 'lucide-react'

// ── Constants ────────────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const
const MotionLink = motion(Link)

const FEATURE_CARDS = [
  {
    icon:       DollarSign,
    iconBg:     'rgba(14,165,233,0.1)',
    iconColor:  '#0EA5E9',
    title:      'Precio cerrado',
    body:       'Lo que cotizas es exactamente lo que pagas. Sin cargos extra.',
    badge:      '0 sorpresas',
    badgeBg:    'rgba(14,165,233,0.1)',
    badgeColor: '#0EA5E9',
  },
  {
    icon:       MapPin,
    iconBg:     'rgba(34,197,94,0.1)',
    iconColor:  '#4ade80',
    title:      'Recogida gratis',
    body:       'En Madrid y principales ciudades de España. Agéndala online.',
    badge:      'Gratis siempre',
    badgeBg:    'rgba(34,197,94,0.1)',
    badgeColor: '#4ade80',
  },
  {
    icon:       MessageCircle,
    iconBg:     'rgba(168,85,247,0.1)',
    iconColor:  '#c084fc',
    title:      'Atención en español',
    body:       'Agente humano real por WhatsApp. Sin bots, sin esperas.',
    badge:      '24/7',
    badgeBg:    'rgba(168,85,247,0.1)',
    badgeColor: '#c084fc',
  },
  {
    icon:       Camera,
    iconBg:     'rgba(251,146,60,0.1)',
    iconColor:  '#fb923c',
    title:      'Foto de entrega',
    body:       'Tu familia recibe su paquete y tú recibes la confirmación visual.',
    badge:      '100% confirmado',
    badgeBg:    'rgba(251,146,60,0.1)',
    badgeColor: '#fb923c',
  },
] as const

// ── Stat counter hook ────────────────────────────────────────
function useCountUp(
  target: number,
  inView: boolean,
  decimals = 0,
  duration = 1700,
) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed  = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased    = 1 - Math.pow(1 - progress, 3) // cubic easeOut
      setValue(eased * target)
      if (progress < 1) requestAnimationFrame(tick)
      else setValue(target)
    }
    requestAnimationFrame(tick)
  }, [inView, target, duration])

  return decimals > 0
    ? value.toFixed(decimals)
    : Math.floor(value).toLocaleString('es-ES')
}

// ── StatCard ─────────────────────────────────────────────────
interface StatProps {
  target:   number
  prefix?:  string
  suffix?:  string
  decimals?: number
  label:    string
  sublabel: string
  inView:   boolean
}

function StatCard({ target, prefix = '', suffix = '', decimals = 0, label, sublabel, inView }: StatProps) {
  const count = useCountUp(target, inView, decimals)

  return (
    <div
      className="flex items-center gap-4 px-5 py-4 rounded-xl"
      style={{
        backgroundColor: '#041020',
        border:          '1px solid #1E3A5F',
      }}
    >
      <span
        className="font-bold shrink-0 tabular-nums"
        style={{
          fontSize: 'clamp(1.3rem, 2.5vw, 1.5rem)',
          color: '#0EA5E9',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          minWidth: 72,
        }}
      >
        {prefix}{count}{suffix}
      </span>
      <div className="min-w-0">
        <p
          className="text-[0.875rem] font-semibold leading-none mb-1"
          style={{ color: '#FFFFFF' }}
        >
          {label}
        </p>
        <p className="text-[0.78rem] leading-none" style={{ color: '#64748B' }}>
          {sublabel}
        </p>
      </div>
    </div>
  )
}

// ── Main component ───────────────────────────────────────────
export default function WhyUs() {
  const statsRef = useRef<HTMLDivElement>(null)
  const statsInView = useInView(statsRef, { once: true, amount: 0.4 })

  return (
    <section
      id="por-que-nosotros"
      className="relative w-full py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: '#020B18' }}
    >
      {/* ── Atmospheric background ──────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px]"
          style={{
            background:
              'radial-gradient(ellipse at bottom left, rgba(14,165,233,0.06) 0%, transparent 65%)',
          }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
          <defs>
            <pattern id="why-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#why-dots)" />
        </svg>
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, rgba(14,165,233,0.12), transparent)' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, rgba(14,165,233,0.12), transparent)' }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

          {/* ═══════════════════════════════════════════════════
              LEFT PANEL
          ═══════════════════════════════════════════════════ */}
          <motion.div
            className="relative rounded-3xl p-7 sm:p-8 flex flex-col gap-7 overflow-hidden"
            style={{
              backgroundColor: '#0A1628',
              border: '1px solid rgba(14,165,233,0.1)',
            }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {/* Corner glow */}
            <div
              className="absolute top-0 right-0 w-56 h-56 pointer-events-none rounded-tr-3xl"
              aria-hidden
              style={{
                background:
                  'radial-gradient(ellipse at top right, rgba(14,165,233,0.1) 0%, transparent 65%)',
              }}
            />

            {/* ── Top: text ─────────────────────────────────── */}
            <div className="relative">
              <span
                className="inline-block text-[0.68rem] font-semibold tracking-widest
                           uppercase mb-4"
                style={{ color: '#0EA5E9' }}
              >
                NUESTROS DIFERENCIADORES
              </span>
              <h2
                className="font-bold leading-[1.1] mb-4"
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
                  color: '#FFFFFF',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                ¿Por qué elegir<br />
                <span style={{ color: '#0EA5E9' }}>To Paquete?</span>
              </h2>
              <p
                className="text-[0.875rem] leading-relaxed"
                style={{ color: '#94A3B8', maxWidth: 340 }}
              >
                La única plataforma de envíos España → Cuba con seguimiento
                en tiempo real, recogida en tu ciudad y entrega puerta a puerta.
                Sin sorpresas, sin burocracia.
              </p>
            </div>

            {/* ── Middle: stat cards ────────────────────────── */}
            <div ref={statsRef} className="relative flex flex-col gap-3">
              <StatCard
                target={1500} prefix="+" suffix="" decimals={0}
                label="Envíos completados"
                sublabel="España → Cuba"
                inView={statsInView}
              />
              <StatCard
                target={4.9} prefix="" suffix=" ★" decimals={1}
                label="Satisfacción de clientes"
                sublabel="Basado en reseñas reales"
                inView={statsInView}
              />
              <StatCard
                target={100} prefix="" suffix="%" decimals={0}
                label="Entregas confirmadas"
                sublabel="Foto de entrega garantizada"
                inView={statsInView}
              />
            </div>

            {/* ── Bottom: CTAs ──────────────────────────────── */}
            <div className="relative flex flex-col sm:flex-row gap-3">
              <MotionLink
                to="/contacto"
                className="inline-flex items-center justify-center gap-2
                           text-[0.875rem] font-semibold text-white
                           px-5 py-2.5 rounded-full"
                style={{ backgroundColor: '#EE293B' }}
                whileHover={{ scale: 1.04, backgroundColor: '#CC1F2D' }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              >
                Cotizar ahora
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
              </MotionLink>

              <motion.a
                href="#destinos"
                className="inline-flex items-center justify-center gap-2
                           text-[0.875rem] font-semibold
                           px-5 py-2.5 rounded-full border
                           transition-colors duration-200"
                style={{ borderColor: '#0EA5E9', color: '#0EA5E9' }}
                whileHover={{ backgroundColor: 'rgba(14,165,233,0.08)' }}
                whileTap={{ scale: 0.97 }}
              >
                Ver destinos
              </motion.a>
            </div>
          </motion.div>

          {/* ═══════════════════════════════════════════════════
              RIGHT — feature grid + wide card
          ═══════════════════════════════════════════════════ */}
          <div className="flex flex-col gap-4">

            {/* 2 × 2 feature cards */}
            <div className="grid grid-cols-2 gap-4">
              {FEATURE_CARDS.map((card, i) => {
                const Icon = card.icon
                return (
                  <motion.div
                    key={card.title}
                    className="rounded-2xl p-5 flex flex-col"
                    style={{
                      backgroundColor: '#0A1628',
                      border: '1px solid #1E3A5F',
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.05 * i, ease: EASE }}
                    whileHover={{ y: -3, transition: { type: 'spring', stiffness: 350, damping: 22 } }}
                  >
                    {/* Icon */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 shrink-0"
                      style={{ backgroundColor: card.iconBg }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: card.iconColor }}
                        strokeWidth={2}
                      />
                    </div>

                    {/* Title */}
                    <h4
                      className="font-bold leading-snug mb-2"
                      style={{
                        fontSize: '0.9375rem',
                        color: '#FFFFFF',
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                      }}
                    >
                      {card.title}
                    </h4>

                    {/* Body */}
                    <p
                      className="text-[0.8125rem] leading-relaxed mb-4 flex-1"
                      style={{ color: '#94A3B8' }}
                    >
                      {card.body}
                    </p>

                    {/* Badge */}
                    <span
                      className="self-start text-[0.72rem] font-semibold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: card.badgeBg,
                        color: card.badgeColor,
                      }}
                    >
                      {card.badge}
                    </span>
                  </motion.div>
                )
              })}
            </div>

            {/* Wide specialty card */}
            <motion.div
              className="rounded-2xl p-5 sm:p-6 relative overflow-hidden"
              style={{
                background:
                  'linear-gradient(to right, rgba(238,41,59,0.1), rgba(238,41,59,0.05))',
                border: '1px solid rgba(238,41,59,0.2)',
              }}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
              whileHover={{ y: -3, transition: { type: 'spring', stiffness: 350, damping: 22 } }}
            >
              {/* Subtle shine */}
              <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden
                style={{
                  background:
                    'radial-gradient(ellipse at 5% 50%, rgba(238,41,59,0.08) 0%, transparent 55%)',
                }}
              />

              <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4">
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'rgba(238,41,59,0.12)' }}
                >
                  <Pill
                    className="w-5 h-5"
                    style={{ color: '#EE293B' }}
                    strokeWidth={2}
                  />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <h4
                    className="font-bold leading-snug mb-1"
                    style={{
                      fontSize: '0.9375rem',
                      color: '#FFFFFF',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    Especialistas en medicamentos a Cuba
                  </h4>
                  <p
                    className="text-[0.8125rem] leading-relaxed"
                    style={{ color: '#94A3B8' }}
                  >
                    Lo que DHL, FedEx y UPS no pueden hacer, nosotros sí.
                    Gestionamos el envío cumpliendo toda la normativa.
                  </p>
                </div>

                {/* Badge */}
                <span
                  className="shrink-0 text-[0.75rem] font-semibold px-4 py-1.5 rounded-full
                             whitespace-nowrap"
                  style={{ backgroundColor: '#EE293B', color: '#FFFFFF' }}
                >
                  Único en España
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
