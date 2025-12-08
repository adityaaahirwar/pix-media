import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import Section from '../components/Section';
import Button from '../components/Button';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    service: 'Social Media',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `New Inquiry: ${formData.service} - ${formData.business || formData.name}`;
    const body = `Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Business: ${formData.business}
Service Needed: ${formData.service}

Message:
${formData.message}`;

    // Open default email client with pre-filled data
    window.location.href = `mailto:pixmedia60@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="pt-20">
      <Section className="min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold mb-6">Let's Build The <br /><span className="text-primary">Future</span> Together</h1>
            <p className="text-gray-400 text-lg mb-12">
              Ready to scale? Fill out the form or reach out directly. We are available 24/7 for our partners.
            </p>

            <div className="space-y-8 mb-12">
              {[
                { 
                  icon: MapPin, 
                  title: "Visit Us", 
                  content: "Opt. Sam's kitchen, Nove Adaresh Colony, Yadav Colony, Jabalpur, MP 482002" 
                },
                { 
                  icon: Phone, 
                  title: "Call Us", 
                  content: "+91 7898898868" 
                },
                { 
                  icon: Mail, 
                  title: "Email Us", 
                  content: "pixmedia60@gmail.com" 
                }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary shrink-0">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{item.title}</h4>
                    <p className="text-gray-400 max-w-xs">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp Button */}
            <a 
              href="https://wa.me/917898898868" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-full font-bold hover:bg-[#20bd5a] transition-colors shadow-lg shadow-green-500/20"
            >
              <MessageCircle size={24} />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Name</label>
                  <input required type="text" name="name" onChange={handleChange} className="w-full bg-dark/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Phone</label>
                  <input required type="tel" name="phone" onChange={handleChange} className="w-full bg-dark/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Email</label>
                <input required type="email" name="email" onChange={handleChange} className="w-full bg-dark/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Business Name</label>
                <input type="text" name="business" onChange={handleChange} className="w-full bg-dark/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Service Needed</label>
                <select name="service" onChange={handleChange} className="w-full bg-dark/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all">
                  <option>Social Media Management</option>
                  <option>Website / App Development</option>
                  <option>Branding</option>
                  <option>Performance Marketing</option>
                  <option>Automation</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Message</label>
                <textarea rows={4} name="message" onChange={handleChange} className="w-full bg-dark/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"></textarea>
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Send Message <Send size={18} className="ml-2" />
              </Button>
            </form>
          </motion.div>
        </div>
      </Section>
      
      {/* Map Embed (Centered on Jabalpur) */}
      <div className="w-full h-[400px] bg-white/5 border-t border-white/10 relative filter grayscale invert">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117403.65082470124!2d79.87103006497184!3d23.17578274805727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3981ae171171804b%3A0x62916ee3c7886401!2sJabalpur%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1710927000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            loading="lazy"
            title="Map"
          ></iframe>
      </div>
    </div>
  );
};

export default Contact;