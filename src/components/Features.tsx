import React from 'react';
import { AnimatedText } from './AnimatedText';
import { Zap, Shield, Target, Rocket } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized performance that delivers exceptional speed and responsiveness for all your users.',
    direction: 'left' as const
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security with 99.9% uptime guarantee to keep your business running smoothly.',
    direction: 'right' as const
  },
  {
    icon: Target,
    title: 'Precision Focused',
    description: 'Laser-focused solutions tailored to meet your specific needs and business objectives.',
    direction: 'left' as const
  },
  {
    icon: Rocket,
    title: 'Innovation Driven',
    description: 'Cutting-edge technology and forward-thinking approaches to stay ahead of the competition.',
    direction: 'right' as const
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedText direction="bottom" delay={100}>
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Why Choose
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {' '}Excellence
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the powerful features that make us the preferred choice for businesses worldwide.
            </p>
          </div>
        </AnimatedText>

        <div className="grid md:grid-cols-2 gap-12">
          {features.map((feature, index) => (
            <AnimatedText
              key={feature.title}
              direction={feature.direction}
              delay={300 + index * 200}
            >
              <div className="group bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>
            </AnimatedText>
          ))}
        </div>
      </div>
    </section>
  );
};