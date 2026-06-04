import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useCountUp } from '../../hooks/useCountUp'

// ── Constants ────────────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const

const STATS = [
  {
    target:   1500,
    prefix:   '+',
    suffix:   '',
    decimals: 0,
    label:    'Envíos completados',
    sub:      'España → Cuba',
  },
  {
    target:   15,
    prefix:   '',
    suffix:   '',
    decimals: 0,
    label:    'Provincias en Cuba',
    sub:      'Cobertura total',
  },
  {
    target:   800,
    prefix:   '+',
    suffix:   '',
    decimals: 0,
    label:    'Clientes activos',
    sub:      'Familias conectadas',
  },
  {
    target:   4.9,
    prefix:   '',
    suffix:   ' ★',
    decimals: 1,
    label:    'Valoración media',
    sub:      'Basado en 120+ reseñas',
  },
] as const

// ── StatItem ─────────────────────────────────────────────────
interface StatItemProps {
  target:   number
  prefix:   string
  suffix:   string
  decimals: number
  label:    string
  sub:      string
  inView:   boolean
  delay:    number
  index:    number
}

function StatItem({
  target, prefix, suffix, decimals,
  label, sub, inView, delay, index,
}: StatItemProps) {
  const count = useCountUp(target, inView, decimals)

  // Desktop: right border on items 0–2.
  // Mobile (grid-cols-2): item 1 is right column → no right border on mobile.
  const rightCls =
    index === 1 ? 'border-r-0 md:border-r' :
    index  <  3 ? 'border-r'              : ''

  // Mobile only: bottom border between the two rows (items 0 and 1).
  const bottomCls = index < 2 ? 'border-b md:border-b-0' : ''

  return (
    <motion.div
      className={`
        flex flex-col items-center text-center
        px-4 sm:px-6
        py-6 md:py-8
        ${rightCls} ${bottomCls}
      `}
      style={{
        borderRightColor:  '#D6E2EC',
        borderBottomColor: '#D6E2EC',
      }}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {/* Accent dash — acts as a "live feed" indicator */}
      <motion.div
        className="w-5 h-0.5 mb-3 rounded-full"
        style={{ backgroundColor: '#0EA5E9' }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={inView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.4, delay: delay - 0.05, ease: EASE }}
      />

      {/* Animated number */}
      <span
        className="font-bold tabular-nums leading-none text-3xl md:text-4xl"
        style={{
          color:      '#00314F',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        {prefix}{count}{suffix}
      </span>

      {/* Label */}
      <p
        className="text-sm font-medium mt-2 leading-none"
        style={{ color: '#334155' }}
      >
        {label}
      </p>

      {/* Sub-label */}
      <p
        className="text-xs mt-1"
        style={{ color: '#64748B' }}
      >
        {sub}
      </p>
    </motion.div>
  )
}

// ── Main component ───────────────────────────────────────────
export default function StatsBar() {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: '#F0F4F8',
        borderTop:       '1px solid #D6E2EC',
        borderBottom:    '1px solid #D6E2EC',
      }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <StatItem
              key={stat.label}
              {...stat}
              inView={inView}
              delay={0.1 + i * 0.15}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
