import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Instagram, Linkedin, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <img
    src="/logo.png"   // your PNG path here
    alt="Logo"
    className="w-6 h-6 object-contain"
  />
              </div>
              <span className="text-xl font-bold text-white">Pix Media</span>
            </Link>

            <p className="text-gray-400 mb-6 leading-relaxed">
              Transforming brands into digital powerhouses with data-driven strategies and futuristic design.
            </p>

            <div className="flex gap-4">
              {[
                {
                  Icon: Instagram,
                  url: "https://instagram.com/pixmediadigitalsolutions",
                },
                {
                  Icon: Twitter,
                  url: "https://x.com/pixmediadigitalsolutions",
                },
                {
                  Icon: Linkedin,
                  url: "https://linkdin.com/pixmediadigitalsolutions",
                },
                {
                  Icon: Facebook,
                  url: "https://facebook.com/pixmediadigitalsolutions",
                },
              ].map(({ Icon, url }, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary/20 flex items-center justify-center text-gray-400 hover:text-white transition-all border border-white/10 hover:border-primary/50"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'Services', 'Portfolio', 'About Us', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6">Services</h3>
            <ul className="space-y-4">
              {['Social Media', 'Web Development', 'SEO Optimization', 'Paid Ads', 'AI Automation'].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-secondary" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>
                  Opt. Sam's Kitchen,<br />
                  Nove Adaresh Colony, Yadav Colony,<br />
                  Jabalpur, New Adaresh Colony,<br />
                  Madhya Pradesh 482002
                </span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 78988 98868</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>pixmedia60@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Pix Media Digital Solutions. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;