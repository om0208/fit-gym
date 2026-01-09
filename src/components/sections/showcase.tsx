'use client'

export function Showcase() {
  const showcaseImages = [
    {
      url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
      title: "State-of-the-Art Equipment",
      description: "Premium fitness equipment for all your workout needs"
    },
    {
      url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      title: "Professional Training",
      description: "Expert trainers to guide your fitness journey"
    },
    {
      url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
      title: "Group Classes",
      description: "Energizing group workouts in a motivating environment"
    },
    {
      url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=400&fit=crop",
      title: "Modern Facilities",
      description: "Clean, spacious, and well-designed workout spaces"
    }
  ]

  return (
    <section className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose Our Gym?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Experience the difference with our world-class facilities and expert support
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {showcaseImages.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl bg-gray-700 hover:transform hover:scale-105 transition-all duration-300 cursor-pointer"
              onClick={() => {
                // Navigate to relevant section based on showcase item
                let targetSection = ''
                if (item.title.includes('Equipment')) targetSection = 'gallery'
                else if (item.title.includes('Training')) targetSection = 'services'
                else if (item.title.includes('Classes')) targetSection = 'services'
                else if (item.title.includes('Facilities')) targetSection = 'gallery'
                
                if (targetSection) {
                  const element = document.getElementById(targetSection)
                  element?.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white font-bold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}