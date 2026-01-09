'use client'

import { useState, useEffect } from 'react'
import { Button } from './button'
import { ArrowUp } from 'lucide-react'
import { useClientOnly } from '@/hooks/useClientOnly'

export function ScrollToTop() {
  const isClient = useClientOnly()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!isClient) return

    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [isClient])

  const scrollToTop = () => {
    if (typeof window === 'undefined') return
    
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  if (!isClient || !isVisible) {
    return null
  }

  return (
    <Button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 rounded-full w-12 h-12 p-0 shadow-lg hover:shadow-xl transition-all duration-300"
      aria-label="Scroll to top"
    >
      <ArrowUp className="h-5 w-5" />
    </Button>
  )
}