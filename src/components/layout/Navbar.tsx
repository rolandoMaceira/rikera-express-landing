import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Package, Phone, MapPin, ChevronRight, LogOut, User as UserIcon } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useScrollNav } from '../../hooks/useScrollNav'
import AuthModal from '../shared/AuthModal'
import logoFull from '../../assets/photo_5134501732015606800_y.jpg'

const NAV_LINKS: { label: string; to?: string; hash?: string }[] = [
  { label: 'Envío de paquetes',     to:   '/servicios/envio-paquetes'    },
  { label: 'Envío de medicamentos', to:   '/servicios/envio-medicamentos' },
  { label: 'Cómo funciona',         to:   '/como-funciona'               },
  { label: 'Rastrear',              hash: 'tracking'                     },
]

const TOPBAR_H  = 36
const MAINNAV_H = 66

function userInitials(user: { email?: string | null; user_metadata?: { full_name?: string } }) {
  const name = user.user_metadata?.full_name
  if (name) {
    const parts = name.trim().split(' ')
    return parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : parts[0].slice(0, 2).toUpperCase()
  }
  return (user.email ?? 'U').slice(0, 2).toUpperCase()
}

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [authOpen,   setAuthOpen]   = useState(false)
  const [authMode,   setAuthMode]   = useState<'login' | 'register'>('login')
  const [dropOpen,   setDropOpen]   = useState(false)
  const dropRef = useRef<HTMLDivElement>(null)

  const { user, loading, signOut } = useAuth()
  const scrollTo = useScrollNav()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    if (!dropOpen) return
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [dropOpen])

  const close = () => setMenuOpen(false)
  const mobileTopOffset = scrolled ? MAINNAV_H : TOPBAR_H + MAINNAV_H

  function openAuth(mode: 'login' | 'register') {
    setAuthMode(mode)
    setAuthOpen(true)
    close()
  }

  async function handleSignOut() {
    await signOut()
    setDropOpen(false)
    close()
  }

  return (
    <>
      {/* ─── Fixed chrome wrapper ──────────────────────────────── */}
      <div className="fixed top-0 inset-x-0 z-50">

        {/* ── 1. Utility top bar ──────────────────────────────── */}
        <motion.div
          className="overflow-hidden"
          style={{ backgroundColor: '#00314F' }}
          animate={{ height: scrolled ? 0 : TOPBAR_H }}
          transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div
            className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between"
            style={{ height: TOPBAR_H }}
          >
            <p className="flex items-center gap-1.5 text-slate-300 text-[0.7rem] font-medium tracking-wide leading-none select-none">
              <MapPin className="w-[11px] h-[11px] text-[#EE293B] shrink-0" aria-hidden />
              España&nbsp;→&nbsp;Cuba
              <span className="mx-1.5 text-slate-600 font-light">·</span>
              Atención 24/7 en español
            </p>

            <div className="hidden sm:flex items-center gap-3.5 text-[0.7rem] font-medium text-slate-400">
              <span className="flex items-center gap-1 text-slate-300">
                <MapPin className="w-[11px] h-[11px] shrink-0" aria-hidden />
                Madrid, ES
              </span>
              <span className="text-slate-700">|</span>
              <button
                onClick={() => scrollTo('tracking')}
                className="hover:text-[#0EA5E9] transition-colors duration-150 cursor-pointer"
              >
                Seguir mi envío
              </button>
              {!loading && !user && (
                <>
                  <span className="text-slate-700">|</span>
                  <button
                    onClick={() => openAuth('login')}
                    className="hover:text-[#0EA5E9] transition-colors duration-150 cursor-pointer"
                  >
                    Mi cuenta
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* ── 2. Main navigation bar ──────────────────────────── */}
        <motion.div
          animate={{
            backgroundColor: scrolled ? 'rgba(242,242,242,0.92)' : 'rgba(242,242,242,1)',
            backdropFilter:  scrolled ? 'blur(14px)'              : 'blur(0px)',
            boxShadow: scrolled
              ? '0 4px 24px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.06)'
              : '0 1px 0 rgba(0,0,0,0.08)',
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex items-center justify-between" style={{ height: MAINNAV_H }}>

              {/* Logo */}
              <motion.a
                href="/"
                className="shrink-0 select-none"
                aria-label="ToPaquete — inicio"
                whileHover={{ scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                <img
                  src={logoFull}
                  alt="ToPaquete"
                  className="h-14 w-auto object-contain"
                />
              </motion.a>

              {/* Center nav links (desktop) */}
              <nav
                className="hidden lg:flex items-center"
                aria-label="Navegación principal"
              >
                {NAV_LINKS.map((link) => {
                  const cls = `relative px-4 py-2 text-[0.875rem] font-medium
                               text-black hover:text-[#EE293B]
                               transition-colors duration-200 group`
                  const bar = (
                    <span
                      className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full
                                 origin-left scale-x-0 group-hover:scale-x-100
                                 transition-transform duration-200 ease-out"
                      style={{ backgroundColor: '#EE293B' }}
                    />
                  )
                  return link.to ? (
                    <Link key={link.to} to={link.to} className={cls}>{link.label}{bar}</Link>
                  ) : (
                    <button
                      key={link.hash}
                      onClick={() => scrollTo(link.hash!)}
                      className={cls + ' cursor-pointer'}
                    >
                      {link.label}{bar}
                    </button>
                  )
                })}
              </nav>

              {/* Right action buttons (desktop) */}
              <div className="hidden lg:flex items-center gap-2.5 shrink-0">
                {/* Llámanos always visible */}
                <motion.a
                  href="tel:+34900000000"
                  className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold
                             px-4 py-[7px] rounded-full border transition-colors duration-150"
                  style={{ borderColor: '#000000', color: '#000000' }}
                  whileHover={{ backgroundColor: 'rgba(0,0,0,0.06)' }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Phone className="w-[13px] h-[13px]" strokeWidth={2.2} />
                  Llámanos
                </motion.a>

                {/* Auth section */}
                {!loading && (
                  user ? (
                    /* ── Logged in: avatar + dropdown ── */
                    <div className="relative" ref={dropRef}>
                      <motion.button
                        onClick={() => setDropOpen(v => !v)}
                        className="flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5
                                   transition-colors duration-150 cursor-pointer"
                        style={{
                          backgroundColor: dropOpen ? 'rgba(27,53,84,0.1)' : 'rgba(27,53,84,0.05)',
                          border:          '1px solid rgba(27,53,84,0.2)',
                        }}
                        whileTap={{ scale: 0.97 }}
                        aria-expanded={dropOpen}
                        aria-label="Menú de cuenta"
                      >
                        <span
                          className="w-7 h-7 rounded-full flex items-center justify-center
                                     text-[0.7rem] font-bold shrink-0"
                          style={{ backgroundColor: '#0EA5E9', color: '#fff' }}
                        >
                          {userInitials(user)}
                        </span>
                        <span className="text-[0.8125rem] font-semibold text-black max-w-[100px] truncate">
                          Mi cuenta
                        </span>
                        <ChevronRight
                          className="w-3.5 h-3.5 transition-transform duration-200"
                          style={{
                            color:     '#1B3554',
                            transform: dropOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                          }}
                        />
                      </motion.button>

                      <AnimatePresence>
                        {dropOpen && (
                          <motion.div
                            className="absolute right-0 top-full mt-2 w-56 rounded-2xl overflow-hidden"
                            style={{
                              backgroundColor: '#0D1B2A',
                              border:          '1px solid rgba(14,165,233,0.15)',
                              boxShadow:       '0 16px 48px rgba(0,0,0,0.5)',
                            }}
                            initial={{ opacity: 0, y: -8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0,  scale: 1    }}
                            exit={{   opacity: 0, y: -8, scale: 0.96 }}
                            transition={{ duration: 0.16 }}
                          >
                            {/* User info */}
                            <div className="px-4 py-3.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                              <p className="text-[0.8rem] font-semibold text-white truncate">
                                {user.user_metadata?.full_name ?? 'Usuario'}
                              </p>
                              <p className="text-[0.72rem] text-slate-500 truncate mt-0.5">
                                {user.email}
                              </p>
                            </div>
                            {/* Links */}
                            <div className="py-1.5">
                              <a
                                href="#mis-envios"
                                className="flex items-center gap-2.5 px-4 py-2.5 text-[0.84rem]
                                           font-medium text-slate-300 hover:text-[#0EA5E9]
                                           hover:bg-white/5 transition-colors duration-150"
                                onClick={() => setDropOpen(false)}
                              >
                                <Package className="w-4 h-4 shrink-0" />
                                Mis envíos
                              </a>
                              <a
                                href="#perfil"
                                className="flex items-center gap-2.5 px-4 py-2.5 text-[0.84rem]
                                           font-medium text-slate-300 hover:text-[#0EA5E9]
                                           hover:bg-white/5 transition-colors duration-150"
                                onClick={() => setDropOpen(false)}
                              >
                                <UserIcon className="w-4 h-4 shrink-0" />
                                Mi perfil
                              </a>
                            </div>
                            {/* Sign out */}
                            <div className="border-t py-1.5" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                              <button
                                onClick={handleSignOut}
                                className="flex items-center gap-2.5 w-full px-4 py-2.5 text-[0.84rem]
                                           font-medium text-slate-400 hover:text-[#F87171]
                                           hover:bg-red-500/5 transition-colors duration-150 cursor-pointer"
                              >
                                <LogOut className="w-4 h-4 shrink-0" />
                                Cerrar sesión
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    /* ── Logged out: Entrar + Comenzar ahora ── */
                    <>
                      <motion.button
                        onClick={() => openAuth('login')}
                        className="inline-flex items-center text-[0.8125rem] font-semibold
                                   px-4 py-[7px] rounded-full border transition-colors duration-150
                                   cursor-pointer"
                        style={{ borderColor: 'rgba(0,0,0,0.25)', color: '#000000' }}
                        whileHover={{ backgroundColor: 'rgba(0,0,0,0.05)', borderColor: 'rgba(0,0,0,0.5)' }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Entrar
                      </motion.button>

                      <motion.button
                        onClick={() => openAuth('register')}
                        className="inline-flex items-center text-[0.8125rem] font-semibold
                                   text-white px-5 py-[9px] rounded-full cursor-pointer"
                        style={{ backgroundColor: '#EE293B' }}
                        whileHover={{ scale: 1.03, backgroundColor: '#CC1F2D' }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                      >
                        Comenzar ahora
                      </motion.button>
                    </>
                  )
                )}
              </div>

              {/* Hamburger (mobile/tablet) */}
              <motion.button
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl
                           text-slate-500 hover:text-[#1B3554] hover:bg-[#1B3554]/10
                           transition-colors duration-150"
                onClick={() => setMenuOpen(v => !v)}
                whileTap={{ scale: 0.87 }}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {menuOpen ? (
                    <motion.span key="x"
                      initial={{ opacity: 0, rotate: -80, scale: 0.8 }}
                      animate={{ opacity: 1, rotate: 0,   scale: 1   }}
                      exit={{   opacity: 0, rotate:  80,  scale: 0.8 }}
                      transition={{ duration: 0.16 }}
                    >
                      <X className="w-5 h-5" />
                    </motion.span>
                  ) : (
                    <motion.span key="burger"
                      initial={{ opacity: 0, rotate:  80, scale: 0.8 }}
                      animate={{ opacity: 1, rotate:  0,  scale: 1   }}
                      exit={{   opacity: 0, rotate: -80,  scale: 0.8 }}
                      transition={{ duration: 0.16 }}
                    >
                      <Menu className="w-5 h-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ─── Mobile full-screen overlay ─────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden flex flex-col"
            style={{ backgroundColor: '#020B18', paddingTop: mobileTopOffset }}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{   opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="flex-1 overflow-y-auto px-5 pt-5 pb-10">

              {/* Route info badge */}
              <motion.div
                className="inline-flex items-center gap-2 text-[0.75rem] font-semibold
                           px-3 py-2 rounded-lg mb-7 select-none"
                style={{ backgroundColor: 'rgba(14,165,233,0.1)', color: '#0EA5E9' }}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 }}
              >
                <MapPin className="w-3.5 h-3.5 text-[#EE293B] shrink-0" aria-hidden />
                España → Cuba · Atención 24/7 en español
              </motion.div>

              {/* Stacked nav links */}
              <nav className="flex flex-col mb-8" aria-label="Menú móvil">
                {NAV_LINKS.map((link, i) => {
                  const mobileCls = `flex items-center justify-between py-4 text-[1rem] font-medium
                                     text-slate-300 hover:text-[#0EA5E9] border-b
                                     transition-colors duration-150 group`
                  const icon = (
                    <ChevronRight
                      className="w-4 h-4 text-slate-600 group-hover:text-[#0EA5E9]
                                 group-hover:translate-x-0.5 transition-all duration-150"
                    />
                  )
                  const motionProps = {
                    style:      { borderColor: 'rgba(14,165,233,0.12)' } as React.CSSProperties,
                    initial:    { opacity: 0, x: -12 },
                    animate:    { opacity: 1, x: 0   },
                    transition: { delay: 0.06 + i * 0.06, duration: 0.22, ease: 'easeOut' as const },
                    onClick:    close,
                  }
                  return link.to ? (
                    <motion.div key={link.to} {...motionProps}>
                      <Link to={link.to} className={mobileCls} onClick={close}>
                        {link.label}{icon}
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.button
                      key={link.hash}
                      className={mobileCls + ' w-full cursor-pointer'}
                      {...motionProps}
                      onClick={() => { scrollTo(link.hash!); close() }}
                    >
                      {link.label}{icon}
                    </motion.button>
                  )
                })}
              </nav>

              {/* Action buttons */}
              <motion.div
                className="flex flex-col gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0  }}
                transition={{ delay: 0.31, duration: 0.24, ease: 'easeOut' }}
              >
                <a
                  href="tel:+34900000000"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full
                             text-[0.9375rem] font-semibold border transition-colors duration-150
                             hover:bg-[#0EA5E9]/10"
                  style={{ borderColor: '#0EA5E9', color: '#0EA5E9' }}
                  onClick={close}
                >
                  <Phone className="w-[15px] h-[15px]" strokeWidth={2.2} />
                  Llámanos
                </a>

                {!loading && (
                  user ? (
                    <>
                      {/* Logged-in mobile: user info + signout */}
                      <div
                        className="flex items-center gap-3 px-4 py-3 rounded-2xl"
                        style={{ backgroundColor: 'rgba(14,165,233,0.08)', border: '1px solid rgba(14,165,233,0.15)' }}
                      >
                        <span
                          className="w-9 h-9 rounded-full flex items-center justify-center
                                     text-[0.75rem] font-bold shrink-0"
                          style={{ backgroundColor: '#0EA5E9', color: '#fff' }}
                        >
                          {userInitials(user)}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-[0.85rem] font-semibold truncate">
                            {user.user_metadata?.full_name ?? 'Usuario'}
                          </p>
                          <p className="text-slate-500 text-[0.72rem] truncate">{user.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={handleSignOut}
                        className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full
                                   text-[0.9375rem] font-semibold border transition-colors duration-150
                                   hover:bg-red-500/10 cursor-pointer"
                        style={{ borderColor: 'rgba(248,113,113,0.3)', color: '#F87171' }}
                      >
                        <LogOut className="w-4 h-4" />
                        Cerrar sesión
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => openAuth('login')}
                        className="flex items-center justify-center w-full py-3.5 rounded-full
                                   text-[0.9375rem] font-semibold border transition-colors duration-150
                                   hover:bg-white/5 cursor-pointer"
                        style={{ borderColor: 'rgba(255,255,255,0.15)', color: '#CBD5E1' }}
                      >
                        Entrar
                      </button>
                      <motion.button
                        onClick={() => openAuth('register')}
                        className="flex items-center justify-center w-full py-3.5 rounded-full
                                   text-[0.9375rem] font-semibold text-white cursor-pointer"
                        style={{ backgroundColor: '#EE293B' }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Comenzar ahora
                      </motion.button>
                    </>
                  )
                )}
              </motion.div>

              {/* Utility links footer */}
              <motion.div
                className="flex items-center justify-center gap-4 mt-8 pt-6 border-t"
                style={{ borderColor: 'rgba(14,165,233,0.12)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.42 }}
              >
                <button
                  className="text-[0.8125rem] text-slate-500 hover:text-[#0EA5E9] transition-colors cursor-pointer"
                  onClick={() => { scrollTo('tracking'); close() }}
                >
                  Seguir mi envío
                </button>
                <span className="text-slate-700" aria-hidden>·</span>
                <span className="inline-flex items-center gap-1 text-[0.8125rem] text-slate-500">
                  <MapPin className="w-3 h-3" aria-hidden /> Madrid, ES
                </span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Auth Modal ─────────────────────────────────────────── */}
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        initial={authMode}
      />
    </>
  )
}
