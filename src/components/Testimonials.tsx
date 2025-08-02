import React from 'react';
import { AnimatedText } from './AnimatedText';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechCorp',
    content: 'This platform has revolutionized how we approach our business. The results speak for themselves.',
    direction: 'left' as const
  },
  {
    name: 'Michael Chen',
    role: 'Founder, StartupXYZ',
    content: 'Incredible attention to detail and outstanding customer service. Highly recommended!',
    direction: 'right' as const
  },
  {
    name: 'Emily Davis',
    role: 'Marketing Director',
    content: 'The ROI we\'ve seen has exceeded all expectations. This is exactly what we needed.',
    direction: 'left' as const
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedText direction="bottom" delay={100}>
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              What Our
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {' '}Clients{' '}
              </span>
              Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what real customers have to say about their experience.
            </p>
          </div>
        </AnimatedText>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedText
              key={testimonial.name}
              direction={testimonial.direction}
              delay={300 + index * 200}
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 relative">
                <Quote className="w-8 h-8 text-indigo-200 mb-4" />
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div className="border-t pt-4">
                  <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                  <div className="text-indigo-600 font-medium">{testimonial.role}</div>
                </div>
              </div>
            </AnimatedText>
          ))}
        </div>
      </div>
    </section>
  );
};