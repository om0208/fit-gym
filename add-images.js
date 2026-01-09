// Script to add real gym images to Supabase database
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://qejwozjwonjnhvxzobsx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlandvemp3b25qbmh2eHpvYnN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwODg5NzQsImV4cCI6MjA4MDY2NDk3NH0.Tf8gxiCYNa5OKZzZ4Ccy-uvTuuOa2BMc6f3L-kGriHE'

const supabase = createClient(supabaseUrl, supabaseKey)

// Real gym images from Unsplash (free to use)
const gymImages = [
  // Equipment Category
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
    category: 'Equipment',
    alt_text: 'Modern gym with dumbbells and weight equipment'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
    category: 'Equipment',
    alt_text: 'Weight training area with barbells and plates'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&h=600&fit=crop',
    category: 'Equipment',
    alt_text: 'Cardio machines and treadmills'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop',
    category: 'Equipment',
    alt_text: 'Cable machine and functional training equipment'
  },

  // Classes Category
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
    category: 'Classes',
    alt_text: 'Group fitness class in action'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
    category: 'Classes',
    alt_text: 'Yoga class with multiple participants'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop',
    category: 'Classes',
    alt_text: 'High-intensity interval training class'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1506629905607-d405b7a82d42?w=800&h=600&fit=crop',
    category: 'Classes',
    alt_text: 'Spinning and cycling class'
  },

  // Facilities Category
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop',
    category: 'Facilities',
    alt_text: 'Modern gym interior with natural lighting'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
    category: 'Facilities',
    alt_text: 'Spacious gym floor with equipment layout'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
    category: 'Facilities',
    alt_text: 'Clean and organized gym environment'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop',
    category: 'Facilities',
    alt_text: 'Reception and entrance area'
  },

  // Training Category
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
    category: 'Training',
    alt_text: 'Personal training session with trainer and client'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop',
    category: 'Training',
    alt_text: 'Functional training with kettlebells'
  },
  {
    cloudinary_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
    category: 'Training',
    alt_text: 'Strength training with free weights'
  }
]

// Hero background images
const heroImages = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1920&h=1080&fit=crop'
]

// Testimonial profile images
const profileImages = [
  'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
]

async function addImagesToDatabase() {
  try {
    console.log('🖼️  Adding real gym images to database...')
    
    // First, clear existing placeholder images
    console.log('🗑️  Clearing existing placeholder images...')
    const { error: deleteError } = await supabase
      .from('gallery_images')
      .delete()
      .like('cloudinary_url', '%placeholder%')
    
    if (deleteError) {
      console.warn('Warning clearing placeholders:', deleteError.message)
    }

    // Add new real images
    console.log('📸 Adding new gym images...')
    const { data, error } = await supabase
      .from('gallery_images')
      .insert(gymImages)
      .select()

    if (error) {
      console.error('❌ Error adding images:', error.message)
      return
    }

    console.log(`✅ Successfully added ${data.length} images to gallery!`)

    // Update hero content with real background image
    console.log('🎨 Updating hero background image...')
    const { error: heroError } = await supabase
      .from('gym_content')
      .update({
        content: {
          title: "Transform Your Body",
          subtitle: "Achieve Your Fitness Goals",
          description: "Join our premium gym and experience world-class equipment, expert trainers, and a supportive community that will help you reach your fitness potential.",
          primaryButtonText: "Start Your Journey",
          secondaryButtonText: "View Plans",
          backgroundImage: heroImages[0]
        }
      })
      .eq('section', 'hero')

    if (heroError) {
      console.warn('Warning updating hero:', heroError.message)
    } else {
      console.log('✅ Updated hero background image!')
    }

    // Update testimonials with real profile images
    console.log('👥 Updating testimonial profile images...')
    const { error: testimonialError } = await supabase
      .from('gym_content')
      .update({
        content: {
          title: "What Our Members Say",
          subtitle: "Real stories from real people who transformed their lives",
          testimonials: [
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Marketing Manager",
              content: "This gym completely changed my life. The trainers are incredibly knowledgeable and supportive. I've lost 30 pounds and gained so much confidence!",
              rating: 5,
              image: profileImages[0]
            },
            {
              id: "2",
              name: "Mike Chen",
              role: "Software Engineer",
              content: "The equipment is top-notch and the atmosphere is motivating. I've been a member for 2 years and couldn't be happier with my progress.",
              rating: 5,
              image: profileImages[1]
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Teacher",
              content: "The group classes are amazing! The instructors push you to your limits while keeping it fun. I look forward to every workout.",
              rating: 5,
              image: profileImages[2]
            }
          ]
        }
      })
      .eq('section', 'testimonials')

    if (testimonialError) {
      console.warn('Warning updating testimonials:', testimonialError.message)
    } else {
      console.log('✅ Updated testimonial profile images!')
    }

    console.log('\n🎉 Image import complete!')
    console.log('📊 Summary:')
    console.log(`   • ${gymImages.length} gallery images added`)
    console.log(`   • 1 hero background image updated`)
    console.log(`   • 3 testimonial profile images updated`)
    console.log('\n🌐 Visit your website to see the new images!')

  } catch (error) {
    console.error('❌ Failed to add images:', error.message)
  }
}

// Run the script
addImagesToDatabase()