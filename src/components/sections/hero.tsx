'use client'

import { Button } from "@/components/ui/button"
import { designTokens } from "@/lib/design-tokens"

interface HeroContent {
  title: string
  subtitle: string
  description: string
  primaryButtonText: string
  secondaryButtonText: string
  backgroundImage?: string
}

interface HeroProps {
  content?: HeroContent
}

const defaultContent: HeroContent = {
  title: "Transform Your Body",
  subtitle: "Achieve Your Fitness Goals",
  description: "Join our premium gym and experience world-class equipment, expert trainers, and a supportive community that will help you reach your fitness potential.",
  primaryButtonText: "Start Your Journey",
  secondaryButtonText: "View Plans",
  backgroundImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop"
}

export function Hero({ content = defaultContent }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Background Image/Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/50 z-10" />
        <img
          src={content?.backgroundImage || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop"}
          alt="Gym background"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
          {content.title}
        </h1>
        <h2 className="text-2xl md:text-3xl text-red-500 font-semibold mb-6">
          {content.subtitle}
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          {content.description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="text-lg px-8 py-4"
            onClick={() => {
              const pricingSection = document.getElementById('pricing')
              pricingSection?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            {content.primaryButtonText}
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 py-4"
            onClick={() => {
              const pricingSection = document.getElementById('pricing')
              pricingSection?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            {content.secondaryButtonText}
          </Button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}