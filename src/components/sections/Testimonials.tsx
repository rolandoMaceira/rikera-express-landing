import { motion } from 'framer-motion'
import { Star, Play, Search, Share2, ArrowRight } from 'lucide-react'

// ── Constants ────────────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const

const SMALL_CARDS = [
  {
    quote:          'El precio que me dieron fue exactamente lo que pagué. Sin sorpresas. Mi familia recibió la caja en casa sin pagar nada.',
    initials:       'JR',
    avatarGradient: 'linear-gradient(135deg, #0EA5E9 0%, #006FEE 100%)',
    name:           'José Ramírez',
    sub:            'Valencia, ES · Envío a La Habana',
  },
  {
    quote:          'Como agente llevo 6 meses trabajando con To Paquete. Las comisiones llegan puntuales y el sistema es muy fácil de usar.',
    initials:       'CP',
    avatarGradient: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
    name:           'Carlos Pérez',
    sub:            'Barcelona, ES · Agente freelance',
  },
  {
    quote:          'Enviamos medicamentos para mi abuela. Llegaron perfectos y con foto de confirmación. Eso no lo hace ninguna otra empresa.',
    initials:       'LM',
    avatarGradient: 'linear-gradient(135deg, #EA580C 0%, #C2410C 100%)',
    name:           'Laura Martínez',
    sub:            'Sevilla, ES · Envío a Santiago',
  },
]

// ── Stars ────────────────────────────────────────────────────
function Stars({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const cls = size === 'lg' ? 'w-5 h-5' : 'w-3.5 h-3.5'
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cls} fill="#FBBF24" color="#FBBF24" />
      ))}
    </div>
  )
}

// ── Component ────────────────────────────────────────────────
export default function Testimonials() {
  return (
    <section
      id="testimonios"
      className="relative w-full py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      {/* ── Atmospheric background ──────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px]"
          style={{
            background:
              'radial-gradient(ellipse at top right, rgba(14,165,233,0.07) 0%, transparent 65%)',
          }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.18]">
          <defs>
            <pattern id="test-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#test-dots)" />
        </svg>
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #D6E2EC, transparent)' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #D6E2EC, transparent)' }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">

        {/* ── Section header ──────────────────────────────────── */}
        <motion.div
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {/* Left: eyebrow + H2 */}
          <div>
            <span
              className="inline-block text-[0.68rem] font-semibold tracking-widest uppercase mb-4"
              style={{ color: '#0EA5E9' }}
            >
              LO QUE DICEN NUESTROS CLIENTES
            </span>
            <h2
              className="font-bold leading-[1.1]"
              style={{
                fontSize: 'clamp(1.8rem, 3.5vw, 2.625rem)',
                color: '#00314F',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              Familias que ya<br />
              <span style={{ color: '#0EA5E9' }}>confían en nosotros</span>
            </h2>
          </div>

          {/* Right: rating display */}
          <div className="flex items-center gap-4 lg:items-end lg:flex-col lg:items-end lg:gap-1.5">
            <div className="flex items-baseline gap-2">
              <span
                className="font-bold leading-none"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                  color: '#00314F',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                4.9
              </span>
              <Stars size="lg" />
            </div>
            <p className="text-[0.8125rem]" style={{ color: '#64748B' }}>
              Basado en +120 reseñas
            </p>
          </div>
        </motion.div>

        {/* ── Top row: featured + video ────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 mb-4">

          {/* Featured testimonial card */}
          <motion.div
            className="rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
            style={{
              backgroundColor: '#FFFFFF',
              border:          '1px solid #E8F1F8',
              boxShadow:       '0 8px 32px rgba(0,49,79,0.08)',
            }}
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            whileHover={{
              y: -3,
              borderColor: 'rgba(14,165,233,0.4)',
              boxShadow: '0 16px 48px rgba(14,165,233,0.1)',
              transition: { type: 'spring', stiffness: 350, damping: 22 },
            }}
          >
            <div>
              <Stars size="lg" />

              <blockquote
                className="mt-5 leading-relaxed"
                style={{
                  fontSize: '1.0625rem',
                  color: '#334155',
                  fontStyle: 'italic',
                  maxWidth: 480,
                  lineHeight: 1.75,
                }}
              >
                "Llevaba años buscando una empresa seria que enviara paquetes a
                Cuba. To Paquete fue la única que me dijo que sí. Mi mamá recibió
                todo en perfectas condiciones en 12 días. El asesor me escribió
                por WhatsApp en cada paso. Nunca me sentí sola en el proceso."
              </blockquote>
            </div>

            <div>
              <div
                className="my-6"
                style={{ borderTop: '1px solid #D6E2EC' }}
              />
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center
                             shrink-0 text-white font-bold text-[0.9375rem]"
                  style={{
                    background: 'linear-gradient(135deg, #0EA5E9 0%, #006FEE 100%)',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  MG
                </div>
                <div>
                  <p
                    className="text-[0.9rem] font-semibold leading-none mb-1"
                    style={{ color: '#00314F' }}
                  >
                    María González
                  </p>
                  <p className="text-[0.78rem]" style={{ color: '#64748B' }}>
                    Madrid, ES · Cliente desde 2024
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Video testimonial card */}
          <motion.div
            className="relative rounded-3xl overflow-hidden cursor-pointer
                       min-h-[240px] lg:min-h-0 flex items-end"
            style={{ border: '1px solid rgba(14,165,233,0.12)' }}
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
            whileHover={{
              y: -3,
              borderColor: 'rgba(14,165,233,0.3)',
              transition: { type: 'spring', stiffness: 350, damping: 22 },
            }}
          >
            {/* Background layers — kept dark for contrast against light section */}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(145deg, #00314F 0%, #004080 60%, #0066CC 100%)' }}
            />
            {/* Radial glow behind play button */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 42%, rgba(14,165,233,0.18) 0%, transparent 55%)',
              }}
            />
            {/* Bottom overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)',
              }}
            />

            {/* Play button — centered */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
                whileHover={{
                  scale: 1.1,
                  backgroundColor: 'rgba(255,255,255,0.25)',
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              >
                <Play className="w-7 h-7 text-white ml-1" fill="white" />
              </motion.div>
            </div>

            {/* "VIDEO" badge */}
            <span
              className="absolute top-4 right-4 text-[0.68rem] font-bold
                         px-3 py-1 rounded-full text-white z-10"
              style={{ backgroundColor: '#EE293B' }}
            >
              VIDEO
            </span>

            {/* Bottom text */}
            <div className="relative z-10 p-6">
              <p className="text-[0.9375rem] font-semibold text-white leading-none mb-1">
                Ver testimonio en video
              </p>
              <p className="text-[0.78rem]" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Ana García · Cuba · 2 min
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom row: 3 small cards ───────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-0">
          {SMALL_CARDS.map((card, i) => (
            <motion.div
              key={card.name}
              className="rounded-2xl p-6 flex flex-col"
              style={{ backgroundColor: '#FFFFFF', border: '1px solid #E8F1F8', boxShadow: '0 2px 12px rgba(0,49,79,0.06)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 * i, ease: EASE }}
              whileHover={{
                y: -3,
                borderColor: 'rgba(14,165,233,0.4)',
                boxShadow: '0 12px 32px rgba(14,165,233,0.08)',
                transition: { type: 'spring', stiffness: 350, damping: 22 },
              }}
            >
              <Stars size="sm" />

              <p
                className="text-[0.875rem] leading-relaxed mt-3 flex-1"
                style={{ color: '#334155' }}
              >
                "{card.quote}"
              </p>

              <div className="flex items-center gap-2.5 mt-5">
                {/* Avatar */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center
                             shrink-0 text-white text-[0.75rem] font-bold"
                  style={{
                    background: card.avatarGradient,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {card.initials}
                </div>
                <div className="min-w-0">
                  <p
                    className="text-[0.8125rem] font-semibold leading-none mb-0.5 truncate"
                    style={{ color: '#00314F' }}
                  >
                    {card.name}
                  </p>
                  <p
                    className="text-[0.72rem] truncate"
                    style={{ color: '#475569' }}
                  >
                    {card.sub}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Social proof bar ────────────────────────────────── */}
        <motion.div
          className="mt-8 pt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          style={{ borderTop: '1px solid #D6E2EC' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
        >
          <span
            className="text-[0.8125rem] hidden sm:inline"
            style={{ color: '#475569' }}
          >
            También nos encuentran en
          </span>

          {/* Google */}
          <div className="flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5" style={{ color: '#64748B' }} strokeWidth={2} />
            <span className="text-[0.8125rem] font-medium" style={{ color: '#00314F' }}>
              Google 4.9
            </span>
            <Star className="w-3 h-3" fill="#FBBF24" color="#FBBF24" />
          </div>

          <span className="text-[0.7rem]" style={{ color: '#D6E2EC' }}>|</span>

          {/* Facebook */}
          <div className="flex items-center gap-1.5">
            <Share2 className="w-3.5 h-3.5" style={{ color: '#64748B' }} strokeWidth={2} />
            <span className="text-[0.8125rem] font-medium" style={{ color: '#00314F' }}>
              Facebook 4.8
            </span>
            <Star className="w-3 h-3" fill="#FBBF24" color="#FBBF24" />
          </div>

          <span className="text-[0.7rem] hidden sm:inline" style={{ color: '#D6E2EC' }}>|</span>

          {/* CTA */}
          <motion.a
            href="#resenas"
            className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium
                       px-4 py-1.5 rounded-full border transition-colors duration-200"
            style={{ borderColor: '#0EA5E9', color: '#0EA5E9' }}
            whileHover={{ backgroundColor: 'rgba(14,165,233,0.08)' }}
            whileTap={{ scale: 0.97 }}
          >
            Dejar mi reseña
            <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
