import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Eye, EyeOff, Mail, Lock, User, ArrowRight, Loader2, ChevronDown } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const EASE = [0.25, 0.46, 0.45, 0.94] as const

type Mode = 'login' | 'register'

const ROLES = [
  { value: 'cliente',      label: 'Cliente',      desc: 'Quiero enviar paquetes a Cuba' },
  { value: 'gestor',       label: 'Agente',        desc: 'Soy gestor o intermediario'    },
  { value: 'influencer',   label: 'Influencer',    desc: 'Tengo comunidad y quiero colaborar' },
  { value: 'empresa_b2b',  label: 'Empresa B2B',   desc: 'Envíos corporativos o mayoristas' },
] as const

type RoleValue = typeof ROLES[number]['value']

interface Props {
  open:     boolean
  onClose:  () => void
  initial?: Mode
}

function translateError(msg: string): string {
  if (msg.includes('Invalid login credentials'))  return 'Email o contraseña incorrectos.'
  if (msg.includes('Email not confirmed'))         return 'Confirma tu email antes de entrar.'
  if (msg.includes('User already registered'))     return 'Este email ya tiene una cuenta. Inicia sesión.'
  if (msg.includes('Password should be'))          return 'La contraseña debe tener al menos 6 caracteres.'
  if (msg.includes('Unable to validate'))          return 'Sesión inválida. Inténtalo de nuevo.'
  if (msg.includes('signup is disabled'))          return 'El registro no está disponible ahora mismo.'
  return msg
}

export default function AuthModal({ open, onClose, initial = 'login' }: Props) {
  const [mode,     setMode]     = useState<Mode>(initial)
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [role,     setRole]     = useState<RoleValue>('cliente')
  const [showPw,   setShowPw]   = useState(false)
  const [roleOpen, setRoleOpen] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  function reset() {
    setName(''); setEmail(''); setPassword('')
    setRole('cliente'); setError('')
    setShowPw(false); setRoleOpen(false)
  }

  function switchMode(next: Mode) { reset(); setMode(next) }

  function handleClose() { reset(); onClose() }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (mode === 'register') {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name, role } },
      })
      if (signUpError) { setError(translateError(signUpError.message)); setLoading(false); return }

      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })
      if (signInError) setError(translateError(signInError.message))
      else             handleClose()
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(translateError(error.message))
      else       handleClose()
    }

    setLoading(false)
  }

  const selectedRole = ROLES.find(r => r.value === role)!

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[400] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE }}
          onClick={handleClose}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(2,11,24,0.75)', backdropFilter: 'blur(6px)' }}
          />

          {/* Panel */}
          <motion.div
            className="relative w-full max-w-md rounded-3xl p-8"
            style={{
              backgroundColor: '#0D1B2A',
              border:          '1px solid rgba(14,165,233,0.18)',
              boxShadow:       '0 32px 80px rgba(0,0,0,0.55)',
            }}
            initial={{ scale: 0.92, y: 24, opacity: 0 }}
            animate={{ scale: 1,    y: 0,  opacity: 1 }}
            exit={{   scale: 0.92, y: 24, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center
                         justify-center transition-colors duration-150 cursor-pointer"
              style={{ color: '#64748B', backgroundColor: 'rgba(255,255,255,0.05)' }}
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Logo */}
            <div className="flex items-center gap-2 mb-6">
              <span
                className="flex items-center justify-center rounded-[9px] text-white"
                style={{ width: 32, height: 32, backgroundColor: '#EE293B' }}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-white" strokeWidth={2.2}>
                  <path d="M16.5 9.4 7.55 4.24M3.61 6.02 12 11m0 0v9m0-9L20.39 6.02M3.5 15.5l8.5 5 8.5-5M3.5 9l8.5 5 8.5-5"/>
                </svg>
              </span>
              <span
                className="font-bold text-[1rem] leading-none"
                style={{ color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                To<span style={{ color: '#0EA5E9' }}>Paquete</span>
              </span>
            </div>

            {/* Tab toggle */}
            <div
              className="flex rounded-xl p-1 mb-7"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
            >
              {(['login', 'register'] as Mode[]).map(m => (
                <button
                  key={m}
                  onClick={() => switchMode(m)}
                  className="flex-1 py-2 rounded-[10px] text-[0.84rem] font-semibold
                             transition-all duration-200 cursor-pointer"
                  style={{
                    backgroundColor: mode === m ? '#0EA5E9' : 'transparent',
                    color:           mode === m ? '#fff'    : '#64748B',
                  }}
                >
                  {m === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
                </button>
              ))}
            </div>

            <motion.form
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-3.5"
            >
                  {/* Name — register only */}
                  <AnimatePresence>
                    {mode === 'register' && (
                      <motion.div
                        key="name-field"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{    opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <label className="sr-only" htmlFor="auth-name">Nombre</label>
                        <div className="relative">
                          <User
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                            style={{ color: '#475569' }}
                          />
                          <input
                            id="auth-name"
                            type="text"
                            placeholder="Tu nombre completo"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                            className="w-full pl-10 pr-4 py-3 rounded-xl text-[0.875rem] outline-none transition-all duration-150"
                            style={{
                              backgroundColor: 'rgba(255,255,255,0.05)',
                              border:          '1px solid rgba(255,255,255,0.08)',
                              color:           '#F1F5F9',
                            }}
                            onFocus={e => (e.currentTarget.style.borderColor = '#0EA5E9')}
                            onBlur={e  => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Email */}
                  <div>
                    <label className="sr-only" htmlFor="auth-email">Email</label>
                    <div className="relative">
                      <Mail
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                        style={{ color: '#475569' }}
                      />
                      <input
                        id="auth-email"
                        type="email"
                        placeholder="tu@email.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-[0.875rem] outline-none transition-all duration-150"
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.05)',
                          border:          '1px solid rgba(255,255,255,0.08)',
                          color:           '#F1F5F9',
                        }}
                        onFocus={e => (e.currentTarget.style.borderColor = '#0EA5E9')}
                        onBlur={e  => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="sr-only" htmlFor="auth-password">Contraseña</label>
                    <div className="relative">
                      <Lock
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                        style={{ color: '#475569' }}
                      />
                      <input
                        id="auth-password"
                        type={showPw ? 'text' : 'password'}
                        placeholder="Contraseña (mín. 6 caracteres)"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                        autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                        className="w-full pl-10 pr-11 py-3 rounded-xl text-[0.875rem] outline-none transition-all duration-150"
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.05)',
                          border:          '1px solid rgba(255,255,255,0.08)',
                          color:           '#F1F5F9',
                        }}
                        onFocus={e => (e.currentTarget.style.borderColor = '#0EA5E9')}
                        onBlur={e  => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw(v => !v)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer transition-colors duration-150"
                        style={{ color: '#475569' }}
                        aria-label={showPw ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                      >
                        {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Role selector — register only */}
                  <AnimatePresence>
                    {mode === 'register' && (
                      <motion.div
                        key="role-field"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{    opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, delay: 0.04 }}
                        className="overflow-hidden"
                      >
                        <p className="text-[0.72rem] font-semibold uppercase tracking-wider mb-2" style={{ color: '#475569' }}>
                          ¿Cómo vas a usar ToPaquete?
                        </p>

                        {/* Custom dropdown */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setRoleOpen(v => !v)}
                            className="w-full flex items-center justify-between px-4 py-3 rounded-xl
                                       text-[0.875rem] transition-all duration-150 cursor-pointer text-left"
                            style={{
                              backgroundColor: 'rgba(255,255,255,0.05)',
                              border:          `1px solid ${roleOpen ? '#0EA5E9' : 'rgba(255,255,255,0.08)'}`,
                              color:           '#F1F5F9',
                            }}
                          >
                            <span>{selectedRole.label}</span>
                            <ChevronDown
                              className="w-4 h-4 transition-transform duration-200 shrink-0"
                              style={{ color: '#475569', transform: roleOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            />
                          </button>

                          <AnimatePresence>
                            {roleOpen && (
                              <motion.div
                                className="absolute left-0 right-0 top-full mt-1.5 rounded-xl overflow-hidden z-10"
                                style={{
                                  backgroundColor: '#0D1B2A',
                                  border:          '1px solid rgba(14,165,233,0.2)',
                                  boxShadow:       '0 12px 32px rgba(0,0,0,0.5)',
                                }}
                                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0,  scale: 1    }}
                                exit={{   opacity: 0, y: -6, scale: 0.97 }}
                                transition={{ duration: 0.15 }}
                              >
                                {ROLES.map(r => (
                                  <button
                                    key={r.value}
                                    type="button"
                                    onClick={() => { setRole(r.value); setRoleOpen(false) }}
                                    className="w-full flex flex-col px-4 py-3 text-left transition-colors
                                               duration-150 cursor-pointer hover:bg-white/5"
                                    style={{
                                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                                      backgroundColor: role === r.value ? 'rgba(14,165,233,0.08)' : 'transparent',
                                    }}
                                  >
                                    <span
                                      className="text-[0.875rem] font-semibold"
                                      style={{ color: role === r.value ? '#0EA5E9' : '#F1F5F9' }}
                                    >
                                      {r.label}
                                    </span>
                                    <span className="text-[0.75rem] mt-0.5" style={{ color: '#475569' }}>
                                      {r.desc}
                                    </span>
                                  </button>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Error */}
                  <AnimatePresence>
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-[0.8rem] font-medium px-1"
                        style={{ color: '#F87171' }}
                        role="alert"
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl
                               font-semibold text-white text-[0.9rem] cursor-pointer
                               disabled:opacity-70 transition-colors duration-150 mt-1"
                    style={{ backgroundColor: '#EE293B' }}
                    whileHover={{ backgroundColor: '#CC1F2D' }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {loading
                      ? <Loader2 className="w-4 h-4 animate-spin" />
                      : mode === 'login'
                        ? <>Iniciar sesión <ArrowRight className="w-4 h-4" strokeWidth={2.5} /></>
                        : <>Crear mi cuenta <ArrowRight className="w-4 h-4" strokeWidth={2.5} /></>
                    }
                  </motion.button>

                  {/* Switch mode */}
                  <p className="text-center text-[0.8rem]" style={{ color: '#64748B' }}>
                    {mode === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
                    <button
                      type="button"
                      onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
                      className="font-semibold cursor-pointer hover:underline"
                      style={{ color: '#0EA5E9' }}
                    >
                      {mode === 'login' ? 'Regístrate gratis' : 'Inicia sesión'}
                    </button>
                  </p>
                </motion.form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
