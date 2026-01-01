import { motion } from 'framer-motion';
import { Quote, Star, Award, CheckCircle2 } from 'lucide-react';

const testimonials = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Owner, Mitchell Dental Group',
    text: 'Working with Unique Interior Designs transformed our practice. Their attention to detail and understanding of clinical workflow resulted in a space that both our team and patients love.',
    location: 'Irvine, CA'
  },
  {
    name: 'Dr. James Chen',
    role: 'Oral Surgeon, Sunset Surgery',
    text: 'The team delivered beyond our expectations. Our new surgical suite is not only beautiful but incredibly functional. Patient feedback has been overwhelmingly positive.',
    location: 'Seattle, WA'
  },
  {
    name: 'Dr. Maria Rodriguez',
    role: 'Pediatric Dentist, Bright Smiles',
    text: 'George and Ren\'e understood our vision for a child-friendly space perfectly. The design has actually helped reduce patient anxiety and improved our efficiency.',
    location: 'Miami, FL'
  },
];

const stats = [
  { label: "Offices Designed", value: "1,300+" },
  { label: "Years Experience", value: "35+" },
  { label: "Plancheck Approval", value: "100%" },
];

export default function AboutTestimonials() {
  return (
    <>
      {/* --- SECTION 1: ABOUT THE EXPERTS --- */}
      <section className="bg-white py-24 sm:py-32 overflow-hidden" id="about">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* LEFT: The Image (Architectural Composition) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              {/* Decorative Back Drop */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary/20 z-0 hidden lg:block"></div>
              
              <div className="relative z-10 aspect-[4/5] bg-surface overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200&auto=format&fit=crop"
                  alt="George and Ren'e analyzing architectural blueprints"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  loading="lazy"
                />
                
                {/* Floating "Certified" Badge */}
                <div className="absolute bottom-0 right-0 bg-primary text-white p-6 sm:p-8 max-w-[200px]">
                  <Award size={32} strokeWidth={1.5} className="mb-2" />
                  <p className="font-bold text-sm leading-tight uppercase tracking-wide">
                    Certified Interior Designers
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: The Copy */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">
                The Experts
              </span>
              <h2 className="font-heading font-bold text-4xl sm:text-5xl text-dark mb-8 leading-tight">
                Meet George & Ren'e
              </h2>
              
              <p className="text-lg text-dark/70 leading-relaxed mb-6 font-light">
                With over three decades of combined experience, we have pioneered the art of <strong>Clinical Luxury</strong>. 
                Unlike generalist designers, we understand the specific nuances of sterilization labs, operatory ergonomics, and HIPAA privacy acoustics.
              </p>
              
              <p className="text-lg text-dark/70 leading-relaxed mb-10 font-light">
                Our "Pre-Planning" methodology ensures that your vision doesn't just look good on paper—it passes city plancheck the first time.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-6 border-t border-gray-100 pt-8 mb-10">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div className="font-heading font-bold text-2xl sm:text-3xl text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-dark/50 uppercase tracking-wider font-semibold">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 text-dark font-bold uppercase tracking-widest text-xs border-b-2 border-primary pb-1 hover:text-primary transition-colors"
              >
                Read Our Story
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: TESTIMONIALS (Clinical Proof) --- */}
      <section className="bg-surface py-24 sm:py-32 relative">
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Quote size={200} />
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-dark mb-4 tracking-tight">
              Trusted by Leading Surgeons
            </h2>
            <div className="h-1 w-20 bg-primary mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 lg:p-10 shadow-sm hover:shadow-xl transition-shadow duration-300 border-t-4 border-primary relative"
              >
                {/* 5-Star Visual (Monochrome = Luxury) */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-primary fill-primary" />
                  ))}
                </div>

                <blockquote className="text-dark/80 leading-relaxed mb-8 font-light relative">
                  "{testimonial.text}"
                </blockquote>

                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center text-primary font-bold font-heading">
                    {testimonial.name.charAt(4)}
                  </div>
                  <div>
                    <cite className="font-heading font-bold text-dark not-italic block text-sm">
                      {testimonial.name}
                    </cite>
                    <span className="text-dark/50 text-xs uppercase tracking-wide block">
                      {testimonial.role}
                    </span>
                    <span className="text-primary/60 text-xs block mt-1 flex items-center gap-1">
                      <CheckCircle2 size={10} /> Verified Client • {testimonial.location}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}