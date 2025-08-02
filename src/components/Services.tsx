import React from 'react';
import { AnimatedText } from './AnimatedText';
import { Camera, Video, Film, Edit, Palette, Zap } from 'lucide-react';

const services = [
  {
    icon: Camera,
    title: 'Photography',
    description: 'Professional photography services for portraits, events, commercial, and artistic projects.',
    features: ['Portrait Photography', 'Event Coverage', 'Commercial Shoots', 'Fine Art Photography'],
    direction: 'left' as const
  },
  {
    icon: Film,
    title: 'Cinematography',
    description: 'Cinematic storytelling through motion pictures, documentaries, and narrative films.',
    features: ['Documentary Films', 'Narrative Cinema', 'Short Films', 'Visual Storytelling'],
    direction: 'right' as const
  },
  {
    icon: Video,
    title: 'Videography',
    description: 'Dynamic video content for brands, events, music videos, and promotional materials.',
    features: ['Brand Videos', 'Music Videos', 'Event Videography', 'Promotional Content'],
    direction: 'left' as const
  },
  {
    icon: Edit,
    title: 'Post-Production',
    description: 'Professional editing, color grading, and post-production services.',
    features: ['Video Editing', 'Color Grading', 'Sound Design', 'Motion Graphics'],
    direction: 'right' as const
  },
  {
    icon: Palette,
    title: 'Creative Direction',
    description: 'Conceptual development and creative direction for visual projects.',
    features: ['Concept Development', 'Art Direction', 'Visual Strategy', 'Brand Storytelling'],
    direction: 'left' as const
  },
  {
    icon: Zap,
    title: 'Consulting',
    description: 'Expert consultation on visual content strategy and production planning.',
    features: ['Content Strategy', 'Production Planning', 'Technical Consulting', 'Workflow Optimization'],
    direction: 'right' as const
  }
];

export const Services: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedText direction="bottom" delay={100}>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              CREATIVE
              <span className="block bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                SERVICES
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
              Comprehensive visual storytelling services tailored to bring your creative vision to life.
            </p>
          </div>
        </AnimatedText>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedText
              key={service.title}
              direction={service.direction}
              delay={300 + index * 150}
            >
              <div className="group bg-black border border-gray-800 hover:border-amber-500/50 p-8 transition-all duration-500 hover:transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-black" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed mb-6 font-light">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-gray-500 text-sm flex items-center">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6 pt-6 border-t border-gray-800">
                  <button className="text-amber-400 hover:text-amber-300 font-semibold transition-colors duration-300 uppercase tracking-wider text-sm">
                    Learn More →
                  </button>
                </div>
              </div>
            </AnimatedText>
          ))}
        </div>
      </div>
    </section>
  );
};