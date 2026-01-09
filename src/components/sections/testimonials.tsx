'use client'

import { Star } from "lucide-react"

interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  rating: number
  image?: string
}

interface TestimonialsContent {
  title: string
  subtitle: string
  testimonials: Testimonial[]
}

interface TestimonialsProps {
  content?: TestimonialsContent
}

const defaultContent: TestimonialsContent = {
  title: "What Our Members Say",
  subtitle: "Real stories from real people who transformed their lives",
  testimonials: [
    {
      id: "1",
      name: "Sarah Johnson",
      role: "Marketing Manager",
      content: "This gym completely changed my life. The trainers are incredibly knowledgeable and supportive. I've lost 30 pounds and gained so much confidence!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: "2",
      name: "Mike Chen",
      role: "Software Engineer",
      content: "The equipment is top-notch and the atmosphere is motivating. I've been a member for 2 years and couldn't be happier with my progress.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      role: "Teacher",
      content: "The group classes are amazing! The instructors push you to your limits while keeping it fun. I look forward to every workout.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ]
}

export function Testimonials({ content = defaultContent }: TestimonialsProps) {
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
        
        <div className="grid md:grid-cols-3 gap-8">
          {content.testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-900 rounded-xl p-8 border border-gray-700 hover:border-red-500 transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              {/* Content */}
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                &quot;{testimonial.content}&quot;
              </p>
              
              {/* Author */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="text-white font-semibold">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}