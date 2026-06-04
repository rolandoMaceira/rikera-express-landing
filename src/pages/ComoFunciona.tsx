import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  CheckCircle2, ChevronRight, ChevronDown, ArrowRight, MessageCircle,
  Package, Truck, Building2, Plane, MapPin, Home, Camera,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const EASE = [0.25, 0.46, 0.45, 0.94] as const
const MotionLink = motion(Link)

// ── Data ──────────────────────────────────────────────────────────────────────

const MILESTONES = [
  { Icon: Package,   label: 'Cotización',     sublabel: 'Precio en minutos',  time: 'Día 0',     bg: '#0EA5E9' },
  { Icon: Truck,     label: 'Recogida',       sublabel: 'En tu domicilio',    time: 'Día 1-2',   bg: '#0EA5E9' },
  { Icon: Building2, label: 'Almacén Madrid', sublabel: 'Clasificación',      time: 'Día 2-3',   bg: '#0EA5E9' },
  { Icon: Plane,     label: 'Vuelo',          sublabel: 'Madrid → La Habana', time: 'Día 3-7',   bg: '#0EA5E9' },
  { Icon: MapPin,    label: 'Aduana Cuba',    sublabel: 'Importación',        time: 'Día 7-10',  bg: '#0EA5E9' },
  { Icon: Home,      label: 'Entrega',        sublabel: 'Puerta a puerta',    time: 'Día 10-18', bg: '#EE293B' },
]

const STEPS = [
  {
    num: '01', h1: 'Cotiza tu envío', h2: 'online en minutos', cta: true,
    desc: 'Introduce el destino, el peso estimado y el tipo de paquete en nuestro cotizador. Recibes el precio final al instante — sin sorpresas, sin costes ocultos.',
    checks: ['Precio cerrado desde el primer momento', 'IVA incluido en el precio final', 'Sin registro previo necesario', 'Múltiples métodos de pago'],
  },
  {
    num: '02', h1: 'Recogemos en', h2: 'tu puerta', cta: false,
    desc: 'Coordinamos la recogida en tu domicilio o lugar de trabajo. Horarios flexibles de lunes a sábado. También puedes traer el paquete a nuestro punto en Madrid.',
    checks: ['Recogida gratuita en Madrid y alrededores', 'Horarios flexibles lunes a sábado', 'Embalaje reforzado disponible', 'Punto de entrega en Madrid centro'],
  },
  {
    num: '03', h1: 'Gestionamos', h2: 'todo lo demás', cta: false,
    desc: 'Nos encargamos del embalaje final, documentación aduanera, exportación desde España e importación en Cuba. Tú no tienes que hacer nada más.',
    checks: ['Documentación de exportación España', 'Trámites de importación Cuba', 'Seguro básico incluido', 'Seguimiento en tiempo real'],
  },
  {
    num: '04', h1: 'Tu familia recibe', h2: 'en casa', cta: false,
    desc: 'Una vez en Cuba, nuestros socios locales realizan la entrega puerta a puerta. Recibes una foto de confirmación en tu WhatsApp al momento de la entrega.',
    checks: ['Entrega en las 15 provincias de Cuba', 'Foto de entrega garantizada', 'Notificación WhatsApp al remitente', 'Sin costes adicionales en destino'],
  },
]

const FAQS = [
  { q: '¿Cuánto tiempo tarda el proceso de cotización?',       a: 'La cotización es inmediata — menos de 2 minutos online. Si tienes dudas específicas, nuestro equipo responde por WhatsApp en menos de 1 hora en horario laboral.' },
  { q: '¿Qué objetos NO puedo enviar a Cuba?',                 a: 'No podemos enviar armas, explosivos, estupefacientes, artículos de lujo sujetos a restricciones cubanas, ni productos perecederos. Para medicamentos hay requisitos específicos — consúltanos.' },
  { q: '¿Cuánto pesa el límite máximo por envío?',             a: 'No hay límite de peso por envío. Para envíos grandes te recomendamos consultar nuestras tarifas B2B que incluyen descuentos por volumen.' },
  { q: '¿Qué pasa si mi paquete tiene algún problema en aduana?', a: 'Gestionamos cualquier incidencia aduanera sin coste adicional. Nuestro equipo te mantiene informado en todo momento por WhatsApp.' },
  { q: '¿Puedo rastrear mi paquete en tiempo real?',           a: 'Sí. Una vez recogido el paquete, recibes un número de tracking único (formato TP-XXX-YYYYMMDD-0000) para seguir tu envío desde nuestra web.' },
  { q: '¿Cómo sé que mi paquete llegó a su destino?',         a: 'Enviamos una foto de la entrega a tu WhatsApp en el momento exacto en que tu familia recibe el paquete. También puedes ver el estado actualizado en el tracker.' },
]

// ── FadeIn ────────────────────────────────────────────────────────────────────

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.12 })
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ComoFunciona() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#020B18' }}>
      <Navbar />
      <HeroSection />
      <ProcessSection />
      <JourneyTimelineSection />
      <FAQSection />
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
      aria-labelledby="cf-hero-heading"
      style={{
        background:    'linear-gradient(108deg, #020B18 0%, #041830 45%, #061C3D 100%)',
        paddingTop:    102,
        paddingBottom: 64,
      }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 80%, rgba(14,165,233,0.1) 0%, transparent 65%)' }} />
        <div className="absolute -top-40 -right-60 w-[700px] h-[700px] rounded-full opacity-[0.08]"
          style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)' }} />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" aria-hidden>
          <defs>
            <pattern id="cf-hero-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cf-hero-dots)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 text-center">
        {/* Breadcrumb */}
        <motion.nav aria-label="Navegación de ruta"
          className="flex items-center justify-center gap-1 text-[0.72rem] text-slate-500 mb-4"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}
        >
          <Link to="/" className="hover:text-[#0EA5E9] transition-colors duration-150">Inicio</Link>
          <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
          <span className="text-slate-400">Cómo funciona</span>
        </motion.nav>

        {/* Eyebrow */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.06, ease: EASE }}>
          <span className="inline-block text-[0.68rem] font-bold tracking-[0.18em] uppercase
                           px-3 py-1.5 rounded-full mb-5"
            style={{ color: '#0EA5E9', backgroundColor: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.2)' }}
          >
            PROCESO DE ENVÍO
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1 id="cf-hero-heading" className="font-bold leading-[1.06] tracking-tight"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.13, ease: EASE }}
        >
          <span className="block text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>Así de fácil es</span>
          <span className="block" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', color: '#0EA5E9' }}>enviar a Cuba</span>
        </motion.h1>

        {/* Sub */}
        <motion.p className="text-[1rem] leading-relaxed mt-4 mx-auto" style={{ color: '#94A3B8', maxWidth: 520 }}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
        >
          Todo el proceso explicado paso a paso.
          Desde que cotizas hasta que tu familia abre el paquete.
        </motion.p>

        {/* Trust pills */}
        <motion.div className="flex flex-wrap items-center justify-center gap-3 mt-8"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
        >
          {['⚡ Cotiza en minutos', '📦 Recogida gratis', '🇨🇺 Entrega puerta a puerta'].map(pill => (
            <span key={pill} className="inline-flex items-center text-[0.8rem] font-medium
                           text-slate-300 rounded-full px-4 py-2"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              {pill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── Section 2 — Full process (light) ─────────────────────────────────────────

function ProcessSection() {
  return (
    <section className="relative py-24 overflow-hidden" aria-labelledby="process-heading"
      style={{ backgroundColor: '#F0F4F8' }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="cf-proc-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cf-proc-dots)" />
        </svg>
        <div className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #D6E2EC, transparent)' }} />
        <div className="absolute inset-x-0 bottom-0 h-16"
          style={{ background: 'linear-gradient(to bottom, transparent, #020B18)' }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn className="text-center mb-16">
          <span className="text-[0.68rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}>
            EL PROCESO
          </span>
          <h2 id="process-heading" className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span style={{ color: '#00314F' }}>4 pasos para que tu paquete </span>
            <span style={{ color: '#0EA5E9' }}>llegue a Cuba</span>
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-20 lg:gap-28">
          {STEPS.map((step, i) => (
            <StepRow key={step.num} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StepRow({ step, index }: { step: typeof STEPS[number]; index: number }) {
  const isEven = index % 2 === 0
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

      {/* Text block — always order-1 on mobile, alternates on desktop */}
      <motion.div
        className={`order-1 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <span className="inline-block text-[0.84rem] font-semibold rounded-full px-4 py-1.5"
          style={{ backgroundColor: 'rgba(14,165,233,0.1)', color: '#0EA5E9' }}>
          Paso {step.num}
        </span>

        <h3 className="font-bold leading-tight mt-4"
          style={{ fontSize: 'clamp(1.6rem, 3vw, 2rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <span style={{ color: '#00314F' }}>{step.h1} </span>
          <span style={{ color: '#0EA5E9' }}>{step.h2}</span>
        </h3>

        <p className="text-[0.9375rem] mt-4 leading-relaxed" style={{ color: '#475569' }}>
          {step.desc}
        </p>

        <ul className="flex flex-col gap-2.5 mt-5" aria-label={`Características del paso ${step.num}`}>
          {step.checks.map(check => (
            <li key={check} className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={2} aria-hidden />
              <span className="text-[0.875rem]" style={{ color: '#475569' }}>{check}</span>
            </li>
          ))}
        </ul>

        {step.cta && (
          <MotionLink to="/contacto"
            className="inline-flex items-center gap-2 text-[0.875rem] font-semibold
                       text-white rounded-full px-6 py-2.5 mt-6 cursor-pointer"
            style={{ backgroundColor: '#EE293B', minHeight: 44 }}
            whileHover={{ scale: 1.03, backgroundColor: '#CC1F2D' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          >
            Cotizar ahora
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden />
          </MotionLink>
        )}
      </motion.div>

      {/* Mock card — always order-2 on mobile, alternates on desktop */}
      <motion.div
        className={`order-2 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
      >
        <MockCardForStep index={index} />
      </motion.div>
    </div>
  )
}

function MockCardForStep({ index }: { index: number }) {
  switch (index) {
    case 0:  return <MockCalculatorCard />
    case 1:  return <MockSchedulingCard />
    case 2:  return <MockTrackingCard />
    default: return <MockDeliveryCard />
  }
}

// ── Mock card 1 — Calculator ──────────────────────────────────────────────────

function MockCalculatorCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md" style={{ border: '1px solid #E8F1F8' }}>
      <p className="font-semibold text-[0.9rem] mb-4"
        style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        Cotizador de envíos
      </p>

      <div className="flex flex-col gap-3">
        <div>
          <p className="text-[0.72rem] text-slate-400 mb-1">Destino</p>
          <div className="flex items-center bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2.5">
            <span className="text-[0.875rem]" style={{ color: '#00314F' }}>🇨🇺 La Habana</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-[0.72rem] text-slate-400 mb-1">Peso</p>
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2.5">
              <span className="text-[0.875rem] font-medium" style={{ color: '#00314F' }}>5 kg</span>
            </div>
          </div>
          <div>
            <p className="text-[0.72rem] text-slate-400 mb-1">Tipo</p>
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2.5">
              <span className="text-[0.875rem]" style={{ color: '#00314F' }}>Estándar</span>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <span className="text-[0.78rem] font-semibold text-white rounded-full px-4 py-1.5 cursor-pointer"
            style={{ backgroundColor: '#EE293B' }}>
            Ver precio →
          </span>
        </div>
      </div>

      <div className="my-4" style={{ borderTop: '1px solid #E8F1F8' }} aria-hidden />

      <div className="text-center mb-4">
        <p className="text-[0.65rem] uppercase tracking-widest text-slate-400">Total estimado</p>
        <p className="font-black text-3xl mt-1" style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          € 45.00
        </p>
        <p className="text-[0.72rem] text-slate-400 mt-1">IVA incluido · Precio cerrado</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {['✓ Sin costes ocultos', '✓ Seguro incluido', '✓ Recogida gratis', '✓ Aduanas gestionadas'].map(b => (
          <div key={b} className="text-[0.72rem] rounded-lg px-2.5 py-1.5 text-center"
            style={{ backgroundColor: '#F0F4F8', color: '#475569' }}>
            {b}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Mock card 2 — Scheduling ──────────────────────────────────────────────────

function MockSchedulingCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md" style={{ border: '1px solid #E8F1F8' }}>
      <p className="font-semibold text-[0.9rem] mb-4"
        style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        Programar recogida
      </p>

      {/* Week days */}
      <div className="mb-4">
        <p className="text-[0.72rem] text-slate-400 mb-2">Selecciona fecha</p>
        <div className="flex gap-1">
          {['L', 'M', 'X', 'J', 'V', 'S'].map((day, i) => (
            <div key={day} className="flex-1 text-center rounded-lg py-2 text-[0.75rem] font-medium"
              style={i === 1
                ? { backgroundColor: '#0EA5E9', color: '#FFFFFF' }
                : { backgroundColor: '#F0F4F8', color: '#94A3B8' }}>
              {day}
            </div>
          ))}
        </div>
      </div>

      {/* Time slots */}
      <div className="flex flex-col gap-2 mb-4">
        <p className="text-[0.72rem] text-slate-400">Franja horaria — Mañana</p>
        <div className="flex items-center justify-between rounded-xl px-3 py-2.5 border"
          style={{ backgroundColor: 'rgba(14,165,233,0.05)', borderColor: 'rgba(14,165,233,0.3)' }}>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#0EA5E9' }} aria-hidden />
            <span className="text-[0.84rem] font-medium" style={{ color: '#0EA5E9' }}>10:00 – 14:00</span>
          </div>
          <span className="text-[0.72rem] font-medium" style={{ color: '#0EA5E9' }}>Seleccionado</span>
        </div>
        <div className="flex items-center justify-between rounded-xl px-3 py-2.5 border border-[#E2E8F0]"
          style={{ backgroundColor: '#F8FAFC' }}>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-slate-300" aria-hidden />
            <span className="text-[0.84rem] text-slate-400">14:00 – 18:00</span>
          </div>
          <span className="text-[0.72rem] text-slate-400">Disponible</span>
        </div>
      </div>

      {/* Address */}
      <div className="flex items-center gap-2 rounded-xl px-3 py-2.5 mb-4"
        style={{ backgroundColor: '#F0F4F8' }}>
        <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={2} aria-hidden />
        <span className="text-[0.8rem]" style={{ color: '#334155' }}>Calle Gran Vía 28, Madrid</span>
      </div>

      {/* CTA */}
      <div className="w-full text-center text-[0.875rem] font-semibold text-white
                      rounded-xl py-3 cursor-pointer"
        style={{ backgroundColor: '#0EA5E9' }}>
        Confirmar recogida
      </div>
    </div>
  )
}

// ── Mock card 3 — Tracking ────────────────────────────────────────────────────

function MockTrackingCard() {
  const trackSteps = [
    { label: 'Recogido',   sub: 'Madrid',      done: true,  active: false },
    { label: 'En almacén', sub: 'Hub Madrid',  done: true,  active: false },
    { label: 'En vuelo',   sub: 'IB6830',      done: false, active: true  },
    { label: 'Entrega',    sub: 'La Habana',   done: false, active: false },
  ]

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md" style={{ border: '1px solid #E8F1F8' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
        <p className="font-mono font-bold text-[0.78rem]" style={{ color: '#00314F' }}>
          TP-MAD-20260416-0042
        </p>
        <span className="text-[0.72rem] font-semibold rounded-full px-2.5 py-1 shrink-0"
          style={{ backgroundColor: 'rgba(14,165,233,0.1)', color: '#0EA5E9' }}>
          ✈ En vuelo
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full rounded-full mb-5" style={{ backgroundColor: '#F0F4F8', height: 6 }}>
        <div className="rounded-full h-full" style={{ width: '62%', backgroundColor: '#0EA5E9' }} />
      </div>

      {/* Mini timeline */}
      <div className="flex flex-col">
        {trackSteps.map((step, i) => (
          <div key={step.label} className="flex items-start gap-3">
            <div className="flex flex-col items-center shrink-0">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-[0.6rem] font-bold"
                style={{
                  backgroundColor: step.done ? '#0EA5E9' : step.active ? '#EE293B' : '#E2E8F0',
                  color: step.done || step.active ? '#FFFFFF' : '#94A3B8',
                  animation: step.active ? 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' : undefined,
                }}
                aria-hidden
              >
                {step.done ? '✓' : step.active ? '→' : '○'}
              </div>
              {i < trackSteps.length - 1 && (
                <div className="w-px flex-1 mt-0.5 mb-0.5" style={{ minHeight: 20, backgroundColor: step.done ? '#0EA5E9' : '#E2E8F0' }} />
              )}
            </div>
            <div className="pb-3 pt-0.5">
              <p className="text-[0.8rem] font-medium leading-none"
                style={{ color: step.done ? '#00314F' : step.active ? '#EE293B' : '#94A3B8' }}>
                {step.label}
              </p>
              <p className="text-[0.7rem] text-slate-400 mt-0.5">{step.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Mock card 4 — Delivery ────────────────────────────────────────────────────

function MockDeliveryCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md" style={{ border: '1px solid #E8F1F8' }}>
      <p className="font-bold text-[1.1rem] mb-1" style={{ color: '#16A34A', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        📦 Entregado
      </p>
      <p className="text-[0.84rem] text-slate-400 mb-4">Tu familia recibió el paquete</p>

      {/* Photo placeholder */}
      <div className="rounded-xl h-32 flex flex-col items-center justify-center mb-4"
        style={{ backgroundColor: '#F0F4F8' }} aria-label="Foto de entrega">
        <Camera className="w-8 h-8 mb-2" style={{ color: '#CBD5E1' }} strokeWidth={1.5} aria-hidden />
        <span className="text-[0.72rem]" style={{ color: '#CBD5E1' }}>Foto de entrega</span>
      </div>

      <p className="text-[0.72rem] text-slate-400 mb-3">Entregado el 28 Apr 2026 · 14:32</p>

      <span className="inline-block text-[0.75rem] font-medium rounded-full px-3 py-1.5"
        style={{ backgroundColor: 'rgba(37,211,102,0.1)', color: '#25D366' }}>
        Notificación enviada a tu WhatsApp ✓
      </span>
    </div>
  )
}

// ── Section 3 — Journey timeline (dark) ──────────────────────────────────────

function JourneyTimelineSection() {
  return (
    <section className="py-20 overflow-hidden" aria-labelledby="journey-heading"
      style={{ backgroundColor: '#020B18' }}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <FadeIn className="text-center mb-12">
          <h2 id="journey-heading" className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <span className="text-white">El viaje de </span>
            <span style={{ color: '#0EA5E9' }}>tu paquete</span>
          </h2>
          <p className="text-[0.9375rem] mt-4" style={{ color: '#94A3B8' }}>
            Así se mueve tu envío desde España hasta Cuba.
          </p>
        </FadeIn>

        {/* Horizontal scrollable timeline */}
        <div className="overflow-x-auto pb-6" style={{ scrollbarWidth: 'none' }}>
          <div className="flex items-start justify-center min-w-max mx-auto px-4">
            {MILESTONES.map((m, i) => (
              <div key={m.label} className="flex items-start">

                {/* Milestone column */}
                <motion.div
                  className="flex flex-col items-center text-center"
                  style={{ width: 128, minWidth: 128 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: m.bg, boxShadow: `0 4px 20px ${m.bg}50` }}
                    aria-label={m.label}
                  >
                    <m.Icon className="w-6 h-6 text-white" strokeWidth={1.8} aria-hidden />
                  </div>
                  <p className="text-white text-[0.75rem] font-medium mt-3 leading-tight px-1">{m.label}</p>
                  <p className="text-[0.7rem] mt-1 px-1" style={{ color: '#64748B' }}>{m.sublabel}</p>
                  <span className="text-[0.68rem] rounded-full px-2 py-0.5 mt-2"
                    style={{ backgroundColor: '#0A1628', color: '#0EA5E9', border: '1px solid rgba(14,165,233,0.2)' }}>
                    {m.time}
                  </span>
                </motion.div>

                {/* Connector line */}
                {i < MILESTONES.length - 1 && (
                  <motion.div
                    className="shrink-0"
                    style={{ width: 32, height: 2, marginTop: 23, backgroundColor: '#1E3A5F' }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 + 0.3, ease: EASE }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Section 4 — FAQ (light) ───────────────────────────────────────────────────

function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section className="relative py-20 overflow-hidden" aria-labelledby="cf-faq-heading"
      style={{ backgroundColor: '#F0F4F8' }}>
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="cf-faq-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cf-faq-dots)" />
        </svg>
        <div className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #D6E2EC, transparent)' }} />
        <div className="absolute inset-x-0 bottom-0 h-16"
          style={{ background: 'linear-gradient(to bottom, transparent, #020B18)' }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn className="text-center mb-10">
          <h2 id="cf-faq-heading" className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <span style={{ color: '#00314F' }}>Preguntas frecuentes </span>
            <span style={{ color: '#0EA5E9' }}>del proceso</span>
          </h2>
        </FadeIn>

        <div className="max-w-3xl mx-auto" role="list">
          {FAQS.map((faq, i) => {
            const isOpen = activeIndex === i
            return (
              <FadeIn key={faq.q} delay={i * 0.06} className="mb-3">
                <div className="bg-white rounded-2xl overflow-hidden" style={{ border: '1px solid #E8F1F8' }} role="listitem">
                  <button
                    className="flex items-center justify-between w-full p-6 text-left
                               transition-colors duration-150 cursor-pointer"
                    style={{ backgroundColor: isOpen ? '#F8FAFC' : 'transparent' }}
                    onClick={() => setActiveIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`cf-faq-body-${i}`}
                    id={`cf-faq-trigger-${i}`}
                  >
                    <span className="font-medium text-[0.9rem] pr-4 leading-snug" style={{ color: '#00314F' }}>
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="shrink-0" aria-hidden
                    >
                      <ChevronDown className="w-5 h-5" style={{ color: '#0EA5E9' }} strokeWidth={2} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`cf-faq-body-${i}`}
                        role="region"
                        aria-labelledby={`cf-faq-trigger-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="text-[0.875rem] leading-relaxed px-6 pb-6" style={{ color: '#475569' }}>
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

// ── Section 5 — CTA (dark) ────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="py-16" aria-labelledby="cf-cta-heading" style={{ backgroundColor: '#020B18' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <FadeIn>
          <h2 id="cf-cta-heading" className="font-bold leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.25rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <span className="text-white">¿Todo claro? </span>
            <span style={{ color: '#0EA5E9' }}>Empieza tu primer envío</span>
          </h2>
          <p className="text-[0.9375rem] mt-3 leading-relaxed" style={{ color: '#94A3B8' }}>
            Cotiza en minutos, sin registro previo.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <MotionLink to="/contacto"
              className="inline-flex items-center justify-center gap-2 rounded-full
                         px-8 py-3.5 font-semibold text-white text-[0.9375rem]
                         cursor-pointer w-full sm:w-auto max-w-xs"
              style={{ backgroundColor: '#EE293B', minHeight: 52 }}
              whileHover={{ scale: 1.04, backgroundColor: '#CC1F2D' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            >
              Cotizar ahora
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
            </MotionLink>

            <motion.a href="/destinos"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3
                         font-semibold text-[0.9375rem] border transition-colors duration-200
                         cursor-pointer w-full sm:w-auto max-w-xs"
              style={{ borderColor: 'rgba(14,165,233,0.5)', color: '#0EA5E9', minHeight: 52 }}
              whileHover={{ backgroundColor: 'rgba(14,165,233,0.08)', borderColor: '#0EA5E9' }}
              whileTap={{ scale: 0.97 }}
            >
              Ver destinos
            </motion.a>

            <motion.a
              href="https://wa.me/34600000000"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3
                         font-semibold text-[0.9375rem] border transition-colors duration-200
                         cursor-pointer w-full sm:w-auto max-w-xs"
              style={{
                backgroundColor: 'rgba(37,211,102,0.1)',
                borderColor:     'rgba(37,211,102,0.3)',
                color:           '#25D366',
                minHeight:       52,
              }}
              whileHover={{ backgroundColor: 'rgba(37,211,102,0.18)' }}
              whileTap={{ scale: 0.97 }}
              aria-label="Hablar por WhatsApp"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2.5} aria-hidden />
              Hablar por WhatsApp
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
