import React from 'react';
import { AnimatedText } from './AnimatedText';

const stats = [
  { number: '10K+', label: 'Happy Customers', direction: 'left' as const },
  { number: '99.9%', label: 'Uptime Guarantee', direction: 'bottom' as const },
  { number: '50+', label: 'Countries Served', direction: 'right' as const },
  { number: '24/7', label: 'Support Available', direction: 'bottom' as const }
];

export const Stats: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-700">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedText direction="bottom" delay={100}>
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">
              Trusted by Thousands
            </h2>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
              Join a growing community of successful businesses that trust us to deliver results.
            </p>
          </div>
        </AnimatedText>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <AnimatedText
              key={stat.label}
              direction={stat.direction}
              delay={300 + index * 150}
            >
              <div className="text-center group">
                <div className="text-5xl lg:text-6xl font-bold text-white mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-lg text-indigo-100 font-medium">
                  {stat.label}
                </div>
              </div>
            </AnimatedText>
          ))}
        </div>
      </div>
    </section>
  );
};