import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="bg-light relative overflow-hidden">
      {/* SEO NOTE: We use max-w-full to ensure edge-to-edge luxury feel, 
         but contain text in max-w-7xl for readability.
      */}
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 min-h-[90vh] lg:min-h-[700px]">
          
          {/* LEFT: Content Side */}
          <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-16 lg:py-0 order-2 lg:order-1 z-10 bg-light lg:bg-transparent">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // "Luxurious" Easing curve
              viewport={{ once: true }}
            >
              <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-dark leading-[1.1] mb-6 tracking-tight">
                Dental Office Designs as{' '}
                <span className="text-primary relative inline-block">
                  Unique
                  {/* Subtle Underline Accent */}
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                </span>{' '}
                as You Are
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-lg sm:text-xl text-dark/70 mb-10 leading-relaxed max-w-lg font-light"
            >
              Innovative, efficient, and compliant interior planning that inspires patient trust and maximizes clinical productivity.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a 
                href="#contact" 
                className="bg-primary text-white px-10 py-4 rounded-none font-bold uppercase text-xs tracking-widest hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20 text-center"
                aria-label="Request a design consultation"
              >
                Request Consultation
              </a>
              <a 
                href="#portfolio" 
                className="group border border-primary text-primary px-10 py-4 rounded-none font-bold uppercase text-xs tracking-widest hover:bg-primary hover:text-white transition-all duration-300 text-center relative overflow-hidden"
                aria-label="View our portfolio"
              >
                <span className="relative z-10">View Portfolio</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT: Visual Side */}
          <div className="relative h-[50vh] lg:h-full min-h-[400px] order-1 lg:order-2">
            {/* PERFORMANCE NOTE: 
                - loading="eager" and fetchpriority="high" ensures this loads FIRST.
                - sizes attribute prevents the browser from downloading the 4K image on a phone.
            */}
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop"
              srcSet="
                https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&auto=format&fit=crop 600w,
                https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop 1200w,
                https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop 1600w
              "
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt="Luxury Dental Office Reception Design by Unique Interior Designs"
              className="absolute inset-0 w-full h-full object-cover object-center lg:rounded-bl-[80px]" // Architectural detail: rounded corner only on one side
              fetchPriority="high"
              loading="eager"
            />
            {/* Subtle Overlay to ensure visual comfort */}
            <div className="absolute inset-0 bg-dark/10 mix-blend-multiply pointer-events-none"></div>
          </div>
          
        </div>
      </div>
    </section>
  );
}