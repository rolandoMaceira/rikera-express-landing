import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  MessageCircle, Phone, Mail, Clock,
  CheckCircle2, ArrowRight, ChevronDown, Package, Send, ChevronRight,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { usePricing } from '../hooks/usePricing'
import { supabase } from '../lib/supabase'

const EASE = [0.25, 0.46, 0.45, 0.94] as const

// ── Schemas ────────────────────────────────────────────────────────────────────

const cotizacionSchema = z.object({
  nombre:         z.string().min(2, 'Nombre requerido'),
  email:          z.string().email('Email inválido'),
  telefono:       z.string().min(9, 'Introduce un teléfono válido'),
  provincia_id:   z.string().min(1, 'Selecciona una provincia'),
  municipio_id:   z.string().optional(),
  peso:           z.coerce.number().positive('Debe ser mayor que 0'),
  tipo_contenido: z.string().min(1, 'Selecciona el tipo de contenido'),
  primer_envio:   z.boolean(),
  comentarios:    z.string().optional(),
  privacidad:     z.boolean().refine(v => v, 'Debes aceptar la política de privacidad'),
})

const contactoSchema = z.object({
  nombre:     z.string().min(2, 'Nombre requerido'),
  email:      z.string().email('Email inválido'),
  telefono:   z.string().optional(),
  asunto:     z.string().min(1, 'Selecciona un asunto'),
  mensaje:    z.string().min(10, 'El mensaje debe tener al menos 10 caracteres'),
  privacidad: z.boolean().refine(v => v, 'Debes aceptar la política de privacidad'),
})

type CotizacionData = z.infer<typeof cotizacionSchema>
type ContactoData   = z.infer<typeof contactoSchema>

// ── Shared field wrapper ───────────────────────────────────────────────────────

function Field({
  label, error, required, children,
}: {
  label: string; error?: string; required?: boolean; children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[0.8125rem] font-semibold" style={{ color: '#00314F' }}>
        {label}
        {required && <span className="ml-0.5" style={{ color: '#EE293B' }}>*</span>}
      </label>
      {children}
      {error && <p className="text-[0.75rem]" style={{ color: '#EE293B' }}>{error}</p>}
    </div>
  )
}

const inputBase =
  'w-full rounded-xl px-4 py-2.5 text-[0.875rem] outline-none border transition-colors duration-150 bg-white focus:border-[#0EA5E9]'

function iStyle(err?: string): React.CSSProperties {
  return { borderColor: err ? '#EE293B' : '#D6E2EC', color: '#00314F' }
}

// ── FAQ data ───────────────────────────────────────────────────────────────────

const FAQS = [
  {
    q: '¿En cuánto tiempo recibo respuesta a mi cotización?',
    a: 'Respondemos todas las cotizaciones en menos de 2 horas en horario laboral (L–V 9:00–18:00). Si llega fuera de horario, tendrás respuesta a primera hora del día siguiente.',
  },
  {
    q: '¿Puedo cotizar sin registrarme?',
    a: 'Sí, completamente. No necesitas crear una cuenta para solicitar un presupuesto. Solo rellena el formulario y te enviamos el precio por email o WhatsApp.',
  },
  {
    q: '¿El precio estimado es definitivo?',
    a: 'Sí. El precio estimado que aparece en el formulario es el precio cerrado que pagarás. Sin costes ocultos, sin sorpresas. Lo que ves es lo que pagas.',
  },
  {
    q: '¿Puedo enviar medicamentos o artículos de valor?',
    a: 'Sí. Somos especialistas en el envío de medicamentos a Cuba, algo que la mayoría de couriers no permiten. Para artículos de alto valor, consúltanos por WhatsApp para una solución personalizada.',
  },
]

// ── Page ───────────────────────────────────────────────────────────────────────

export default function Contacto() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F4F8' }}>
      <Navbar />
      <HeroSection />
      <FormSection />
      <ChannelsSection />
      <FAQSection />
      <Footer />
    </div>
  )
}

// ── Hero ───────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:    'linear-gradient(108deg, #020B18 0%, #041830 50%, #061C3D 100%)',
        paddingTop:    100,
        paddingBottom: 64,
      }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 80%, rgba(14,165,233,0.1) 0%, transparent 65%)' }} />
        <div className="absolute -top-40 -right-60 w-[700px] h-[700px] rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)' }} />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" aria-hidden>
          <defs>
            <pattern id="ct-hero-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ct-hero-dots)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 text-center">
        <motion.nav
          className="flex items-center justify-center gap-1 text-[0.72rem] text-slate-500 mb-4"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <Link to="/" className="hover:text-[#0EA5E9] transition-colors duration-150">Inicio</Link>
          <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
          <span className="text-slate-400">Contacto</span>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
        >
          <span
            className="inline-block text-[0.68rem] font-bold tracking-[0.18em] uppercase px-3 py-1.5 rounded-full mb-5"
            style={{ color: '#0EA5E9', backgroundColor: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.2)' }}
          >
            COTIZA O CONTÁCTANOS
          </span>
        </motion.div>

        <motion.h1
          className="font-bold leading-[1.06] tracking-tight"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.13, ease: EASE }}
        >
          <span className="block text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            Envía a Cuba,
          </span>
          <span className="block" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', color: '#0EA5E9' }}>
            empezamos ahora
          </span>
        </motion.h1>

        <motion.p
          className="text-[1rem] leading-relaxed mt-4 mx-auto"
          style={{ color: '#94A3B8', maxWidth: 480 }}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
        >
          Precio cerrado en minutos. Sin registro, sin sorpresas.
          Respuesta garantizada en menos de 2 horas.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mt-8"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
        >
          {['✓ Respuesta en < 2h', '✓ Precio cerrado garantizado', '✓ Sin registro previo'].map(pill => (
            <span key={pill}
              className="inline-flex items-center text-[0.8rem] font-medium text-slate-300 rounded-full px-4 py-2"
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

// ── Form section ───────────────────────────────────────────────────────────────

function FormSection() {
  const [activeTab, setActiveTab] = useState<'cotizar' | 'contacto'>('cotizar')

  return (
    <section className="relative py-16 sm:py-20 overflow-hidden" style={{ backgroundColor: '#F0F4F8' }}>
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.12]">
          <defs>
            <pattern id="ct-form-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ct-form-dots)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Left: tabs + forms */}
          <div className="lg:col-span-2">
            <div
              className="flex gap-1 p-1 rounded-2xl mb-6"
              style={{ backgroundColor: '#E2EAF2' }}
              role="tablist"
            >
              {(['cotizar', 'contacto'] as const).map(tab => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className="flex-1 flex items-center justify-center gap-2 text-[0.875rem]
                             font-semibold py-2.5 rounded-xl transition-all duration-200 cursor-pointer"
                  style={
                    activeTab === tab
                      ? { backgroundColor: '#FFFFFF', color: '#00314F', boxShadow: '0 1px 4px rgba(0,49,79,0.1)' }
                      : { color: '#64748B' }
                  }
                >
                  {tab === 'cotizar'
                    ? <><Package className="w-4 h-4 shrink-0" strokeWidth={2} />Cotizar envío</>
                    : <><MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />Contacto general</>
                  }
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'cotizar' ? (
                <motion.div key="cotizar"
                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <CotizarForm />
                </motion.div>
              ) : (
                <motion.div key="contacto"
                  initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <ContactoForm />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: sidebar */}
          <Sidebar />
        </div>
      </div>
    </section>
  )
}

// ── Cotizar form ───────────────────────────────────────────────────────────────

function CotizarForm() {
  const [submitted, setSubmitted] = useState(false)
  const { provincias, municipiosHabana, loading, calcularPrecio } = usePricing()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CotizacionData>({
    resolver:      zodResolver(cotizacionSchema),
    defaultValues: { primer_envio: false, privacidad: false },
  })

  const provinciaId = watch('provincia_id')
  const municipioId = watch('municipio_id')
  const pesoVal     = watch('peso')
  const isHabana    = provincias.find(p => p.id === provinciaId)?.provincia === 'La Habana'
  const precio      = provinciaId && Number(pesoVal) > 0
    ? calcularPrecio(provinciaId, Number(pesoVal), municipioId)
    : null

  const regionGroups = Array.from(
    provincias.reduce((acc, p) => {
      if (!acc.has(p.region)) acc.set(p.region, [])
      acc.get(p.region)!.push(p)
      return acc
    }, new Map<string, typeof provincias>()),
    ([region, items]) => ({ region, items }),
  )

  const municipioZones = Array.from(
    municipiosHabana.reduce((acc, m) => {
      if (!acc.has(m.zona)) acc.set(m.zona, [])
      acc.get(m.zona)!.push(m)
      return acc
    }, new Map<string, typeof municipiosHabana>()),
    ([zona, items]) => ({ zona, items }),
  )

  async function onSubmit(data: CotizacionData) {
    const provinciaName = provincias.find(p => p.id === data.provincia_id)?.provincia ?? data.provincia_id
    const municipioName = data.municipio_id
      ? (municipiosHabana.find(m => m.id === data.municipio_id)?.municipio ?? null)
      : null

    const { error } = await supabase.from('cotizaciones').insert({
      nombre:          data.nombre,
      email:           data.email,
      telefono:        data.telefono,
      provincia:       provinciaName,
      municipio:       municipioName,
      peso_kg:         data.peso,
      tipo_contenido:  data.tipo_contenido,
      primer_envio:    data.primer_envio,
      comentarios:     data.comentarios || null,
      precio_estimado: precio?.total ?? null,
    })
    if (!error) setSubmitted(true)
  }

  if (submitted) return <SuccessCard type="cotizar" />

  return (
    <div className="rounded-2xl p-6 sm:p-8"
      style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2EAF2', boxShadow: '0 2px 12px rgba(0,49,79,0.06)' }}
    >
      <h2 className="font-bold text-lg mb-1"
        style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        Solicitar cotización
      </h2>
      <p className="text-[0.875rem] mb-6" style={{ color: '#64748B' }}>
        Rellena el formulario y te enviamos el precio en minutos.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Nombre completo" error={errors.nombre?.message} required>
            <input {...register('nombre')} placeholder="Tu nombre"
              className={inputBase} style={iStyle(errors.nombre?.message)} />
          </Field>
          <Field label="Email" error={errors.email?.message} required>
            <input {...register('email')} type="email" placeholder="tu@email.com"
              className={inputBase} style={iStyle(errors.email?.message)} />
          </Field>
        </div>

        <Field label="Teléfono" error={errors.telefono?.message} required>
          <input {...register('telefono')} type="tel" placeholder="+34 600 000 000"
            className={inputBase} style={iStyle(errors.telefono?.message)} />
        </Field>

        <Field label="Provincia de destino" error={errors.provincia_id?.message} required>
          <select {...register('provincia_id')} disabled={loading}
            className={inputBase + ' cursor-pointer'} style={iStyle(errors.provincia_id?.message)}>
            <option value="">{loading ? 'Cargando provincias…' : 'Selecciona provincia'}</option>
            {regionGroups.map(({ region, items }) => (
              <optgroup key={region} label={region}>
                {items.map(p => <option key={p.id} value={p.id}>{p.provincia}</option>)}
              </optgroup>
            ))}
          </select>
        </Field>

        {isHabana && (
          <Field label="Municipio en La Habana" error={errors.municipio_id?.message}>
            <select {...register('municipio_id')}
              className={inputBase + ' cursor-pointer'} style={iStyle()}>
              <option value="">Selecciona municipio (opcional)</option>
              {municipioZones.map(({ zona, items }) => (
                <optgroup key={zona} label={zona}>
                  {items.map(m => <option key={m.id} value={m.id}>{m.municipio}</option>)}
                </optgroup>
              ))}
            </select>
          </Field>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Peso estimado (kg)" error={errors.peso?.message} required>
            <input {...register('peso')} type="number" step="0.1" min="0.1" placeholder="ej. 5"
              className={inputBase} style={iStyle(errors.peso?.message)} />
          </Field>
          <Field label="Tipo de contenido" error={errors.tipo_contenido?.message} required>
            <select {...register('tipo_contenido')}
              className={inputBase + ' cursor-pointer'} style={iStyle(errors.tipo_contenido?.message)}>
              <option value="">Selecciona tipo</option>
              <option value="ropa_zapatos">Ropa y calzado</option>
              <option value="alimentos">Alimentos y conservas</option>
              <option value="medicamentos">Medicamentos</option>
              <option value="electrodomesticos">Electrodomésticos</option>
              <option value="higiene">Higiene y belleza</option>
              <option value="tecnologia">Tecnología</option>
              <option value="otros">Otros</option>
            </select>
          </Field>
        </div>

        {/* Real-time price preview */}
        <AnimatePresence>
          {precio && (
            <motion.div
              key="precio"
              initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="rounded-xl p-4"
              style={{ backgroundColor: '#E8F1F8', border: '1px solid rgba(14,165,233,0.25)' }}
            >
              <p className="text-[0.7rem] font-bold tracking-widest uppercase mb-1" style={{ color: '#0EA5E9' }}>
                Estimación de precio
              </p>
              <p className="font-black text-2xl"
                style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {precio.esRangoPrecio
                  ? `€ ${precio.total} – € ${precio.totalMax}`
                  : `€ ${precio.total}`}
              </p>
              <p className="text-[0.75rem] mt-1" style={{ color: '#64748B' }}>{precio.desglose}</p>
              <p className="text-[0.72rem] mt-0.5" style={{ color: '#94A3B8' }}>IVA incluido · Precio cerrado</p>
            </motion.div>
          )}
        </AnimatePresence>

        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input {...register('primer_envio')} type="checkbox"
            className="w-4 h-4 rounded accent-[#0EA5E9] cursor-pointer" />
          <span className="text-[0.875rem]" style={{ color: '#475569' }}>
            Es mi primer envío con To Paquete
          </span>
        </label>

        <Field label="Comentarios adicionales" error={errors.comentarios?.message}>
          <textarea {...register('comentarios')} rows={3}
            placeholder="Cuéntanos más detalles sobre tu envío (opcional)…"
            className={inputBase + ' resize-none'} style={iStyle()} />
        </Field>

        <div className="flex flex-col gap-1">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input {...register('privacidad')} type="checkbox"
              className="w-4 h-4 mt-0.5 rounded accent-[#0EA5E9] cursor-pointer shrink-0" />
            <span className="text-[0.8125rem]" style={{ color: '#475569' }}>
              Acepto la{' '}
              <a href="#privacidad" style={{ color: '#0EA5E9' }}
                className="underline hover:opacity-80 transition-opacity duration-150">
                política de privacidad
              </a>{' '}
              y el tratamiento de mis datos para gestionar mi solicitud.
            </span>
          </label>
          {errors.privacidad && (
            <p className="text-[0.75rem] ml-7" style={{ color: '#EE293B' }}>
              {errors.privacidad.message as string}
            </p>
          )}
        </div>

        <motion.button
          type="submit" disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 w-full rounded-full
                     py-3.5 font-semibold text-white text-[0.9375rem] cursor-pointer
                     disabled:opacity-60 disabled:cursor-not-allowed"
          style={{ backgroundColor: '#EE293B', minHeight: 52 }}
          whileHover={!isSubmitting ? { backgroundColor: '#CC1F2D' } : {}}
          whileTap={!isSubmitting ? { scale: 0.97 } : {}}
          transition={{ duration: 0.15 }}
        >
          {isSubmitting ? 'Enviando…' : 'Solicitar cotización'}
          {!isSubmitting && <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />}
        </motion.button>
      </form>
    </div>
  )
}

// ── Contact form ───────────────────────────────────────────────────────────────

function ContactoForm() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactoData>({
    resolver:      zodResolver(contactoSchema),
    defaultValues: { privacidad: false },
  })

  async function onSubmit(data: ContactoData) {
    const { error } = await supabase.from('contactos').insert({
      nombre:   data.nombre,
      email:    data.email,
      telefono: data.telefono || null,
      asunto:   data.asunto,
      mensaje:  data.mensaje,
    })
    if (!error) setSubmitted(true)
  }

  if (submitted) return <SuccessCard type="contacto" />

  return (
    <div className="rounded-2xl p-6 sm:p-8"
      style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2EAF2', boxShadow: '0 2px 12px rgba(0,49,79,0.06)' }}
    >
      <h2 className="font-bold text-lg mb-1"
        style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        Enviar mensaje
      </h2>
      <p className="text-[0.875rem] mb-6" style={{ color: '#64748B' }}>
        ¿Tienes una duda? Escríbenos y respondemos en menos de 2 horas.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Nombre completo" error={errors.nombre?.message} required>
            <input {...register('nombre')} placeholder="Tu nombre"
              className={inputBase} style={iStyle(errors.nombre?.message)} />
          </Field>
          <Field label="Email" error={errors.email?.message} required>
            <input {...register('email')} type="email" placeholder="tu@email.com"
              className={inputBase} style={iStyle(errors.email?.message)} />
          </Field>
        </div>

        <Field label="Teléfono (opcional)" error={errors.telefono?.message}>
          <input {...register('telefono')} type="tel" placeholder="+34 600 000 000"
            className={inputBase} style={iStyle()} />
        </Field>

        <Field label="Asunto" error={errors.asunto?.message} required>
          <select {...register('asunto')}
            className={inputBase + ' cursor-pointer'} style={iStyle(errors.asunto?.message)}>
            <option value="">Selecciona un asunto</option>
            <option value="pregunta_general">Pregunta general</option>
            <option value="seguimiento_envio">Seguimiento de envío</option>
            <option value="problema_envio">Problema con un envío</option>
            <option value="quiero_ser_agente">Quiero ser agente</option>
            <option value="propuesta_b2b">Propuesta B2B / empresa</option>
            <option value="otro">Otro</option>
          </select>
        </Field>

        <Field label="Mensaje" error={errors.mensaje?.message} required>
          <textarea {...register('mensaje')} rows={5}
            placeholder="Cuéntanos tu consulta con el mayor detalle posible…"
            className={inputBase + ' resize-none'} style={iStyle(errors.mensaje?.message)} />
        </Field>

        <div className="flex flex-col gap-1">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input {...register('privacidad')} type="checkbox"
              className="w-4 h-4 mt-0.5 rounded accent-[#0EA5E9] cursor-pointer shrink-0" />
            <span className="text-[0.8125rem]" style={{ color: '#475569' }}>
              Acepto la{' '}
              <a href="#privacidad" style={{ color: '#0EA5E9' }}
                className="underline hover:opacity-80 transition-opacity duration-150">
                política de privacidad
              </a>{' '}
              y el tratamiento de mis datos.
            </span>
          </label>
          {errors.privacidad && (
            <p className="text-[0.75rem] ml-7" style={{ color: '#EE293B' }}>
              {errors.privacidad.message as string}
            </p>
          )}
        </div>

        <motion.button
          type="submit" disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 w-full rounded-full
                     py-3.5 font-semibold text-white text-[0.9375rem] cursor-pointer
                     disabled:opacity-60 disabled:cursor-not-allowed"
          style={{ backgroundColor: '#0EA5E9', minHeight: 52 }}
          whileHover={!isSubmitting ? { backgroundColor: '#0284C7' } : {}}
          whileTap={!isSubmitting ? { scale: 0.97 } : {}}
          transition={{ duration: 0.15 }}
        >
          {isSubmitting ? 'Enviando…' : 'Enviar mensaje'}
          {!isSubmitting && <Send className="w-4 h-4" strokeWidth={2.5} aria-hidden />}
        </motion.button>
      </form>
    </div>
  )
}

// ── Success card ───────────────────────────────────────────────────────────────

function SuccessCard({ type }: { type: 'cotizar' | 'contacto' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="rounded-2xl p-10 text-center flex flex-col items-center gap-5"
      style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2EAF2', boxShadow: '0 2px 12px rgba(0,49,79,0.06)' }}
    >
      <div className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ backgroundColor: 'rgba(22,163,74,0.1)' }}>
        <CheckCircle2 className="w-8 h-8" style={{ color: '#16A34A' }} strokeWidth={2} />
      </div>
      <div>
        <h3 className="font-bold text-xl mb-2"
          style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {type === 'cotizar' ? '¡Cotización recibida!' : '¡Mensaje enviado!'}
        </h3>
        <p className="text-[0.9375rem] leading-relaxed" style={{ color: '#64748B' }}>
          {type === 'cotizar'
            ? 'Recibirás tu presupuesto detallado en menos de 2 horas por email.'
            : 'Te responderemos en menos de 2 horas en horario laboral.'}
        </p>
      </div>
      <a href="https://wa.me/34600000000" target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-semibold rounded-full px-6 py-3
                   transition-opacity duration-200 hover:opacity-90"
        style={{
          backgroundColor: 'rgba(37,211,102,0.1)',
          border: '1px solid rgba(37,211,102,0.3)',
          color: '#25D366',
        }}
      >
        <MessageCircle className="w-4 h-4" strokeWidth={2} />
        ¿Urgente? Escríbenos por WhatsApp
      </a>
    </motion.div>
  )
}

// ── Sidebar ────────────────────────────────────────────────────────────────────

function Sidebar() {
  return (
    <div className="flex flex-col gap-5 lg:sticky lg:top-24">

      {/* WhatsApp CTA */}
      <motion.div
        className="rounded-2xl p-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #00314F 0%, #041830 100%)', border: '1px solid rgba(14,165,233,0.15)' }}
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="absolute top-0 right-0 w-40 h-40 pointer-events-none" aria-hidden
          style={{ background: 'radial-gradient(ellipse at top right, rgba(14,165,233,0.12) 0%, transparent 65%)' }} />
        <div className="relative">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
            style={{ backgroundColor: 'rgba(37,211,102,0.15)' }}>
            <MessageCircle className="w-5 h-5" style={{ color: '#25D366' }} strokeWidth={2} />
          </div>
          <h3 className="font-bold text-base text-white mb-1"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            ¿Prefieres WhatsApp?
          </h3>
          <p className="text-[0.8125rem] mb-4" style={{ color: '#94A3B8' }}>
            Un asesor real te responde en minutos. Sin bots, sin esperas.
          </p>
          <a href="https://wa.me/34600000000" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 w-full justify-center font-semibold
                       rounded-full py-3 text-[0.875rem] transition-opacity duration-200 hover:opacity-90"
            style={{ backgroundColor: '#25D366', color: '#FFFFFF' }}
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2} />
            Abrir WhatsApp
          </a>
        </div>
      </motion.div>

      {/* Office hours */}
      <motion.div
        className="rounded-2xl p-6"
        style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2EAF2', boxShadow: '0 2px 8px rgba(0,49,79,0.06)' }}
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: 'rgba(14,165,233,0.1)' }}>
            <Clock className="w-4 h-4" style={{ color: '#0EA5E9' }} strokeWidth={2} />
          </div>
          <h3 className="font-semibold text-[0.9375rem]"
            style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Horario de atención
          </h3>
        </div>
        <div className="flex flex-col gap-2">
          {[
            { day: 'Lunes – Viernes', hours: '9:00 – 18:00' },
            { day: 'Sábados',         hours: '10:00 – 14:00' },
            { day: 'Domingos',        hours: 'WhatsApp 24/7'  },
          ].map(row => (
            <div key={row.day} className="flex justify-between items-center text-[0.8125rem]">
              <span style={{ color: '#475569' }}>{row.day}</span>
              <span className="font-medium" style={{ color: '#00314F' }}>{row.hours}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 flex items-center gap-1.5" style={{ borderTop: '1px solid #E8F1F8' }}>
          <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: '#16A34A' }} aria-hidden />
          <p className="text-[0.78rem]" style={{ color: '#16A34A' }}>
            Respondemos en &lt; 2h en horario laboral
          </p>
        </div>
      </motion.div>

      {/* Next steps */}
      <motion.div
        className="rounded-2xl p-6"
        style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2EAF2', boxShadow: '0 2px 8px rgba(0,49,79,0.06)' }}
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
      >
        <h3 className="font-semibold text-[0.9375rem] mb-4"
          style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          ¿Qué pasa después?
        </h3>
        {[
          'Recibimos tu solicitud al instante',
          'Te enviamos precio cerrado por email',
          'Confirmas y coordinamos recogida',
          'Tu familia recibe el paquete en casa',
        ].map((text, i) => (
          <div key={text} className="flex items-start gap-3 mb-3 last:mb-0">
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center text-[0.65rem] font-bold shrink-0 mt-0.5"
              style={{ backgroundColor: 'rgba(14,165,233,0.1)', color: '#0EA5E9' }}
            >
              {i + 1}
            </span>
            <span className="text-[0.8125rem] leading-snug" style={{ color: '#475569' }}>{text}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

// ── Channels section ───────────────────────────────────────────────────────────

const CHANNELS = [
  {
    Icon:      MessageCircle,
    iconColor: '#25D366',
    iconBg:    'rgba(37,211,102,0.12)',
    title:     'WhatsApp',
    desc:      'El canal más rápido. Un asesor real te responde en minutos. Sin bots ni esperas.',
    cta:       'Abrir chat',
    href:      'https://wa.me/34600000000',
    external:  true,
  },
  {
    Icon:      Mail,
    iconColor: '#0EA5E9',
    iconBg:    'rgba(14,165,233,0.12)',
    title:     'Email',
    desc:      'Para consultas detalladas. Respuesta garantizada en menos de 2 horas laborales.',
    cta:       'hola@topaquete.com',
    href:      'mailto:hola@topaquete.com',
    external:  false,
  },
  {
    Icon:      Phone,
    iconColor: '#A78BFA',
    iconBg:    'rgba(167,139,250,0.12)',
    title:     'Teléfono',
    desc:      'Llámanos de lunes a viernes de 9:00 a 18:00. Atención en español.',
    cta:       '+34 600 000 000',
    href:      'tel:+34600000000',
    external:  false,
  },
] as const

function ChannelsSection() {
  return (
    <section className="relative py-20 overflow-hidden" style={{ backgroundColor: '#020B18' }}>
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(14,165,233,0.07) 0%, transparent 65%)' }} />
        <svg className="absolute inset-0 w-full h-full opacity-[0.025]">
          <defs>
            <pattern id="ct-ch-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ct-ch-dots)" />
        </svg>
        <div className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, rgba(14,165,233,0.12), transparent)' }} />
        <div className="absolute inset-x-0 bottom-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, rgba(14,165,233,0.12), transparent)' }} />
      </div>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="text-[0.68rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}>
            CANALES DE CONTACTO
          </span>
          <h2 className="font-bold"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', color: '#FFFFFF', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Elige cómo hablar{' '}
            <span style={{ color: '#0EA5E9' }}>con nosotros</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CHANNELS.map((ch, i) => (
            <motion.div key={ch.title}
              className="rounded-2xl p-6 flex flex-col"
              style={{ backgroundColor: '#0A1628', border: '1px solid #1E3A5F' }}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(14,165,233,0.1)', transition: { type: 'spring', stiffness: 350, damping: 22 } }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 shrink-0"
                style={{ backgroundColor: ch.iconBg }}>
                <ch.Icon className="w-5 h-5" style={{ color: ch.iconColor }} strokeWidth={2} />
              </div>
              <h3 className="font-bold text-base text-white mb-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {ch.title}
              </h3>
              <p className="text-[0.8125rem] leading-relaxed flex-1 mb-5" style={{ color: '#94A3B8' }}>
                {ch.desc}
              </p>
              <a href={ch.href}
                target={ch.external ? '_blank' : undefined}
                rel={ch.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold
                           transition-opacity duration-200 hover:opacity-70"
                style={{ color: ch.iconColor }}
              >
                {ch.cta}
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── FAQ section ────────────────────────────────────────────────────────────────

function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section className="relative py-20 overflow-hidden" style={{ backgroundColor: '#F0F4F8' }}>
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="ct-faq-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#CBD5E1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ct-faq-dots)" />
        </svg>
        <div className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #D6E2EC, transparent)' }} />
      </div>

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div className="text-center mb-10"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="text-[0.68rem] font-bold tracking-[0.18em] uppercase block mb-4"
            style={{ color: '#0EA5E9' }}>
            PREGUNTAS FRECUENTES
          </span>
          <h2 className="font-bold"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.25rem)', color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Lo que más nos{' '}
            <span style={{ color: '#0EA5E9' }}>preguntan</span>
          </h2>
        </motion.div>

        <div role="list">
          {FAQS.map((faq, i) => {
            const isOpen = activeIndex === i
            return (
              <motion.div key={faq.q} role="listitem"
                className="bg-white rounded-2xl overflow-hidden mb-3"
                style={{ border: '1px solid #E8F1F8' }}
                initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: EASE }}
              >
                <button
                  className="flex items-center justify-between w-full p-5 sm:p-6 text-left
                             transition-colors duration-150 cursor-pointer"
                  style={{ backgroundColor: isOpen ? '#F8FAFC' : 'transparent' }}
                  onClick={() => setActiveIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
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
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="text-[0.875rem] leading-relaxed px-5 sm:px-6 pb-5 sm:pb-6"
                        style={{ color: '#475569' }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        <motion.p className="text-center text-[0.875rem] mt-8" style={{ color: '#475569' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
        >
          ¿No encuentras lo que buscas?{' '}
          <a href="https://wa.me/34600000000" target="_blank" rel="noopener noreferrer"
            className="font-medium hover:opacity-70 transition-opacity duration-200"
            style={{ color: '#0EA5E9' }}>
            Escríbenos por WhatsApp →
          </a>
        </motion.p>
      </div>
    </section>
  )
}
