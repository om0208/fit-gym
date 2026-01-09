'use client'

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { SuccessMessage } from "@/components/ui/success-message"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { supabase } from "@/lib/supabase/client"
import { useClientOnly } from "@/hooks/useClientOnly"

interface ContactInfo {
  address: string
  phone: string
  email: string
  hours: string[]
}

interface ContactContent {
  title: string
  subtitle: string
  info: ContactInfo
}

interface ContactProps {
  content?: ContactContent
}

const defaultContent: ContactContent = {
  title: "Get In Touch",
  subtitle: "Ready to start your fitness journey? Contact us today!",
  info: {
    address: "123 Fitness Street, Gym City, GC 12345",
    phone: "(555) 123-4567",
    email: "info@gymwebsite.com",
    hours: [
      "Monday - Friday: 5:00 AM - 11:00 PM",
      "Saturday: 6:00 AM - 10:00 PM",
      "Sunday: 7:00 AM - 9:00 PM"
    ]
  }
}

export function Contact({ content = defaultContent }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<any>(null)
  const [inquiryType, setInquiryType] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    // Check for selected plan, inquiry type, or service interest from localStorage
    if (typeof window !== 'undefined') {
      const storedPlan = localStorage.getItem('selectedPlan')
      const storedInquiryType = localStorage.getItem('inquiryType')
      const storedServiceInterest = localStorage.getItem('serviceInterest')
      
      if (storedPlan) {
        try {
          const plan = JSON.parse(storedPlan)
          setSelectedPlan(plan)
          setFormData(prev => ({
            ...prev,
            message: `I'm interested in the ${plan.name} plan ($${plan.price}/${plan.duration}). Please provide more information about membership benefits and how to get started.`
          }))
          localStorage.removeItem('selectedPlan')
        } catch (error) {
          console.error('Error parsing stored plan:', error)
          localStorage.removeItem('selectedPlan')
        }
      }
      
      if (storedInquiryType) {
        setInquiryType(storedInquiryType)
        if (storedInquiryType === 'free-trial') {
          setFormData(prev => ({
            ...prev,
            message: 'I would like to start a free trial. Please let me know what\'s included and how to begin.'
          }))
        } else if (storedInquiryType === 'schedule-tour') {
          setFormData(prev => ({
            ...prev,
            message: 'I would like to schedule a tour of your facilities. Please let me know available times.'
          }))
        }
        localStorage.removeItem('inquiryType')
      }
      
      if (storedServiceInterest) {
        setFormData(prev => ({
          ...prev,
          message: `I'm interested in learning more about your ${storedServiceInterest} services. Please provide details about pricing, schedules, and how to get started.`
        }))
        localStorage.removeItem('serviceInterest')
      }
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          message: formData.message
        })

      if (error) throw error

      // Reset form
      setFormData({ name: '', email: '', phone: '', message: '' })
      setSelectedPlan(null)
      setInquiryType('')
      setShowSuccess(true)
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error submitting your message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {content.title}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-white font-semibold mb-2">Address</h3>
                <p className="text-gray-400">{content.info.address}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-white font-semibold mb-2">Phone</h3>
                <p className="text-gray-400">{content.info.phone}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-white font-semibold mb-2">Email</h3>
                <p className="text-gray-400">{content.info.email}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-white font-semibold mb-2">Hours</h3>
                <div className="space-y-1">
                  {content.info.hours.map((hour, index) => (
                    <p key={index} className="text-gray-400">{hour}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="bg-gray-900 rounded-xl p-8 border border-gray-700">
            {selectedPlan && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <h3 className="text-red-400 font-semibold mb-2">Selected Plan</h3>
                <p className="text-white">
                  {selectedPlan.name} - ${selectedPlan.price}/{selectedPlan.duration}
                </p>
              </div>
            )}
            
            {inquiryType && (
              <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <h3 className="text-blue-400 font-semibold mb-2">Inquiry Type</h3>
                <p className="text-white">
                  {inquiryType === 'free-trial' ? 'Free Trial Request' : 'Facility Tour Request'}
                </p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Phone
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your fitness goals..."
                  rows={5}
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full" 
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>
      </div>
      
      <SuccessMessage
        show={showSuccess}
        message="Thank you for your message! We'll get back to you within 24 hours."
        onClose={() => setShowSuccess(false)}
      />
    </section>
  )
}