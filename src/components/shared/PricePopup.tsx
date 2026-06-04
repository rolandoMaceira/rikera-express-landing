import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowRight } from 'lucide-react'

const EASE = [0.25, 0.46, 0.45, 0.94] as const

interface Props {
  open:          boolean
  onClose:       () => void
  eur:           number
  usd:           number
  cup:           number
  peso:          number
  destino:       string
  tipo:          string
  precioPorKilo: number
}

export default function PricePopup({
  open, onClose, eur, usd, cup, peso, destino, tipo, precioPorKilo,
}: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[300] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          />

          {/* Panel */}
          <motion.div
            className="relative w-full max-w-sm rounded-3xl p-7"
            style={{
              backgroundColor: '#FFFFFF',
              border:          '1px solid #E8F1F8',
              boxShadow:       '0 32px 80px rgba(0,49,79,0.22)',
            }}
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1,   y: 0,  opacity: 1 }}
            exit={{   scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center
                         justify-center transition-colors duration-150 cursor-pointer"
              style={{ color: '#94A3B8', backgroundColor: '#F0F4F8' }}
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="mb-6">
              <span
                className="text-[0.65rem] font-bold tracking-widest uppercase"
                style={{ color: '#0EA5E9' }}
              >
                PRECIO ESTIMADO
              </span>
              <h3
                className="font-bold text-[1.15rem] mt-1 leading-tight pr-8"
                style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {peso} kg · {tipo} → {destino}
              </h3>
              <p className="text-xs mt-1.5" style={{ color: '#64748B' }}>
                Tarifa: €{precioPorKilo}/kg · Aduanas y seguro incluidos
              </p>
            </div>

            {/* EUR — featured */}
            <div
              className="rounded-2xl px-5 py-4 mb-3"
              style={{ backgroundColor: '#00314F' }}
            >
              <p
                className="text-[0.68rem] font-semibold mb-1.5"
                style={{ color: 'rgba(255,255,255,0.5)' }}
              >
                Euro — EUR
              </p>
              <p
                className="font-bold leading-none"
                style={{
                  fontSize:      '2.5rem',
                  color:         '#FFFFFF',
                  fontFamily:    "'Plus Jakarta Sans', sans-serif",
                  letterSpacing: '-0.02em',
                }}
              >
                €&thinsp;{eur.toFixed(2)}
              </p>
            </div>

            {/* USD + CUP grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="rounded-xl px-4 py-3.5" style={{ backgroundColor: '#E8F1F8' }}>
                <p className="text-[0.67rem] font-semibold mb-1" style={{ color: '#64748B' }}>
                  Dólar — USD
                </p>
                <p
                  className="font-bold text-[1.4rem] leading-none"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  ${usd.toFixed(2)}
                </p>
              </div>
              <div className="rounded-xl px-4 py-3.5" style={{ backgroundColor: '#E8F1F8' }}>
                <p className="text-[0.67rem] font-semibold mb-1" style={{ color: '#64748B' }}>
                  Peso cubano — CUP
                </p>
                <p
                  className="font-bold text-[1.4rem] leading-none"
                  style={{ color: '#00314F', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  ₱&thinsp;{cup.toLocaleString('es-ES')}
                </p>
              </div>
            </div>

            {/* CTA */}
            <motion.a
              href="#cotizar"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl
                         font-semibold text-white text-[0.9rem] cursor-pointer"
              style={{ backgroundColor: '#EE293B' }}
              whileHover={{ backgroundColor: '#CC1F2D' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            >
              Reservar este envío
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </motion.a>

            <p className="text-center text-[0.68rem] mt-3" style={{ color: '#94A3B8' }}>
              * Estimado. El precio final se confirma con el peso real del paquete.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
