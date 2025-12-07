import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Smartphone, Monitor, TrendingUp, MessageSquare, MapPin } from 'lucide-react';
import Section from '../components/Section';
import Button from '../components/Button';
import { Service } from '../types';

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: 'social',
      title: 'Social Media Management',
      description: 'Full-service management including content creation, community engagement, and growth hacking strategies.',
      icon: Share2,
      features: ['Content Calendar', 'Reels & TikTok Production', 'Community Management', 'Influencer Outreach']
    },
    {
      id: 'web',
      title: 'Website / App Development',
      description: 'Cutting-edge web and mobile applications built with React, Next.js, and Native technologies.',
      icon: Monitor,
      features: ['Custom UI/UX Design', 'E-commerce Solutions', 'Performance Optimization', 'SEO Integration']
    },
    {
      id: 'branding',
      title: 'Branding & Creative',
      description: 'Building memorable brand identities that resonate with your target audience.',
      icon: Smartphone, // Using smartphone as a placeholder for creative visual
      features: ['Logo Design', 'Brand Guidelines', 'Marketing Collateral', 'Video Production']
    },
    {
      id: 'ads',
      title: 'Performance Marketing',
      description: 'Data-driven paid advertising campaigns designed to maximize ROI.',
      icon: TrendingUp,
      features: ['Facebook & Instagram Ads', 'Google PPC', 'Retargeting Campaigns', 'Analytics & Reporting']
    },
    {
      id: 'automation',
      title: 'Automation & WhatsApp AI',
      description: 'Smart chatbots and workflow automations to nurture leads 24/7.',
      icon: MessageSquare,
      features: ['WhatsApp Business API', 'Chatbot Development', 'Email Automation', 'CRM Integration']
    },
    {
      id: 'local-seo',
      title: 'Local SEO & Growth',
      description: 'Dominate your local market with targeted SEO and GMB optimization.',
      icon: MapPin,
      features: ['GMB Optimization', 'Local Citations', 'Reputation Management', 'Hyper-local Content']
    }
  ];

  return (
    <div className="pt-20">
      <Section className="bg-dark text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Our <span className="text-primary">Services</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to accelerate your business growth in the modern era.
          </p>
        </motion.div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-all" />
              
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white mb-6 shadow-lg shadow-primary/20">
                <service.icon size={28} />
              </div>
              
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6 min-h-[60px]">{service.description}</p>
              
              <ul className="space-y-2 mb-8">
                {service.features?.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button variant="glass" to="/contact" className="w-full">
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default Services;