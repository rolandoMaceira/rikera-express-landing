import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useAnimation } from 'framer-motion'
import {
  MessageCircle, ShieldCheck, Star, Package,
  CheckCircle2, ArrowRight,
} from 'lucide-react'

// ── Constants ────────────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const

type FormState = 'idle' | 'error' | 'success'

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

const TRUST_ITEMS = [
  { icon: ShieldCheck, color: '#0EA5E9', label: 'Datos protegidos'          },
  { icon: Star,        color: '#FBBF24', label: '4.9/5 valoración media'    },
  { icon: Package,     color: '#0EA5E9', label: '+1.500 envíos completados' },
] as const

// ── Component ────────────────────────────────────────────────
export default function CTASection() {
  const navigate                  = useNavigate()
  const [email,     setEmail]     = useState('')
  const [formState, setFormState] = useState<FormState>('idle')
  const formControls              = useAnimation()

  const handleSubmit = async () => {
    if (!email.trim() || !isValidEmail(email)) {
      setFormState('error')
      void formControls.start({
        x: [0, -9, 9, -9, 9, -5, 5, 0],
        transition: { duration: 0.42 },
      })
      return
    }
    navigate('/contacto')
  }

  return (
    <section
      id="empezar"
      className="relative w-full py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: '#020B18' }}
    >
      {/* ── Section-level atmosphere ────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.025]">
          <defs>
            <pattern
              id="cta-dots" x="0" y="0" width="32" height="32"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-dots)" />
        </svg>
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(14,165,233,0.12), transparent)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(14,165,233,0.12), transparent)',
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">

        {/* ── Inner card ──────────────────────────────────────── */}
        <motion.div
          className="relative rounded-3xl p-6 sm:p-8 md:p-12
                     overflow-hidden text-center"
          style={{
            background: 'linear-gradient(135deg, #041830 0%, #061C3D 100%)',
            border:     '1px solid rgba(14,165,233,0.15)',
          }}
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          {/* ── Background layers ─────────────────────────────── */}

          {/* Central radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(14,165,233,0.12) 0%, transparent 70%)',
            }}
          />

          {/* Blue orb — top-left, bleeds off edge */}
          <motion.div
            className="absolute w-40 h-40 sm:w-64 sm:h-64 rounded-full
                       -top-20 -left-20 sm:-top-32 sm:-left-32 pointer-events-none"
            style={{
              backgroundColor: 'rgba(14,165,233,0.1)',
              filter:          'blur(64px)',
            }}
            animate={{ scale: [1, 1.12, 1], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          />

          {/* Red orb — bottom-right, bleeds off edge */}
          <motion.div
            className="absolute w-40 h-40 sm:w-64 sm:h-64 rounded-full
                       -bottom-20 -right-20 sm:-bottom-32 sm:-right-32 pointer-events-none"
            style={{
              backgroundColor: 'rgba(238,41,59,0.09)',
              filter:          'blur(64px)',
            }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.55, 0.85, 0.55] }}
            transition={{
              duration: 4.5, repeat: Infinity,
              ease: 'easeInOut', delay: 0.6,
            }}
            aria-hidden
          />

          {/* ── Content ──────────────────────────────────────── */}
          <div className="relative">

            {/* Eyebrow pill */}
            <motion.div
              className="inline-flex items-center mx-auto mb-6
                         rounded-full px-5 py-2 text-sm font-medium"
              style={{
                backgroundColor: 'rgba(14,165,233,0.1)',
                border:          '1px solid rgba(14,165,233,0.2)',
                color:           '#0EA5E9',
              }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            >
              🚀 Empieza hoy mismo
            </motion.div>

            {/* H2 */}
            <motion.h2
              className="font-bold leading-tight"
              style={{
                fontSize:   'clamp(2rem, 4vw, 3rem)',
                color:      '#FFFFFF',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
            >
              ¿Listo para enviar<br />
              <span style={{ color: '#0EA5E9' }}>a Cuba sin complicaciones?</span>
            </motion.h2>

            {/* Subtext */}
            <motion.p
              className="mt-4 mx-auto text-base sm:text-lg leading-relaxed"
              style={{ color: '#94A3B8', maxWidth: 480 }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
            >
              Únete a más de 800 familias que ya confían en To Paquete.
              Cotiza en minutos, sin registro previo.
            </motion.p>

            {/* ── Email form ────────────────────────────────── */}
            <motion.div
              className="max-w-md mx-auto mt-10"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
            >
              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div
                    key="success"
                    className="flex items-center justify-center gap-3 py-4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <CheckCircle2
                      className="w-6 h-6 shrink-0"
                      style={{ color: '#4ade80' }}
                      strokeWidth={2}
                    />
                    <p
                      className="text-base font-medium"
                      style={{ color: '#FFFFFF' }}
                    >
                      ¡Gracias! Te contactaremos pronto.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="form">
                    <motion.div
                      animate={formControls}
                      className="flex flex-col sm:flex-row items-stretch gap-2 rounded-2xl p-2"
                      style={{
                        backgroundColor: '#020B18',
                        border: `1px solid ${
                          formState === 'error'
                            ? 'rgba(238,41,59,0.5)'
                            : '#1E3A5F'
                        }`,
                        transition: 'border-color 0.2s ease',
                      }}
                    >
                      <input
                        type="email"
                        value={email}
                        onChange={e => {
                          setEmail(e.target.value)
                          if (formState === 'error') setFormState('idle')
                        }}
                        onKeyDown={e => {
                          if (e.key === 'Enter') void handleSubmit()
                        }}
                        placeholder="tu@email.com"
                        className="flex-1 bg-transparent text-sm outline-none
                                   px-4 py-3 placeholder:text-slate-500"
                        style={{ color: '#FFFFFF' }}
                      />
                      <motion.button
                        type="button"
                        onClick={() => void handleSubmit()}
                        className="inline-flex items-center justify-center gap-1.5
                                   text-sm font-semibold text-white rounded-xl
                                   px-5 py-3 w-full sm:w-auto shrink-0 whitespace-nowrap"
                        style={{ backgroundColor: '#EE293B' }}
                        whileHover={{ backgroundColor: '#CC1F2D' }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                      >
                        Quiero empezar
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </motion.button>
                    </motion.div>

                    {/* Hint / error message */}
                    <p
                      className="text-xs mt-3 text-center transition-colors duration-200"
                      style={{
                        color:
                          formState === 'error'
                            ? 'rgba(238,41,59,0.85)'
                            : '#334155',
                      }}
                    >
                      {formState === 'error'
                        ? 'Introduce un email válido para continuar'
                        : '✓ Sin spam · ✓ Sin compromisos · ✓ Respuesta en menos de 24h'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* ── Divider ─────────────────────────────────────── */}
            <motion.div
              className="flex items-center gap-4 max-w-xs mx-auto mt-8 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: 0.45, ease: EASE }}
            >
              <div className="flex-1" style={{ borderTop: '1px solid #1E3A5F' }} />
              <span className="text-sm shrink-0" style={{ color: '#475569' }}>o</span>
              <div className="flex-1" style={{ borderTop: '1px solid #1E3A5F' }} />
            </motion.div>

            {/* ── WhatsApp CTA ────────────────────────────────── */}
            <motion.a
              href="https://wa.me/34600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full
                         px-6 sm:px-8 py-3.5 font-semibold text-base
                         transition-colors duration-200"
              style={{
                backgroundColor: 'rgba(37,211,102,0.1)',
                border:          '1px solid rgba(37,211,102,0.3)',
                color:           '#25D366',
              }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: 0.5, ease: EASE }}
              whileHover={{ backgroundColor: 'rgba(37,211,102,0.18)' }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2} />
              Hablar con un asesor por WhatsApp
            </motion.a>

            {/* ── Trust row ───────────────────────────────────── */}
            <motion.div
              className="flex flex-wrap items-center justify-center
                         gap-4 sm:gap-6 mt-10 pt-8"
              style={{ borderTop: '1px solid #1E3A5F' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
            >
              {TRUST_ITEMS.map(({ icon: Icon, color, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon
                    className="w-4 h-4 shrink-0"
                    style={{ color }}
                    strokeWidth={2}
                  />
                  <span className="text-sm" style={{ color: '#94A3B8' }}>
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
