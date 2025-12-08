import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart, Globe, Palette, Cpu, Rocket, Users } from 'lucide-react';
import Section from '../components/Section';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
          <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-secondary/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-20%] left-[20%] w-[500px] h-[500px] bg-accent/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-medium text-primary">
              🚀 Elevate Your Digital Presence
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold leading-tight mb-8">
              Transforming Brands Into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                Digital Powerhouses.
              </span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              We fuse creativity, data, and future-tech to build brands that dominate the digital landscape.
              Marketing • Branding • AI Automation
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" to="/contact">
                Start Your Project
              </Button>
              <Button variant="outline" to="/portfolio">
                View Our Work
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <Section className="bg-dark/50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Expertise</h2>
          <p className="text-gray-400">Comprehensive digital solutions for modern businesses.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: Globe, title: 'Social Media Management', desc: 'Strategic content that engages and grows your audience.' },
            { icon: BarChart, title: 'SEO & Ranking', desc: 'Dominate search results with data-driven SEO strategies.' },
            { icon: Palette, title: 'Graphic & Video', desc: 'Visual storytelling that captures attention instantly.' },
            { icon: Rocket, title: 'Website Development', desc: 'Blazing fast, stunning websites built for conversion.' },
            { icon: Cpu, title: 'AI Automation', desc: 'Streamline operations with custom AI & Chatbots.' },
            { icon: Users, title: 'Paid Advertising', desc: 'High-ROI campaigns on Meta & Google Ads.' },
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.desc}</p>
              <Link to="/services" className="text-primary text-sm font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                Know More <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="bg-gradient-to-b from-dark to-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Brands Choose <span className="text-primary">Pix Media?</span></h2>
            <p className="text-gray-400 mb-8 text-lg">
              We don't just deliver services; we deliver measurable growth. Our approach combines artistic vision with hard data to ensure every campaign hits the mark.
            </p>

            <div className="space-y-6">
              {[
                'Data-Driven Strategies backed by analytics',
                '24/7 Priority Support for all clients',
                'Proven Track Record with 150+ successful projects',
                'Creative Digital Solutions tailored to your niche'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <Button variant="primary" to="/about" className="mt-8">
              Learn About Our Process
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-2xl opacity-30"></div>
            <img
              src="https://picsum.photos/600/600?grayscale"
              alt="Digital Strategy"
              className="relative rounded-2xl border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
            />
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 p-6 bg-dark/90 backdrop-blur-xl border border-white/20 rounded-xl shadow-xl">
              <div className="text-4xl font-bold text-white mb-1">99%</div>
              <div className="text-sm text-gray-400">Client Satisfaction</div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Client Success Stories</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Harsh Jain",
              role: "CEO, Singhai Group",
              quote:
                "Pix Media handled our advertisements brilliantly and delivered high-quality leads consistently. Our campaign performance improved beyond expectations.",
              image: "/tvs.png"   // public/TVS.png
            },
            {
              name: "Prashant Dubey",
              role: "Co-Founder, Barista",
              quote:
                "Their cinematography and event coverage were outstanding. Every visual captured the energy and elegance of our brand perfectly.",
              image: "/barista.png" // public/barista.png
            },
            {
              name: "Shubham Jain",
              role: "Owner, Sunny Textiles",
              quote:
                "Their viral content strategy gave our brand massive online visibility and engagement within a very short time.",
              image: "/sunny.JPG" // public/sunny.jpg (agar available ho)
            }
          ].map((t, i) => (
            <div
              key={i}
              className="p-8 rounded-xl bg-white/5 border border-white/10 relative"
            >
              <div className="text-primary text-4xl font-serif absolute top-4 right-6 opacity-30">
                "
              </div>

              <p className="text-gray-300 mb-6 italic">{t.quote}</p>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <div className="font-bold text-white">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>


      {/* CTA */}
      <Section className="py-20">
        <div className="rounded-3xl bg-gradient-to-r from-primary to-secondary p-1">
          <div className="rounded-[22px] bg-dark px-8 py-16 md:px-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Ready to Scale Your Brand?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">
              Join the future of digital marketing. Let's build something extraordinary together.
            </p>
            <div className="relative z-10">
              <Button variant="primary" to="/contact" className="!px-10 !py-4 text-lg">
                Get Your Free Audit
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Home;