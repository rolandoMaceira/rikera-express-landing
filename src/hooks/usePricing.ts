import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Provincia, MunicipioHabana, PrecioResult } from '../types/pricing'

export type { Provincia, MunicipioHabana, PrecioResult }

// Prices loaded from Supabase provincias_precios
export function usePricing() {
  const [provincias, setProvincias] = useState<Provincia[]>([])
  const [municipiosHabana, setMunicipiosHabana] = useState<MunicipioHabana[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      if (!supabase) { setLoading(false); return }
      try {
        const [provResult, munResult] = await Promise.all([
          supabase
            .from('provincias_precios')
            .select('*')
            .eq('activo', true)
            .order('region'),
          supabase
            .from('municipios_habana_precios')
            .select('*')
            .eq('activo', true)
            .order('zona')
            .order('municipio'),
        ])

        if (provResult.error) throw provResult.error
        if (munResult.error) throw munResult.error

        setProvincias(provResult.data || [])
        setMunicipiosHabana(munResult.data || [])
      } catch (err) {
        setError('Error cargando precios')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  function calcularPrecio(
    provinciaId: string,
    peso: number,
    municipioId?: string,
  ): PrecioResult | null {
    const prov = provincias.find(p => p.id === provinciaId)
    if (!prov) return null

    const precioTransporte =
      peso < prov.peso_minimo_kg
        ? prov.precio_fijo_pequeno
        : Number((prov.precio_por_kg * peso).toFixed(2))

    let precioUltimaMilla = prov.precio_ultima_milla
    let precioUltimaMillaMax: number | undefined

    if (prov.provincia === 'La Habana' && municipioId) {
      const mun = municipiosHabana.find(m => m.id === municipioId)
      if (mun) {
        precioUltimaMilla = mun.precio_min
        if (mun.precio_max && mun.precio_max !== mun.precio_min) {
          precioUltimaMillaMax = mun.precio_max
        }
      }
    }

    const total = Number((precioTransporte + precioUltimaMilla).toFixed(2))
    const totalMax = precioUltimaMillaMax
      ? Number((precioTransporte + precioUltimaMillaMax).toFixed(2))
      : undefined

    const desglose =
      peso < prov.peso_minimo_kg
        ? `Transporte fijo €${precioTransporte} + Entrega €${precioUltimaMilla}`
        : `${peso}kg × €${prov.precio_por_kg}/kg + Entrega €${precioUltimaMilla}`

    return {
      precioTransporte,
      precioUltimaMilla,
      total,
      totalMax,
      desglose,
      esRangoPrecio: !!totalMax,
    }
  }

  return { provincias, municipiosHabana, loading, error, calcularPrecio }
}
