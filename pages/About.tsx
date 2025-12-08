import React from 'react';
import { motion } from 'framer-motion';
import Section from '../components/Section';

const teamMembers = [
  {
    name: 'Dhwaj Dronawat',
    role: 'Co-Founder & CEO',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Pratiksha Singh',
    role: 'Co-Founder & CMO',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Aditya Ahirwar',
    role: 'Advertising Manager',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Rishi Singh Thakur',
    role: 'Cinematographer & Editor',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Aditya Soni',
    role: '3D & VFX Editor',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Aditya Gupta',
    role: 'Social Media Executive',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Ritesh Patel',
    role: 'Cinematographer & Editor',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Shivendra Yadav',
    role: 'Video Editor',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Jai Naman Patwekar',
    role: 'Video Editor',
    image: 'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=800&q=80'
  }
];

const About: React.FC = () => {
  return (
    <div className="pt-20">
      <Section className="text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold mb-8"
        >
          About <span className="text-primary">Pix Media</span>
        </motion.h1>
      </Section>

      <Section className="py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To empower businesses with futuristic digital tools and creative strategies that break the mold. We believe in a world where technology and creativity merge to create unforgettable brand experiences.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To be the leading global agency for AI-driven digital marketing, setting the standard for innovation, speed, and results.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Core Values</h3>
              <ul className="grid grid-cols-2 gap-4">
                {['Innovation First', 'Data Transparency', 'Client Obsession', 'Agile Execution'].map(val => (
                  <li key={val} className="flex items-center gap-2 text-primary font-medium">
                    <div className="w-2 h-2 bg-accent rounded-full" /> {val}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
             <div className="space-y-4 mt-8">
               <img src="https://picsum.photos/400/500?random=10" className="rounded-2xl opacity-80 hover:opacity-100 transition-opacity border border-white/10" alt="Creative Process" />
               <img src="https://picsum.photos/400/300?random=11" className="rounded-2xl opacity-80 hover:opacity-100 transition-opacity border border-white/10" alt="Teamwork" />
             </div>
             <div className="space-y-4">
               <img src="https://picsum.photos/400/300?random=12" className="rounded-2xl opacity-80 hover:opacity-100 transition-opacity border border-white/10" alt="Strategy" />
               <img src="https://picsum.photos/400/500?random=13" className="rounded-2xl opacity-80 hover:opacity-100 transition-opacity border border-white/10" alt="Results" />
             </div>
          </motion.div>
        </div>
      </Section>

      {/* Stats */}
      <Section className="bg-primary/5 border-y border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: 'Projects Completed', value: '150+' },
            { label: 'Business Clients', value: '70+' },
            { label: 'Satisfaction Rate', value: '99%' },
            { label: 'Years Experience', value: '4+' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-primary font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Meet The <span className="text-primary">Team</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            The creative minds and technical wizards behind our success.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/40 to-transparent flex flex-col justify-end p-6">
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
                  <p className="text-primary font-medium text-sm tracking-wide">{member.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default About;