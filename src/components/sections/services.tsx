'use client'

import { Dumbbell, Apple, Users, Clock } from "lucide-react"

interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  image?: string
}

interface ServicesContent {
  title: string
  subtitle: string
  services: Service[]
}

interface ServicesProps {
  content?: ServicesContent
}

const defaultContent: ServicesContent = {
  title: "Our Services",
  subtitle: "Everything you need to achieve your fitness goals",
  services: [
    {
      id: "training",
      title: "Personal Training",
      description: "One-on-one sessions with certified trainers tailored to your specific goals and fitness level.",
      icon: "dumbbell",
      features: ["Customized workout plans", "Progress tracking", "Nutrition guidance", "24/7 support"],
      image: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=300&fit=crop"
    },
    {
      id: "diet",
      title: "Nutrition Plans",
      description: "Personalized meal plans and nutritional guidance to complement your fitness journey.",
      icon: "apple",
      features: ["Custom meal plans", "Macro tracking", "Supplement advice", "Regular check-ins"],
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop"
    },
    {
      id: "group",
      title: "Group Classes",
      description: "High-energy group fitness classes led by experienced instructors in a motivating environment.",
      icon: "users",
      features: ["HIIT classes", "Yoga sessions", "Strength training", "Cardio workouts"],
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop"
    }
  ]
}

const iconMap = {
  dumbbell: Dumbbell,
  apple: Apple,
  users: Users,
  clock: Clock
}

export function Services({ content = defaultContent }: ServicesProps) {
  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {content.title}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {content.services.map((service) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Dumbbell
            
            return (
              <div
                key={service.id}
                className="bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-750 transition-all duration-300 hover:transform hover:scale-105 border border-gray-700"
              >
                {/* Service Image */}
                {service.image && (
                  <div className="h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                )}
                
                <div className="p-8">
                  <div className="flex items-center justify-center w-16 h-16 bg-red-500 rounded-lg mb-6 mx-auto">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 text-center">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 text-center leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-300">
                        <svg className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <button
                    onClick={() => {
                      const contactSection = document.getElementById('contact')
                      contactSection?.scrollIntoView({ behavior: 'smooth' })
                      
                      // Store service interest
                      if (typeof window !== 'undefined') {
                        localStorage.setItem('serviceInterest', service.title)
                      }
                    }}
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}