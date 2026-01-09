'use client'

export function Stats() {
  const stats = [
    {
      number: "500+",
      label: "Happy Members",
      description: "Active gym members achieving their goals"
    },
    {
      number: "50+",
      label: "Expert Trainers",
      description: "Certified professionals ready to help"
    },
    {
      number: "100+",
      label: "Equipment Pieces",
      description: "State-of-the-art fitness equipment"
    },
    {
      number: "24/7",
      label: "Access Hours",
      description: "Work out whenever it suits you"
    }
  ]

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=600&fit=crop"
          alt="Gym background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gray-900/80" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Success in Numbers
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join thousands of satisfied members who have transformed their lives
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-red-500 transition-all duration-300"
            >
              <div className="text-4xl md:text-5xl font-bold text-red-500 mb-2">
                {stat.number}
              </div>
              <div className="text-xl font-semibold text-white mb-2">
                {stat.label}
              </div>
              <div className="text-gray-400 text-sm">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}