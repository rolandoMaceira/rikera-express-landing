import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollNav } from '../../hooks/useScrollNav'
import {
  Share2, Camera, MessageCircle,
  MapPin, Phone, Mail, ChevronDown, Heart,
} from 'lucide-react'
import logoFull from '../../assets/photo_5134501732015606800_y.jpg'

// ── Constants ────────────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const

type FooterLink = { label: string; to?: string; hash?: string; href?: string }

const SERVICIOS: FooterLink[] = [
  { label: 'Envío de paquetes',     to:   '/servicios/envio-paquetes'    },
  { label: 'Envío de medicamentos', to:   '/servicios/envio-medicamentos' },
  { label: 'Servicio para agentes', to:   '/servicios/agentes'           },
  { label: 'Empresas B2B',          to:   '/servicios/empresas'          },
  { label: 'Rastrear mi paquete',   hash: 'tracking'                     },
]

const COMPANIA: FooterLink[] = [
  { label: 'Cómo funciona',  to:   '/como-funciona'  },
  { label: 'Destinos',       to:   '/destinos'       },
  { label: 'Sobre nosotros', to:   '/sobre-nosotros'  },
  { label: 'Blog',           to:   '/blog'           },
  { label: 'Contacto',       to:   '/contacto'       },
]

const LEGAL = [
  { label: 'Política de privacidad', href: '#privacidad' },
  { label: 'Términos de uso',        href: '#terminos'   },
  { label: 'Cookies',                href: '#cookies'    },
]

interface SocialItem {
  id:       string
  Icon:     typeof Share2
  href:     string
  hoverCls: string
}

const SOCIALS: SocialItem[] = [
  { id: 'fb', Icon: Share2,        href: '#', hoverCls: 'hover:border-[#0EA5E9] hover:text-[#0EA5E9]' },
  { id: 'ig', Icon: Camera,        href: '#', hoverCls: 'hover:border-[#0EA5E9] hover:text-[#0EA5E9]' },
  { id: 'wa', Icon: MessageCircle, href: 'https://wa.me/34600000000', hoverCls: 'hover:border-[#25D366] hover:text-[#25D366]' },
]

// ── BrandColumn ──────────────────────────────────────────────
function BrandColumn() {
  return (
    <div>
      {/* Logo */}
      <img
        src={logoFull}
        alt="ToPaquete"
        className="h-10 w-auto object-contain"
      />

      {/* Tagline */}
      <p
        className="text-sm mt-3 leading-relaxed"
        style={{ color: '#94A3B8', maxWidth: 240 }}
      >
        Conectando familias entre España y Cuba.
      </p>

      {/* Social icons */}
      <div className="flex gap-3 mt-6">
        {SOCIALS.map(({ id, Icon, href, hoverCls }) => (
          <a
            key={id}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className={`w-9 h-9 rounded-full flex items-center justify-center
                        border border-[#1E3A5F] text-slate-500
                        transition-all duration-200 ${hoverCls}`}
            style={{ backgroundColor: '#0A1628' }}
          >
            <Icon className="w-4 h-4" strokeWidth={2} />
          </a>
        ))}
      </div>

      {/* Phone hint */}
      <p className="text-xs mt-2.5" style={{ color: '#475569' }}>
        +34 600 000 000
      </p>
    </div>
  )
}

// ── NavColumn (with mobile accordion) ────────────────────────
interface NavColProps {
  title:    string
  links:    FooterLink[]
  isOpen:   boolean
  onToggle: () => void
  onHash:   (id: string) => void
}

function NavColumn({ title, links, isOpen, onToggle, onHash }: NavColProps) {
  const linkCls = 'text-sm text-slate-400 hover:text-[#0EA5E9] transition-colors duration-200'
  const linkList = (
    <ul className="flex flex-col gap-2.5 mt-4">
      {links.map(link => (
        <li key={link.label}>
          {link.to ? (
            <Link to={link.to} className={linkCls}>{link.label}</Link>
          ) : link.hash ? (
            <button onClick={() => onHash(link.hash!)} className={linkCls + ' cursor-pointer'}>{link.label}</button>
          ) : (
            <a href={link.href} className={linkCls}>{link.label}</a>
          )}
        </li>
      ))}
    </ul>
  )

  return (
    <div>
      {/* Column title — acts as accordion trigger on mobile */}
      <button
        className="flex items-center justify-between w-full text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span
          className="text-sm font-semibold"
          style={{ color: '#FFFFFF', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {title}
        </span>
        <motion.div
          className="md:hidden"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <ChevronDown className="w-4 h-4" style={{ color: '#64748B' }} strokeWidth={2} />
        </motion.div>
      </button>

      {/* Mobile — animated accordion */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="overflow-hidden md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {linkList}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop — always visible */}
      <div className="hidden md:block">{linkList}</div>
    </div>
  )
}

// ── ContactColumn (with mobile accordion) ────────────────────
interface ContactColProps {
  isOpen:   boolean
  onToggle: () => void
}

function ContactColumn({ isOpen, onToggle }: ContactColProps) {
  const content = (
    <div className="flex flex-col gap-3 mt-4">
      <div className="flex items-start gap-2.5">
        <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={2} />
        <span className="text-sm" style={{ color: '#94A3B8' }}>Madrid, España</span>
      </div>
      <div className="flex items-start gap-2.5">
        <Phone className="w-4 h-4 mt-0.5 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={2} />
        <span className="text-sm" style={{ color: '#94A3B8' }}>+34 600 000 000</span>
      </div>
      <div className="flex items-start gap-2.5">
        <Mail className="w-4 h-4 mt-0.5 shrink-0" style={{ color: '#0EA5E9' }} strokeWidth={2} />
        <span className="text-sm" style={{ color: '#94A3B8' }}>hola@topaquete.com</span>
      </div>
      <a
        href="https://wa.me/34600000000"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-2.5 hover:opacity-80 transition-opacity duration-200"
      >
        <MessageCircle
          className="w-4 h-4 mt-0.5 shrink-0"
          style={{ color: '#25D366' }}
          strokeWidth={2}
        />
        <span className="text-sm font-medium" style={{ color: '#25D366' }}>
          WhatsApp 24/7
        </span>
      </a>
    </div>
  )

  return (
    <div>
      <button
        className="flex items-center justify-between w-full text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span
          className="text-sm font-semibold"
          style={{ color: '#FFFFFF', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Contacto
        </span>
        <motion.div
          className="md:hidden"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <ChevronDown className="w-4 h-4" style={{ color: '#64748B' }} strokeWidth={2} />
        </motion.div>
      </button>

      {/* Mobile accordion */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="overflow-hidden md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop — always visible */}
      <div className="hidden md:block">{content}</div>
    </div>
  )
}

// ── BottomBar ─────────────────────────────────────────────────
function BottomBar() {
  return (
    <div style={{ backgroundColor: '#010810', borderTop: '1px solid #1E3A5F' }}>
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">

          {/* Copyright */}
          <p
            className="text-xs text-center md:text-left"
            style={{ color: '#475569' }}
          >
            © 2026 To Paquete Logística. Todos los derechos reservados.
          </p>

          {/* Heart */}
          <div
            className="flex items-center gap-1 text-xs shrink-0"
            style={{ color: '#475569' }}
          >
            Hecho con
            <Heart
              className="w-3.5 h-3.5 mx-0.5"
              style={{ color: '#EE293B' }}
              fill="#EE293B"
              strokeWidth={0}
            />
            para las familias cubanas
          </div>

          {/* Legal links */}
          <div className="flex flex-wrap justify-center md:justify-end gap-3 md:gap-4">
            {LEGAL.map(item => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs text-slate-600 hover:text-slate-400
                           transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Footer ────────────────────────────────────────────────────
export default function Footer() {
  const [open, setOpen] = useState({
    servicios: false,
    compania:  false,
    contacto:  false,
  })
  const scrollTo = useScrollNav()

  const toggle = (key: keyof typeof open) =>
    setOpen(prev => ({ ...prev, [key]: !prev[key] }))

  return (
    <footer style={{ backgroundColor: '#020B18', borderTop: '1px solid rgba(14,165,233,0.1)' }}>
      {/* ── Main columns ──────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">

          {/* Col 1 — Brand (never collapses) */}
          <BrandColumn />

          {/* Col 2 — Servicios */}
          <NavColumn
            title="Servicios"
            links={SERVICIOS}
            isOpen={open.servicios}
            onToggle={() => toggle('servicios')}
            onHash={scrollTo}
          />

          {/* Col 3 — Compañía */}
          <NavColumn
            title="Compañía"
            links={COMPANIA}
            isOpen={open.compania}
            onToggle={() => toggle('compania')}
            onHash={scrollTo}
          />

          {/* Col 4 — Contacto */}
          <ContactColumn
            isOpen={open.contacto}
            onToggle={() => toggle('contacto')}
          />
        </div>
      </div>

      {/* ── Bottom bar ────────────────────────────────────────── */}
      <BottomBar />
    </footer>
  )
}
