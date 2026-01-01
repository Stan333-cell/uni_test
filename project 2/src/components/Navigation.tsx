import { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, ArrowRight, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Resources', href: '#resources' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* 1. UTILITY BAR (The "Double Decker") */}
      <div className="bg-dark text-white/80 py-3 border-b border-white/5 relative z-[60]">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="flex justify-between items-center text-xs font-medium tracking-wide">
            
            {/* Left: Contact Info */}
            <div className="flex items-center gap-6">
              <a href="tel:+15550123" className="flex items-center gap-2 hover:text-primary transition-colors group">
                <Phone size={14} className="group-hover:text-primary transition-colors" />
                <span>+1 (555) 012-3456</span>
              </a>
              <a href="mailto:info@uniqueinteriordesigns.com" className="hidden sm:flex items-center gap-2 hover:text-primary transition-colors group">
                <Mail size={14} className="group-hover:text-primary transition-colors" />
                <span>info@uniqueinteriordesigns.com</span>
              </a>
            </div>

            {/* Right: Portal Login */}
            <a href="#portal" className="flex items-center gap-2 text-white hover:text-primary transition-colors uppercase tracking-widest text-[10px] font-bold group">
              <Lock size={12} className="group-hover:text-primary" />
              Client Portal
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION (Sticky Glassmorphism) */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-dark/5 py-0'
            : 'bg-white border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="flex justify-between items-center h-20">
            
            {/* LOGO */}
            <div className="flex items-center flex-shrink-0">
              {/* Using Text for Demo, replace with <img /> if needed */}
              <a href="#" className="flex flex-col leading-none group">
                <span className="font-heading font-bold text-2xl tracking-tighter text-dark group-hover:text-primary transition-colors duration-300">
                  UNIQUE<span className="font-light text-gray-400">INTERIORS</span>
                </span>
              </a>
            </div>

            {/* DESKTOP LINKS (Architectural Type) */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-xs font-bold uppercase tracking-widest text-dark/70 hover:text-primary transition-colors py-2 group"
                >
                  {link.name}
                  {/* Magnetic Underline Effect */}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
              
              <a 
                href="#contact"
                className="bg-primary text-white px-8 py-3 rounded-none font-bold uppercase text-xs tracking-widest hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20 flex items-center gap-2 group ml-4"
              >
                Consultation
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* MOBILE HAMBURGER */}
            <button
              className="lg:hidden text-dark p-2 hover:bg-gray-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* 3. MOBILE MENU OVERLAY (Animated Drawer) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden fixed inset-x-0 top-[110px] z-40 bg-white border-b border-gray-100 shadow-2xl"
          >
            <div className="flex flex-col py-8 px-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-heading font-bold text-dark hover:text-primary hover:pl-2 transition-all duration-300 py-3 border-b border-gray-50 flex justify-between items-center group"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                  <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                </a>
              ))}
              
              <div className="pt-6">
                <button className="w-full bg-primary text-white px-6 py-4 rounded-none font-bold uppercase text-sm hover:bg-primary/90 transition-colors flex justify-between items-center">
                  Request Consultation
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}