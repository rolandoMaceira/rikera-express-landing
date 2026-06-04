import { useState, useEffect } from 'react'

export function useCountUp(
  target:   number,
  inView:   boolean,
  decimals  = 0,
  duration  = 2000,
): string {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed  = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased    = 1 - Math.pow(1 - progress, 3)
      setValue(eased * target)
      if (progress < 1) requestAnimationFrame(tick)
      else setValue(target)
    }

    requestAnimationFrame(tick)
  }, [inView, target, duration])

  return decimals > 0
    ? value.toFixed(decimals)
    : Math.floor(value).toLocaleString('es-ES')
}
