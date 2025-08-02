import React from 'react';
import { AnimatedText } from './AnimatedText';
import { Award, Users, Clock, Heart } from 'lucide-react';

const achievements = [
  { icon: Award, number: '3+', label: 'Awards Won', direction: 'left' as const },
  { icon: Users, number: '20+', label: 'Happy Clients', direction: 'bottom' as const },
  { icon: Clock, number: '9+', label: 'Years Experience', direction: 'right' as const },
  { icon: Heart, number: '100+', label: 'Projects Completed', direction: 'bottom' as const }
];

export const About: React.FC = () => {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedText direction="left" delay={100}>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                alt="Creative Professional"
                className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
          </AnimatedText>

          <div className="space-y-8">
            <AnimatedText direction="right" delay={200}>
              <div>
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                  About
                  <span className="block bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                    ME
                  </span>
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed font-light mb-8">
                Experienced Cinematographer with a robust background in film production, graphic designing, editing, and exemplary customer service.
Proficient in fostering positive client relationships and delivering exceptional outcomes. 
                </p>
                <p className="text-lg text-gray-400 leading-relaxed font-light">
                Adept at managing studio operations for eleven
years, ensuring efficient workflows and client satisfaction. Skilled in public relations, effectively communicating with clients, vendors, and
team members to facilitate smooth project execution. Proven ability to lead creative teams and collaborate to achieve project objectives on
time and within budget. Committed to excellence in media production and dedicated to enhancing storytelling through captivating visual
narratives.
                </p>
              </div>
            </AnimatedText>

            <AnimatedText direction="bottom" delay={400}>
              <div className="grid grid-cols-2 gap-8">
                {achievements.map((achievement, index) => (
                  <AnimatedText
                    key={achievement.label}
                    direction={achievement.direction}
                    delay={600 + index * 100}
                  >
                    <div className="text-center group">
                      <achievement.icon className="w-8 h-8 text-amber-500 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                      <div className="text-4xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors duration-300">
                        {achievement.number}
                      </div>
                      <div className="text-gray-400 font-medium uppercase tracking-wider text-sm">
                        {achievement.label}
                      </div>
                    </div>
                  </AnimatedText>
                ))}
              </div>
            </AnimatedText>

            <AnimatedText direction="left" delay={800}>
              <div className="pt-8">
                <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-black px-10 py-4 font-bold text-lg transition-all duration-300 transform hover:scale-105 uppercase tracking-wider">
                  Download Resume
                </button>
              </div>
            </AnimatedText>
          </div>
        </div>
      </div>
    </section>
  );
};