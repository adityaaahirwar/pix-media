import React from 'react';
import { motion } from 'framer-motion';
import Section from '../components/Section';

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
               <img src="https://picsum.photos/400/500?random=10" className="rounded-2xl opacity-80 hover:opacity-100 transition-opacity" alt="Team 1" />
               <img src="https://picsum.photos/400/300?random=11" className="rounded-2xl opacity-80 hover:opacity-100 transition-opacity" alt="Team 2" />
             </div>
             <div className="space-y-4">
               <img src="https://picsum.photos/400/300?random=12" className="rounded-2xl opacity-80 hover:opacity-100 transition-opacity" alt="Team 3" />
               <img src="https://picsum.photos/400/500?random=13" className="rounded-2xl opacity-80 hover:opacity-100 transition-opacity" alt="Team 4" />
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
        <h2 className="text-4xl font-bold text-center mb-12">Meet The <span className="text-primary">Team</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl">
              <img src={`https://picsum.photos/500/600?random=${20+i}`} alt="Team Member" className="w-full h-96 object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <h4 className="text-xl font-bold text-white">Member Name</h4>
                <p className="text-primary">Senior Specialist</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default About;