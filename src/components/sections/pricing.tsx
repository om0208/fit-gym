'use client'

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { formatPrice } from "@/lib/utils"

interface MembershipPlan {
  id: string
  name: string
  price: number
  duration: string
  features: string[]
  popular: boolean
}

interface PricingContent {
  title: string
  subtitle: string
  plans: MembershipPlan[]
}

interface PricingProps {
  content?: PricingContent
}

const defaultContent: PricingContent = {
  title: "Choose Your Plan",
  subtitle: "Flexible membership options to fit your lifestyle and budget",
  plans: [
    {
      id: "starter",
      name: "Starter",
      price: 19,
      duration: "month",
      popular: false,
      features: [
        "Access to gym equipment",
        "Locker room access",
        "Basic fitness assessment",
        "Mobile app access",
        "Free Wi-Fi",
        "Water fountain access"
      ]
    },
    {
      id: "basic",
      name: "Basic",
      price: 39,
      duration: "month",
      popular: false,
      features: [
        "Everything in Starter",
        "Access to group classes",
        "Towel service",
        "Basic nutrition guidance",
        "Progress tracking",
        "Guest pass (1/month)",
        "Extended gym hours"
      ]
    },
    {
      id: "premium",
      name: "Premium",
      price: 69,
      duration: "month",
      popular: true,
      features: [
        "Everything in Basic",
        "Unlimited group classes",
        "Personal trainer consultation (2/month)",
        "Advanced nutrition guidance",
        "Priority booking",
        "Guest passes (3/month)",
        "Sauna and steam room access",
        "Massage chair access"
      ]
    },
    {
      id: "elite",
      name: "Elite",
      price: 129,
      duration: "month",
      popular: false,
      features: [
        "Everything in Premium",
        "Unlimited personal training",
        "Custom meal plans",
        "Recovery services",
        "VIP locker room",
        "Unlimited guest passes",
        "Supplement consultation",
        "Body composition analysis",
        "24/7 gym access"
      ]
    },
    {
      id: "annual-premium",
      name: "Annual Premium",
      price: 599,
      duration: "year",
      popular: false,
      features: [
        "Premium membership benefits",
        "2 months free (14 months total)",
        "Free personal training sessions (4/year)",
        "Priority class booking",
        "Exclusive member events",
        "Fitness gear discount",
        "Referral bonuses",
        "Freeze membership option"
      ]
    },
    {
      id: "corporate",
      name: "Corporate",
      price: 89,
      duration: "month",
      popular: false,
      features: [
        "Team membership (5+ people)",
        "Corporate wellness programs",
        "Group training sessions",
        "Health screenings",
        "Flexible billing options",
        "Dedicated account manager",
        "Custom corporate challenges",
        "Reporting and analytics"
      ]
    }
  ]
}

export function Pricing({ content = defaultContent }: PricingProps) {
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
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {content.plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-gray-800 rounded-xl p-8 border transition-all duration-300 hover:transform hover:scale-105 ${
                plan.popular 
                  ? 'border-red-500 shadow-lg shadow-red-500/20 lg:scale-105' 
                  : 'border-gray-700 hover:border-red-500'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">
                    {formatPrice(plan.price)}
                  </span>
                  <span className="text-gray-400">/{plan.duration}</span>
                </div>
                {plan.duration === 'year' && (
                  <div className="text-green-400 text-sm font-medium">
                    Save {formatPrice((plan.price / 12 * 14) - plan.price)} per year
                  </div>
                )}
              </div>
              
              <ul className="space-y-4 mb-8 min-h-[200px]">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start text-gray-300">
                    <Check className="w-5 h-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className="w-full" 
                variant={plan.popular ? 'primary' : 'outline'}
                size="lg"
                onClick={() => {
                  // Scroll to contact section for sign up
                  const contactSection = document.getElementById('contact')
                  contactSection?.scrollIntoView({ behavior: 'smooth' })
                  
                  // Store selected plan in localStorage for contact form
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('selectedPlan', JSON.stringify({
                      name: plan.name,
                      price: plan.price,
                      duration: plan.duration
                    }))
                  }
                }}
              >
                {plan.duration === 'year' ? 'Get Annual Plan' : 'Get Started'}
              </Button>
              
              {plan.name === 'Corporate' && (
                <p className="text-center text-gray-400 text-xs mt-3">
                  Contact us for custom pricing
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}