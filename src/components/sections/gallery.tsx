'use client'

import { useState } from "react"

interface GalleryImage {
  id: string
  cloudinary_url: string
  category: string
  alt_text: string | null
}

interface GalleryContent {
  title: string
  subtitle: string
  images: GalleryImage[]
  categories: string[]
}

interface GalleryProps {
  content?: GalleryContent
}

const defaultContent: GalleryContent = {
  title: "Our Facility",
  subtitle: "Take a look at our state-of-the-art equipment and modern facilities",
  categories: ["All", "Equipment", "Classes", "Facilities", "Training", "Cardio", "Strength", "Pool", "Spa"],
  images: [
    // Equipment Category - 12 images
    {
      id: "1",
      cloudinary_url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Modern gym with dumbbells and weight equipment"
    },
    {
      id: "2",
      cloudinary_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Weight training area with barbells and plates"
    },
    {
      id: "3",
      cloudinary_url: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Cardio machines and treadmills"
    },
    {
      id: "4",
      cloudinary_url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Cable machine and functional training equipment"
    },
    {
      id: "5",
      cloudinary_url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Premium gym equipment layout"
    },
    {
      id: "6",
      cloudinary_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Professional grade fitness machines"
    },
    {
      id: "7",
      cloudinary_url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Kettlebells and functional training tools"
    },
    {
      id: "8",
      cloudinary_url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Olympic weightlifting platform"
    },
    {
      id: "9",
      cloudinary_url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Multi-station gym equipment"
    },
    {
      id: "10",
      cloudinary_url: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Battle ropes and conditioning equipment"
    },
    {
      id: "11",
      cloudinary_url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Suspension trainers and TRX equipment"
    },
    {
      id: "12",
      cloudinary_url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop",
      category: "Equipment",
      alt_text: "Medicine balls and plyometric equipment"
    },

    // Cardio Category - 10 images
    {
      id: "13",
      cloudinary_url: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&h=600&fit=crop",
      category: "Cardio",
      alt_text: "Cardio machines and treadmills"
    },
    {
      id: "14",
      cloudinary_url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop",
      category: "Cardio",
      alt_text: "Rowing machines and cardio equipment"
    },
    {
      id: "15",
      cloudinary_url: "https://images.unsplash.com/photo-1506629905607-d405b7a82d42?w=800&h=600&fit=crop",
      category: "Cardio",
      alt_text: "Stationary bikes and cycling area"
    },
    {
      id: "16",
      cloudinary_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      category: "Cardio",
      alt_text: "Cardio zone with multiple machines"
    },
    {
      id: "17",
      cloudinary_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
      category: "Cardio",
      alt_text: "Elliptical machines and cross trainers"
    },
    {
      id: "18",
      cloudinary_url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop",
      category: "Cardio",
      alt_text: "Spin bikes and indoor cycling setup"
    },
    {
      id: "19",
      cloudinary_url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop",
      category: "Cardio",
      alt_text: "Stair climbers and step machines"
    },
    {
      id: "20",
      cloudinary_url: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=600&fit=crop",
      category: "Cardio",
      alt_text: "Cardio theater with entertainment screens"
    },
    {
      id: "21",
      cloudinary_url: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop",
      category: "Cardio",
      alt_text: "Arc trainers and adaptive motion machines"
    },
    {
      id: "22",
      cloudinary_url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop",
      category: "Cardio",
      alt_text: "VersaClimber and vertical climbing machines"
    },

    // Strength Category - 10 images
    {
      id: "23",
      cloudinary_url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
      category: "Strength",
      alt_text: "Free weights and dumbbell area"
    },
    {
      id: "24",
      cloudinary_url: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop",
      category: "Strength",
      alt_text: "Barbell and powerlifting section"
    },
    {
      id: "25",
      cloudinary_url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop",
      category: "Strength",
      alt_text: "Cable machines and strength training"
    },
    {
      id: "26",
      cloudinary_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      category: "Strength",
      alt_text: "Weight plates and strength equipment"
    },
    {
      id: "27",
      cloudinary_url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
      category: "Strength",
      alt_text: "Squat racks and power cages"
    },
    {
      id: "28",
      cloudinary_url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&h=600&fit=crop",
      category: "Strength",
      alt_text: "Deadlift platforms and Olympic bars"
    },
    {
      id: "29",
      cloudinary_url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop",
      category: "Strength",
      alt_text: "Bench press stations and incline benches"
    },
    {
      id: "30",
      cloudinary_url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop",
      category: "Strength",
      alt_text: "Smith machines and guided weight systems"
    },
    {
      id: "31",
      cloudinary_url: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&h=600&fit=crop",
      category: "Strength",
      alt_text: "Adjustable dumbbells and weight selection"
    },
    {
      id: "32",
      cloudinary_url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop",
      category: "Strength",
      alt_text: "Hammer strength machines and plate loaded equipment"
    },

    // Classes Category - 12 images
    {
      id: "33",
      cloudinary_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "Group fitness class in action"
    },
    {
      id: "34",
      cloudinary_url: "https://images.unsplash.com/photo-1506629905607-d405b7a82d42?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "Yoga class with multiple participants"
    },
    {
      id: "35",
      cloudinary_url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "High-intensity interval training class"
    },
    {
      id: "36",
      cloudinary_url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "Spinning and cycling class"
    },
    {
      id: "37",
      cloudinary_url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "Pilates and stretching class"
    },
    {
      id: "38",
      cloudinary_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "CrossFit and functional training class"
    },
    {
      id: "39",
      cloudinary_url: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "Zumba and dance fitness class"
    },
    {
      id: "40",
      cloudinary_url: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "Boot camp and circuit training"
    },
    {
      id: "41",
      cloudinary_url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "Barre and ballet fitness class"
    },
    {
      id: "42",
      cloudinary_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "Kickboxing and martial arts class"
    },
    {
      id: "43",
      cloudinary_url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "TRX suspension training class"
    },
    {
      id: "44",
      cloudinary_url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&h=600&fit=crop",
      category: "Classes",
      alt_text: "Meditation and mindfulness session"
    },

    // Facilities Category - 10 images
    {
      id: "45",
      cloudinary_url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
      category: "Facilities",
      alt_text: "Modern gym interior with natural lighting"
    },
    {
      id: "46",
      cloudinary_url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop",
      category: "Facilities",
      alt_text: "Spacious gym floor with equipment layout"
    },
    {
      id: "47",
      cloudinary_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      category: "Facilities",
      alt_text: "Clean and organized gym environment"
    },
    {
      id: "48",
      cloudinary_url: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop",
      category: "Facilities",
      alt_text: "Reception and entrance area"
    },
    {
      id: "49",
      cloudinary_url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
      category: "Facilities",
      alt_text: "Locker rooms and changing areas"
    },
    {
      id: "50",
      cloudinary_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      category: "Facilities",
      alt_text: "Relaxation and recovery area"
    },
    {
      id: "51",
      cloudinary_url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop",
      category: "Facilities",
      alt_text: "Juice bar and nutrition center"
    },
    {
      id: "52",
      cloudinary_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
      category: "Facilities",
      alt_text: "Member lounge and social area"
    },
    {
      id: "53",
      cloudinary_url: "https://images.unsplash.com/photo-1506629905607-d405b7a82d42?w=800&h=600&fit=crop",
      category: "Facilities",
      alt_text: "Childcare and kids play area"
    },
    {
      id: "54",
      cloudinary_url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop",
      category: "Facilities",
      alt_text: "Pro shop and retail merchandise area"
    },

    // Training Category - 10 images
    {
      id: "55",
      cloudinary_url: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=600&fit=crop",
      category: "Training",
      alt_text: "Personal training session with trainer and client"
    },
    {
      id: "56",
      cloudinary_url: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop",
      category: "Training",
      alt_text: "Functional training with kettlebells"
    },
    {
      id: "57",
      cloudinary_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      category: "Training",
      alt_text: "Strength training with free weights"
    },
    {
      id: "58",
      cloudinary_url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop",
      category: "Training",
      alt_text: "One-on-one coaching session"
    },
    {
      id: "59",
      cloudinary_url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop",
      category: "Training",
      alt_text: "Flexibility and mobility training"
    },
    {
      id: "60",
      cloudinary_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
      category: "Training",
      alt_text: "Group personal training session"
    },
    {
      id: "61",
      cloudinary_url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
      category: "Training",
      alt_text: "Athletic performance training"
    },
    {
      id: "62",
      cloudinary_url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&h=600&fit=crop",
      category: "Training",
      alt_text: "Sports-specific conditioning"
    },
    {
      id: "63",
      cloudinary_url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop",
      category: "Training",
      alt_text: "Rehabilitation and physical therapy"
    },
    {
      id: "64",
      cloudinary_url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop",
      category: "Training",
      alt_text: "Nutrition counseling and meal planning"
    },

    // Pool Category - 8 images
    {
      id: "65",
      cloudinary_url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
      category: "Pool",
      alt_text: "Olympic-size swimming pool"
    },
    {
      id: "66",
      cloudinary_url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop",
      category: "Pool",
      alt_text: "Lap swimming lanes and timing system"
    },
    {
      id: "67",
      cloudinary_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      category: "Pool",
      alt_text: "Aqua aerobics and water fitness classes"
    },
    {
      id: "68",
      cloudinary_url: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&h=600&fit=crop",
      category: "Pool",
      alt_text: "Kids pool and family swimming area"
    },
    {
      id: "69",
      cloudinary_url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
      category: "Pool",
      alt_text: "Hot tub and therapeutic spa pool"
    },
    {
      id: "70",
      cloudinary_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      category: "Pool",
      alt_text: "Pool deck with lounge chairs"
    },
    {
      id: "71",
      cloudinary_url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop",
      category: "Pool",
      alt_text: "Swimming lessons and coaching area"
    },
    {
      id: "72",
      cloudinary_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
      category: "Pool",
      alt_text: "Indoor pool with natural lighting"
    },

    // Spa Category - 8 images
    {
      id: "73",
      cloudinary_url: "https://images.unsplash.com/photo-1506629905607-d405b7a82d42?w=800&h=600&fit=crop",
      category: "Spa",
      alt_text: "Luxury spa treatment rooms"
    },
    {
      id: "74",
      cloudinary_url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop",
      category: "Spa",
      alt_text: "Massage therapy and wellness center"
    },
    {
      id: "75",
      cloudinary_url: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=600&fit=crop",
      category: "Spa",
      alt_text: "Sauna and steam room facilities"
    },
    {
      id: "76",
      cloudinary_url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop",
      category: "Spa",
      alt_text: "Relaxation lounge and quiet zone"
    },
    {
      id: "77",
      cloudinary_url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&h=600&fit=crop",
      category: "Spa",
      alt_text: "Aromatherapy and essential oils station"
    },
    {
      id: "78",
      cloudinary_url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop",
      category: "Spa",
      alt_text: "Facial treatment and skincare services"
    },
    {
      id: "79",
      cloudinary_url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop",
      category: "Spa",
      alt_text: "Meditation garden and outdoor relaxation"
    },
    {
      id: "80",
      cloudinary_url: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&h=600&fit=crop",
      category: "Spa",
      alt_text: "Hydrotherapy and recovery pools"
    }
  ]
}

export function Gallery({ content = defaultContent }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  const filteredImages = activeCategory === "All" 
    ? content.images 
    : content.images.filter(image => image.category === activeCategory)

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
        
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {content.categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-red-500 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600'
              }`}
            >
              {category}
              <span className="ml-2 text-xs opacity-75">
                ({category === "All" ? content.images.length : content.images.filter(img => img.category === category).length})
              </span>
            </button>
          ))}
        </div>
        
        {/* Image Count */}
        <div className="text-center mb-8">
          <p className="text-gray-400">
            Showing {filteredImages.length} of {content.images.length} images
            {activeCategory !== "All" && ` in ${activeCategory}`}
          </p>
        </div>
        
        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl bg-gray-800 aspect-[4/3] hover:transform hover:scale-105 transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.cloudinary_url}
                alt={image.alt_text || `${image.category} image`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium mb-2 inline-block">
                    {image.category}
                  </span>
                  <p className="text-white text-sm font-medium">
                    {image.alt_text}
                  </p>
                </div>
              </div>
              
              {/* Zoom icon */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-black/50 rounded-full p-2">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No images found in this category.</p>
          </div>
        )}
      </div>
      
      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setSelectedImage(null)
            }
          }}
          tabIndex={0}
        >
          <div className="relative max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.cloudinary_url}
              alt={selectedImage.alt_text || 'Gallery image'}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Close image"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-4 right-4 bg-black/70 text-white p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium mr-3">
                    {selectedImage.category}
                  </span>
                  <span className="text-sm">{selectedImage.alt_text}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}