import React from 'react'
import ScrollAnimation from './ScrollAnimation'

const TemplatesShowcase: React.FC = () => {
  const templates = [
    { id: 1, name: 'Dream Board', category: 'Vision Board', color: 'bg-stone-100' },
    { id: 2, name: 'Goal Tracker', category: 'Goal Board', color: 'bg-stone-200' },
    { id: 3, name: 'Mind Map', category: 'Mind Board', color: 'bg-stone-300' },
    { id: 4, name: 'Mood Board', category: 'Mood Board', color: 'bg-stone-100' },
    { id: 5, name: 'Vision Board', category: 'Vision Board', color: 'bg-stone-200' },
    { id: 6, name: 'Focus Board', category: 'Focus Board', color: 'bg-stone-300' },
    { id: 7, name: 'Success Board', category: 'Success Board', color: 'bg-stone-100' },
    { id: 8, name: 'Creative Board', category: 'Creative Board', color: 'bg-stone-200' }
  ]

  // Duplicate templates for seamless loop
  const duplicatedTemplates = [...templates, ...templates]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center mb-16">
            <div className="inline-block bg-stone-200 text-stone-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              New Collection
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              Choose Your Perfect Board Template
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Discover our collection of beautifully designed templates to kickstart your creative journey
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={200}>
          {/* Endless Slider */}
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll">
              {duplicatedTemplates.map((template, index) => (
                <div
                  key={`${template.id}-${index}`}
                  className="flex-shrink-0 w-80 mx-4"
                >
                  <div className={`${template.color} rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 border border-stone-200`}>
                    <div className="h-48 flex items-center justify-center">
                      <div className="text-6xl text-stone-600 opacity-60">
                        {template.name === 'Dream Board' && '💭'}
                        {template.name === 'Goal Tracker' && '🎯'}
                        {template.name === 'Mind Map' && '🧠'}
                        {template.name === 'Mood Board' && '🎨'}
                        {template.name === 'Vision Board' && '👁️'}
                        {template.name === 'Focus Board' && '🎯'}
                        {template.name === 'Success Board' && '🏆'}
                        {template.name === 'Creative Board' && '🎨'}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="mb-2">
                        <span className="text-sm font-medium bg-stone-600 text-white px-3 py-1 rounded-full">
                          {template.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-stone-900 mb-2">
                        {template.name}
                      </h3>
                      <p className="text-stone-600 text-sm mb-4 leading-relaxed">
                        Perfect for visualizing your {template.category.toLowerCase()} goals and dreams
                      </p>
                      <button className="w-full py-3 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition-all duration-200">
                        Use Template
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={400}>
          {/* View All Button */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition-all duration-200">
              View All Templates
            </button>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}

export default TemplatesShowcase