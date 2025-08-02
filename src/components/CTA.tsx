import React from 'react';
import { AnimatedText } from './AnimatedText';
import { ArrowRight, Mail } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-indigo-900">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <AnimatedText direction="bottom" delay={100}>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Ready to Get
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              {' '}Started?
            </span>
          </h2>
        </AnimatedText>

        <AnimatedText direction="left" delay={300}>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of satisfied customers and transform your business today. 
            The future of excellence starts with a single click.
          </p>
        </AnimatedText>

        <AnimatedText direction="right" delay={500}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center">
              <Mail className="mr-3 w-5 h-5" />
              Start Your Journey
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="text-white hover:text-indigo-300 px-10 py-4 font-semibold text-lg transition-colors duration-300 border-2 border-white/20 hover:border-indigo-300 rounded-full">
              Schedule Demo
            </button>
          </div>
        </AnimatedText>

        <AnimatedText direction="bottom" delay={700}>
          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="text-gray-400 text-sm">
              No credit card required • 30-day free trial • Cancel anytime
            </p>
          </div>
        </AnimatedText>
      </div>
    </section>
  );
};