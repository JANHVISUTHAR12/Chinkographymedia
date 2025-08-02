import React, { useState } from 'react';
import { AnimatedText } from './AnimatedText';
import { Camera, Video, Film, ExternalLink } from 'lucide-react';

const portfolioItems = [
  {
    id: 1,
    category: 'photography',
    title: 'Urban Landscapes',
    image: 'https://images.pexels.com/photos/1519088/pexels-photo-1519088.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Capturing the essence of city life'
  },
  {
    id: 2,
    category: 'cinematography',
    title: 'Short Film: "Echoes"',
    image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'A journey through time and memory'
  },
  {
    id: 3,
    category: 'photography',
    title: 'Portrait Series',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Intimate moments captured in time'
  },
  {
    id: 4,
    category: 'videography',
    title: 'Brand Campaign',
    image: 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Commercial storytelling at its finest'
  },
  {
    id: 5,
    category: 'cinematography',
    title: 'Documentary: "Artisans"',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Stories of craftsmanship and dedication'
  },
  {
    id: 6,
    category: 'photography',
    title: 'Nature Collection',
    image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'The raw beauty of the natural world'
  },
  {
    id: 7,
    category: 'videography',
    title: 'Music Video',
    image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Visual rhythm meets musical harmony'
  },
  {
    id: 8,
    category: 'photography',
    title: 'Street Photography',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Life unfolding in urban spaces'
  },
  {
    id: 9,
    category: 'cinematography',
    title: 'Fashion Film',
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Where style meets storytelling'
  }
];

const categories = [
  { id: 'all', name: 'All Work', icon: Camera },
  { id: 'photography', name: 'Photography', icon: Camera },
  { id: 'cinematography', name: 'Cinematography', icon: Film },
  { id: 'videography', name: 'Videography', icon: Video }
];

interface PortfolioProps {
  onViewFullPortfolio: () => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onViewFullPortfolio }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedText direction="bottom" delay={100}>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              SELECTED
              <span className="block bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                WORKS
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
              A curated collection of visual stories that showcase the art of capturing life's most compelling moments.
            </p>
          </div>
        </AnimatedText>

        <AnimatedText direction="left" delay={300}>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center px-6 py-3 rounded-none font-semibold transition-all duration-300 uppercase tracking-wider ${
                  activeCategory === category.id
                    ? 'bg-amber-500 text-black'
                    : 'bg-transparent text-white border border-white/30 hover:border-amber-500 hover:text-amber-500'
                }`}
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name}
              </button>
            ))}
          </div>
        </AnimatedText>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <AnimatedText
              key={item.id}
              direction={index % 3 === 0 ? 'left' : index % 3 === 1 ? 'bottom' : 'right'}
              delay={400 + index * 100}
            >
              <div className="group relative overflow-hidden bg-black aspect-[4/3] cursor-pointer">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-bold text-xl mb-2">{item.title}</h3>
                        <p className="text-gray-300 text-sm">{item.description}</p>
                      </div>
                      <ExternalLink className="w-6 h-6 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200" />
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-amber-500 text-black px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
              </div>
            </AnimatedText>
          ))}
        </div>

        <AnimatedText direction="bottom" delay={800}>
          <div className="text-center mt-16">
            <button 
              onClick={onViewFullPortfolio}
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-black px-12 py-4 font-bold text-lg transition-all duration-300 transform hover:scale-105 uppercase tracking-wider"
            >
              View Full Portfolio
            </button>
          </div>
        </AnimatedText>
      </div>
    </section>
  );
};