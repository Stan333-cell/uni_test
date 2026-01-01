import { motion } from 'framer-motion';
import { Download, AlertCircle, CheckCircle2 } from 'lucide-react'; // Swapped Triangle for Circle (More Clinical)
import { useState } from 'react';

export default function LeadMagnet() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSubmitted(true);
    setIsSubmitting(false);
    setEmail('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="bg-secondary relative overflow-hidden py-24 sm:py-32" id="resources">
      {/* 1. ARCHITECTURAL BACKGROUND PATTERN */}
      {/* Subtle grid pattern to scream 'Precision' without cluttering the design */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          {/* ICON: Clean, Thin Stroke, Authoritative */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full border border-white/20 shadow-2xl">
              <AlertCircle className="text-white" size={40} strokeWidth={1.5} />
            </div>
          </div>

          <h2 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight leading-tight">
            Avoid The <span className="text-accent">Money Pit.</span>
          </h2>

          <p className="text-xl text-white/80 mb-10 leading-relaxed max-w-2xl mx-auto font-light">
            Construction delays can cost a practice <span className="text-white font-semibold">$2,000+ per day</span>. 
            Download our essential guide: <br className="hidden sm:block" />
            <span className="font-medium text-white block mt-2">"10 Common Assumptions That Undermine Dental Projects"</span>
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/10 border border-white/30 p-8 max-w-md mx-auto backdrop-blur-md"
            >
              <div className="flex flex-col items-center gap-3">
                <CheckCircle2 className="text-accent" size={48} strokeWidth={1.5} />
                <p className="text-white text-lg font-semibold tracking-wide">
                  Success! Check your email.
                </p>
                <p className="text-white/60 text-sm">
                  The report is on its way to you.
                </p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto group">
              <div className="flex flex-col sm:flex-row gap-0 shadow-2xl">
                {/* INPUT: High contrast, labeled for accessibility */}
                <div className="relative flex-grow">
                  <label htmlFor="email-signup" className="sr-only">Email Address</label>
                  <input
                    id="email-signup"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full h-16 px-8 bg-white text-dark text-lg focus:outline-none focus:ring-0 placeholder:text-gray-400 rounded-none transition-colors"
                  />
                </div>

                {/* BUTTON: Brand Green, Sharp, High Visibility */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-16 bg-primary hover:bg-primary/90 text-white px-10 font-bold uppercase text-sm tracking-widest transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-wait whitespace-nowrap"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      Download Report
                      <Download size={18} strokeWidth={2.5} />
                    </>
                  )}
                </button>
              </div>
              
              {/* Privacy / Trust Note */}
              <div className="mt-6 flex items-center justify-center gap-2 text-white/50 text-xs uppercase tracking-widest">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>
                <span>SSL Secure & No Spam Promise</span>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}