# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

## [Unreleased]

### Corregido
- La página dejaba de cargar en deploy si las variables de entorno de Supabase no estaban configuradas
- `supabase.ts` ahora exporta `null` en vez de llamar `createClient('', '')` cuando faltan las vars
- Hooks `useAuth`, `useBlog` y `usePricing` guardan contra cliente `null` y retornan estado vacío de forma segura

### Cambiado
- Título de la página (browser tab) actualizado de `topaquete-landing` a `Rikera-express` en `index.html`
