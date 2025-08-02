import React from 'react';
import { AnimatedText } from './AnimatedText';
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <AnimatedText direction="left" delay={100}>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                LET'S CREATE
                <span className="block bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                  TOGETHER
                </span>
              </h2>
            </AnimatedText>

            <AnimatedText direction="left" delay={300}>
              <p className="text-xl text-gray-300 leading-relaxed font-light mb-12">
                Ready to bring your vision to life? Let's discuss your next project and create 
                something extraordinary together. Every great story starts with a conversation.
              </p>
            </AnimatedText>

            <div className="space-y-6">
              <AnimatedText direction="left" delay={400}>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wider">Email</p>
                    <p className="text-white font-semibold">meetrsuthar2000@gmail.com</p>
                  </div>
                </div>
              </AnimatedText>

              <AnimatedText direction="left" delay={500}>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wider">Phone</p>
                    <p className="text-white font-semibold">+91 917130323</p>
                  </div>
                </div>
              </AnimatedText>

              <AnimatedText direction="left" delay={600}>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wider">Location</p>
                    <p className="text-white font-semibold">Ahmedabad,Guj.,Ind.</p>
                  </div>
                </div>
              </AnimatedText>
            </div>

            <AnimatedText direction="left" delay={700}>
              <div className="mt-12">
                <p className="text-gray-400 text-sm uppercase tracking-wider mb-4">Follow My Work</p>
                <div className="flex space-x-4">
                  {[Instagram, Twitter, Linkedin].map((Icon, index) => (
                    <button
                      key={index}
                      className="w-12 h-12 border border-gray-700 hover:border-amber-500 flex items-center justify-center transition-colors duration-300 group"
                    >
                      <Icon className="w-5 h-5 text-gray-400 group-hover:text-amber-400 transition-colors duration-300" />
                    </button>
                  ))}
                </div>
              </div>
            </AnimatedText>
          </div>

          <AnimatedText direction="right" delay={200}>
            <div className="bg-gray-900 p-8 border border-gray-800">
              <h3 className="text-2xl font-bold text-white mb-8 uppercase tracking-wider">
                Start Your Project
              </h3>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-black border border-gray-700 focus:border-amber-500 px-4 py-3 text-white transition-colors duration-300 focus:outline-none"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-black border border-gray-700 focus:border-amber-500 px-4 py-3 text-white transition-colors duration-300 focus:outline-none"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full bg-black border border-gray-700 focus:border-amber-500 px-4 py-3 text-white transition-colors duration-300 focus:outline-none"
                    placeholder="meetsuthar2000@gmail.com"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">
                    Project Type
                  </label>
                  <select className="w-full bg-black border border-gray-700 focus:border-amber-500 px-4 py-3 text-white transition-colors duration-300 focus:outline-none">
                    <option>Photography</option>
                    <option>Cinematography</option>
                    <option>Videography</option>
                    <option>Post-Production</option>
                    <option>Creative Direction</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-black border border-gray-700 focus:border-amber-500 px-4 py-3 text-white transition-colors duration-300 focus:outline-none resize-none"
                    placeholder="Tell me about your vision..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-black py-4 font-bold text-lg transition-all duration-300 transform hover:scale-105 uppercase tracking-wider"
                >
                  Send Message
                </button>
              </form>
            </div>
          </AnimatedText>
        </div>
      </div>
    </section>
  );
};