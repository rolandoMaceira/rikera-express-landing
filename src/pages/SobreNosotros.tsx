import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import {
  Calendar, Target, Shield, Heart, Star, Globe,
  Zap, Lock, CheckCircle2, Award, Quote,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useCountUp } from '../hooks/useCountUp'

// ── Shared ────────────────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const

function FadeUp({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

// ── Section 1 — Hero ──────────────────────────────────────────
function HeroSection() {
  return (
    <section
      className="relative pt-36 pb-20 md:pt-40"
      style={{
        background: 'linear-gradient(135deg, #020B18 0%, #041830 55%, #061C3D 100%)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* LEFT */}
          <div>
            {/* Breadcrumb */}
            <motion.p
              className="text-xs mb-4"
              style={{ color: '#64748B' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Link to="/" className="hover:text-slate-400 transition-colors">Inicio</Link>
              <span className="mx-1.5">→</span>
              Sobre nosotros
            </motion.p>

            {/* Eyebrow */}
            <motion.p
              className="text-xs tracking-widest font-semibold mb-3"
              style={{ color: '#0EA5E9' }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
            >
              NUESTRA HISTORIA
            </motion.p>

            {/* H1 */}
            <motion.h1
              className="font-bold leading-tight"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: '#FFFFFF',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Conectamos familias
              <br />
              <span style={{ color: '#0EA5E9' }}>entre España y Cuba</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              className="text-base mt-4 leading-relaxed"
              style={{ color: '#94A3B8', maxWidth: 440 }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
            >
              Nacimos de una necesidad real: enviar con seguridad, transparencia y corazón.
              Somos un equipo que entiende lo que significa tener familia lejos.
            </motion.p>

            {/* Founded badge */}
            <motion.div
              className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2"
              style={{
                backgroundColor: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
            >
              <Calendar className="w-4 h-4 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={2} />
              <span className="text-sm" style={{ color: '#CBD5E1' }}>
                Fundada en 2022 · Madrid, España
              </span>
            </motion.div>
          </div>

          {/* RIGHT — image */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          >
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700"
              alt="Equipo To Paquete"
              className="rounded-2xl object-cover w-full"
              style={{
                height: 320,
                boxShadow: '0 24px 60px rgba(14,165,233,0.2)',
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ── Section 2 — Stats ─────────────────────────────────────────
function StatItem({
  target,
  prefix = '',
  suffix = '',
  label,
  sub,
  delay,
  inView,
  decimals = 0,
}: {
  target: number
  prefix?: string
  suffix?: string
  label: string
  sub: string
  delay: number
  inView: boolean
  decimals?: number
}) {
  const count = useCountUp(target, inView, decimals)
  return (
    <motion.div
      className="flex flex-col items-center text-center px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      <p
        className="text-4xl font-bold leading-none"
        style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {prefix}{count}{suffix}
      </p>
      <p className="text-sm font-semibold mt-2" style={{ color: '#00314F' }}>{label}</p>
      <p className="text-xs mt-1" style={{ color: '#64748B' }}>{sub}</p>
    </motion.div>
  )
}

function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section style={{ backgroundColor: '#F0F4F8' }}>
      <div
        ref={ref}
        className="max-w-5xl mx-auto px-6 py-12"
        style={{ borderTop: '1px solid #D6E2EC', borderBottom: '1px solid #D6E2EC' }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatItem target={1500} prefix="+" label="Envíos completados" sub="España → Cuba"      delay={0}    inView={inView} />
          <StatItem target={15}              label="Provincias cubiertas" sub="Toda Cuba"         delay={0.08} inView={inView} />
          <StatItem target={800}  prefix="+" label="Familias conectadas"  sub="Y creciendo"      delay={0.16} inView={inView} />
          <StatItem target={4.9}  suffix=" ★" label="Valoración media"   sub="120+ reseñas" delay={0.24} inView={inView} decimals={1} />
        </div>
      </div>
    </section>
  )
}

// ── Section 3 — Story ─────────────────────────────────────────
function StorySection() {
  const imgRef  = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imgInView  = useInView(imgRef,  { once: true, margin: '-80px' })
  const textInView = useInView(textRef, { once: true, margin: '-80px' })

  return (
    <section style={{ backgroundColor: '#F0F4F8' }} className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">

          {/* Image */}
          <motion.div
            ref={imgRef}
            className="order-1"
            initial={{ opacity: 0, x: -30 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600"
              alt="Nuestro equipo en acción"
              className="rounded-2xl object-cover w-full shadow-md"
              style={{ height: 420 }}
            />
          </motion.div>

          {/* Text */}
          <motion.div
            ref={textRef}
            className="order-2"
            initial={{ opacity: 0, x: 30 }}
            animate={textInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <p className="text-xs tracking-widest font-semibold mb-3" style={{ color: '#0EA5E9' }}>
              NUESTRA HISTORIA
            </p>
            <h2
              className="font-bold leading-tight"
              style={{
                fontSize: 'clamp(1.6rem, 3vw, 2rem)',
                color: '#00314F',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              Todo empezó con{' '}
              <span style={{ color: '#0EA5E9' }}>una necesidad real</span>
            </h2>

            <p className="mt-4 leading-relaxed text-sm md:text-base" style={{ color: '#64748B' }}>
              To Paquete nació en Madrid en 2022 cuando su fundador, como tantos cubanos en
              España, se encontró con la misma frustración: enviar algo a su familia en Cuba
              era caro, opaco y sin garantías.
            </p>
            <p className="mt-3 leading-relaxed text-sm md:text-base" style={{ color: '#64748B' }}>
              Decidimos crear una alternativa diferente. Una empresa donde el precio es lo que
              ves desde el principio, donde tienes seguimiento real y donde alguien de carne y
              hueso responde cuando tienes una duda.
            </p>
            <p className="mt-3 leading-relaxed text-sm md:text-base" style={{ color: '#64748B' }}>
              Hoy somos el servicio de confianza de más de 800 familias cubanas en España.
              Cada paquete que enviamos lleva un poco de hogar al otro lado del Atlántico.
            </p>

            {/* Quote box */}
            <div
              className="mt-6 p-5 rounded-r-xl"
              style={{
                backgroundColor: '#E8F1F8',
                borderLeft: '4px solid #0EA5E9',
              }}
            >
              <Quote className="w-6 h-6 mb-3" style={{ color: '#0EA5E9' }} strokeWidth={2} />
              <p
                className="font-medium italic text-base leading-relaxed"
                style={{ color: '#00314F' }}
              >
                "Cada paquete que enviamos lleva un pedazo de hogar al otro lado del Atlántico."
              </p>
              <p className="text-sm mt-2" style={{ color: '#94A3B8' }}>
                — Fundador, To Paquete
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ── Section 4 — Mission & Values ─────────────────────────────
const VALUES = [
  {
    Icon: Shield,
    iconColor: '#0EA5E9',
    iconBg: 'rgba(14,165,233,0.1)',
    title: 'Transparencia',
    desc: 'Sin letra pequeña. El precio que cotizas es el precio que pagas. Siempre.',
  },
  {
    Icon: Heart,
    iconColor: '#EE293B',
    iconBg: 'rgba(238,41,59,0.1)',
    title: 'Cercanía',
    desc: 'Somos personas ayudando a personas. Atención real, sin bots, sin esperas.',
  },
  {
    Icon: Star,
    iconColor: '#FBBF24',
    iconBg: 'rgba(251,191,36,0.1)',
    title: 'Excelencia',
    desc: 'Nos exigimos al máximo en cada envío. Tu confianza es nuestra mayor responsabilidad.',
  },
  {
    Icon: Globe,
    iconColor: '#16A34A',
    iconBg: 'rgba(22,163,74,0.1)',
    title: 'Compromiso',
    desc: 'Comprometidos con las familias cubanas y con hacer cada envío mejor que el anterior.',
  },
  {
    Icon: Zap,
    iconColor: '#A78BFA',
    iconBg: 'rgba(167,139,250,0.1)',
    title: 'Agilidad',
    desc: 'Procesos rápidos, respuestas inmediatas y soluciones sin burocracia.',
  },
  {
    Icon: Lock,
    iconColor: '#FB923C',
    iconBg: 'rgba(251,146,60,0.1)',
    title: 'Seguridad',
    desc: 'Tu paquete y tus datos siempre protegidos. Cumplimos con el RGPD y la normativa aduanera.',
  },
]

function MissionValuesSection() {
  const missionRef = useRef<HTMLDivElement>(null)
  const missionInView = useInView(missionRef, { once: true, margin: '-80px' })

  return (
    <section style={{ backgroundColor: '#020B18' }} className="py-20">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <FadeUp className="text-center mb-4">
          <p className="text-xs tracking-widest font-semibold mb-3" style={{ color: '#0EA5E9' }}>
            LO QUE NOS MUEVE
          </p>
          <h2
            className="font-bold"
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
              color: '#FFFFFF',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Nuestra misión{' '}
            <span style={{ color: '#0EA5E9' }}>y valores</span>
          </h2>
        </FadeUp>

        {/* Mission card */}
        <motion.div
          ref={missionRef}
          className="max-w-3xl mx-auto mt-8 rounded-2xl p-8 text-center"
          style={{
            background: 'linear-gradient(135deg, #041830 0%, #061C3D 100%)',
            border: '1px solid rgba(14,165,233,0.2)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={missionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <Target className="w-10 h-10 mx-auto" style={{ color: '#0EA5E9' }} strokeWidth={1.8} />
          <h3
            className="font-bold text-xl mt-4"
            style={{ color: '#FFFFFF', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Misión
          </h3>
          <p className="mt-3 text-base leading-relaxed" style={{ color: '#CBD5E1' }}>
            Conectar a las familias cubanas en España con sus seres queridos en Cuba,
            ofreciendo un servicio de envíos seguro, transparente y accesible — con la
            calidez de quien lo vive desde dentro.
          </p>
        </motion.div>

        {/* Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-10">
          {VALUES.map((v, i) => (
            <FadeUp key={v.title} delay={i * 0.08}>
              <div
                className="rounded-2xl p-7 h-full"
                style={{
                  backgroundColor: '#0A1628',
                  border: '1px solid rgba(14,165,233,0.15)',
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: v.iconBg }}
                >
                  <v.Icon className="w-5 h-5" style={{ color: v.iconColor }} strokeWidth={2} />
                </div>
                <h4
                  className="font-semibold mt-4 text-base"
                  style={{ color: '#FFFFFF', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {v.title}
                </h4>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: '#94A3B8' }}>
                  {v.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Section 5 — Team ──────────────────────────────────────────
const TEAM = [
  {
    initials: 'JA',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #006FEE 100%)',
    name: 'Javier Ajete',
    role: 'Fundador & CEO',
    bio: 'Cubano en Madrid. Creó To Paquete para resolver el problema que vivió en carne propia.',
  },
  {
    initials: 'MR',
    gradient: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
    name: 'María Rodríguez',
    role: 'Operaciones',
    bio: 'Especialista en logística internacional con 8 años de experiencia en envíos Cuba.',
  },
  {
    initials: 'LP',
    gradient: 'linear-gradient(135deg, #EA580C 0%, #C2410C 100%)',
    name: 'Luis Pérez',
    role: 'Tecnología',
    bio: 'Desarrollador full-stack. Construye las herramientas que hacen todo más fácil.',
  },
  {
    initials: 'CG',
    gradient: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
    name: 'Carmen García',
    role: 'Atención al cliente',
    bio: 'La voz de To Paquete. Responde cada WhatsApp con paciencia y soluciones.',
  },
]

function TeamSection() {
  return (
    <section style={{ backgroundColor: '#F0F4F8' }} className="py-20">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <FadeUp className="text-center mb-10">
          <p className="text-xs tracking-widest font-semibold mb-3" style={{ color: '#0EA5E9' }}>
            EL EQUIPO
          </p>
          <h2
            className="font-bold"
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
              color: '#00314F',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Las personas detrás{' '}
            <span style={{ color: '#0EA5E9' }}>de To Paquete</span>
          </h2>
          <p className="mt-3 max-w-lg mx-auto text-sm md:text-base" style={{ color: '#64748B' }}>
            Un equipo multicultural que entiende lo que significa tener familia lejos.
          </p>
        </FadeUp>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {TEAM.map((member, i) => (
            <FadeUp key={member.name} delay={i * 0.1}>
              <motion.div
                className="rounded-2xl p-6 text-center cursor-default"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E8F1F8',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                }}
                whileHover={{
                  y: -4,
                  borderColor: 'rgba(14,165,233,0.3)',
                  boxShadow: '0 8px 24px rgba(14,165,233,0.1)',
                }}
                transition={{ duration: 0.2 }}
              >
                {/* Avatar */}
                <div
                  className="w-20 h-20 rounded-full mx-auto flex items-center justify-center"
                  style={{ background: member.gradient }}
                >
                  <span
                    className="font-bold text-xl text-white"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {member.initials}
                  </span>
                </div>

                <h3
                  className="font-bold text-base mt-4 leading-tight"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {member.name}
                </h3>
                <p className="text-sm font-medium mt-1" style={{ color: '#0EA5E9' }}>
                  {member.role}
                </p>
                <p className="text-xs mt-2 leading-relaxed" style={{ color: '#64748B' }}>
                  {member.bio}
                </p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Section 6 — Why trust us ──────────────────────────────────
const TRUST_ITEMS = [
  {
    Icon: CheckCircle2,
    color: '#0EA5E9',
    title: 'Empresa registrada en España',
    desc: 'CIF y domicilio fiscal verificables.',
  },
  {
    Icon: Star,
    color: '#FBBF24',
    title: '4.9/5 en Google y Facebook',
    desc: 'Más de 120 reseñas reales de clientes.',
  },
  {
    Icon: Shield,
    color: '#16A34A',
    title: 'Cumplimiento RGPD',
    desc: 'Tus datos y los de tu familia protegidos.',
  },
  {
    Icon: Award,
    color: '#EE293B',
    title: '3 años de experiencia',
    desc: 'Más de 1.500 envíos completados con éxito.',
  },
]

function WhyTrustSection() {
  return (
    <section style={{ backgroundColor: '#020B18' }} className="py-20">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <FadeUp className="text-center mb-10">
          <h2
            className="font-bold"
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
              color: '#FFFFFF',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            ¿Por qué confiar{' '}
            <span style={{ color: '#0EA5E9' }}>en nosotros?</span>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Testimonial */}
          <FadeUp delay={0.05}>
            <div
              className="rounded-2xl p-8 h-full"
              style={{
                background: 'linear-gradient(135deg, #0D2137 0%, #0A1628 100%)',
                border: '1px solid rgba(14,165,233,0.15)',
              }}
            >
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4" style={{ color: '#FBBF24' }} fill="#FBBF24" strokeWidth={0} />
                ))}
              </div>
              <p className="text-lg italic leading-relaxed" style={{ color: '#FFFFFF' }}>
                "No es solo una empresa de envíos. Es un equipo que entiende lo que significa
                tener a tu mamá esperando ese paquete."
              </p>
              <p className="text-sm mt-4" style={{ color: '#94A3B8' }}>
                Ana González · Madrid · Cliente desde 2023
              </p>
            </div>
          </FadeUp>

          {/* Trust items */}
          <div className="flex flex-col gap-4">
            {TRUST_ITEMS.map((item, i) => (
              <FadeUp key={item.title} delay={0.1 + i * 0.1}>
                <div
                  className="flex items-start gap-4 rounded-xl p-5"
                  style={{
                    backgroundColor: '#0A1628',
                    border: '1px solid #1E3A5F',
                  }}
                >
                  <item.Icon
                    className="w-6 h-6 shrink-0 mt-0.5"
                    style={{ color: item.color }}
                    strokeWidth={2}
                  />
                  <div>
                    <p className="font-semibold text-sm" style={{ color: '#FFFFFF' }}>
                      {item.title}
                    </p>
                    <p className="text-sm mt-0.5" style={{ color: '#94A3B8' }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Section 7 — CTA ───────────────────────────────────────────
function CTASection() {
  return (
    <section style={{ backgroundColor: '#F0F4F8' }} className="py-16">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <FadeUp>
          <h2
            className="font-bold leading-tight"
            style={{
              fontSize: 'clamp(1.6rem, 3.5vw, 2.25rem)',
              color: '#00314F',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            ¿Quieres formar parte{' '}
            <span style={{ color: '#0EA5E9' }}>de nuestra historia?</span>
          </h2>
          <p className="mt-3 text-sm md:text-base" style={{ color: '#64748B' }}>
            Envía tu primer paquete hoy o únete como agente y ayuda a más familias.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link
              to="/contacto"
              className="inline-flex items-center justify-center gap-2 font-semibold text-white
                         rounded-full px-8 py-3.5 w-full sm:w-auto transition-all duration-200
                         hover:opacity-90 hover:shadow-lg"
              style={{ backgroundColor: '#EE293B' }}
            >
              Cotizar envío →
            </Link>
            <Link
              to="/servicios/agentes"
              className="inline-flex items-center justify-center font-semibold rounded-full
                         px-6 py-3 w-full sm:w-auto transition-all duration-200 max-w-xs sm:max-w-none"
              style={{
                border: '2px solid #00314F',
                color: '#00314F',
              }}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#00314F'
                ;(e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent'
                ;(e.currentTarget as HTMLAnchorElement).style.color = '#00314F'
              }}
            >
              Ser agente
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

// ── Page ──────────────────────────────────────────────────────
export default function SobreNosotros() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <StorySection />
        <MissionValuesSection />
        <TeamSection />
        <WhyTrustSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
