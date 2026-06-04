import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Clock, User, Calendar, ArrowRight,
  Mail, BookOpen, ChevronRight,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useBlogPosts, useBlogCategorias } from '../hooks/useBlog'
import type { BlogPost, BlogCategoria } from '../hooks/useBlog'

const EASE = [0.25, 0.46, 0.45, 0.94] as const

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('es-ES', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

function categoryColor(nombre: string, categorias: BlogCategoria[]) {
  return categorias.find(c => c.nombre === nombre)?.color ?? '#0EA5E9'
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function Blog() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F4F8' }}>
      <Navbar />
      <HeroSection />
      <BlogContent />
      <NewsletterCTA />
      <Footer />
    </div>
  )
}

// ── Hero ───────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="relative overflow-hidden flex flex-col justify-center"
      style={{
        background:    'linear-gradient(108deg, #020B18 0%, #041830 50%, #061C3D 100%)',
        minHeight:     320,
        paddingTop:    100,
        paddingBottom: 56,
      }}
    >
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 80%, rgba(14,165,233,0.09) 0%, transparent 65%)' }} />
        <div className="absolute -top-40 -right-60 w-[600px] h-[600px] rounded-full opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)' }} />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" aria-hidden>
          <defs>
            <pattern id="bl-hero-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bl-hero-dots)" />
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
          <span className="text-slate-400">Blog</span>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
        >
          <span
            className="inline-block text-[0.68rem] font-bold tracking-[0.18em] uppercase px-3 py-1.5 rounded-full mb-5"
            style={{ color: '#0EA5E9', backgroundColor: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.2)' }}
          >
            BLOG &amp; GUÍAS
          </span>
        </motion.div>

        <motion.h1
          className="font-bold leading-[1.06] tracking-tight"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.13, ease: EASE }}
        >
          <span className="block text-white" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            Todo sobre envíos
          </span>
          <span className="block" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', color: '#0EA5E9' }}>
            a Cuba
          </span>
        </motion.h1>

        <motion.p
          className="text-[1rem] leading-relaxed mt-4 mx-auto"
          style={{ color: '#94A3B8', maxWidth: 520 }}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
        >
          Guías, consejos y noticias para que tus envíos sean más fáciles y seguros.
        </motion.p>
      </div>
    </section>
  )
}

// ── Blog content (data + state) ────────────────────────────────────────────────

function BlogContent() {
  const { posts, loading }   = useBlogPosts()
  const { categorias }       = useBlogCategorias()
  const [selected, setSelected] = useState<string | null>(null)

  const featured     = posts.find(p => p.destacado) ?? null
  const gridPosts    = posts.filter(p => p.id !== featured?.id)
  const filteredGrid = selected
    ? gridPosts.filter(p => p.categoria === selected)
    : gridPosts

  const getColor = (nombre: string) => categoryColor(nombre, categorias)

  return (
    <>
      <FeaturedSection featured={featured} loading={loading} getColor={getColor} />
      <FilterGridSection
        posts={filteredGrid}
        loading={loading}
        categorias={categorias}
        selected={selected}
        onSelect={setSelected}
        getColor={getColor}
      />
    </>
  )
}

// ── Featured section ───────────────────────────────────────────────────────────

interface FeaturedProps {
  featured: BlogPost | null
  loading:  boolean
  getColor: (nombre: string) => string
}

function FeaturedSection({ featured, loading, getColor }: FeaturedProps) {
  return (
    <section className="py-12" style={{ backgroundColor: '#F0F4F8' }}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, ease: EASE }}
        >
          {loading ? (
            <FeaturedSkeleton />
          ) : featured ? (
            <FeaturedCard post={featured} getColor={getColor} />
          ) : null}
        </motion.div>
      </div>
    </section>
  )
}

function FeaturedCard({ post, getColor }: { post: BlogPost; getColor: (n: string) => string }) {
  const color = getColor(post.categoria)
  return (
    <div
      className="rounded-3xl overflow-hidden shadow-md"
      style={{ backgroundColor: '#FFFFFF', border: '1px solid #E8F1F8' }}
    >
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="md:w-1/2 shrink-0">
          <img
            src={post.imagen_url ?? ''}
            alt={post.titulo}
            loading="lazy"
            className="w-full object-cover h-64 md:h-full"
            style={{ minHeight: 280 }}
          />
        </div>

        {/* Content */}
        <div className="md:w-1/2 p-8 sm:p-10 flex flex-col justify-center">
          <span
            className="inline-block text-[0.72rem] font-semibold rounded-full px-3 py-1 w-fit"
            style={{ backgroundColor: `${color}18`, color }}
          >
            {post.categoria}
          </span>

          <h2
            className="font-bold text-xl sm:text-2xl mt-3 leading-snug"
            style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {post.titulo}
          </h2>

          <p className="text-[0.875rem] leading-relaxed mt-3" style={{ color: '#64748B' }}>
            {post.resumen}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-6 text-[0.75rem]" style={{ color: '#94A3B8' }}>
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden />
              {post.autor}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden />
              {post.tiempo_lectura} min lectura
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden />
              {formatDate(post.created_at)}
            </span>
          </div>

          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 mt-6 self-start text-white font-semibold
                       text-[0.875rem] rounded-full px-6 py-2.5 transition-opacity duration-200
                       hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: '#EE293B' }}
          >
            Leer artículo
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  )
}

function FeaturedSkeleton() {
  return (
    <div className="rounded-3xl overflow-hidden animate-pulse" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E8F1F8' }}>
      <div className="flex flex-col md:flex-row">
        <div className="md:w-1/2 h-64 md:h-80 bg-slate-200" />
        <div className="md:w-1/2 p-10 flex flex-col gap-4 justify-center">
          <div className="h-5 w-28 bg-slate-200 rounded-full" />
          <div className="h-7 bg-slate-200 rounded" />
          <div className="h-7 w-4/5 bg-slate-200 rounded" />
          <div className="h-4 bg-slate-100 rounded" />
          <div className="h-4 w-3/4 bg-slate-100 rounded" />
          <div className="flex gap-4 mt-2">
            <div className="h-3 w-20 bg-slate-200 rounded" />
            <div className="h-3 w-16 bg-slate-200 rounded" />
          </div>
          <div className="h-10 w-36 bg-slate-200 rounded-full mt-2" />
        </div>
      </div>
    </div>
  )
}

// ── Filter + Grid section ──────────────────────────────────────────────────────

interface FilterGridProps {
  posts:      BlogPost[]
  loading:    boolean
  categorias: BlogCategoria[]
  selected:   string | null
  onSelect:   (cat: string | null) => void
  getColor:   (nombre: string) => string
}

function FilterGridSection({ posts, loading, categorias, selected, onSelect, getColor }: FilterGridProps) {
  return (
    <section className="py-8 pb-20" style={{ backgroundColor: '#F0F4F8' }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        {/* Category pills */}
        <div className="overflow-x-auto pb-2 -mx-5 px-5 sm:-mx-8 sm:px-8">
          <div className="flex gap-2 flex-nowrap sm:flex-wrap mb-8 min-w-max sm:min-w-0">
            <FilterPill
              label="Todos"
              active={selected === null}
              color="#0EA5E9"
              onClick={() => onSelect(null)}
            />
            {categorias.map(cat => (
              <FilterPill
                key={cat.id}
                label={cat.nombre}
                active={selected === cat.nombre}
                color={cat.color}
                onClick={() => onSelect(selected === cat.nombre ? null : cat.nombre)}
              />
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : posts.length === 0 ? (
          <EmptyState onReset={() => onSelect(null)} />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={selected ?? 'all'}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              {posts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06, ease: EASE }}
                >
                  <PostCard post={post} getColor={getColor} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  )
}

function FilterPill({
  label, active, color, onClick,
}: { label: string; active: boolean; color: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="text-[0.8125rem] font-medium rounded-full px-4 py-1.5 whitespace-nowrap
                 transition-all duration-200 cursor-pointer"
      style={
        active
          ? { backgroundColor: color, color: '#FFFFFF', border: `1px solid ${color}` }
          : { backgroundColor: '#FFFFFF', color: '#64748B', border: '1px solid #D6E2EC' }
      }
    >
      {label}
    </button>
  )
}

function PostCard({ post, getColor }: { post: BlogPost; getColor: (n: string) => string }) {
  const color = getColor(post.categoria)
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer
                 hover:shadow-md"
      style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid #E8F1F8',
        boxShadow: '0 1px 6px rgba(0,49,79,0.05)',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(14,165,233,0.3)'
        ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = '#E8F1F8'
        ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
      }}
    >
      {post.imagen_url && (
        <div className="overflow-hidden h-48">
          <img
            src={post.imagen_url}
            alt={post.titulo}
            loading="lazy"
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-6">
        <span
          className="inline-block text-[0.7rem] font-semibold rounded-full px-2.5 py-1"
          style={{ backgroundColor: `${color}18`, color }}
        >
          {post.categoria}
        </span>

        <h3
          className="font-semibold text-[0.9375rem] mt-2 leading-snug line-clamp-2"
          style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {post.titulo}
        </h3>

        <p className="text-[0.8125rem] mt-2 leading-relaxed line-clamp-2" style={{ color: '#64748B' }}>
          {post.resumen}
        </p>

        <div
          className="flex justify-between items-center mt-4 pt-4"
          style={{ borderTop: '1px solid #F0F4F8' }}
        >
          <span className="flex items-center gap-1.5 text-[0.75rem]" style={{ color: '#94A3B8' }}>
            <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden />
            {post.tiempo_lectura} min
          </span>
          <span
            className="text-[0.75rem] font-medium transition-colors duration-200 group-hover:opacity-70"
            style={{ color: '#0EA5E9' }}
          >
            Leer →
          </span>
        </div>
      </div>
    </Link>
  )
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden animate-pulse" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E8F1F8' }}>
      <div className="h-48 bg-slate-200" />
      <div className="p-6 flex flex-col gap-3">
        <div className="h-4 w-20 bg-slate-200 rounded-full" />
        <div className="h-5 bg-slate-200 rounded" />
        <div className="h-5 w-3/4 bg-slate-200 rounded" />
        <div className="h-4 bg-slate-100 rounded" />
        <div className="h-4 w-5/6 bg-slate-100 rounded" />
        <div className="flex justify-between mt-2 pt-4" style={{ borderTop: '1px solid #F0F4F8' }}>
          <div className="h-3 w-16 bg-slate-200 rounded" />
          <div className="h-3 w-10 bg-slate-200 rounded" />
        </div>
      </div>
    </div>
  )
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="py-20 text-center">
      <BookOpen className="w-12 h-12 mx-auto mb-4" style={{ color: '#CBD5E1' }} strokeWidth={1.5} aria-hidden />
      <p className="text-[0.9375rem] mb-3" style={{ color: '#94A3B8' }}>
        No hay artículos en esta categoría
      </p>
      <button
        onClick={onReset}
        className="text-[0.875rem] font-medium transition-opacity duration-200 hover:opacity-70 cursor-pointer"
        style={{ color: '#0EA5E9' }}
      >
        Ver todos →
      </button>
    </div>
  )
}

// ── Newsletter CTA ─────────────────────────────────────────────────────────────

function NewsletterCTA() {
  const [email, setEmail]       = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    // TODO: insert into Supabase newsletter_suscriptores
    setSubscribed(true)
  }

  return (
    <section className="py-16" style={{ backgroundColor: '#020B18' }}>
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div
          className="rounded-3xl px-8 py-12 text-center"
          style={{
            background: 'linear-gradient(135deg, #041830 0%, #061C3D 100%)',
            border: '1px solid rgba(14,165,233,0.15)',
          }}
          initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.55, ease: EASE }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto"
            style={{ backgroundColor: 'rgba(14,165,233,0.1)' }}
          >
            <Mail className="w-7 h-7" style={{ color: '#0EA5E9' }} strokeWidth={2} aria-hidden />
          </div>

          <h2
            className="font-bold mt-6 leading-tight"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="text-white">Recibe nuestras guías </span>
            <span style={{ color: '#0EA5E9' }}>en tu email</span>
          </h2>

          <p className="mt-3 text-[0.9375rem] leading-relaxed" style={{ color: '#94A3B8' }}>
            Sin spam. Solo artículos útiles sobre envíos a Cuba cuando los publiquemos.
          </p>

          {subscribed ? (
            <motion.p
              className="mt-8 font-semibold text-[0.9375rem]"
              style={{ color: '#16A34A' }}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            >
              ¡Suscrito! Te avisaremos con cada nuevo artículo.
            </motion.p>
          ) : (
            <>
              <form
                onSubmit={handleSubmit}
                className="flex gap-2 mt-8 max-w-md mx-auto p-2 rounded-2xl"
                style={{ backgroundColor: '#020B18', border: '1px solid #1E3A5F' }}
              >
                <label htmlFor="nl-email" className="sr-only">Tu email</label>
                <input
                  id="nl-email"
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="flex-1 bg-transparent px-4 py-3 text-[0.875rem] text-white
                             placeholder-slate-500 outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl px-5 py-3 text-white font-semibold
                             text-[0.875rem] transition-opacity duration-200 hover:opacity-90 cursor-pointer"
                  style={{ backgroundColor: '#EE293B' }}
                >
                  Suscribirme →
                </button>
              </form>

              <p className="mt-3 text-[0.75rem]" style={{ color: '#475569' }}>
                Sin spam · Cancela cuando quieras
              </p>
            </>
          )}
        </motion.div>
      </div>
    </section>
  )
}
