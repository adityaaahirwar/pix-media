import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-grow relative">
        {/* Global Background Glow */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[1000px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 w-[800px] h-[600px] bg-secondary/5 rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10">
            {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;