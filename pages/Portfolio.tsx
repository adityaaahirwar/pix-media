import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from '../components/Section';
import { Project } from '../types';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const projects: Project[] = [
    { id: '1', title: 'Neon Brand Identity', category: 'Branding', image: 'https://picsum.photos/600/400?random=1' },

    
    { id: '2', title: 'TechFlow Website', category: 'Web Design', image: 'https://picsum.photos/600/400?random=2' },
    { id: '3', title: 'Fitness App Promo', category: 'Video Ads', image: 'https://picsum.photos/600/400?random=3' },
    { id: '4', title: 'EcoShop Socials', category: 'Automation', image: 'https://picsum.photos/600/400?random=4' },
    { id: '5', title: 'Neon Brand Identity', category: 'Branding', image: 'https://picsum.photos/600/400?random=1' },
    { id: '6', title: 'TechFlow Website', category: 'Web Design', image: 'https://picsum.photos/600/400?random=2' },
    { id: '7', title: 'Fitness App Promo', category: 'Video Ads', image: 'https://picsum.photos/600/400?random=5' },

    { id: '8', title: 'Dr. Sonal Richhariya', category: 'Social Media', image: '/portfolio/social-media/dr.sonal-richhariya.jpg' },
    { id: '9', title: 'Sunny Textiles Jabalpur', category: 'Social Media', image: '/portfolio/social-media/sunny-textiles-jabalpur.jpg' },
    { id: '10', title: 'Dr. Amit Richhariya', category: 'Social Media', image: '/portfolio/social-media/dr.amit-richhariya.jpg' },
    { id: '11', title: '3M Car Care Studio', category: 'Social Media', image: '/portfolio/social-media/3m-car-care-studio.jpg' },
    { id: '12', title: 'Armania', category: 'Social Media', image: '/portfolio/social-media/armania-cafe-&-pub.jpg' },
    { id: '13', title: 'Barista', category: 'Social Media', image: '/portfolio/social-media/barista-jabalpur.jpg' },
    { id: '14', title: 'Singhai TVS', category: 'Social Media', image: '/portfolio/social-media/singhai-tvs.jpg' },
    { id: '15', title: 'Singhai Palace', category: 'Social Media', image: '/portfolio/social-media/singhai-palace.jpg' },
    { id: '16', title: 'Verandah Brew House Kitchen', category: 'Social Media', image: '/portfolio/social-media/verandah.jpg' },

    { id: '17', title: 'Finance Dashboard', category: 'Web Design', image: 'https://picsum.photos/600/400?random=6' },
    { id: '18', title: 'AI Chatbot UI', category: 'Automation', image: 'https://picsum.photos/600/400?random=5' },
    { id: '19', title: 'Finance Dashboard', category: 'Web Design', image: 'https://picsum.photos/600/400?random=6' },
  ];

  const categories = ['All', 'Social Media', 'Web Design', 'Video Ads', 'Branding', 'Automation'];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="pt-20">
      <Section className="text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">Our <span className="text-secondary">Work</span></h1>
        <p className="text-xl text-gray-400 mb-12">A showcase of our finest digital creations.</p>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full border transition-all ${
                filter === cat 
                  ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]' 
                  : 'bg-transparent border-white/20 text-gray-400 hover:border-white/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="group relative rounded-xl overflow-hidden aspect-video cursor-pointer"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                  <h3 className="text-2xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{project.title}</h3>
                  <span className="text-primary font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{project.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Section>
    </div>
  );
};

export default Portfolio;