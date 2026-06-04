import { useNavigate, useLocation } from 'react-router-dom'

export function useScrollNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return function scrollTo(id: string) {
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/', { state: { scrollTo: id } })
    }
  }
}
