import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar        from '../components/layout/Navbar'
import Hero          from '../components/sections/Hero'
import StatsBar      from '../components/sections/StatsBar'
import HowItWorks    from '../components/sections/HowItWorks'
import Segments      from '../components/sections/Segments'
import WhyUs         from '../components/sections/WhyUs'
import Testimonials  from '../components/sections/Testimonials'
import Destinations  from '../components/sections/Destinations'
import TrackingWidget from '../components/sections/TrackingWidget'
import CTASection    from '../components/sections/CTASection'
import Footer        from '../components/layout/Footer'

export default function HomePage() {
  const location = useLocation()

  useEffect(() => {
    const id = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (!id) return
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 80)
    return () => clearTimeout(timer)
  }, [location.state])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <StatsBar />
      <HowItWorks />
      <Segments />
      <WhyUs />
      <Testimonials />
      <Destinations />
      <TrackingWidget />
      <CTASection />
      <Footer />
    </div>
  )
}
