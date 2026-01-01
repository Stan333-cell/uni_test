import { motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';

const projects = [
  {
    title: 'Surgical Suites',
    link: '/portfolio/surgical', // Added distinct links for SEO
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop',
    description: 'Sterile, high-performance environments engineered for absolute clinical precision.',
  },
  {
    title: 'General Practice',
    link: '/portfolio/general',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
    description: 'Ergonomic operatories that balance patient comfort with rapid clinical workflow.',
  },
  {
    title: 'Reception Areas',
    link: '/portfolio/reception',
    image: 'https://images.unsplash.com/photo-1629909615957-be38e5326e87?q=80&w=800&auto=format&fit=crop',
    description: 'Waiting experiences designed to lower cortisol levels and inspire immediate trust.',
  },
];

export default function PortfolioTeaser() {
  return (
    <section className="bg-white py-24 sm:py-32" id="portfolio">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Header - Centered & Authoritative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block">
            Our Work
          </span>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-dark mb-6 tracking-tight">
            Transforming Clinical Spaces
          </h2>
          <p className="text-lg text-dark/70 max-w-2xl mx-auto font-light leading-relaxed">
            From single-chair practices to multi-specialty surgical centers, we design for the future of healthcare.
          </p>
        </motion.div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <a href={project.link} className="block h-full flex flex-col">
                {/* Image Container */}
                <div className="relative overflow-hidden aspect-[4/3] bg-surface">
                  <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/10 transition-colors duration-500 z-10" />
                  <img
                    src={project.image}
                    srcSet={`${project.image}&w=400 400w, ${project.image}&w=800 800w`}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    alt={`${project.title} Interior Design`}
                    loading="lazy" // Critical for page speed
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Floating 'Plus' Icon for Interaction Hint */}
                  <div className="absolute bottom-0 right-0 bg-white p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                    <Plus className="text-primary" size={24} />
                  </div>
                </div>

                {/* Content Container */}
                <div className="pt-8 pb-4 pr-4 flex-grow relative">
                  {/* Animated Border Line */}
                  <div className="absolute top-0 left-0 h-px w-full bg-gray-200"></div>
                  <div className="absolute top-0 left-0 h-px w-0 bg-primary group-hover:w-full transition-all duration-700 ease-out"></div>

                  <h3 className="font-heading font-bold text-2xl text-dark mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-dark/60 mb-6 leading-relaxed text-sm font-light">
                    {project.description}
                  </p>
                  
                  <div className="mt-auto flex items-center text-primary text-xs font-bold uppercase tracking-widest group-hover:gap-3 gap-2 transition-all duration-300">
                    <span>View Projects</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Footer Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <a 
            href="/portfolio"
            className="group inline-flex items-center gap-3 bg-dark text-white px-10 py-5 rounded-none font-bold uppercase text-xs tracking-widest hover:bg-dark/90 transition-all shadow-lg hover:shadow-xl"
          >
            View Full Portfolio
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}