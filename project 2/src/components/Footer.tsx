import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, ShieldCheck, ArrowRight } from 'lucide-react';

const quickLinks = [
  { label: 'About Firm', href: '#about' },
  { label: 'Design Services', href: '#services' },
  { label: 'Project Portfolio', href: '#portfolio' },
  { label: 'Client Portal', href: '#portal' },
  { label: 'Resources', href: '#resources' },
];

const complianceInfo = [
  { title: 'ADA Compliant', description: 'Accessibility Standards' },
  { title: 'HIPAA Ready', description: 'Privacy Acoustics' },
  { title: 'OSHA/CDC', description: 'Sterilization Codes' },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-24 pb-12 relative overflow-hidden">
      
      {/* DECORATIVE: Large Watermark (Subtle Branding) */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 text-white/[0.03] pointer-events-none select-none">
        <svg width="400" height="400" viewBox="0 0 100 100" fill="currentColor">
          <path d="M50 0 L100 50 L50 100 L0 50 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
          
          {/* COLUMN 1: Brand & Legacy */}
          <div className="space-y-8">
            <a href="#" className="block group">
              {/* Replace with actual logo img tag if needed, using text for now to match style */}
              <div className="text-2xl font-heading font-bold tracking-tighter text-white group-hover:text-primary transition-colors">
                UNIQUE<span className="font-light text-gray-400">INTERIORS</span>
              </div>
            </a>
            <p className="text-gray-400 leading-relaxed text-sm font-light">
              Since 1990, we have defined the standard for clinical luxury. Creating environments that enhance patient experience and operational efficiency across the nation.
            </p>
            
            {/* Socials - Minimalist Style */}
            <div className="flex gap-6">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="text-gray-500 hover:text-primary transition-colors duration-300 transform hover:-translate-y-1">
                  <Icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: Navigation (Architectural List) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-8">
              Explore
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300">
                      <ArrowRight size={12} className="text-primary" />
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Compliance (Trust Signals) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-8">
              Standards & Code
            </h3>
            <ul className="space-y-6">
              {complianceInfo.map((item, index) => (
                <li key={index} className="flex gap-4 group">
                  <div className="mt-1 text-gray-600 group-hover:text-primary transition-colors">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <div className="text-gray-200 font-medium text-sm group-hover:text-white transition-colors">
                      {item.title}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {item.description}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Contact (Semantic Address) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-8">
              Contact
            </h3>
            <address className="not-italic space-y-6">
              <a href="tel:+15550123" className="flex items-start gap-4 text-gray-400 hover:text-white transition-colors group">
                <Phone size={18} className="mt-1 text-gray-600 group-hover:text-primary transition-colors" />
                <span className="text-sm">+1 (555) 012-3456</span>
              </a>
              
              <a href="mailto:design@uniqueinteriors.com" className="flex items-start gap-4 text-gray-400 hover:text-white transition-colors group">
                <Mail size={18} className="mt-1 text-gray-600 group-hover:text-primary transition-colors" />
                <span className="text-sm">design@uniqueinteriors.com</span>
              </a>

              <div className="flex items-start gap-4 text-gray-400 group">
                <MapPin size={18} className="mt-1 text-gray-600 group-hover:text-primary transition-colors" />
                <span className="text-sm leading-relaxed">
                  123 Design Boulevard<br />
                  Suite 500<br />
                  New York, NY 10001
                </span>
              </div>
            </address>
          </div>
        </div>

        {/* BOTTOM BAR: Minimalist & Legal */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} Unique Interior Designs. 
            <span className="hidden sm:inline"> | </span>
            <span className="block sm:inline mt-1 sm:mt-0">Medical Architecture & Planning.</span>
          </p>
          
          <div className="flex gap-8">
            <a href="#" className="text-gray-600 hover:text-gray-400 transition-colors text-xs uppercase tracking-wider">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-400 transition-colors text-xs uppercase tracking-wider">
              Terms of Service
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-400 transition-colors text-xs uppercase tracking-wider">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}