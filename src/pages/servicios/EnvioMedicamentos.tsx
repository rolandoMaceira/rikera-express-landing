import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Check, CheckCircle2, XCircle, Pill, ShieldCheck, FileText,
  ArrowRight, MessageCircle, ChevronRight, AlertTriangle, Thermometer,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'

const EASE = [0.25, 0.46, 0.45, 0.94] as const
const MotionLink = motion(Link)

// ── Data ─────────────────────────────────────────────────────────────────────

const ACCEPTED = [
  'Analgésicos y antiinflamatorios',
  'Antibióticos (con prescripción)',
  'Vitaminas y suplementos',
  'Medicamentos para la tensión arterial',
  'Antidiabéticos orales',
  'Medicamentos para el colesterol',
  'Antihistamínicos y antialérgicos',
  'Medicamentos pediátricos',
]

const RESTRICTED = [
  'Estupefacientes y psicotrópicos',
  'Insulina (requiere cadena de frío)',
  'Medicamentos sin prescripción médica (si es antibiótico)',
  'Líquidos en cantidades superiores a 5 L',
]

const REQUIREMENTS = [
  {
    Icon:      FileText,
    iconColor: '#0EA5E9',
    iconBg:    '#E8F1F8',
    title:     'Prescripción médica',
    desc:      'Para antibióticos y medicamentos controlados necesitas adjuntar copia escaneada de la receta. La guardamos en nuestro sistema para aduanas.',
  },
  {
    Icon:      Thermometer,
    iconColor: '#7C3AED',
    iconBg:    '#F5F3FF',
    title:     'Temperatura controlada',
    desc:      'Medicamentos que requieren cadena de frío se gestionan bajo consulta previa. Contáctanos antes de cotizar para este tipo de envíos.',
  },
  {
    Icon:      ShieldCheck,
    iconColor: '#16A34A',
    iconBg:    '#F0FDF4',
    title:     'Declaración de aduanas',
    desc:      'Gestionamos toda la documentación necesaria para el despacho de aduana en Cuba, conforme a las regulaciones vigentes.',
  },
]

const TRUST_CARDS = [
  {
    Icon:       Pill,
    iconColor:  '#0EA5E9',
    iconBg:     '#E8F1F8',
    title:      'Embalaje especializado',
    desc:       'Protegemos cada medicamento con embalaje térmico y anti-rotura. Las cápsulas y comprimidos llegan en perfectas condiciones.',
    badge:      'Embalaje incluido',
    badgeBg:    'rgba(14,165,233,0.1)',
    badgeColor: '#0EA5E9',
  },
  {
    Icon:       ShieldCheck,
    iconColor:  '#16A34A',
    iconBg:     '#F0FDF4',
    title:      'Gestión de aduanas',
    desc:       'Nuestro equipo experto en regulaciones cubanas prepara toda la documentación para que el medicamento no quede retenido.',
    badge:      'Sin retenciones',
    badgeBg:    '#F0FDF4',
    badgeColor: '#16A34A',
  },
  {
    Icon:       CheckCircle2,
    iconColor:  '#7C3AED',
    iconBg:     '#F5F3FF',
    title:      'Confirmación de entrega',
    desc:       'Tu familia recibe el medicamento y tú recibes foto y confirmación al instante por WhatsApp. Trazabilidad completa.',
    badge:      '100% verificado',
    badgeBg:    '#F5F3FF',
    badgeColor: '#7C3AED',
  },
]

// ── FadeIn ─────────────────────────────────────────────────────────────────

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

export default function EnvioMedicamentos() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#020B18' }}>
      <Navbar />
      <HeroSection />
      <AcceptedRestrictedSection />
      <RequirementsSection />
      <SafetySection />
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
      aria-labelledby="med-hero-heading"
      style={{
        background:    'linear-gradient(108deg, #020B18 0%, #041830 45%, #061C3D 100%)',
        paddingTop:    102,
        paddingBottom: 80,
      }}
    >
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
            <pattern id="med-hero-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#med-hero-dots)" />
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
              <Link to="/" className="hover:text-[#0EA5E9] transition-colors duration-150">
                Inicio
              </Link>
              <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
              <span>Servicios</span>
              <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
              <span className="text-slate-400">Envío de medicamentos</span>
            </motion.nav>

            {/* Eyebrow pill */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            >
              <span
                className="inline-flex items-center gap-2 text-[0.7rem] font-bold
                           tracking-[0.18em] uppercase px-3 py-1.5 rounded-full"
                style={{
                  color:           '#0EA5E9',
                  backgroundColor: 'rgba(14,165,233,0.1)',
                  border:          '1px solid rgba(14,165,233,0.2)',
                }}
              >
                <Pill className="w-3 h-3" aria-hidden />
                Envío de medicamentos
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              id="med-hero-heading"
              className="font-bold leading-[1.06] tracking-tight mb-5"
              style={{
                fontSize:   'clamp(2rem, 4.5vw, 3rem)',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
            >
              <span className="text-white">Medicamentos en Cuba</span>
              <br />
              <span style={{ color: '#0EA5E9' }}>seguros y a tiempo</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              className="text-[1rem] leading-relaxed mb-7"
              style={{ color: '#94A3B8', maxWidth: 440 }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
            >
              Enviamos medicamentos desde España a todas las provincias cubanas.
              Gestionamos los trámites aduaneros y garantizamos la integridad del contenido.
            </motion.p>

            {/* Trust pills */}
            <motion.div
              className="flex flex-wrap gap-2 mb-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
            >
              {[
                'Embalaje especializado',
                'Aduanas gestionadas',
                'Recogida gratis en España',
                'Confirmación de entrega',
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

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: EASE }}
            >
              <motion.a
                href="https://wa.me/34600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2
                           text-[0.9375rem] font-semibold text-white
                           rounded-full px-6 py-3 cursor-pointer"
                style={{ backgroundColor: '#25D366', minHeight: 48 }}
                whileHover={{ scale: 1.03, backgroundColor: '#1DAA54' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                aria-label="Consultar por WhatsApp"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2.5} aria-hidden />
                Consultar por WhatsApp
              </motion.a>

              <MotionLink
                to="/contacto"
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
                Cotizar envío
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden />
              </MotionLink>
            </motion.div>
          </div>

          {/* RIGHT — image + floating badge */}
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
                src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700"
                alt="Medicamentos listos para enviar a Cuba — servicio ToPaquete"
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
                style={{ backgroundColor: '#0EA5E9' }}
              >
                <Pill className="w-5 h-5 text-white" strokeWidth={2} aria-hidden />
              </div>
              <div className="leading-none">
                <p
                  className="text-white text-[0.8125rem] font-bold"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Medicamentos aceptados
                </p>
                <p className="text-slate-500 text-[0.68rem] mt-1">Consulta la lista completa abajo</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ── Section 2 — Accepted & Restricted (light) ─────────────────────────────────

function AcceptedRestrictedSection() {
  return (
    <section
      className="relative py-20 overflow-hidden"
      aria-labelledby="accepted-heading"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="med-accept-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#med-accept-dots)" />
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
        <FadeIn className="text-center mb-12">
          <span
            className="text-[0.7rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}
          >
            QUÉ PUEDES ENVIAR
          </span>
          <h2
            id="accepted-heading"
            className="font-bold leading-tight"
            style={{
              fontSize:   'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <span style={{ color: '#00314F' }}>Medicamentos </span>
            <span style={{ color: '#0EA5E9' }}>permitidos y restringidos</span>
          </h2>
          <p
            className="text-[0.9375rem] mt-4 leading-relaxed mx-auto"
            style={{ color: '#334155', maxWidth: 480 }}
          >
            Antes de cotizar, verifica que tu medicamento está en la lista de aceptados.
            Ante cualquier duda, consúltanos por WhatsApp.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Accepted */}
          <FadeIn delay={0.05}>
            <div
              className="bg-white rounded-2xl p-7 h-full"
              style={{
                border:    '1px solid #D1FAE5',
                boxShadow: '0 2px 8px rgba(0,49,79,0.06)',
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: '#F0FDF4' }}
                  aria-hidden
                >
                  <CheckCircle2 className="w-5 h-5" style={{ color: '#16A34A' }} strokeWidth={2} />
                </div>
                <h3
                  className="font-semibold text-[1.05rem]"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Medicamentos aceptados
                </h3>
              </div>
              <ul className="flex flex-col gap-3" aria-label="Medicamentos aceptados">
                {ACCEPTED.map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <Check
                      className="w-4 h-4 shrink-0"
                      style={{ color: '#16A34A' }}
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    <span className="text-[0.875rem]" style={{ color: '#334155' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Restricted */}
          <FadeIn delay={0.12}>
            <div
              className="bg-white rounded-2xl p-7 h-full"
              style={{
                border:    '1px solid #FEE2E2',
                boxShadow: '0 2px 8px rgba(0,49,79,0.06)',
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: '#FEF2F2' }}
                  aria-hidden
                >
                  <XCircle className="w-5 h-5" style={{ color: '#DC2626' }} strokeWidth={2} />
                </div>
                <h3
                  className="font-semibold text-[1.05rem]"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Restringidos o no permitidos
                </h3>
              </div>
              <ul className="flex flex-col gap-3 mb-6" aria-label="Medicamentos restringidos">
                {RESTRICTED.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: '#DC2626' }}
                      strokeWidth={2}
                      aria-hidden
                    />
                    <span className="text-[0.875rem]" style={{ color: '#334155' }}>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Notice box */}
              <div
                className="flex items-start gap-3 rounded-xl p-4"
                style={{ backgroundColor: '#FFFBEB', border: '1px solid #FDE68A' }}
              >
                <AlertTriangle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: '#D97706' }}
                  strokeWidth={2}
                  aria-hidden
                />
                <p className="text-[0.8rem] leading-relaxed" style={{ color: '#92400E' }}>
                  ¿Tu medicamento no aparece aquí? Consúltanos antes de cotizar.
                  Evaluamos cada caso de forma personalizada.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ── Section 3 — Requirements (dark) ──────────────────────────────────────────

function RequirementsSection() {
  return (
    <section
      className="py-20"
      aria-labelledby="req-heading"
      style={{ backgroundColor: '#020B18' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeIn className="text-center mb-12">
          <span
            className="text-[0.7rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}
          >
            DOCUMENTACIÓN
          </span>
          <h2
            id="req-heading"
            className="font-bold leading-tight"
            style={{
              fontSize:   'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <span className="text-white">Lo que necesitamos </span>
            <span style={{ color: '#0EA5E9' }}>para tramitar tu envío</span>
          </h2>
          <p
            className="text-[0.9375rem] mt-4 leading-relaxed mx-auto"
            style={{ color: '#94A3B8', maxWidth: 460 }}
          >
            La normativa cubana exige cierta documentación para medicamentos.
            Nosotros te guiamos en cada paso.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REQUIREMENTS.map((req, i) => (
            <FadeIn key={req.title} delay={i * 0.1}>
              <div
                className="rounded-2xl p-7 h-full"
                style={{
                  backgroundColor: '#0A1628',
                  border:          '1px solid rgba(14,165,233,0.15)',
                  boxShadow:       '0 8px 32px rgba(0,0,0,0.3)',
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: req.iconBg }}
                  aria-hidden
                >
                  <req.Icon className="w-6 h-6" style={{ color: req.iconColor }} strokeWidth={1.8} />
                </div>
                <h3
                  className="font-semibold text-[1.05rem] mb-3 text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {req.title}
                </h3>
                <p className="text-[0.875rem] leading-relaxed" style={{ color: '#94A3B8' }}>
                  {req.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Steps summary */}
        <FadeIn delay={0.3} className="mt-10">
          <div
            className="rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start
                       sm:items-center gap-5"
            style={{
              backgroundColor: 'rgba(14,165,233,0.06)',
              border:          '1px solid rgba(14,165,233,0.2)',
            }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'rgba(14,165,233,0.15)' }}
              aria-hidden
            >
              <FileText className="w-5 h-5" style={{ color: '#0EA5E9' }} strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-[0.9375rem]">
                ¿Necesitas ayuda con la documentación?
              </p>
              <p className="text-slate-400 text-[0.875rem] mt-1 leading-relaxed">
                Nuestro equipo te indica exactamente qué necesitas según el medicamento y la provincia de destino.
              </p>
            </div>
            <motion.a
              href="https://wa.me/34600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 text-[0.875rem]
                         font-semibold text-white rounded-full px-5 py-2.5 cursor-pointer"
              style={{ backgroundColor: '#25D366', minHeight: 44 }}
              whileHover={{ backgroundColor: '#1DAA54' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              aria-label="Hablar con asesor por WhatsApp"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2.5} aria-hidden />
              Hablar con un asesor
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ── Section 4 — Safety & Trust (light) ───────────────────────────────────────

function SafetySection() {
  return (
    <section
      className="relative py-20 overflow-hidden"
      aria-labelledby="safety-heading"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="med-safety-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#med-safety-dots)" />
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
        <FadeIn className="text-center mb-14">
          <span
            className="text-[0.7rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}
          >
            NUESTRAS GARANTÍAS
          </span>
          <h2
            id="safety-heading"
            className="font-bold leading-tight"
            style={{
              fontSize:   'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <span style={{ color: '#00314F' }}>Tu medicamento llega </span>
            <span style={{ color: '#0EA5E9' }}>en perfectas condiciones</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRUST_CARDS.map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.1}>
              <motion.article
                className="bg-white rounded-2xl p-7 h-full"
                style={{
                  border:    '1px solid #E8F1F8',
                  boxShadow: '0 2px 8px rgba(0,49,79,0.06)',
                }}
                whileHover={{
                  y:           -4,
                  borderColor: 'rgba(14,165,233,0.3)',
                  boxShadow:   '0 12px 32px rgba(0,49,79,0.1)',
                }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: card.iconBg }}
                  aria-hidden
                >
                  <card.Icon className="w-6 h-6" style={{ color: card.iconColor }} strokeWidth={1.8} />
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
      aria-labelledby="med-cta-heading"
      style={{ backgroundColor: '#020B18' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <FadeIn>
          <h2
            id="med-cta-heading"
            className="font-bold text-white mb-3"
            style={{
              fontSize:   'clamp(1.8rem, 4vw, 2.4rem)',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            ¿Listo para enviar medicamentos?
          </h2>
          <p className="text-slate-400 text-[0.9375rem] mb-7 leading-relaxed">
            Habla con nuestro equipo, te asesoramos sin compromiso.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="https://wa.me/34600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5
                         font-semibold text-white text-[0.9375rem] cursor-pointer"
              style={{ backgroundColor: '#25D366', minHeight: 48 }}
              whileHover={{ scale: 1.04, backgroundColor: '#1DAA54' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              aria-label="Consultar por WhatsApp"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2.5} aria-hidden />
              Consultar por WhatsApp
            </motion.a>

            <MotionLink
              to="/contacto"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5
                         font-semibold text-[0.9375rem] border cursor-pointer
                         transition-colors duration-200"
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
              Cotizar envío
              <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden />
            </MotionLink>
          </div>

          <p className="text-slate-600 text-xs mt-6">
            También puedes{' '}
            <Link
              to="/servicios/envio-paquetes"
              className="text-slate-400 hover:text-[#0EA5E9] transition-colors duration-150"
            >
              ver nuestro servicio de envío de paquetes →
            </Link>
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
