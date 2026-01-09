'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase/client'
import { CheckCircle, XCircle, RefreshCw, Download, Image as ImageIcon } from 'lucide-react'

interface ImageImport {
  url: string
  category: string
  alt_text: string
}

export default function ImportImagesPage() {
  const [importing, setImporting] = useState(false)
  const [results, setResults] = useState<string[]>([])
  const [error, setError] = useState('')

  // Curated gym images from Unsplash (free to use)
  const gymImages: ImageImport[] = [
    // Equipment Category
    {
      url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
      category: 'Equipment',
      alt_text: 'Modern gym with dumbbells and weight equipment'
    },
    {
      url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      category: 'Equipment',
      alt_text: 'Weight training area with barbells and plates'
    },
    {
      url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&h=600&fit=crop',
      category: 'Equipment',
      alt_text: 'Cardio machines and treadmills'
    },
    {
      url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop',
      category: 'Equipment',
      alt_text: 'Cable machine and functional training equipment'
    },

    // Classes Category
    {
      url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
      category: 'Classes',
      alt_text: 'Group fitness class in action'
    },
    {
      url: 'https://images.unsplash.com/photo-1506629905607-d405b7a82d42?w=800&h=600&fit=crop',
      category: 'Classes',
      alt_text: 'Yoga class with multiple participants'
    },
    {
      url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop',
      category: 'Classes',
      alt_text: 'High-intensity interval training class'
    },
    {
      url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop',
      category: 'Classes',
      alt_text: 'Spinning and cycling class'
    },

    // Facilities Category
    {
      url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop',
      category: 'Facilities',
      alt_text: 'Modern gym interior with natural lighting'
    },
    {
      url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop',
      category: 'Facilities',
      alt_text: 'Spacious gym floor with equipment layout'
    },
    {
      url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      category: 'Facilities',
      alt_text: 'Clean and organized gym environment'
    },
    {
      url: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop',
      category: 'Facilities',
      alt_text: 'Reception and entrance area'
    },

    // Training Category
    {
      url: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=600&fit=crop',
      category: 'Training',
      alt_text: 'Personal training session with trainer and client'
    },
    {
      url: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop',
      category: 'Training',
      alt_text: 'Functional training with kettlebells'
    },
    {
      url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      category: 'Training',
      alt_text: 'Strength training with free weights'
    }
  ]

  const heroBackgrounds = [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1920&h=1080&fit=crop'
  ]

  const profileImages = [
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
  ]

  const importImages = async () => {
    setImporting(true)
    setResults([])
    setError('')

    try {
      // Step 1: Clear existing placeholder images
      setResults(prev => [...prev, '🗑️ Clearing existing placeholder images...'])
      
      const { error: deleteError } = await supabase
        .from('gallery_images')
        .delete()
        .like('cloudinary_url', '%placeholder%')

      if (deleteError && !deleteError.message.includes('No rows found')) {
        setResults(prev => [...prev, `⚠️ Warning clearing placeholders: ${deleteError.message}`])
      }

      // Step 2: Add new gallery images
      setResults(prev => [...prev, '📸 Adding new gym images to gallery...'])
      
      const imagesToInsert = gymImages.map(img => ({
        cloudinary_url: img.url,
        category: img.category,
        alt_text: img.alt_text
      }))

      const { data: galleryData, error: galleryError } = await supabase
        .from('gallery_images')
        .insert(imagesToInsert)
        .select()

      if (galleryError) {
        throw new Error(`Gallery images: ${galleryError.message}`)
      }

      setResults(prev => [...prev, `✅ Successfully added ${galleryData.length} gallery images!`])

      // Step 3: Update hero background
      setResults(prev => [...prev, '🎨 Updating hero background image...'])
      
      const { error: heroError } = await supabase
        .from('gym_content')
        .update({
          content: {
            title: "Transform Your Body",
            subtitle: "Achieve Your Fitness Goals", 
            description: "Join our premium gym and experience world-class equipment, expert trainers, and a supportive community that will help you reach your fitness potential.",
            primaryButtonText: "Start Your Journey",
            secondaryButtonText: "View Plans",
            backgroundImage: heroBackgrounds[0]
          }
        })
        .eq('section', 'hero')

      if (heroError) {
        setResults(prev => [...prev, `⚠️ Warning updating hero: ${heroError.message}`])
      } else {
        setResults(prev => [...prev, '✅ Updated hero background image!'])
      }

      // Step 4: Update testimonial profile images
      setResults(prev => [...prev, '👥 Updating testimonial profile images...'])
      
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
        setResults(prev => [...prev, `⚠️ Warning updating testimonials: ${testimonialError.message}`])
      } else {
        setResults(prev => [...prev, '✅ Updated testimonial profile images!'])
      }

      setResults(prev => [...prev, ''])
      setResults(prev => [...prev, '🎉 Image import complete!'])
      setResults(prev => [...prev, '📊 Summary:'])
      setResults(prev => [...prev, `   • ${gymImages.length} gallery images added`])
      setResults(prev => [...prev, '   • 1 hero background image updated'])
      setResults(prev => [...prev, '   • 3 testimonial profile images updated'])
      setResults(prev => [...prev, ''])
      setResults(prev => [...prev, '🌐 Visit your website to see the new images!'])

    } catch (err: any) {
      setError(err.message)
      setResults(prev => [...prev, `❌ Error: ${err.message}`])
    } finally {
      setImporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
          <h1 className="text-3xl font-bold text-white mb-6">Import Real Gym Images</h1>
          
          <div className="space-y-6">
            <div className="bg-blue-900/20 border border-blue-500 rounded-lg p-4">
              <h2 className="text-blue-400 font-semibold mb-2">📸 Image Import</h2>
              <p className="text-blue-200 mb-4">
                This will replace placeholder images with real, high-quality gym photos from Unsplash.
                All images are free to use and will enhance your website&apos;s visual appeal.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <ImageIcon className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">{gymImages.length}</div>
                  <div className="text-gray-400 text-sm">Gallery Images</div>
                </div>
                <div className="text-center">
                  <ImageIcon className="h-8 w-8 text-green-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">1</div>
                  <div className="text-gray-400 text-sm">Hero Background</div>
                </div>
                <div className="text-center">
                  <ImageIcon className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-white font-semibold">3</div>
                  <div className="text-gray-400 text-sm">Profile Photos</div>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button
                onClick={importImages}
                disabled={importing}
                className="flex items-center space-x-2"
                size="lg"
              >
                {importing ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Importing Images...</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Import Images</span>
                  </>
                )}
              </Button>
              
              <Button
                onClick={() => window.location.href = '/'}
                variant="outline"
                size="lg"
              >
                View Website
              </Button>
            </div>

            {/* Results Display */}
            {results.length > 0 && (
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-3">Import Progress</h3>
                <div className="space-y-1 max-h-64 overflow-y-auto">
                  {results.map((result, index) => (
                    <div key={index} className="text-sm font-mono">
                      {result.startsWith('✅') ? (
                        <span className="text-green-400">{result}</span>
                      ) : result.startsWith('❌') ? (
                        <span className="text-red-400">{result}</span>
                      ) : result.startsWith('⚠️') ? (
                        <span className="text-yellow-400">{result}</span>
                      ) : result.startsWith('🎉') ? (
                        <span className="text-green-300 font-bold">{result}</span>
                      ) : (
                        <span className="text-gray-300">{result}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-900/20 border border-red-500 rounded-lg p-4">
                <h3 className="text-red-400 font-semibold mb-2">❌ Error</h3>
                <p className="text-red-200">{error}</p>
              </div>
            )}

            {/* Image Preview */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-white font-semibold mb-3">Preview of Images to Import</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {gymImages.slice(0, 8).map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image.url}
                      alt={image.alt_text}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-xs p-1 rounded-b-lg">
                      {image.category}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Showing 8 of {gymImages.length} images. All images are from Unsplash and free to use.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}