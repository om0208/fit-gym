'use client'

import { Button } from "@/components/ui/button"
import { ArrowRight, Star, Users, Award } from "lucide-react"

export function CTA() {
  const benefits = [
    {
      icon: Star,
      text: "5-star rated gym"
    },
    {
      icon: Users,
      text: "500+ happy members"
    },
    {
      icon: Award,
      text: "Award-winning trainers"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-red-600 to-red-700 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Ready to Transform Your Life?
        </h2>
        
        <p className="text-xl md:text-2xl text-red-100 mb-8 max-w-2xl mx-auto">
          Join thousands of members who have already started their fitness journey with us. 
          Your transformation begins today.
        </p>
        
        {/* Benefits */}
        <div className="flex flex-wrap justify-center gap-8 mb-10">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center text-white">
              <benefit.icon className="w-5 h-5 mr-2" />
              <span className="font-medium">{benefit.text}</span>
            </div>
          ))}
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-white text-red-600 hover:bg-gray-100 text-lg px-8 py-4 font-semibold"
            onClick={() => {
              // Scroll to contact section for free trial
              const contactSection = document.getElementById('contact')
              contactSection?.scrollIntoView({ behavior: 'smooth' })
              
              // Store free trial request
              if (typeof window !== 'undefined') {
                localStorage.setItem('inquiryType', 'free-trial')
              }
            }}
          >
            Start Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-white text-white hover:bg-white hover:text-red-600 text-lg px-8 py-4 font-semibold"
            onClick={() => {
              // Scroll to contact section for tour
              const contactSection = document.getElementById('contact')
              contactSection?.scrollIntoView({ behavior: 'smooth' })
              
              // Store tour request
              if (typeof window !== 'undefined') {
                localStorage.setItem('inquiryType', 'schedule-tour')
              }
            }}
          >
            Schedule Tour
          </Button>
        </div>
        
        <p className="text-red-100 text-sm mt-6">
          No commitment required • Cancel anytime • Money-back guarantee
        </p>
      </div>
    </section>
  )
}