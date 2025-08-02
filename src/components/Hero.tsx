import React from 'react';
import { AnimatedText } from './AnimatedText';
import { Camera, Video, Film, ArrowDown } from 'lucide-react';

interface HeroProps {
  onViewPortfolio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewPortfolio }) => {
  return (
    <section className="min-h-screen relative overflow-hidden bg-black">
      {/* Background Video/Image Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1983032/pexels-photo-1983032.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl mx-auto text-center">
          <AnimatedText direction="left" delay={200}>
            <div className="flex items-center justify-center mb-8">
              <div className="flex space-x-4">
                <Camera className="w-8 h-8 text-white/80" />
                <Video className="w-8 h-8 text-white/80" />
                <Film className="w-8 h-8 text-white/80" />
              </div>
            </div>
          </AnimatedText>

          <AnimatedText direction="right" delay={400}>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-6 leading-tight tracking-tight">
            
              <br />
              <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                CHINKOGRAPY
              </span>
            </h1>
          </AnimatedText>

          <AnimatedText direction="bottom" delay={600}>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            HELPING INFLUENCERS VISUALLY 📸🎥
              <br />
              <span className="text-amber-400 font-medium">DOP • EDITOR • PHOTOGRAPHER</span>
            </p>
          </AnimatedText>

          <AnimatedText direction="left" delay={800}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                onClick={onViewPortfolio}
                className="group bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-black px-10 py-4 rounded-none font-bold text-lg transition-all duration-300 transform hover:scale-105 uppercase tracking-wider"
              >
                View Portfolio
              </button>
              <button className="text-white hover:text-amber-400 px-10 py-4 font-semibold text-lg transition-colors duration-300 border-2 border-white/30 hover:border-amber-400 uppercase tracking-wider">
                Get In Touch
              </button>
            </div>
          </AnimatedText>

          <AnimatedText direction="bottom" delay={1000}>
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
              <ArrowDown className="w-6 h-6 text-white/60 animate-bounce" />
            </div>
          </AnimatedText>
        </div>
      </div>
    </section>
  );
};