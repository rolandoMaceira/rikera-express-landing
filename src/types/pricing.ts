export interface Provincia {
  id: string
  provincia: string
  region: string
  precio_por_kg: number
  peso_minimo_kg: number
  precio_fijo_pequeno: number
  precio_ultima_milla: number
  tiempo_estimado: string
  activo: boolean
}

export interface MunicipioHabana {
  id: string
  municipio: string
  zona: string
  precio_min: number
  precio_max: number | null
}

export interface PrecioResult {
  precioTransporte: number
  precioUltimaMilla: number
  total: number
  totalMax?: number
  desglose: string
  esRangoPrecio: boolean
}
