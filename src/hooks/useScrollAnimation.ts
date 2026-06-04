import { useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import { useAnimation } from 'framer-motion'

interface UseScrollAnimationOptions {
  threshold?: number
  triggerOnce?: boolean
}

/**
 * Combines react-intersection-observer + framer-motion controls
 * so sections animate in when they enter the viewport.
 *
 * Usage:
 *   const { ref, controls } = useScrollAnimation()
 *   <motion.div ref={ref} animate={controls} initial="hidden" variants={fadeUp}>
 */
export function useScrollAnimation({
  threshold = 0.15,
  triggerOnce = true,
}: UseScrollAnimationOptions = {}) {
  const controls = useAnimation()
  const { ref, inView } = useInView({ threshold, triggerOnce })

  useEffect(() => {
    if (inView) {
      controls.start('visible')
    } else if (!triggerOnce) {
      controls.start('hidden')
    }
  }, [inView, controls, triggerOnce])

  return { ref, controls, inView }
}
