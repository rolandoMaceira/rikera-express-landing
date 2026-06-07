import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export interface BlogPost {
  id: string
  slug: string
  titulo: string
  resumen: string
  contenido: string
  imagen_url: string | null
  categoria: string
  autor: string
  publicado: boolean
  destacado: boolean
  tiempo_lectura: number
  created_at: string
  updated_at: string
}

export interface BlogCategoria {
  id: string
  nombre: string
  slug: string
  color: string
  activo: boolean
}

export function useBlogPosts(categoria?: string) {
  const [posts, setPosts]   = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    async function run() {
      if (!supabase) { setLoading(false); return }
      try {
        let query = supabase
          .from('blog_posts')
          .select('*')
          .eq('publicado', true)
          .order('created_at', { ascending: false })

        if (categoria) query = query.eq('categoria', categoria)

        const { data, error: err } = await query
        if (err) throw err
        if (!cancelled) setPosts(data ?? [])
      } catch (err) {
        if (!cancelled) setError('Error cargando artículos')
        console.error(err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()
    return () => { cancelled = true }
  }, [categoria])

  return { posts, loading, error }
}

export function useBlogPost(slug: string) {
  const [post, setPost]     = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    setLoading(true)

    async function run() {
      if (!supabase) { setLoading(false); return }
      try {
        const { data, error: err } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('slug', slug)
          .eq('publicado', true)
          .single()

        if (err) throw err
        if (!cancelled) setPost(data)
      } catch (err) {
        if (!cancelled) setError('Artículo no encontrado')
        console.error(err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()
    return () => { cancelled = true }
  }, [slug])

  return { post, loading, error }
}

export function useRelatedPosts(categoria: string, excludeSlug: string) {
  const [posts, setPosts]   = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState<string | null>(null)

  useEffect(() => {
    if (!categoria || !excludeSlug) return
    let cancelled = false

    async function run() {
      if (!supabase) { setLoading(false); return }
      try {
        const { data, error: err } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('publicado', true)
          .eq('categoria', categoria)
          .neq('slug', excludeSlug)
          .order('created_at', { ascending: false })
          .limit(3)

        if (err) throw err
        if (!cancelled) setPosts(data ?? [])
      } catch (err) {
        if (!cancelled) setError('Error cargando artículos relacionados')
        console.error(err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()
    return () => { cancelled = true }
  }, [categoria, excludeSlug])

  return { posts, loading, error }
}

export function useBlogCategorias() {
  const [categorias, setCategorias] = useState<BlogCategoria[]>([])
  const [loading, setLoading]       = useState(true)

  useEffect(() => {
    async function run() {
      if (!supabase) { setLoading(false); return }
      try {
        const { data } = await supabase
          .from('blog_categorias')
          .select('*')
          .eq('activo', true)
          .order('nombre')
        setCategorias(data ?? [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])

  return { categorias, loading }
}
