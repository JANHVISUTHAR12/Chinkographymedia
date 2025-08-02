import React, { useState } from 'react';
import { AnimatedText } from './AnimatedText';
import { Camera, Video, Film, ArrowLeft, Play, ExternalLink, Calendar, MapPin } from 'lucide-react';

const portfolioItems = [
  // Photography
  {
    id: 1,
    category: 'photography',
    type: 'image',
    title: 'Urban Landscapes Series',
    image: 'https://images.pexels.com/photos/1519088/pexels-photo-1519088.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Capturing the essence of city life through architectural photography',
    date: '2024',
    location: 'New York City'
  },
  {
    id: 2,
    category: 'photography',
    type: 'image',
    title: 'Portrait Collection',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Intimate portraits capturing authentic human emotions',
    date: '2024',
    location: 'Studio'
  },
  {
    id: 3,
    category: 'photography',
    type: 'image',
    title: 'Nature & Wildlife',
    image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'The raw beauty of the natural world',
    date: '2023',
    location: 'Yellowstone'
  },
  {
    id: 4,
    category: 'photography',
    type: 'image',
    title: 'Street Photography',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Life unfolding in urban spaces',
    date: '2024',
    location: 'Tokyo'
  },
  {
    id: 5,
    category: 'photography',
    type: 'image',
    title: 'Fashion Editorial',
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'High fashion meets artistic vision',
    date: '2024',
    location: 'Milan'
  },
  {
    id: 6,
    category: 'photography',
    type: 'image',
    title: 'Wedding Photography',
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Capturing love stories in their most beautiful moments',
    date: '2024',
    location: 'Tuscany'
  },
  {
    id: 7,
    category: 'photography',
    type: 'image',
    title: 'Corporate Headshots',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Professional portraits for business leaders',
    date: '2024',
    location: 'Corporate Studio'
  },
  {
    id: 8,
    category: 'photography',
    type: 'image',
    title: 'Event Photography',
    image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Documenting memorable moments and celebrations',
    date: '2024',
    location: 'Various'
  },

  // Cinematography
  {
    id: 9,
    category: 'cinematography',
    type: 'video',
    title: 'Short Film: "Echoes"',
    image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'A journey through time and memory - Award winning short film',
    date: '2024',
    location: 'Los Angeles'
  },
  {
    id: 10,
    category: 'cinematography',
    type: 'video',
    title: 'Documentary: "Artisans"',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Stories of craftsmanship and dedication',
    date: '2023',
    location: 'Rural America'
  },
  {
    id: 11,
    category: 'cinematography',
    type: 'video',
    title: 'Fashion Film: "Ethereal"',
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Where style meets storytelling in motion',
    date: '2024',
    location: 'Paris'
  },
  {
    id: 12,
    category: 'cinematography',
    type: 'video',
    title: 'Travel Documentary',
    image: 'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Exploring cultures through cinematic lens',
    date: '2023',
    location: 'Southeast Asia'
  },

  // Videography
  {
    id: 13,
    category: 'videography',
    type: 'video',
    title: 'Brand Campaign: Tech Startup',
    image: 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Commercial storytelling at its finest',
    date: '2024',
    location: 'San Francisco'
  },
  {
    id: 14,
    category: 'videography',
    type: 'video',
    title: 'Music Video: "Neon Dreams"',
    image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Visual rhythm meets musical harmony',
    date: '2024',
    location: 'Nashville'
  },
  {
    id: 15,
    category: 'videography',
    type: 'video',
    title: 'Corporate Video Series',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Professional corporate communications',
    date: '2024',
    location: 'Various'
  },
  {
    id: 16,
    category: 'videography',
    type: 'video',
    title: 'Event Highlight Reel',
    image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Capturing the energy and excitement of live events',
    date: '2024',
    location: 'Various'
  },
  {
    id: 17,
    category: 'videography',
    type: 'video',
    title: 'Product Showcase',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Elegant product videography for luxury brands',
    date: '2024',
    location: 'Studio'
  },
  {
    id: 18,
    category: 'videography',
    type: 'video',
    title: 'Social Media Content',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    description: 'Engaging content for digital platforms',
    date: '2024',
    location: 'Various'
  }
];

const categories = [
  { id: 'all', name: 'All Work', icon: Camera },
  { id: 'photography', name: 'Photography', icon: Camera },
  { id: 'cinematography', name: 'Cinematography', icon: Film },
  { id: 'videography', name: 'Videography', icon: Video }
];

interface FullPortfolioProps {
  onBack: () => void;
}

export const FullPortfolio: React.FC<FullPortfolioProps> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null);

  const filteredItems = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center text-white hover:text-amber-400 transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span className="font-semibold uppercase tracking-wider">Back to Home</span>
            </button>
            <h1 className="text-2xl font-bold text-white uppercase tracking-wider">
              Full Portfolio
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Category Filter */}
        <AnimatedText direction="bottom" delay={100}>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center px-8 py-3 font-semibold transition-all duration-300 uppercase tracking-wider ${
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

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <AnimatedText
              key={item.id}
              direction={index % 4 === 0 ? 'left' : index % 4 === 1 ? 'bottom' : index % 4 === 2 ? 'right' : 'bottom'}
              delay={200 + index * 50}
            >
              <div 
                className="group relative overflow-hidden bg-black aspect-[4/3] cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Video Play Button */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-amber-500/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Play className="w-8 h-8 text-black ml-1" />
                    </div>
                  </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-white font-bold text-lg mb-1 line-clamp-2">{item.title}</h3>
                        <p className="text-gray-300 text-sm mb-2 line-clamp-2">{item.description}</p>
                        <div className="flex items-center text-xs text-gray-400 space-x-4">
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {item.date}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {item.location}
                          </div>
                        </div>
                      </div>
                      <ExternalLink className="w-5 h-5 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200 flex-shrink-0 ml-2" />
                    </div>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-amber-500 text-black px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
              </div>
            </AnimatedText>
          ))}
        </div>

        {/* Load More Button */}
        <AnimatedText direction="bottom" delay={400}>
          <div className="text-center mt-16">
            <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-black px-12 py-4 font-bold text-lg transition-all duration-300 transform hover:scale-105 uppercase tracking-wider">
              Load More Work
            </button>
          </div>
        </AnimatedText>
      </div>

      {/* Modal for Selected Item */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6">
          <div className="max-w-4xl w-full">
            <div className="relative">
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                ×
              </button>
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
              <div className="bg-gray-900 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{selectedItem.title}</h3>
                <p className="text-gray-300 mb-4">{selectedItem.description}</p>
                <div className="flex items-center text-sm text-gray-400 space-x-6">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {selectedItem.date}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    {selectedItem.location}
                  </div>
                  <span className="bg-amber-500 text-black px-3 py-1 text-xs font-bold uppercase tracking-wider rounded">
                    {selectedItem.category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};