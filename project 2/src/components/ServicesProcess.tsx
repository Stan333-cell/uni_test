import { motion } from 'framer-motion';
import { Palette, Armchair, FileSpreadsheet, Maximize, ArrowRight } from 'lucide-react'; // More specific icons

const services = [
  {
    icon: Palette,
    title: 'Interior Design',
    description: 'Holistic design conceptualization that aligns clinical function with brand identity.',
    link: '/services/design'
  },
  {
    icon: Armchair, // Specific to "Decorating/Furnishing"
    title: 'Decorating & FF&E',
    description: 'Procurement of commercial-grade furnishings and finishes that withstand high-traffic use.',
    link: '/services/decorating'
  },
  {
    icon: FileSpreadsheet, // Specific to "Plans"
    title: 'Floor Plans',
    description: 'ADA-compliant layouts optimized for sterilization flow and operatory ergonomics.',
    link: '/services/floor-plans'
  },
  {
    icon: Maximize, // Specific to "Space"
    title: 'Space Planning',
    description: 'Strategic square-footage analysis to maximize the number of income-generating operatories.',
    link: '/services/space-planning'
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'We define your clinical goals, budget constraints, and patient experience vision.',
  },
  {
    number: '02',
    title: 'Compliance',
    description: 'Zoning analysis and code verification to prevent regulatory roadblocks.',
  },
  {
    number: '03',
    title: 'Design',
    description: '3D rendering and architectural documentation for contractor bidding.',
  },
  {
    number: '04',
    title: 'Build',
    description: 'Construction administration and final walkthrough to ensure perfection.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function ServicesProcess() {
  return (
    <section className="bg-surface py-24 sm:py-32 overflow-hidden" id="services">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* --- PART 1: SERVICES --- */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block">
              What We Do
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-dark mb-6 tracking-tight">
              Comprehensive Design Services
            </h2>
            <p className="text-lg text-dark/70 max-w-2xl mx-auto font-light">
              From feasibility studies to the final cushion, we handle every detail of the clinical environment.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group bg-white p-8 border-l-4 border-transparent hover:border-primary shadow-sm hover:shadow-xl transition-all duration-300 relative"
                >
                  <div className="mb-6">
                    <Icon className="text-dark group-hover:text-primary transition-colors duration-300" size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-dark mb-3">
                    {service.title}
                  </h3>
                  <p className="text-dark/60 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  {/* SEO Internal Link Hook */}
                  <a href={service.link} className="inline-flex items-center text-primary text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Learn More <ArrowRight size={14} className="ml-1" />
                  </a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* --- PART 2: PROCESS (The Blueprint) --- */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block">
              How We Work
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-dark tracking-tight">
              The Proven Methodology
            </h2>
          </motion.div>

          {/* THE CONNECTING LINE (Architectural Detail) */}
          <div className="absolute top-[180px] left-0 w-full hidden lg:block" aria-hidden="true">
             <div className="h-px bg-gradient-to-r from-transparent via-dark/20 to-transparent w-full"></div>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative">
            {processSteps.map((step, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative group"
              >
                {/* Mobile Connecting Line */}
                {index !== processSteps.length - 1 && (
                  <div className="absolute left-8 top-16 bottom-0 w-px bg-dark/10 lg:hidden" aria-hidden="true"></div>
                )}

                <div className="relative z-10 pl-20 lg:pl-0 lg:text-center lg:pt-12">
                  {/* The Number - Watermark Style */}
                  <div className="absolute left-0 top-0 lg:left-1/2 lg:-translate-x-1/2 lg:-top-6 text-6xl font-heading font-bold text-dark/5 group-hover:text-primary/10 transition-colors duration-500 select-none">
                    {step.number}
                  </div>
                  
                  {/* The Dot Marker */}
                  <div className="absolute left-7 top-4 lg:left-1/2 lg:-translate-x-1/2 lg:top-[50px] w-3 h-3 bg-white border-2 border-dark group-hover:border-primary group-hover:scale-125 transition-all duration-300 rounded-full z-20"></div>

                  <h3 className="font-heading font-bold text-xl text-dark mb-3 mt-4 lg:mt-8">
                    {step.title}
                  </h3>
                  <p className="text-dark/60 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}