import { Lightbulb, Zap, ShieldCheck, Fingerprint } from 'lucide-react';
import { motion } from 'framer-motion';

// REPLACED generic icons with more "Clinical" choices where appropriate
// REPLACED generic text with your specific High-Value propositions
const pillars = [
  {
    icon: Lightbulb,
    title: 'Innovative',
    description: 'Distinctive designs that alleviate patient anxiety and surround them with a sense of comfort and trust.',
  },
  {
    icon: Zap,
    title: 'Efficient',
    description: 'Workflow-optimized layouts that save your staff time, reduce bottlenecks, and make your practice a joy to operate.',
  },
  {
    icon: ShieldCheck, // Changed from Heart to Shield (Implies Safety/Compliance)
    title: 'Compliant & Painless', // Renamed for SEO clarity
    description: 'We navigate complex code, zoning, and regulatory pitfalls so you avoid costly delays and construction grief.',
  },
  {
    icon: Fingerprint, // Changed from Sparkles to Fingerprint (Implies "Unique Identity")
    title: 'Unique',
    description: 'An exclusive, pre-planning approach that delivers a practice as unique as your own signature.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15 // The "Cascade" effect
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function ValueProps() {
  return (
    <section className="bg-surface py-24 sm:py-32" id="why-us">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-dark mb-4 tracking-tight">
            Why Leading Surgeons Choose Us
          </h2>
          <div className="h-1 w-20 bg-primary mb-6"></div>
          <p className="text-lg text-dark/70 leading-relaxed">
            We don't just decorate; we engineer environments that perform clinically and financially.
          </p>
        </div>

        {/* The Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group bg-white p-8 lg:p-10 rounded-none border border-transparent hover:border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              >
                {/* Hover Accent Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out"></div>
                
                {/* Icon Container */}
                <div className="mb-8 inline-block">
                  <div className="p-4 bg-surface group-hover:bg-primary/10 transition-colors duration-300">
                    <Icon 
                      className="text-primary transform group-hover:scale-110 transition-transform duration-300" 
                      size={32} 
                      strokeWidth={1.5} // Thinner stroke looks more "Pro"
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-heading font-bold text-xl text-dark mb-4 group-hover:text-primary transition-colors duration-300">
                  {pillar.title}
                </h3>
                <p className="text-dark/70 leading-relaxed text-sm font-light">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}