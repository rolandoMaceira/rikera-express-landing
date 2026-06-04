import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import type { Components } from 'react-markdown'
import {
  Clock, User, Calendar, ChevronRight,
  MessageCircle, Package, Share2, ExternalLink,
  Link2, BookOpen, ArrowRight,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useBlogPost, useRelatedPosts, useBlogCategorias } from '../hooks/useBlog'
import type { BlogPost as Post, BlogCategoria } from '../hooks/useBlog'

const EASE = [0.25, 0.46, 0.45, 0.94] as const

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('es-ES', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

function catColor(nombre: string, categorias: BlogCategoria[]) {
  return categorias.find(c => c.nombre === nombre)?.color ?? '#0EA5E9'
}

function extractHeadings(md: string): { text: string; id: string }[] {
  return (md.match(/^##\s+(.+)$/gm) ?? []).map(line => {
    const text = line.replace(/^##\s+/, '')
    const id   = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
    return { text, id }
  })
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function BlogPost() {
  const { slug = '' } = useParams<{ slug: string }>()
  const { post, loading, error } = useBlogPost(slug)
  const { categorias }           = useBlogCategorias()

  if (loading) return <LoadingPage />
  if (error || !post) return <NotFoundPage />

  const color    = catColor(post.categoria, categorias)
  const headings = extractHeadings(post.contenido)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F4F8' }}>
      <Navbar />
      <ArticleHero post={post} color={color} />
      <ArticleContent post={post} headings={headings} />
      <RelatedSection categoria={post.categoria} excludeSlug={post.slug} categorias={categorias} />
      <BottomCTA />
      <Footer />
    </div>
  )
}

// ── Loading / not-found states ─────────────────────────────────────────────────

function LoadingPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F4F8' }}>
      <Navbar />
      <div className="pt-24 pb-16 max-w-3xl mx-auto px-5 animate-pulse">
        <div className="h-5 w-32 bg-slate-200 rounded mb-8 mx-auto" />
        <div className="h-10 bg-slate-200 rounded mb-4 max-w-xl mx-auto" />
        <div className="h-10 w-3/4 bg-slate-200 rounded mb-8 mx-auto" />
        <div className="h-80 bg-slate-200 rounded-2xl mt-10" />
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center" style={{ backgroundColor: '#F0F4F8' }}>
      <Navbar />
      <div className="text-center px-5 mt-24">
        <BookOpen className="w-16 h-16 mx-auto mb-6" style={{ color: '#CBD5E1' }} strokeWidth={1.5} />
        <h1 className="font-bold text-2xl mb-3" style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Artículo no encontrado
        </h1>
        <p className="mb-8 text-[0.9375rem]" style={{ color: '#64748B' }}>
          El artículo que buscas no existe o ha sido eliminado.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-semibold rounded-full px-6 py-3
                     text-white transition-opacity duration-200 hover:opacity-90"
          style={{ backgroundColor: '#0EA5E9' }}
        >
          Ver todos los artículos
          <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
        </Link>
      </div>
    </div>
  )
}

// ── Article hero ───────────────────────────────────────────────────────────────

function ArticleHero({ post, color }: { post: Post; color: string }) {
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
          style={{ background: 'radial-gradient(ellipse at 50% 90%, rgba(14,165,233,0.08) 0%, transparent 65%)' }} />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" aria-hidden>
          <defs>
            <pattern id="bp-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bp-dots)" />
        </svg>
      </div>

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        {/* Breadcrumb */}
        <motion.nav
          className="flex items-center justify-center gap-1 text-[0.72rem] text-slate-500 mb-4 flex-wrap"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <Link to="/" className="hover:text-[#0EA5E9] transition-colors duration-150">Inicio</Link>
          <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
          <Link to="/blog" className="hover:text-[#0EA5E9] transition-colors duration-150">Blog</Link>
          <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />
          <span className="text-slate-400 truncate max-w-[200px]">{post.titulo}</span>
        </motion.nav>

        {/* Category badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
        >
          <span
            className="inline-block text-[0.7rem] font-semibold rounded-full px-3 py-1.5 mb-5"
            style={{ color, backgroundColor: `${color}18`, border: `1px solid ${color}30` }}
          >
            {post.categoria}
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="font-bold leading-snug tracking-tight text-white"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 'clamp(1.75rem, 4.5vw, 3rem)',
            maxWidth: 760,
            margin: '0 auto',
          }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.13, ease: EASE }}
        >
          {post.titulo}
        </motion.h1>

        {/* Meta row */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 text-[0.8125rem]"
          style={{ color: '#94A3B8' }}
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
        >
          <span className="flex items-center gap-1.5">
            <User className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden />
            {post.autor}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden />
            {post.tiempo_lectura} min lectura
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden />
            {formatDate(post.created_at)}
          </span>
        </motion.div>

        {/* Cover image */}
        {post.imagen_url && (
          <motion.div
            className="mt-10 overflow-hidden rounded-2xl"
            style={{ maxHeight: 420 }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
          >
            <img
              src={post.imagen_url}
              alt={post.titulo}
              loading="eager"
              className="w-full object-cover"
              style={{ maxHeight: 420 }}
            />
          </motion.div>
        )}
      </div>
    </section>
  )
}

// ── Article content (2 col) ────────────────────────────────────────────────────

function ArticleContent({ post, headings }: { post: Post; headings: { text: string; id: string }[] }) {
  return (
    <section className="py-16" style={{ backgroundColor: '#F0F4F8' }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Article body */}
          <motion.div
            className="w-full lg:w-[65%]"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div
              className="rounded-2xl p-8 sm:p-10"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E8F1F8',
                boxShadow: '0 2px 12px rgba(0,49,79,0.06)',
              }}
            >
              <MarkdownContent content={post.contenido} />
              <ShareRow />
            </div>
          </motion.div>

          {/* Sidebar */}
          <div className="w-full lg:w-[35%]">
            <ArticleSidebar headings={headings} />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Markdown renderer ──────────────────────────────────────────────────────────

const mdComponents: Components = {
  h2({ children }) {
    const id = String(children).toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
    return (
      <h2 id={id} style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '1.375rem', marginTop: '2rem', marginBottom: '1rem', lineHeight: 1.3 }}>
        {children}
      </h2>
    )
  },
  h3({ children }) {
    const id = String(children).toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
    return (
      <h3 id={id} style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '1.125rem', marginTop: '1.5rem', marginBottom: '0.75rem', lineHeight: 1.4 }}>
        {children}
      </h3>
    )
  },
  p({ children }) {
    return (
      <p style={{ color: '#475569', lineHeight: 1.75, marginBottom: '1rem', fontSize: '0.9375rem' }}>
        {children}
      </p>
    )
  },
  ul({ children }) {
    return (
      <ul style={{ color: '#475569', marginLeft: '1.5rem', marginBottom: '1rem', lineHeight: 1.75, listStyleType: 'disc' }}>
        {children}
      </ul>
    )
  },
  ol({ children }) {
    return (
      <ol style={{ color: '#475569', marginLeft: '1.5rem', marginBottom: '1rem', lineHeight: 1.75, listStyleType: 'decimal' }}>
        {children}
      </ol>
    )
  },
  li({ children }) {
    return (
      <li style={{ marginBottom: '0.5rem', fontSize: '0.9375rem', color: '#475569' }}>
        {children}
      </li>
    )
  },
  strong({ children }) {
    return (
      <strong style={{ color: '#00314F', fontWeight: 600 }}>
        {children}
      </strong>
    )
  },
  a({ href, children }) {
    return (
      <a href={href} style={{ color: '#0EA5E9' }}
        className="hover:underline transition-colors duration-150"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  },
  blockquote({ children }) {
    return (
      <blockquote style={{
        borderLeft: '4px solid #0EA5E9',
        paddingLeft: '1rem',
        marginLeft: 0,
        marginTop: '1.5rem',
        marginBottom: '1.5rem',
        fontStyle: 'italic',
        color: '#64748B',
      }}>
        {children}
      </blockquote>
    )
  },
  code({ children, className }) {
    const isBlock = className?.includes('language-')
    if (isBlock) {
      return (
        <pre style={{ backgroundColor: '#F0F4F8', borderRadius: '0.75rem', padding: '1rem', overflowX: 'auto', marginBottom: '1rem' }}>
          <code style={{ fontFamily: 'monospace', fontSize: '0.875rem', color: '#00314F' }}>{children}</code>
        </pre>
      )
    }
    return (
      <code style={{ backgroundColor: '#F0F4F8', borderRadius: '0.25rem', padding: '0.125rem 0.375rem', fontFamily: 'monospace', fontSize: '0.875rem', color: '#00314F' }}>
        {children}
      </code>
    )
  },
  hr() {
    return <hr style={{ border: 'none', borderTop: '1px solid #E8F1F8', margin: '2rem 0' }} />
  },
}

function MarkdownContent({ content }: { content: string }) {
  return (
    <article style={{ maxWidth: '70ch' }}>
      <ReactMarkdown components={mdComponents}>{content}</ReactMarkdown>
    </article>
  )
}

// ── Share row ──────────────────────────────────────────────────────────────────

function ShareRow() {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const shareUrl = encodeURIComponent(window.location.href)
  const waUrl    = `https://wa.me/?text=${shareUrl}`
  const fbUrl    = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`

  return (
    <div
      className="flex flex-wrap items-center gap-3 mt-10 pt-8"
      style={{ borderTop: '1px solid #E8F1F8' }}
    >
      <span className="text-[0.8125rem]" style={{ color: '#94A3B8' }}>Compartir:</span>

      <a
        href={waUrl} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium rounded-full
                   px-4 py-2 transition-opacity duration-200 hover:opacity-80 cursor-pointer"
        style={{ backgroundColor: 'rgba(37,211,102,0.1)', color: '#25D366' }}
      >
        <MessageCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden />
        WhatsApp
      </a>

      <a
        href={fbUrl} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium rounded-full
                   px-4 py-2 transition-opacity duration-200 hover:opacity-80 cursor-pointer"
        style={{ backgroundColor: 'rgba(59,130,246,0.1)', color: '#2563EB' }}
      >
        <ExternalLink className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden />
        Facebook
      </a>

      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium rounded-full
                   px-4 py-2 transition-all duration-200 hover:opacity-80 cursor-pointer"
        style={{ backgroundColor: '#E8F1F8', color: copied ? '#16A34A' : '#00314F' }}
      >
        <Link2 className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden />
        {copied ? '¡Copiado!' : 'Copiar enlace'}
      </button>
    </div>
  )
}

// ── Sidebar ────────────────────────────────────────────────────────────────────

function ArticleSidebar({ headings }: { headings: { text: string; id: string }[] }) {
  return (
    <div className="flex flex-col gap-5 lg:sticky lg:top-24">

      {/* Quote CTA */}
      <motion.div
        className="rounded-2xl p-6"
        style={{ background: 'linear-gradient(135deg, #00314F 0%, #041830 100%)', border: '1px solid rgba(14,165,233,0.15)' }}
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, ease: EASE }}
      >
        <Package className="w-8 h-8 mb-3" style={{ color: 'rgba(255,255,255,0.6)' }} strokeWidth={2} aria-hidden />
        <h3 className="font-bold text-lg text-white mb-1"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          ¿Listo para enviar?
        </h3>
        <p className="text-[0.8125rem] mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
          Cotiza tu envío en minutos.
        </p>
        <Link
          to="/contacto"
          className="flex items-center justify-center gap-2 w-full rounded-full py-3
                     text-white font-semibold text-[0.875rem] transition-opacity duration-200
                     hover:opacity-90 cursor-pointer text-center"
          style={{ backgroundColor: '#EE293B' }}
        >
          Cotizar ahora →
        </Link>
      </motion.div>

      {/* WhatsApp card */}
      <motion.div
        className="rounded-2xl p-5"
        style={{
          backgroundColor: 'rgba(37,211,102,0.06)',
          border: '1px solid rgba(37,211,102,0.2)',
        }}
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
      >
        <MessageCircle className="w-6 h-6 mb-2" style={{ color: '#25D366' }} strokeWidth={2} aria-hidden />
        <h3 className="font-semibold text-[0.9375rem] mb-1"
          style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          ¿Tienes dudas?
        </h3>
        <p className="text-[0.8125rem] mb-3" style={{ color: '#64748B' }}>
          Escríbenos por WhatsApp
        </p>
        <a
          href="https://wa.me/34600000000"
          target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full rounded-full py-2.5
                     text-white text-[0.875rem] font-medium transition-opacity duration-200
                     hover:opacity-90 cursor-pointer"
          style={{ backgroundColor: '#25D366' }}
        >
          <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden />
          Abrir WhatsApp →
        </a>
      </motion.div>

      {/* Table of contents */}
      {headings.length > 0 && (
        <motion.div
          className="rounded-2xl p-5"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid #E8F1F8' }}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
        >
          <p className="font-semibold text-[0.875rem] mb-3"
            style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            En este artículo
          </p>
          <nav>
            <ul className="flex flex-col gap-0.5">
              {headings.map(h => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="block text-[0.78rem] py-1 transition-colors duration-150
                               hover:text-[#0EA5E9] cursor-pointer"
                    style={{ color: '#64748B' }}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>
      )}
    </div>
  )
}

// ── Related posts ──────────────────────────────────────────────────────────────

function RelatedSection({
  categoria, excludeSlug, categorias,
}: { categoria: string; excludeSlug: string; categorias: BlogCategoria[] }) {
  const { posts, loading } = useRelatedPosts(categoria, excludeSlug)

  if (!loading && posts.length === 0) return null

  return (
    <section className="py-16" style={{ backgroundColor: '#F0F4F8' }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, ease: EASE }}
        >
          <h2
            className="font-bold text-2xl mb-8"
            style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Artículos relacionados
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-2xl overflow-hidden animate-pulse"
                  style={{ backgroundColor: '#FFFFFF', border: '1px solid #E8F1F8' }}>
                  <div className="h-44 bg-slate-200" />
                  <div className="p-5 flex flex-col gap-3">
                    <div className="h-4 w-20 bg-slate-200 rounded-full" />
                    <div className="h-5 bg-slate-200 rounded" />
                    <div className="h-4 bg-slate-100 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post, i) => {
                const color = catColor(post.categoria, categorias)
                return (
                  <motion.div key={post.id}
                    initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: i * 0.06, ease: EASE }}
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group block rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer"
                      style={{ backgroundColor: '#FFFFFF', border: '1px solid #E8F1F8', boxShadow: '0 1px 6px rgba(0,49,79,0.05)' }}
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
                        <div className="overflow-hidden h-44">
                          <img
                            src={post.imagen_url}
                            alt={post.titulo}
                            loading="lazy"
                            className="w-full h-44 object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="p-5">
                        <span
                          className="inline-block text-[0.7rem] font-semibold rounded-full px-2.5 py-1"
                          style={{ backgroundColor: `${color}18`, color }}
                        >
                          {post.categoria}
                        </span>
                        <h3
                          className="font-semibold text-[0.9rem] mt-2 leading-snug line-clamp-2"
                          style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                        >
                          {post.titulo}
                        </h3>
                        <div className="flex justify-between items-center mt-4 pt-3"
                          style={{ borderTop: '1px solid #F0F4F8' }}>
                          <span className="flex items-center gap-1.5 text-[0.75rem]" style={{ color: '#94A3B8' }}>
                            <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden />
                            {post.tiempo_lectura} min
                          </span>
                          <span className="text-[0.75rem] font-medium" style={{ color: '#0EA5E9' }}>
                            Leer →
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

// ── Bottom CTA ─────────────────────────────────────────────────────────────────

function BottomCTA() {
  return (
    <section className="py-16" style={{ backgroundColor: '#020B18' }}>
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.55, ease: EASE }}
        >
          <h2
            className="font-bold text-white leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.25rem)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            ¿Listo para enviar a Cuba?
          </h2>
          <p className="mt-3 text-[0.9375rem]" style={{ color: '#94A3B8' }}>
            Precio cerrado garantizado. Sin registro, sin sorpresas.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 font-semibold rounded-full px-7 py-3.5
                         text-white transition-opacity duration-200 hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: '#EE293B' }}
            >
              Cotizar envío →
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-semibold rounded-full px-7 py-3.5
                         transition-colors duration-200 hover:bg-[#0EA5E9]/10 cursor-pointer"
              style={{ border: '1px solid rgba(14,165,233,0.4)', color: '#0EA5E9' }}
            >
              Ver todos los artículos
              <Share2 className="w-4 h-4" strokeWidth={2} aria-hidden />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
