import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Package, Briefcase, Check, ArrowRight, MessageCircle } from 'lucide-react'

// ── Constants ────────────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const
const MotionLink = motion(Link)

const CLIENT_CHECKS = [
  'Recogida gratuita en tu ciudad',
  'Precio cerrado desde el primer momento',
  'Seguro y aduanas incluidos',
]

const AGENT_CHECKS = [
  'Comisiones por cada envío referido',
  'Sistema de tiers: Bronze → Silver → Gold → Elite',
  'Facturación mensual para empresas B2B',
]

// ── Component ────────────────────────────────────────────────
export default function Segments() {
  return (
    <section
      id="servicios"
      className="relative w-full py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: '#041020' }}
    >
      {/* ── Atmospheric background ──────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        {/* Centre radial glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     w-[700px] h-[500px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(14,165,233,0.07) 0%, transparent 65%)',
          }}
        />
        {/* Dot grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
          <defs>
            <pattern id="seg-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#seg-dots)" />
        </svg>
        {/* Top hairline */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(14,165,233,0.12), transparent)',
          }}
        />
        {/* Bottom hairline */}
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(14,165,233,0.12), transparent)',
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">

        {/* ── Section header ──────────────────────────────────── */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <span
            className="inline-block text-[0.7rem] font-semibold tracking-widest
                       uppercase mb-4"
            style={{ color: '#0EA5E9' }}
          >
            NUESTROS SERVICIOS
          </span>
          <h2
            className="font-bold leading-tight mb-5"
            style={{
              fontSize: 'clamp(1.9rem, 4vw, 3rem)',
              color: '#FFFFFF',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Una plataforma,{' '}
            <span style={{ color: '#0EA5E9' }}>tres soluciones</span>
          </h2>
          <p
            className="mx-auto text-[0.9375rem] leading-relaxed"
            style={{ color: '#94A3B8', maxWidth: 480 }}
          >
            ¿Ya tienes tus paquetes listos? ¿Eres agente o empresa?
            Tenemos el plan perfecto para ti.
          </p>
        </motion.div>

        {/* ── Two cards ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* ─── Card 1 — Cliente final ─────────────────────── */}
          <motion.div
            className="relative rounded-2xl p-6 sm:p-8 flex flex-col overflow-hidden
                       transition-shadow duration-300"
            style={{
              backgroundColor: '#0A1628',
              border: '1px solid rgba(14,165,233,0.15)',
            }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            whileHover={{
              y: -4,
              boxShadow: '0 24px 64px rgba(14,165,233,0.12), 0 8px 24px rgba(0,0,0,0.4)',
            }}
          >
            {/* Subtle corner glow */}
            <div
              className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
              aria-hidden
              style={{
                background:
                  'radial-gradient(ellipse at top right, rgba(14,165,233,0.08) 0%, transparent 65%)',
              }}
            />

            <div className="relative flex flex-col h-full">
              {/* Top row: pill + icon */}
              <div className="flex items-start justify-between mb-6">
                <span
                  className="text-[0.8rem] font-semibold px-4 py-1 rounded-full"
                  style={{
                    backgroundColor: 'rgba(14,165,233,0.1)',
                    color: '#0EA5E9',
                    border: '1px solid rgba(14,165,233,0.18)',
                  }}
                >
                  Para clientes
                </span>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'rgba(14,165,233,0.1)' }}
                >
                  <Package
                    className="w-6 h-6"
                    style={{ color: '#0EA5E9' }}
                    strokeWidth={2}
                  />
                </div>
              </div>

              {/* Heading */}
              <h3
                className="font-bold leading-snug mb-3"
                style={{
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
                  color: '#FFFFFF',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                Tengo mis paquetes listos
              </h3>

              {/* Body */}
              <p
                className="text-[0.875rem] leading-relaxed mb-6"
                style={{ color: '#94A3B8' }}
              >
                Cotiza, paga online y nosotros recogemos tu caja. Tu familia
                en Cuba lo recibe en casa sin pagar nada extra.
              </p>

              {/* Checkmarks */}
              <ul className="flex flex-col gap-3 mb-8">
                {CLIENT_CHECKS.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span
                      className="flex-shrink-0 flex items-center justify-center
                                 w-5 h-5 rounded-full mt-0.5"
                      style={{ backgroundColor: 'rgba(14,165,233,0.12)' }}
                    >
                      <Check
                        className="w-3 h-3"
                        style={{ color: '#0EA5E9' }}
                        strokeWidth={3}
                      />
                    </span>
                    <span
                      className="text-[0.875rem]"
                      style={{ color: '#CBD5E1' }}
                    >
                      {c}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-auto">
                <MotionLink
                  to="/contacto"
                  className="inline-flex items-center justify-center gap-2 w-full
                             text-[0.9rem] font-semibold py-3 rounded-full border
                             transition-colors duration-200"
                  style={{ borderColor: '#0EA5E9', color: '#0EA5E9' }}
                  whileHover={{ backgroundColor: 'rgba(14,165,233,0.1)' }}
                  whileTap={{ scale: 0.97 }}
                >
                  Cotizar envío
                  <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                </MotionLink>
              </div>
            </div>
          </motion.div>

          {/* ─── Card 2 — Agentes y B2B ─────────────────────── */}
          <motion.div
            className="relative rounded-2xl p-6 sm:p-8 flex flex-col overflow-hidden
                       transition-shadow duration-300"
            style={{
              background: 'linear-gradient(135deg, #0066CC 0%, #004499 100%)',
            }}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
            whileHover={{
              y: -4,
              boxShadow: '0 24px 64px rgba(0,102,204,0.35), 0 8px 24px rgba(0,0,0,0.5)',
            }}
          >
            {/* Premium shine overlay */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              aria-hidden
              style={{
                background:
                  'radial-gradient(ellipse at 15% 15%, rgba(255,255,255,0.14) 0%, transparent 55%)',
              }}
            />
            {/* Bottom vignette for depth */}
            <div
              className="absolute inset-x-0 bottom-0 h-32 rounded-b-2xl pointer-events-none"
              aria-hidden
              style={{
                background: 'linear-gradient(to top, rgba(0,30,80,0.5), transparent)',
              }}
            />

            <div className="relative flex flex-col h-full">
              {/* Top row: pill + icon */}
              <div className="flex items-start justify-between mb-6">
                <span
                  className="text-[0.8rem] font-semibold px-4 py-1 rounded-full"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    color: '#FFFFFF',
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  Para agentes y empresas
                </span>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
                >
                  <Briefcase
                    className="w-6 h-6 text-white"
                    strokeWidth={2}
                  />
                </div>
              </div>

              {/* Heading */}
              <h3
                className="font-bold leading-snug text-white mb-3"
                style={{
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                Crece con nosotros
              </h3>

              {/* Body */}
              <p
                className="text-[0.875rem] leading-relaxed mb-6"
                style={{ color: 'rgba(255,255,255,0.72)' }}
              >
                ¿Captas clientes? ¿Envías volúmenes grandes? Gana comisión
                por cada kg enviado o accede a tarifas B2B especiales.
              </p>

              {/* Checkmarks */}
              <ul className="flex flex-col gap-3 mb-8">
                {AGENT_CHECKS.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span
                      className="flex-shrink-0 flex items-center justify-center
                                 w-5 h-5 rounded-full mt-0.5"
                      style={{ backgroundColor: 'rgba(255,255,255,0.18)' }}
                    >
                      <Check
                        className="w-3 h-3 text-white"
                        strokeWidth={3}
                      />
                    </span>
                    <span
                      className="text-[0.875rem]"
                      style={{ color: 'rgba(255,255,255,0.8)' }}
                    >
                      {c}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-auto">
                <motion.a
                  href="#agentes"
                  className="inline-flex items-center justify-center gap-2 w-full
                             text-[0.9rem] font-semibold py-3 rounded-full
                             transition-colors duration-200"
                  style={{ backgroundColor: '#FFFFFF', color: '#0055AA' }}
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
                  whileTap={{ scale: 0.97 }}
                >
                  Quiero ser agente
                  <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom WhatsApp line ─────────────────────────────── */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center
                     gap-1.5 mt-10 text-[0.875rem]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
        >
          <span style={{ color: '#475569' }}>
            ¿Tienes dudas sobre qué opción elegir?
          </span>
          <a
            href="https://wa.me/34900000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium
                       transition-colors duration-200 hover:opacity-80"
            style={{ color: '#0EA5E9' }}
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2} />
            Habla con nosotros por WhatsApp
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
