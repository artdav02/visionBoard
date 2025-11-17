import React from 'react'
import { Star, Heart } from 'lucide-react'
import ScrollAnimation from './ScrollAnimation'

const CustomerReviews: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Entrepreneur',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      review: 'BOARDBASE transformed how I visualize my goals. The templates are stunning and the customization options are endless. I\'ve achieved more in 6 months than I did in 2 years!',
      rating: 5,
      boardType: 'Vision Board'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      review: 'As a creative professional, I needed something that could keep up with my ideas. BOARDBASE\'s mind board templates are perfect for brainstorming and organizing thoughts.',
      rating: 5,
      boardType: 'Mind Board'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Life Coach',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      review: 'I recommend BOARDBASE to all my clients. The mood boards help them express their feelings and the goal boards keep them motivated. It\'s a game-changer!',
      rating: 5,
      boardType: 'Mood Board'
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'Fitness Trainer',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      review: 'The goal tracking templates are incredible. I use them for both personal fitness goals and helping my clients stay motivated. The visual progress is so satisfying!',
      rating: 5,
      boardType: 'Goal Board'
    }
  ]

  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center mb-16">
            <div className="inline-block bg-stone-200 text-stone-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Customer Love
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              What Our Dreamers Say
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Join thousands of people who are already achieving their dreams with BOARDBASE
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={200}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reviews.map((review, index) => {
              const bgColors = [
                'bg-stone-100',
                'bg-stone-200',
                'bg-stone-100',
                'bg-stone-200'
              ]
              return (
                <div
                  key={review.id}
                  className={`${bgColors[index]} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-stone-200`}
                >
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                  <span className="ml-2 text-sm font-medium text-stone-600">({review.rating}.0)</span>
                </div>

                {/* Review Text */}
                <blockquote className="text-stone-800 mb-6 leading-relaxed font-medium">
                  "{review.review}"
                </blockquote>

                {/* Board Type Badge */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-stone-600 text-white text-xs font-medium rounded-full">
                    {review.boardType}
                  </span>
                </div>

                {/* User Info */}
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4 border-2 border-stone-300 shadow-sm">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">{review.name}</h4>
                    <p className="text-sm text-stone-600 font-medium">{review.role}</p>
                  </div>
                </div>

                {/* Heart Icon */}
                <div className="flex justify-end mt-4">
                  <Heart className="w-5 h-5 text-stone-400 fill-current" />
                </div>
                </div>
              )
            })}
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={400}>
          {/* Stats Section */}
          <div className="mt-20 text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-stone-100 rounded-2xl p-8 shadow-lg border border-stone-200 hover:scale-105 transition-all duration-300">
                <div className="text-4xl font-bold text-stone-900 mb-2">50K+</div>
                <div className="text-stone-700 font-medium">Happy Dreamers</div>
              </div>
              <div className="bg-stone-200 rounded-2xl p-8 shadow-lg border border-stone-200 hover:scale-105 transition-all duration-300">
                <div className="text-4xl font-bold text-stone-900 mb-2">200+</div>
                <div className="text-stone-700 font-medium">Beautiful Templates</div>
              </div>
              <div className="bg-stone-100 rounded-2xl p-8 shadow-lg border border-stone-200 hover:scale-105 transition-all duration-300">
                <div className="text-4xl font-bold text-stone-900 mb-2">4.9★</div>
                <div className="text-stone-700 font-medium">Average Rating</div>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}

export default CustomerReviews