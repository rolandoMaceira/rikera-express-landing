// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavLink {
  label: string
  href: string
}

// ─── Features ─────────────────────────────────────────────────────────────────

export interface Feature {
  id: string
  icon: string           // Lucide icon name
  title: string
  description: string
}

// ─── How It Works ─────────────────────────────────────────────────────────────

export interface Step {
  number: number
  title: string
  description: string
}

// ─── Stats ────────────────────────────────────────────────────────────────────

export interface Stat {
  value: number
  suffix: string         // e.g. "+" or "k+"
  label: string
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  avatar?: string
  rating: 1 | 2 | 3 | 4 | 5
  content: string
}

// ─── Forms ────────────────────────────────────────────────────────────────────

export interface LeadCaptureForm {
  email: string
  name?: string
}

export interface TrackingForm {
  trackingCode: string
}

// ─── Supabase (extend as DB schema grows) ────────────────────────────────────

export interface Lead {
  id?: string
  email: string
  name?: string
  created_at?: string
}
